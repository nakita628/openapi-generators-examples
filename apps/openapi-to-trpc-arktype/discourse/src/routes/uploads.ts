import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const uploadsRouter = t.router({
  postUploadsGeneratePresignedPutJson: t.procedure
    .input(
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
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsCompleteExternalUploadJson: t.procedure
    .input(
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
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsCreateMultipartJson: t.procedure
    .input(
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
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsBatchPresignMultipartPartsJson: t.procedure
    .input(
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
    )
    .output(
      type({
        presigned_urls: type({}).describe(
          'The presigned URLs for each part number, which has\nthe part numbers as keys.',
        ),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsAbortMultipartJson: t.procedure
    .input(
      type({
        external_upload_identifier: type('string').describe(
          'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
        ),
        '+': 'reject',
      }),
    )
    .output(type({ success: 'string', '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsCompleteMultipartJson: t.procedure
    .input(
      type({
        unique_identifier: type('string').describe(
          'The unique identifier returned in the original /create-multipart\nrequest.',
        ),
        parts: type('unknown[]').describe(
          'All of the part numbers and their corresponding ETags\nthat have been uploaded must be provided.',
        ),
        '+': 'reject',
      }),
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
