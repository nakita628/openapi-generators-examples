import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidInputSchema,
  ServiceNotFoundSchema,
  InstanceNotFoundSchema,
  GetInstanceResponseSchema,
  GetInstanceRequestSchema,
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

export const xAmzTargetRoute53AutoNamingV20170314GetInstanceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.GetInstance',
  describeRoute({
    operationId: 'GetInstance',
    description: 'Gets information about a specified instance.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GetInstanceResponseSchema)) },
        },
      },
      '480': {
        description: 'InstanceNotFound',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InstanceNotFoundSchema)) },
        },
      },
      '481': {
        description: 'InvalidInput',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputSchema)) },
        },
      },
      '482': {
        description: 'ServiceNotFound',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceNotFoundSchema)) },
        },
      },
    },
  }),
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
        'x-amz-target': Type.Literal('Route53AutoNaming_v20170314.GetInstance'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(GetInstanceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
