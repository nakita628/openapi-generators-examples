import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const uploadsHandler = new Hono()
  .post(
    '/uploads/generate-presigned-put.json',
    sValidator(
      'json',
      v.strictObject({
        type: v.picklist([
          'avatar',
          'profile_background',
          'card_background',
          'custom_emoji',
          'composer',
        ]),
        file_name: v.pipe(v.string(), v.metadata({ examples: ['IMG_2021.jpeg'] })),
        file_size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('File size should be represented in bytes.'),
          v.metadata({ examples: [4096] }),
        ),
        metadata: v.optional(
          v.partial(
            v.strictObject({
              'sha1-checksum': v.pipe(
                v.string(),
                v.description(
                  'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
                ),
              ),
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/complete-external-upload.json',
    sValidator(
      'json',
      v.strictObject({
        unique_identifier: v.pipe(
          v.string(),
          v.description(
            'The unique identifier returned in the original /generate-presigned-put\nrequest.',
          ),
          v.metadata({ examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'] }),
        ),
        for_private_message: v.optional(
          v.pipe(
            v.string(),
            v.description('Optionally set this to true if the upload is for a\nprivate message.'),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        for_site_setting: v.optional(
          v.pipe(
            v.string(),
            v.description('Optionally set this to true if the upload is for a\nsite setting.'),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        pasted: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optionally set this to true if the upload was pasted\ninto the upload area. This will convert PNG files to JPEG.',
            ),
            v.metadata({ examples: ['true'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/create-multipart.json',
    sValidator(
      'json',
      v.strictObject({
        upload_type: v.picklist([
          'avatar',
          'profile_background',
          'card_background',
          'custom_emoji',
          'composer',
        ]),
        file_name: v.pipe(v.string(), v.metadata({ examples: ['IMG_2021.jpeg'] })),
        file_size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('File size should be represented in bytes.'),
          v.metadata({ examples: [4096] }),
        ),
        metadata: v.optional(
          v.partial(
            v.strictObject({
              'sha1-checksum': v.pipe(
                v.string(),
                v.description(
                  'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
                ),
              ),
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/batch-presign-multipart-parts.json',
    sValidator(
      'json',
      v.strictObject({
        part_numbers: v.pipe(
          v.pipe(v.array(v.any()), v.maxLength(100)),
          v.description(
            'The part numbers to generate the presigned URLs for.\nEach part number must be between 1 and 10000. A request can have\nat most 100 part numbers.',
          ),
          v.metadata({ examples: [[1, 2, 3]] }),
        ),
        unique_identifier: v.pipe(
          v.string(),
          v.description(
            'The unique identifier returned in the original /create-multipart\nrequest.',
          ),
          v.metadata({ examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/abort-multipart.json',
    sValidator(
      'json',
      v.strictObject({
        external_upload_identifier: v.pipe(
          v.string(),
          v.description(
            'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
          ),
          v.metadata({
            examples: [
              '84x83tmxy398t3y._Q_z8CoJYVr69bE6D7f8J6Oo0434QquLFoYdGVerWFx9X5HDEI_TP_95c34n853495x35345394.d.ghQ',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/complete-multipart.json',
    sValidator(
      'json',
      v.strictObject({
        unique_identifier: v.pipe(
          v.string(),
          v.description(
            'The unique identifier returned in the original /create-multipart\nrequest.',
          ),
          v.metadata({ examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'] }),
        ),
        parts: v.pipe(
          v.array(v.any()),
          v.description(
            'All of the part numbers and their corresponding ETags\nthat have been uploaded must be provided.',
          ),
          v.metadata({
            examples: [
              [
                { part_number: 1, etag: '0c376dcfcc2606f4335bbc732de93344' },
                { part_number: 2, etag: '09ert8cfcc2606f4335bbc732de91122' },
              ],
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
