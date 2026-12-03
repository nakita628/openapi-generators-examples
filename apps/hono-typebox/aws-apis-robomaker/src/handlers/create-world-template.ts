import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagValueSchema, S3BucketSchema, S3KeySchema } from '../components'

export const createWorldTemplateHandler = new Hono().post(
  '/createWorldTemplate',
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
      name: Type.Optional(
        Type.String({
          pattern: '.*',
          minLength: 0,
          maxLength: 255,
          description: 'The name of the world template.',
        }),
      ),
      templateBody: Type.Optional(
        Type.String({
          pattern: '[\\S\\s]+',
          minLength: 1,
          maxLength: 262144,
          description: 'The world template body.',
        }),
      ),
      templateLocation: Type.Optional(
        Type.Object(
          {
            s3Bucket: Type.Optional(
              Type.Intersect([
                S3BucketSchema,
                Type.Any({ description: 'The Amazon S3 bucket name.' }),
              ]),
            ),
            s3Key: Type.Optional(
              Type.Intersect([
                S3KeySchema,
                Type.Any({ description: 'The list of S3 keys identifying the data source files.' }),
              ]),
            ),
          },
          { description: 'Information about a template location.' },
        ),
      ),
      tags: Type.Optional(
        Type.Record(Type.String(), TagValueSchema, {
          minProperties: 0,
          maxProperties: 50,
          description:
            'A map that contains tag keys and tag values that are attached to the world template.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
