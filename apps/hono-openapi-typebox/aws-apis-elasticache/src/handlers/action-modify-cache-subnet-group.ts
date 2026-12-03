import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CacheSubnetGroupNotFoundFaultSchema,
  StringSchema,
  CacheSubnetQuotaExceededFaultSchema,
  InvalidSubnetSchema,
  SubnetNotAllowedFaultSchema,
  ModifyCacheSubnetGroupResultSchema,
  SubnetInUseSchema,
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

export const actionModifyCacheSubnetGroupHandler = new Hono()
  .get(
    '/#Action=ModifyCacheSubnetGroup',
    describeRoute({
      operationId: 'GET_ModifyCacheSubnetGroup',
      description: 'Modifies an existing cache subnet group.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ModifyCacheSubnetGroupResultSchema)),
            },
          },
        },
        '480': {
          description: 'CacheSubnetGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CacheSubnetGroupNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'CacheSubnetQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CacheSubnetQuotaExceededFaultSchema)),
            },
          },
        },
        '482': {
          description: 'SubnetInUse',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(SubnetInUseSchema)) } },
        },
        '483': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSubnetSchema)) } },
        },
        '484': {
          description: 'SubnetNotAllowedFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SubnetNotAllowedFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          CacheSubnetGroupName: Type.String(),
          CacheSubnetGroupDescription: Type.Optional(Type.String()),
          SubnetIds: Type.Optional(Type.Array(Type.Intersect([StringSchema, Type.Any()]))),
          Action: Type.Literal('ModifyCacheSubnetGroup'),
          Version: Type.Literal('2015-02-02'),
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
    '/#Action=ModifyCacheSubnetGroup',
    describeRoute({
      operationId: 'POST_ModifyCacheSubnetGroup',
      description: 'Modifies an existing cache subnet group.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ModifyCacheSubnetGroupResultSchema)),
            },
          },
        },
        '480': {
          description: 'CacheSubnetGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CacheSubnetGroupNotFoundFaultSchema)),
            },
          },
        },
        '481': {
          description: 'CacheSubnetQuotaExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(CacheSubnetQuotaExceededFaultSchema)),
            },
          },
        },
        '482': {
          description: 'SubnetInUse',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(SubnetInUseSchema)) } },
        },
        '483': {
          description: 'InvalidSubnet',
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(InvalidSubnetSchema)) } },
        },
        '484': {
          description: 'SubnetNotAllowedFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SubnetNotAllowedFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('ModifyCacheSubnetGroup'),
          Version: Type.Literal('2015-02-02'),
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
