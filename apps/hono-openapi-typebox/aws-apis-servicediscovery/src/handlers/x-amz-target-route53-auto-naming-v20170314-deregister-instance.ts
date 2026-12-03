import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidInputSchema,
  DuplicateRequestSchema,
  ResourceInUseSchema,
  ServiceNotFoundSchema,
  DeregisterInstanceResponseSchema,
  DeregisterInstanceRequestSchema,
  InstanceNotFoundSchema,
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

export const xAmzTargetRoute53AutoNamingV20170314DeregisterInstanceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.DeregisterInstance',
  describeRoute({
    operationId: 'DeregisterInstance',
    description:
      'Deletes the Amazon Route 53 DNS records and health check, if any, that Cloud Map created for the specified instance.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeregisterInstanceResponseSchema)),
          },
        },
      },
      '480': {
        description: 'DuplicateRequest',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(DuplicateRequestSchema)) },
        },
      },
      '481': {
        description: 'InvalidInput',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputSchema)) },
        },
      },
      '482': {
        description: 'InstanceNotFound',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InstanceNotFoundSchema)) },
        },
      },
      '483': {
        description: 'ResourceInUse',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ResourceInUseSchema)) },
        },
      },
      '484': {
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
        'x-amz-target': Type.Literal('Route53AutoNaming_v20170314.DeregisterInstance'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(DeregisterInstanceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
