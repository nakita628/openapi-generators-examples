import { t, type UnwrapSchema } from 'elysia'

export const UploadsModel = {
  abortMultipartBody: t.Object(
    {
      external_upload_identifier: t.String({
        examples: [
          '84x83tmxy398t3y._Q_z8CoJYVr69bE6D7f8J6Oo0434QquLFoYdGVerWFx9X5HDEI_TP_95c34n853495x35345394.d.ghQ',
        ],
        description:
          'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
      }),
    },
    { additionalProperties: false },
  ),
  abortMultipartResponse200: t.Object(
    { success: t.String({ examples: ['OK'] }) },
    { additionalProperties: false },
  ),
  batchPresignMultipartPartsBody: t.Object(
    {
      part_numbers: t.Array(t.Unknown(), {
        examples: [[1, 2, 3]],
        description:
          'The part numbers to generate the presigned URLs for,\nmust be between 1 and 10000.',
      }),
      unique_identifier: t.String({
        examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
        description: 'The unique identifier returned in the original /create-multipart\nrequest.',
      }),
    },
    { additionalProperties: false },
  ),
  batchPresignMultipartPartsResponse200: t.Object(
    {
      presigned_urls: t.Object(
        {},
        {
          examples: [
            {
              '1': 'https://discourse-martin-uploads-test.s3.us-east-2.amazonaws.com/temp/uploads/default/123abc/123abc.jpg?partNumber=1&uploadId=123456abcd&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=test&X-Amz-Date=20211222T012336Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=abc123',
            },
          ],
          description:
            'The presigned URLs for each part number, which has\nthe part numbers as keys.',
        },
      ),
    },
    { additionalProperties: false },
  ),
  completeExternalUploadBody: t.Object(
    {
      for_private_message: t.Optional(
        t.String({
          examples: ['true'],
          description: 'Optionally set this to true if the upload is for a\nprivate message.',
        }),
      ),
      for_site_setting: t.Optional(
        t.String({
          examples: ['true'],
          description: 'Optionally set this to true if the upload is for a\nsite setting.',
        }),
      ),
      pasted: t.Optional(
        t.String({
          examples: ['true'],
          description:
            'Optionally set this to true if the upload was pasted\ninto the upload area. This will convert PNG files to JPEG.',
        }),
      ),
      unique_identifier: t.String({
        examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
        description:
          'The unique identifier returned in the original /generate-presigned-put\nrequest.',
      }),
    },
    { additionalProperties: false },
  ),
  completeExternalUploadResponse200: t.Object(
    {
      dominant_color: t.Optional(t.Union([t.String(), t.Null()])),
      extension: t.String(),
      filesize: t.Integer({ maximum: 9007199254740991 }),
      height: t.Integer({ maximum: 9007199254740991 }),
      human_filesize: t.String(),
      id: t.Integer({ maximum: 9007199254740991 }),
      original_filename: t.String(),
      retain_hours: t.Union([t.String(), t.Null()]),
      short_path: t.String(),
      short_url: t.String(),
      thumbnail_height: t.Integer({ maximum: 9007199254740991 }),
      thumbnail_width: t.Integer({ maximum: 9007199254740991 }),
      url: t.String(),
      width: t.Integer({ maximum: 9007199254740991 }),
    },
    { additionalProperties: false },
  ),
  completeMultipartBody: t.Object(
    {
      parts: t.Array(t.Unknown(), {
        examples: [
          [
            { etag: '0c376dcfcc2606f4335bbc732de93344', part_number: 1 },
            { etag: '09ert8cfcc2606f4335bbc732de91122', part_number: 2 },
          ],
        ],
        description:
          'All of the part numbers and their corresponding ETags\nthat have been uploaded must be provided.',
      }),
      unique_identifier: t.String({
        examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
        description: 'The unique identifier returned in the original /create-multipart\nrequest.',
      }),
    },
    { additionalProperties: false },
  ),
  completeMultipartResponse200: t.Object(
    {
      dominant_color: t.Optional(t.Union([t.String(), t.Null()])),
      extension: t.String(),
      filesize: t.Integer({ maximum: 9007199254740991 }),
      height: t.Integer({ maximum: 9007199254740991 }),
      human_filesize: t.String(),
      id: t.Integer({ maximum: 9007199254740991 }),
      original_filename: t.String(),
      retain_hours: t.Union([t.String(), t.Null()]),
      short_path: t.String(),
      short_url: t.String(),
      thumbnail_height: t.Integer({ maximum: 9007199254740991 }),
      thumbnail_width: t.Integer({ maximum: 9007199254740991 }),
      url: t.String(),
      width: t.Integer({ maximum: 9007199254740991 }),
    },
    { additionalProperties: false },
  ),
  createMultipartUploadBody: t.Object(
    {
      file_name: t.String({ examples: ['IMG_2021.jpeg'] }),
      file_size: t.Integer({
        maximum: 9007199254740991,
        examples: [4096],
        description: 'File size should be represented in bytes.',
      }),
      metadata: t.Optional(
        t.Object(
          {
            'sha1-checksum': t.Optional(
              t.String({
                description:
                  'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      upload_type: t.UnionEnum(
        ['avatar', 'profile_background', 'card_background', 'custom_emoji', 'composer'],
        { default: undefined },
      ),
    },
    { additionalProperties: false },
  ),
  createMultipartUploadResponse200: t.Object(
    {
      external_upload_identifier: t.String({
        examples: [
          '84x83tmxy398t3y._Q_z8CoJYVr69bE6D7f8J6Oo0434QquLFoYdGVerWFx9X5HDEI_TP_95c34n853495x35345394.d.ghQ',
        ],
        description:
          'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
      }),
      key: t.String({
        examples: ['temp/site/uploads/default/12345/67890.jpg'],
        description: 'The path of the temporary file on the external storage\nservice.',
      }),
      unique_identifier: t.String({
        examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
        description:
          'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-multipart\nand /batch-presign-multipart-parts endpoints.',
      }),
    },
    { additionalProperties: false },
  ),
  generatePresignedPutBody: t.Object(
    {
      file_name: t.String({ examples: ['IMG_2021.jpeg'] }),
      file_size: t.Integer({
        maximum: 9007199254740991,
        examples: [4096],
        description: 'File size should be represented in bytes.',
      }),
      metadata: t.Optional(
        t.Object(
          {
            'sha1-checksum': t.Optional(
              t.String({
                description:
                  'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      type: t.UnionEnum(
        ['avatar', 'profile_background', 'card_background', 'custom_emoji', 'composer'],
        { default: undefined },
      ),
    },
    { additionalProperties: false },
  ),
  generatePresignedPutResponse200: t.Object(
    {
      key: t.Optional(
        t.String({
          examples: ['temp/site/uploads/default/12345/67890.jpg'],
          description: 'The path of the temporary file on the external storage\nservice.',
        }),
      ),
      unique_identifier: t.Optional(
        t.String({
          examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
          description:
            'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-external-upload\nendpoint to complete the direct upload.',
        }),
      ),
      url: t.Optional(
        t.String({
          examples: [
            'https://file-uploads.s3.us-west-2.amazonaws.com/temp/site/uploads/default/123/456.jpg?x-amz-acl=private&x-amz-meta-sha1-checksum=sha1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AAAAus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20211221T011246Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=12345678',
          ],
          description: 'A presigned PUT URL which must be used to upload\nthe file binary blob to.',
        }),
      ),
    },
    { additionalProperties: false },
  ),
} as const

export type UploadsModel = {
  [k in keyof typeof UploadsModel]: UnwrapSchema<(typeof UploadsModel)[k]>
}
