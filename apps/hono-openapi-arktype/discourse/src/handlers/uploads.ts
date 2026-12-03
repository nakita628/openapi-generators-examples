import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  'key?': type('string').describe(
                    'The path of the temporary file on the external storage\nservice.',
                  ),
                  'url?': type('string').describe(
                    'A presigned PUT URL which must be used to upload\nthe file binary blob to.',
                  ),
                  'signed_headers?': type({}).describe(
                    'A map of headers that must be sent with the PUT request.',
                  ),
                  'unique_identifier?': type('string').describe(
                    'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-external-upload\nendpoint to complete the direct upload.',
                  ),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      type({
        type: "'avatar' | 'profile_background' | 'card_background' | 'custom_emoji' | 'composer'",
        file_name: 'string',
        file_size: type('number.integer').describe('File size should be represented in bytes.'),
        'metadata?': type({
          'sha1-checksum?': type('string').describe(
            'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
          ),
          '+': 'reject',
        }),
        '+': 'reject',
      }),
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
                type({
                  id: 'number.integer',
                  url: 'string',
                  original_filename: 'string',
                  filesize: 'number.integer',
                  width: 'number.integer',
                  height: 'number.integer',
                  thumbnail_width: 'number.integer',
                  thumbnail_height: 'number.integer',
                  extension: 'string',
                  short_url: 'string',
                  short_path: 'string',
                  retain_hours: 'string | null',
                  human_filesize: 'string',
                  'dominant_color?': 'string | null',
                  'thumbnail?': type(
                    type({
                      'id?': 'number.integer',
                      'upload_id?': 'number.integer',
                      'url?': 'string',
                      'extension?': 'string',
                      'width?': 'number.integer',
                      'height?': 'number.integer',
                      'filesize?': 'number.integer',
                      '+': 'reject',
                    }),
                  ).or('null'),
                  'optimized_video?': type(
                    type({
                      'id?': 'number.integer',
                      'upload_id?': 'number.integer',
                      'url?': 'string',
                      'extension?': 'string',
                      'filesize?': 'number.integer',
                      'sha1?': 'string',
                      'original_filename?': 'string',
                      '+': 'reject',
                    }),
                  ).or('null'),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      type({
        unique_identifier: type('string').describe(
          'The unique identifier returned in the original /generate-presigned-put\nrequest.',
        ),
        'for_private_message?': type('string').describe(
          'Optionally set this to true if the upload is for a\nprivate message.',
        ),
        'for_site_setting?': type('string').describe(
          'Optionally set this to true if the upload is for a\nsite setting.',
        ),
        'pasted?': type('string').describe(
          'Optionally set this to true if the upload was pasted\ninto the upload area. This will convert PNG files to JPEG.',
        ),
        '+': 'reject',
      }),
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
                type({
                  key: type('string').describe(
                    'The path of the temporary file on the external storage\nservice.',
                  ),
                  external_upload_identifier: type('string').describe(
                    'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
                  ),
                  unique_identifier: type('string').describe(
                    'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-multipart\nand /batch-presign-multipart-parts endpoints.',
                  ),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      type({
        upload_type:
          "'avatar' | 'profile_background' | 'card_background' | 'custom_emoji' | 'composer'",
        file_name: 'string',
        file_size: type('number.integer').describe('File size should be represented in bytes.'),
        'metadata?': type({
          'sha1-checksum?': type('string').describe(
            'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
          ),
          '+': 'reject',
        }),
        '+': 'reject',
      }),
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
                type({
                  presigned_urls: type({}).describe(
                    'The presigned URLs for each part number, which has\nthe part numbers as keys.',
                  ),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      type({
        part_numbers: type('unknown[]')
          .and(type('unknown[] <= 100'))
          .describe(
            'The part numbers to generate the presigned URLs for.\nEach part number must be between 1 and 10000. A request can have\nat most 100 part numbers.',
          ),
        unique_identifier: type('string').describe(
          'The unique identifier returned in the original /create-multipart\nrequest.',
        ),
        '+': 'reject',
      }),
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
            'application/json': { schema: resolver(type({ success: 'string', '+': 'reject' })) },
          },
        },
      },
    }),
    validator(
      'json',
      type({
        external_upload_identifier: type('string').describe(
          'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
        ),
        '+': 'reject',
      }),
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
                type({
                  id: 'number.integer',
                  url: 'string',
                  original_filename: 'string',
                  filesize: 'number.integer',
                  width: 'number.integer',
                  height: 'number.integer',
                  thumbnail_width: 'number.integer',
                  thumbnail_height: 'number.integer',
                  extension: 'string',
                  short_url: 'string',
                  short_path: 'string',
                  retain_hours: 'string | null',
                  human_filesize: 'string',
                  'dominant_color?': 'string | null',
                  'thumbnail?': type(
                    type({
                      'id?': 'number.integer',
                      'upload_id?': 'number.integer',
                      'url?': 'string',
                      'extension?': 'string',
                      'width?': 'number.integer',
                      'height?': 'number.integer',
                      'filesize?': 'number.integer',
                      '+': 'reject',
                    }),
                  ).or('null'),
                  'optimized_video?': type(
                    type({
                      'id?': 'number.integer',
                      'upload_id?': 'number.integer',
                      'url?': 'string',
                      'extension?': 'string',
                      'filesize?': 'number.integer',
                      'sha1?': 'string',
                      'original_filename?': 'string',
                      '+': 'reject',
                    }),
                  ).or('null'),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      type({
        unique_identifier: type('string').describe(
          'The unique identifier returned in the original /create-multipart\nrequest.',
        ),
        parts: type('unknown[]').describe(
          'All of the part numbers and their corresponding ETags\nthat have been uploaded must be provided.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
