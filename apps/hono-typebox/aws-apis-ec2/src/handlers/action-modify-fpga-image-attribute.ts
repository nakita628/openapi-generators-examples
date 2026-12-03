import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { StringSchema, LoadPermissionListRequestSchema } from '../components'

export const actionModifyFpgaImageAttributeHandler = new Hono()
  .get(
    '/#Action=ModifyFpgaImageAttribute',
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
        FpgaImageId: Type.String(),
        Attribute: Type.Optional(
          Type.Union([
            Type.Literal('description'),
            Type.Literal('name'),
            Type.Literal('loadPermission'),
            Type.Literal('productCodes'),
          ]),
        ),
        OperationType: Type.Optional(Type.Union([Type.Literal('add'), Type.Literal('remove')])),
        UserId: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
        UserGroup: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
        ProductCode: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
        LoadPermission: Type.Optional(
          Type.Object(
            {
              Add: Type.Optional(
                Type.Intersect([
                  LoadPermissionListRequestSchema,
                  Type.Any({ description: 'The load permissions to add.' }),
                ]),
              ),
              Remove: Type.Optional(
                Type.Intersect([
                  LoadPermissionListRequestSchema,
                  Type.Any({ description: 'The load permissions to remove.' }),
                ]),
              ),
            },
            {
              description:
                'Describes modifications to the load permissions of an Amazon FPGA image (AFI).',
            },
          ),
        ),
        Description: Type.Optional(Type.String()),
        Name: Type.Optional(Type.String()),
        Action: Type.Literal('ModifyFpgaImageAttribute'),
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
    '/#Action=ModifyFpgaImageAttribute',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('ModifyFpgaImageAttribute'),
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
