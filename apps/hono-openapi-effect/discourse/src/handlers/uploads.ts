import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      key: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The path of the temporary file on the external storage\nservice.',
                          jsonSchemaExamples: ['temp/site/uploads/default/12345/67890.jpg'],
                        }),
                      ),
                      url: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'A presigned PUT URL which must be used to upload\nthe file binary blob to.',
                          jsonSchemaExamples: [
                            'https://file-uploads.s3.us-west-2.amazonaws.com/temp/site/uploads/default/123/456.jpg?x-amz-acl=private&x-amz-meta-sha1-checksum=sha1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AAAAus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20211221T011246Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=12345678',
                          ],
                        }),
                      ),
                      signed_headers: Schema.optionalKey(
                        Schema.Struct({}).annotate({
                          description: 'A map of headers that must be sent with the PUT request.',
                          jsonSchemaExamples: [
                            { 'x-amz-acl': 'private', 'x-amz-meta-sha1-checksum': 'sha1' },
                          ],
                        }),
                      ),
                      unique_identifier: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-external-upload\nendpoint to complete the direct upload.',
                          jsonSchemaExamples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['key', 'url', 'signed_headers', 'unique_identifier'].includes(key),
                      ),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            type: Schema.Literals([
              'avatar',
              'profile_background',
              'card_background',
              'custom_emoji',
              'composer',
            ]),
            file_name: Schema.String.annotate({ jsonSchemaExamples: ['IMG_2021.jpeg'] }),
            file_size: Schema.Number.check(Schema.isInt()).annotate({
              description: 'File size should be represented in bytes.',
              jsonSchemaExamples: [4096],
            }),
            metadata: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  'sha1-checksum': Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['sha1-checksum'].includes(key)),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['type', 'file_name', 'file_size', 'metadata'].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.Number.check(Schema.isInt()),
                      url: Schema.String,
                      original_filename: Schema.String,
                      filesize: Schema.Number.check(Schema.isInt()),
                      width: Schema.Number.check(Schema.isInt()),
                      height: Schema.Number.check(Schema.isInt()),
                      thumbnail_width: Schema.Number.check(Schema.isInt()),
                      thumbnail_height: Schema.Number.check(Schema.isInt()),
                      extension: Schema.String,
                      short_url: Schema.String,
                      short_path: Schema.String,
                      retain_hours: Schema.NullOr(Schema.String),
                      human_filesize: Schema.String,
                      dominant_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      thumbnail: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              url: Schema.optionalKey(Schema.String),
                              extension: Schema.optionalKey(Schema.String),
                              width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              filesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'id',
                                  'upload_id',
                                  'url',
                                  'extension',
                                  'width',
                                  'height',
                                  'filesize',
                                ].includes(key),
                              ),
                            ),
                          ),
                        ),
                      ),
                      optimized_video: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              url: Schema.optionalKey(Schema.String),
                              extension: Schema.optionalKey(Schema.String),
                              filesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              sha1: Schema.optionalKey(Schema.String),
                              original_filename: Schema.optionalKey(Schema.String),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'id',
                                  'upload_id',
                                  'url',
                                  'extension',
                                  'filesize',
                                  'sha1',
                                  'original_filename',
                                ].includes(key),
                              ),
                            ),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'id',
                          'url',
                          'original_filename',
                          'filesize',
                          'width',
                          'height',
                          'thumbnail_width',
                          'thumbnail_height',
                          'extension',
                          'short_url',
                          'short_path',
                          'retain_hours',
                          'human_filesize',
                          'dominant_color',
                          'thumbnail',
                          'optimized_video',
                        ].includes(key),
                      ),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            unique_identifier: Schema.String.annotate({
              description:
                'The unique identifier returned in the original /generate-presigned-put\nrequest.',
              jsonSchemaExamples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
            }),
            for_private_message: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optionally set this to true if the upload is for a\nprivate message.',
                jsonSchemaExamples: ['true'],
              }),
            ),
            for_site_setting: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optionally set this to true if the upload is for a\nsite setting.',
                jsonSchemaExamples: ['true'],
              }),
            ),
            pasted: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Optionally set this to true if the upload was pasted\ninto the upload area. This will convert PNG files to JPEG.',
                jsonSchemaExamples: ['true'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['unique_identifier', 'for_private_message', 'for_site_setting', 'pasted'].includes(
                key,
              ),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      key: Schema.String.annotate({
                        description:
                          'The path of the temporary file on the external storage\nservice.',
                        jsonSchemaExamples: ['temp/site/uploads/default/12345/67890.jpg'],
                      }),
                      external_upload_identifier: Schema.String.annotate({
                        description:
                          'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
                        jsonSchemaExamples: [
                          '84x83tmxy398t3y._Q_z8CoJYVr69bE6D7f8J6Oo0434QquLFoYdGVerWFx9X5HDEI_TP_95c34n853495x35345394.d.ghQ',
                        ],
                      }),
                      unique_identifier: Schema.String.annotate({
                        description:
                          'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-multipart\nand /batch-presign-multipart-parts endpoints.',
                        jsonSchemaExamples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
                      }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['key', 'external_upload_identifier', 'unique_identifier'].includes(key),
                      ),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            upload_type: Schema.Literals([
              'avatar',
              'profile_background',
              'card_background',
              'custom_emoji',
              'composer',
            ]),
            file_name: Schema.String.annotate({ jsonSchemaExamples: ['IMG_2021.jpeg'] }),
            file_size: Schema.Number.check(Schema.isInt()).annotate({
              description: 'File size should be represented in bytes.',
              jsonSchemaExamples: [4096],
            }),
            metadata: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  'sha1-checksum': Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['sha1-checksum'].includes(key)),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['upload_type', 'file_name', 'file_size', 'metadata'].includes(key),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      presigned_urls: Schema.Struct({}).annotate({
                        description:
                          'The presigned URLs for each part number, which has\nthe part numbers as keys.',
                        jsonSchemaExamples: [
                          {
                            '1': 'https://discourse-martin-uploads-test.s3.us-east-2.amazonaws.com/temp/uploads/default/123abc/123abc.jpg?partNumber=1&uploadId=123456abcd&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=test&X-Amz-Date=20211222T012336Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=abc123',
                          },
                        ],
                      }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['presigned_urls'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            part_numbers: Schema.Array(Schema.Unknown)
              .check(Schema.isMaxLength(100))
              .annotate({
                description:
                  'The part numbers to generate the presigned URLs for.\nEach part number must be between 1 and 10000. A request can have\nat most 100 part numbers.',
                jsonSchemaExamples: [[1, 2, 3]],
              }),
            unique_identifier: Schema.String.annotate({
              description:
                'The unique identifier returned in the original /create-multipart\nrequest.',
              jsonSchemaExamples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['part_numbers', 'unique_identifier'].includes(key)),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      success: Schema.String.annotate({ jsonSchemaExamples: ['OK'] }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['success'].includes(key)),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            external_upload_identifier: Schema.String.annotate({
              description:
                'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
              jsonSchemaExamples: [
                '84x83tmxy398t3y._Q_z8CoJYVr69bE6D7f8J6Oo0434QquLFoYdGVerWFx9X5HDEI_TP_95c34n853495x35345394.d.ghQ',
              ],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['external_upload_identifier'].includes(key)),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.Number.check(Schema.isInt()),
                      url: Schema.String,
                      original_filename: Schema.String,
                      filesize: Schema.Number.check(Schema.isInt()),
                      width: Schema.Number.check(Schema.isInt()),
                      height: Schema.Number.check(Schema.isInt()),
                      thumbnail_width: Schema.Number.check(Schema.isInt()),
                      thumbnail_height: Schema.Number.check(Schema.isInt()),
                      extension: Schema.String,
                      short_url: Schema.String,
                      short_path: Schema.String,
                      retain_hours: Schema.NullOr(Schema.String),
                      human_filesize: Schema.String,
                      dominant_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      thumbnail: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              url: Schema.optionalKey(Schema.String),
                              extension: Schema.optionalKey(Schema.String),
                              width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              filesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'id',
                                  'upload_id',
                                  'url',
                                  'extension',
                                  'width',
                                  'height',
                                  'filesize',
                                ].includes(key),
                              ),
                            ),
                          ),
                        ),
                      ),
                      optimized_video: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              url: Schema.optionalKey(Schema.String),
                              extension: Schema.optionalKey(Schema.String),
                              filesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              sha1: Schema.optionalKey(Schema.String),
                              original_filename: Schema.optionalKey(Schema.String),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'id',
                                  'upload_id',
                                  'url',
                                  'extension',
                                  'filesize',
                                  'sha1',
                                  'original_filename',
                                ].includes(key),
                              ),
                            ),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'id',
                          'url',
                          'original_filename',
                          'filesize',
                          'width',
                          'height',
                          'thumbnail_width',
                          'thumbnail_height',
                          'extension',
                          'short_url',
                          'short_path',
                          'retain_hours',
                          'human_filesize',
                          'dominant_color',
                          'thumbnail',
                          'optimized_video',
                        ].includes(key),
                      ),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            unique_identifier: Schema.String.annotate({
              description:
                'The unique identifier returned in the original /create-multipart\nrequest.',
              jsonSchemaExamples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
            }),
            parts: Schema.Array(Schema.Unknown).annotate({
              description:
                'All of the part numbers and their corresponding ETags\nthat have been uploaded must be provided.',
              jsonSchemaExamples: [
                [
                  { part_number: 1, etag: '0c376dcfcc2606f4335bbc732de93344' },
                  { part_number: 2, etag: '09ert8cfcc2606f4335bbc732de91122' },
                ],
              ],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['unique_identifier', 'parts'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
