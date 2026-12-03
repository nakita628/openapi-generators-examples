import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidInputSchema,
  NamespaceNotFoundSchema,
  ServiceNotFoundSchema,
  DiscoverInstancesResponseSchema,
  DiscoverInstancesRequestSchema,
  RequestLimitExceededSchema,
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

export const xAmzTargetRoute53AutoNamingV20170314DiscoverInstancesHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances',
  describeRoute({
    operationId: 'DiscoverInstances',
    description:
      'Discovers registered instances for a specified namespace and service. You can use <code>DiscoverInstances</code> to discover instances for any type of namespace. For public and private DNS namespaces, you can also use DNS queries to discover instances.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DiscoverInstancesResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ServiceNotFound',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceNotFoundSchema)) },
        },
      },
      '481': {
        description: 'NamespaceNotFound',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(NamespaceNotFoundSchema)) },
        },
      },
      '482': {
        description: 'InvalidInput',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputSchema)) },
        },
      },
      '483': {
        description: 'RequestLimitExceeded',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(RequestLimitExceededSchema)) },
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
        'x-amz-target': Type.Literal('Route53AutoNaming_v20170314.DiscoverInstances'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(DiscoverInstancesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
