import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const startExportHandler = new Hono().post(
  '/StartExport',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      s3Bucket: Type.String({
        pattern: '^[a-zA-Z0-9.\\-_]{1,255}$',
        description: 'Start export request s3 bucket.',
      }),
      s3BucketOwner: Type.Optional(
        Type.String({
          pattern: '[0-9]{12,}',
          minLength: 12,
          maxLength: 12,
          description: 'Start export request s3 bucket owner.',
        }),
      ),
      s3Key: Type.String({
        pattern: '^[^\\x00]{1,1020}\\.csv$',
        description: 'Start export request s3key.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
