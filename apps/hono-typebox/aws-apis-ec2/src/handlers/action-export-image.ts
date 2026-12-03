import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TagSpecificationSchema, StringSchema } from '../components'

export const actionExportImageHandler = new Hono()
  .get(
    '/#Action=ExportImage',
    tbValidator(
      'query',
      Type.Object({
        ClientToken: Type.Optional(Type.String()),
        Description: Type.Optional(Type.String()),
        DiskImageFormat: Type.Union([
          Type.Literal('VMDK'),
          Type.Literal('RAW'),
          Type.Literal('VHD'),
        ]),
        DryRun: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        ImageId: Type.String(),
        S3ExportLocation: Type.Object(
          {
            S3Bucket: Type.Intersect([
              StringSchema,
              Type.Any({ description: 'The destination Amazon S3 bucket.' }),
            ]),
            S3Prefix: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({ description: 'The prefix (logical hierarchy) in the bucket.' }),
              ]),
            ),
          },
          { description: 'Describes the destination for an export image task.' },
        ),
        RoleName: Type.Optional(Type.String()),
        TagSpecification: Type.Optional(
          Type.Array(Type.Intersect([TagSpecificationSchema, Type.Any()])),
        ),
        Action: Type.Literal('ExportImage'),
        Version: Type.Literal('2016-11-15'),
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
    '/#Action=ExportImage',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('ExportImage'), Version: Type.Literal('2016-11-15') }),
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
