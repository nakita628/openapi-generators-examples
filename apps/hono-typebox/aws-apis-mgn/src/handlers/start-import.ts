import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { S3BucketNameSchema, AccountIDSchema, S3KeySchema } from '../components'

export const startImportHandler = new Hono().post(
  '/StartImport',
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
      clientToken: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 64,
          description: 'Start import request client token.',
        }),
      ),
      s3BucketSource: Type.Object(
        {
          s3Bucket: Type.Optional(
            Type.Intersect([
              S3BucketNameSchema,
              Type.Any({ description: 'S3 bucket source s3 bucket.' }),
            ]),
          ),
          s3BucketOwner: Type.Optional(
            Type.Intersect([
              AccountIDSchema,
              Type.Any({ description: 'S3 bucket source s3 bucket owner.' }),
            ]),
          ),
          s3Key: Type.Optional(
            Type.Intersect([S3KeySchema, Type.Any({ description: 'S3 bucket source s3 key.' })]),
          ),
        },
        { description: 'S3 bucket source.' },
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
