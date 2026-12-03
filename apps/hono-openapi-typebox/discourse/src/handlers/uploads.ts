import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const uploadsHandler = new Hono()
  .post(
    '/uploads/generate-presigned-put.json',
    describeRoute({
      summary: 'Initiates a direct external upload',
      tags: ['Uploads'],
      operationId: 'generatePresignedPut',
      description:
        'Direct external uploads bypass the usual method of creating uploads\nvia the POST /uploads route, and upload directly to an external provider,\nwhich by default is S3. This route begins the process, and will return\na unique identifier for the external upload as well as a presigned URL\nwhich is where the file binary blob should be uploaded to.\n\nOnce the upload is complete to the external service, you must call the\nPOST /complete-external-upload route using the unique identifier returned\nby this route, which will create any required Upload record in the Discourse\ndatabase and also move file from its temporary location to the final\ndestination in the external storage service.\n\nYou must have the correct permissions and CORS settings configured in your\nexternal provider. We support AWS S3 as the default. See:\n\nhttps://meta.discourse.org/t/-/210469#s3-multipart-direct-uploads-4.\n\nAn external file store must be set up and `enable_direct_s3_uploads` must\nbe set to true for this endpoint to function.\n\n',
      responses: {
        '200': {
          description: 'external upload initialized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      key: Type.Optional(
                        Type.String({
                          description:
                            'The path of the temporary file on the external storage\nservice.',
                          examples: ['temp/site/uploads/default/12345/67890.jpg'],
                        }),
                      ),
                      url: Type.Optional(
                        Type.String({
                          description:
                            'A presigned PUT URL which must be used to upload\nthe file binary blob to.',
                          examples: [
                            'https://file-uploads.s3.us-west-2.amazonaws.com/temp/site/uploads/default/123/456.jpg?x-amz-acl=private&x-amz-meta-sha1-checksum=sha1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AAAAus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20211221T011246Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=12345678',
                          ],
                        }),
                      ),
                      signed_headers: Type.Optional(
                        Type.Object(
                          {},
                          {
                            description: 'A map of headers that must be sent with the PUT request.',
                            examples: [
                              { 'x-amz-acl': 'private', 'x-amz-meta-sha1-checksum': 'sha1' },
                            ],
                          },
                        ),
                      ),
                      unique_identifier: Type.Optional(
                        Type.String({
                          description:
                            'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-external-upload\nendpoint to complete the direct upload.',
                          examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
                        }),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            type: Type.Union([
              Type.Literal('avatar'),
              Type.Literal('profile_background'),
              Type.Literal('card_background'),
              Type.Literal('custom_emoji'),
              Type.Literal('composer'),
            ]),
            file_name: Type.String({ examples: ['IMG_2021.jpeg'] }),
            file_size: Type.Integer({
              description: 'File size should be represented in bytes.',
              examples: [4096],
            }),
            metadata: Type.Optional(
              Type.Object(
                {
                  'sha1-checksum': Type.Optional(
                    Type.String({
                      description:
                        'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/complete-external-upload.json',
    describeRoute({
      summary: 'Completes a direct external upload',
      tags: ['Uploads'],
      operationId: 'completeExternalUpload',
      description:
        'Completes an external upload initialized with /get-presigned-put. The\nfile will be moved from its temporary location in external storage to\na final destination in the S3 bucket. An Upload record will also be\ncreated in the database in most cases.\n\nIf a sha1-checksum was provided in the initial request it will also\nbe compared with the uploaded file in storage to make sure the same\nfile was uploaded. The file size will be compared for the same reason.\n\nYou must have the correct permissions and CORS settings configured in your\nexternal provider. We support AWS S3 as the default. See:\n\nhttps://meta.discourse.org/t/-/210469#s3-multipart-direct-uploads-4.\n\nAn external file store must be set up and `enable_direct_s3_uploads` must\nbe set to true for this endpoint to function.\n\n',
      responses: {
        '200': {
          description: 'external upload initialized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.Integer(),
                      url: Type.String(),
                      original_filename: Type.String(),
                      filesize: Type.Integer(),
                      width: Type.Integer(),
                      height: Type.Integer(),
                      thumbnail_width: Type.Integer(),
                      thumbnail_height: Type.Integer(),
                      extension: Type.String(),
                      short_url: Type.String(),
                      short_path: Type.String(),
                      retain_hours: Type.Union([Type.String(), Type.Null()]),
                      human_filesize: Type.String(),
                      dominant_color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      thumbnail: Type.Optional(
                        Type.Union([
                          Type.Object(
                            {
                              id: Type.Optional(Type.Integer()),
                              upload_id: Type.Optional(Type.Integer()),
                              url: Type.Optional(Type.String()),
                              extension: Type.Optional(Type.String()),
                              width: Type.Optional(Type.Integer()),
                              height: Type.Optional(Type.Integer()),
                              filesize: Type.Optional(Type.Integer()),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Null(),
                        ]),
                      ),
                      optimized_video: Type.Optional(
                        Type.Union([
                          Type.Object(
                            {
                              id: Type.Optional(Type.Integer()),
                              upload_id: Type.Optional(Type.Integer()),
                              url: Type.Optional(Type.String()),
                              extension: Type.Optional(Type.String()),
                              filesize: Type.Optional(Type.Integer()),
                              sha1: Type.Optional(Type.String()),
                              original_filename: Type.Optional(Type.String()),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Null(),
                        ]),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            unique_identifier: Type.String({
              description:
                'The unique identifier returned in the original /generate-presigned-put\nrequest.',
              examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
            }),
            for_private_message: Type.Optional(
              Type.String({
                description: 'Optionally set this to true if the upload is for a\nprivate message.',
                examples: ['true'],
              }),
            ),
            for_site_setting: Type.Optional(
              Type.String({
                description: 'Optionally set this to true if the upload is for a\nsite setting.',
                examples: ['true'],
              }),
            ),
            pasted: Type.Optional(
              Type.String({
                description:
                  'Optionally set this to true if the upload was pasted\ninto the upload area. This will convert PNG files to JPEG.',
                examples: ['true'],
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/create-multipart.json',
    describeRoute({
      summary: 'Creates a multipart external upload',
      tags: ['Uploads'],
      operationId: 'createMultipartUpload',
      description:
        'Creates a multipart upload in the external storage provider, storing\na temporary reference to the external upload similar to /get-presigned-put.\n\nYou must have the correct permissions and CORS settings configured in your\nexternal provider. We support AWS S3 as the default. See:\n\nhttps://meta.discourse.org/t/-/210469#s3-multipart-direct-uploads-4.\n\nAn external file store must be set up and `enable_direct_s3_uploads` must\nbe set to true for this endpoint to function.\n\n',
      responses: {
        '200': {
          description: 'external upload initialized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      key: Type.String({
                        description:
                          'The path of the temporary file on the external storage\nservice.',
                        examples: ['temp/site/uploads/default/12345/67890.jpg'],
                      }),
                      external_upload_identifier: Type.String({
                        description:
                          'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
                        examples: [
                          '84x83tmxy398t3y._Q_z8CoJYVr69bE6D7f8J6Oo0434QquLFoYdGVerWFx9X5HDEI_TP_95c34n853495x35345394.d.ghQ',
                        ],
                      }),
                      unique_identifier: Type.String({
                        description:
                          'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-multipart\nand /batch-presign-multipart-parts endpoints.',
                        examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
                      }),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            upload_type: Type.Union([
              Type.Literal('avatar'),
              Type.Literal('profile_background'),
              Type.Literal('card_background'),
              Type.Literal('custom_emoji'),
              Type.Literal('composer'),
            ]),
            file_name: Type.String({ examples: ['IMG_2021.jpeg'] }),
            file_size: Type.Integer({
              description: 'File size should be represented in bytes.',
              examples: [4096],
            }),
            metadata: Type.Optional(
              Type.Object(
                {
                  'sha1-checksum': Type.Optional(
                    Type.String({
                      description:
                        'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/batch-presign-multipart-parts.json',
    describeRoute({
      summary: 'Generates batches of presigned URLs for multipart parts',
      tags: ['Uploads'],
      operationId: 'batchPresignMultipartParts',
      description:
        'Multipart uploads are uploaded in chunks or parts to individual presigned\nURLs, similar to the one generated by /generate-presigned-put. The part\nnumbers provided must be between 1 and 10000, and a request can have at\nmost 100 part numbers. The total number of parts\nwill depend on the chunk size in bytes that you intend to use to upload\neach chunk. For example a 12MB file may have 2 5MB chunks and a final\n2MB chunk, for part numbers 1, 2, and 3.\n\nThis endpoint will return a presigned URL for each part number provided,\nwhich you can then use to send PUT requests for the binary chunk corresponding\nto that part. When the part is uploaded, the provider should return an\nETag for the part, and this should be stored along with the part number,\nbecause this is needed to complete the multipart upload.\n\nYou must have the correct permissions and CORS settings configured in your\nexternal provider. We support AWS S3 as the default. See:\n\nhttps://meta.discourse.org/t/-/210469#s3-multipart-direct-uploads-4.\n\nAn external file store must be set up and `enable_direct_s3_uploads` must\nbe set to true for this endpoint to function.\n\n',
      responses: {
        '200': {
          description: 'external upload initialized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      presigned_urls: Type.Object(
                        {},
                        {
                          description:
                            'The presigned URLs for each part number, which has\nthe part numbers as keys.',
                          examples: [
                            {
                              '1': 'https://discourse-martin-uploads-test.s3.us-east-2.amazonaws.com/temp/uploads/default/123abc/123abc.jpg?partNumber=1&uploadId=123456abcd&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=test&X-Amz-Date=20211222T012336Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=abc123',
                            },
                          ],
                        },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            part_numbers: Type.Array(Type.Any(), {
              maxItems: 100,
              description:
                'The part numbers to generate the presigned URLs for.\nEach part number must be between 1 and 10000. A request can have\nat most 100 part numbers.',
              examples: [[1, 2, 3]],
            }),
            unique_identifier: Type.String({
              description:
                'The unique identifier returned in the original /create-multipart\nrequest.',
              examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
            }),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/abort-multipart.json',
    describeRoute({
      summary: 'Abort multipart upload',
      tags: ['Uploads'],
      operationId: 'abortMultipart',
      description:
        'This endpoint aborts the multipart upload initiated with /create-multipart.\nThis should be used when cancelling the upload. It does not matter if parts\nwere already uploaded into the external storage provider.\n\nYou must have the correct permissions and CORS settings configured in your\nexternal provider. We support AWS S3 as the default. See:\n\nhttps://meta.discourse.org/t/-/210469#s3-multipart-direct-uploads-4.\n\nAn external file store must be set up and `enable_direct_s3_uploads` must\nbe set to true for this endpoint to function.\n\n',
      responses: {
        '200': {
          description: 'external upload initialized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { success: Type.String({ examples: ['OK'] }) },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            external_upload_identifier: Type.String({
              description:
                'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
              examples: [
                '84x83tmxy398t3y._Q_z8CoJYVr69bE6D7f8J6Oo0434QquLFoYdGVerWFx9X5HDEI_TP_95c34n853495x35345394.d.ghQ',
              ],
            }),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/complete-multipart.json',
    describeRoute({
      summary: 'Complete multipart upload',
      tags: ['Uploads'],
      operationId: 'completeMultipart',
      description:
        'Completes the multipart upload in the external store, and copies the\nfile from its temporary location to its final location in the store.\nAll of the parts must have been uploaded to the external storage provider.\nAn Upload record will be completed in most cases once the file is copied\nto its final location.\n\nYou must have the correct permissions and CORS settings configured in your\nexternal provider. We support AWS S3 as the default. See:\n\nhttps://meta.discourse.org/t/-/210469#s3-multipart-direct-uploads-4.\n\nAn external file store must be set up and `enable_direct_s3_uploads` must\nbe set to true for this endpoint to function.\n\n',
      responses: {
        '200': {
          description: 'external upload initialized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.Integer(),
                      url: Type.String(),
                      original_filename: Type.String(),
                      filesize: Type.Integer(),
                      width: Type.Integer(),
                      height: Type.Integer(),
                      thumbnail_width: Type.Integer(),
                      thumbnail_height: Type.Integer(),
                      extension: Type.String(),
                      short_url: Type.String(),
                      short_path: Type.String(),
                      retain_hours: Type.Union([Type.String(), Type.Null()]),
                      human_filesize: Type.String(),
                      dominant_color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      thumbnail: Type.Optional(
                        Type.Union([
                          Type.Object(
                            {
                              id: Type.Optional(Type.Integer()),
                              upload_id: Type.Optional(Type.Integer()),
                              url: Type.Optional(Type.String()),
                              extension: Type.Optional(Type.String()),
                              width: Type.Optional(Type.Integer()),
                              height: Type.Optional(Type.Integer()),
                              filesize: Type.Optional(Type.Integer()),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Null(),
                        ]),
                      ),
                      optimized_video: Type.Optional(
                        Type.Union([
                          Type.Object(
                            {
                              id: Type.Optional(Type.Integer()),
                              upload_id: Type.Optional(Type.Integer()),
                              url: Type.Optional(Type.String()),
                              extension: Type.Optional(Type.String()),
                              filesize: Type.Optional(Type.Integer()),
                              sha1: Type.Optional(Type.String()),
                              original_filename: Type.Optional(Type.String()),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Null(),
                        ]),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            unique_identifier: Type.String({
              description:
                'The unique identifier returned in the original /create-multipart\nrequest.',
              examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
            }),
            parts: Type.Array(Type.Any(), {
              description:
                'All of the part numbers and their corresponding ETags\nthat have been uploaded must be provided.',
              examples: [
                [
                  { part_number: 1, etag: '0c376dcfcc2606f4335bbc732de93344' },
                  { part_number: 2, etag: '09ert8cfcc2606f4335bbc732de91122' },
                ],
              ],
            }),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
