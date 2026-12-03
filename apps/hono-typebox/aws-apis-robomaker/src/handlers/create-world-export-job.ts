import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ArnSchema, TagValueSchema, S3BucketSchema, S3KeySchema } from '../components'

export const createWorldExportJobHandler = new Hono().post(
  '/createWorldExportJob',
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
      clientRequestToken: Type.Optional(
        Type.String({
          pattern: '[a-zA-Z0-9_\\-=]*',
          minLength: 1,
          maxLength: 64,
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ),
      worlds: Type.Array(ArnSchema, {
        minItems: 1,
        maxItems: 100,
        description: 'A list of Amazon Resource Names (arns) that correspond to worlds to export.',
      }),
      outputLocation: Type.Object(
        {
          s3Bucket: Type.Optional(
            Type.Intersect([
              S3BucketSchema,
              Type.Any({ description: 'The S3 bucket for output.' }),
            ]),
          ),
          s3Prefix: Type.Optional(
            Type.Intersect([
              S3KeySchema,
              Type.Any({
                description:
                  'The S3 folder in the <code>s3Bucket</code> where output files will be placed.',
              }),
            ]),
          ),
        },
        { description: 'The output location.' },
      ),
      iamRole: Type.String({
        pattern: 'arn:aws:iam::\\w+:role/.*',
        minLength: 1,
        maxLength: 255,
        description:
          'The IAM role that the world export process uses to access the Amazon S3 bucket and put the export.',
      }),
      tags: Type.Optional(
        Type.Record(Type.String(), TagValueSchema, {
          minProperties: 0,
          maxProperties: 50,
          description:
            'A map that contains tag keys and tag values that are attached to the world export job.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
