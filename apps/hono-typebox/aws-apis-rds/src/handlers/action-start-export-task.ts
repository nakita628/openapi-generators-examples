import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { StringSchema } from '../components'

export const actionStartExportTaskHandler = new Hono()
  .get(
    '/#Action=StartExportTask',
    tbValidator(
      'query',
      Type.Object({
        ExportTaskIdentifier: Type.String(),
        SourceArn: Type.String(),
        S3BucketName: Type.String(),
        IamRoleArn: Type.String(),
        KmsKeyId: Type.String(),
        S3Prefix: Type.Optional(Type.String()),
        ExportOnly: Type.Optional(Type.Array(StringSchema)),
        Action: Type.Literal('StartExportTask'),
        Version: Type.Literal('2014-10-31'),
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
    '/#Action=StartExportTask',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('StartExportTask'), Version: Type.Literal('2014-10-31') }),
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
