import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  StringSchema,
  ModifyFpgaImageAttributeResultSchema,
  LoadPermissionListRequestSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const actionModifyFpgaImageAttributeHandler = new Hono()
  .get(
    '/#Action=ModifyFpgaImageAttribute',
    describeRoute({
      operationId: 'GET_ModifyFpgaImageAttribute',
      description: 'Modifies the specified attribute of the specified Amazon FPGA Image (AFI).',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ModifyFpgaImageAttributeResultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyFpgaImageAttribute',
    describeRoute({
      operationId: 'POST_ModifyFpgaImageAttribute',
      description: 'Modifies the specified attribute of the specified Amazon FPGA Image (AFI).',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ModifyFpgaImageAttributeResultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('ModifyFpgaImageAttribute'),
          Version: Type.Literal('2016-11-15'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
