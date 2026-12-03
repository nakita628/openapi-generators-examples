import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const uploadsHandler = new Hono()
  .post(
    '/uploads/generate-presigned-put.json',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/complete-external-upload.json',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/create-multipart.json',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/batch-presign-multipart-parts.json',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/abort-multipart.json',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/uploads/complete-multipart.json',
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
