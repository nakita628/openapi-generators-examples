import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const uploadsHandler = new Hono()
  .post(
    '/uploads/generate-presigned-put.json',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
