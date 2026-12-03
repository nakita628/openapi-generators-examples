import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { StringSchema } from '../components'

export const actionEnableLoggingHandler = new Hono()
  .get(
    '/#Action=EnableLogging',
    tbValidator(
      'query',
      Type.Object({
        ClusterIdentifier: Type.String({ maxLength: 2147483647 }),
        BucketName: Type.Optional(Type.String({ maxLength: 2147483647 })),
        S3KeyPrefix: Type.Optional(Type.String({ maxLength: 2147483647 })),
        LogDestinationType: Type.Optional(
          Type.Union([Type.Literal('s3'), Type.Literal('cloudwatch')]),
        ),
        LogExports: Type.Optional(Type.Array(StringSchema)),
        Action: Type.Literal('EnableLogging'),
        Version: Type.Literal('2012-12-01'),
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
    '/#Action=EnableLogging',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('EnableLogging'), Version: Type.Literal('2012-12-01') }),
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
