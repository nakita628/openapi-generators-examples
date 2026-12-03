import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const uploadsHandler = new Hono()
  .post(
    '/uploads/generate-presigned-put.json',
    sValidator(
      'json',
      z.strictObject({
        type: z.enum([
          'avatar',
          'profile_background',
          'card_background',
          'custom_emoji',
          'composer',
        ]),
        file_name: z.string().meta({ examples: ['IMG_2021.jpeg'] }),
        file_size: z
          .int()
          .meta({ description: 'File size should be represented in bytes.', examples: [4096] }),
        metadata: z
          .strictObject({
            'sha1-checksum': z
              .string()
              .meta({
                description:
                  'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/complete-external-upload.json',
    sValidator(
      'json',
      z.strictObject({
        unique_identifier: z
          .string()
          .meta({
            description:
              'The unique identifier returned in the original /generate-presigned-put\nrequest.',
            examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
          }),
        for_private_message: z
          .string()
          .meta({
            description: 'Optionally set this to true if the upload is for a\nprivate message.',
            examples: ['true'],
          })
          .exactOptional(),
        for_site_setting: z
          .string()
          .meta({
            description: 'Optionally set this to true if the upload is for a\nsite setting.',
            examples: ['true'],
          })
          .exactOptional(),
        pasted: z
          .string()
          .meta({
            description:
              'Optionally set this to true if the upload was pasted\ninto the upload area. This will convert PNG files to JPEG.',
            examples: ['true'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/create-multipart.json',
    sValidator(
      'json',
      z.strictObject({
        upload_type: z.enum([
          'avatar',
          'profile_background',
          'card_background',
          'custom_emoji',
          'composer',
        ]),
        file_name: z.string().meta({ examples: ['IMG_2021.jpeg'] }),
        file_size: z
          .int()
          .meta({ description: 'File size should be represented in bytes.', examples: [4096] }),
        metadata: z
          .strictObject({
            'sha1-checksum': z
              .string()
              .meta({
                description:
                  'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/batch-presign-multipart-parts.json',
    sValidator(
      'json',
      z.strictObject({
        part_numbers: z
          .array(z.any())
          .max(100)
          .meta({
            description:
              'The part numbers to generate the presigned URLs for.\nEach part number must be between 1 and 10000. A request can have\nat most 100 part numbers.',
            examples: [[1, 2, 3]],
          }),
        unique_identifier: z
          .string()
          .meta({
            description:
              'The unique identifier returned in the original /create-multipart\nrequest.',
            examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/abort-multipart.json',
    sValidator(
      'json',
      z.strictObject({
        external_upload_identifier: z
          .string()
          .meta({
            description:
              'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
            examples: [
              '84x83tmxy398t3y._Q_z8CoJYVr69bE6D7f8J6Oo0434QquLFoYdGVerWFx9X5HDEI_TP_95c34n853495x35345394.d.ghQ',
            ],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/complete-multipart.json',
    sValidator(
      'json',
      z.strictObject({
        unique_identifier: z
          .string()
          .meta({
            description:
              'The unique identifier returned in the original /create-multipart\nrequest.',
            examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
          }),
        parts: z.array(z.any()).meta({
          description:
            'All of the part numbers and their corresponding ETags\nthat have been uploaded must be provided.',
          examples: [
            [
              { part_number: 1, etag: '0c376dcfcc2606f4335bbc732de93344' },
              { part_number: 2, etag: '09ert8cfcc2606f4335bbc732de91122' },
            ],
          ],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
