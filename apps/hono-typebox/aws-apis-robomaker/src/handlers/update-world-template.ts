import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { S3BucketSchema, S3KeySchema } from '../components'

export const updateWorldTemplateHandler = new Hono().post(
  '/updateWorldTemplate',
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
      template: Type.String({
        pattern: 'arn:.*',
        minLength: 1,
        maxLength: 1224,
        description: 'The Amazon Resource Name (arn) of the world template to update.',
      }),
      name: Type.Optional(
        Type.String({
          pattern: '.*',
          minLength: 0,
          maxLength: 255,
          description: 'The name of the template.',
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
