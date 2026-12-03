import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  TagSchema,
  S3BucketSchema,
  S3KeySchema,
  ConfigurationOptionSettingSchema,
} from '../components'

export const actionCreatePlatformVersionHandler = new Hono()
  .get(
    '/#Action=CreatePlatformVersion',
    tbValidator(
      'query',
      Type.Object({
        PlatformName: Type.String(),
        PlatformVersion: Type.String(),
        PlatformDefinitionBundle: Type.Object(
          {
            S3Bucket: Type.Optional(
              Type.Intersect([
                S3BucketSchema,
                Type.Any({ description: 'The Amazon S3 bucket where the data is located.' }),
              ]),
            ),
            S3Key: Type.Optional(
              Type.Intersect([
                S3KeySchema,
                Type.Any({ description: 'The Amazon S3 key where the data is located.' }),
              ]),
            ),
          },
          { description: 'The bucket and key of an item stored in Amazon S3.' },
        ),
        EnvironmentName: Type.Optional(Type.String({ minLength: 4, maxLength: 40 })),
        OptionSettings: Type.Optional(Type.Array(ConfigurationOptionSettingSchema)),
        Tags: Type.Optional(Type.Array(TagSchema)),
        Action: Type.Literal('CreatePlatformVersion'),
        Version: Type.Literal('2010-12-01'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreatePlatformVersion',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreatePlatformVersion'),
        Version: Type.Literal('2010-12-01'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
