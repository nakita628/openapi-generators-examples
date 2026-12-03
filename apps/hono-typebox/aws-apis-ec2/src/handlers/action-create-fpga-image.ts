import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TagSpecificationSchema, StringSchema } from '../components'

export const actionCreateFpgaImageHandler = new Hono()
  .get(
    '/#Action=CreateFpgaImage',
    tbValidator(
      'query',
      Type.Object({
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
        InputStorageLocation: Type.Object(
          {
            Bucket: Type.Optional(
              Type.Intersect([
                StringSchema,
                Type.Any({ description: 'The name of the S3 bucket.' }),
              ]),
            ),
            Key: Type.Optional(
              Type.Intersect([StringSchema, Type.Any({ description: 'The key.' })]),
            ),
          },
          { description: 'Describes a storage location in Amazon S3.' },
        ),
        LogsStorageLocation: Type.Optional(
          Type.Object(
            {
              Bucket: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({ description: 'The name of the S3 bucket.' }),
                ]),
              ),
              Key: Type.Optional(
                Type.Intersect([StringSchema, Type.Any({ description: 'The key.' })]),
              ),
            },
            { description: 'Describes a storage location in Amazon S3.' },
          ),
        ),
        Description: Type.Optional(Type.String()),
        Name: Type.Optional(Type.String()),
        ClientToken: Type.Optional(Type.String()),
        TagSpecification: Type.Optional(
          Type.Array(Type.Intersect([TagSpecificationSchema, Type.Any()])),
        ),
        Action: Type.Literal('CreateFpgaImage'),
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
    '/#Action=CreateFpgaImage',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('CreateFpgaImage'), Version: Type.Literal('2016-11-15') }),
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
