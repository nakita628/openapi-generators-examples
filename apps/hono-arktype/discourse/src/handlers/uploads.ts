import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const uploadsHandler = new Hono()
  .post(
    '/uploads/generate-presigned-put.json',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
