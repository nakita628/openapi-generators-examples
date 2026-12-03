import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidInputSchema,
  ServiceNotFoundSchema,
  InstanceNotFoundSchema,
  UpdateInstanceCustomHealthStatusRequestSchema,
  CustomHealthNotFoundSchema,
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

export const xAmzTargetRoute53AutoNamingV20170314UpdateInstanceCustomHealthStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus',
    describeRoute({
      operationId: 'UpdateInstanceCustomHealthStatus',
      description:
        '<p>Submits a request to change the health status of a custom health check to healthy or unhealthy.</p> <p>You can use <code>UpdateInstanceCustomHealthStatus</code> to change the status only for custom health checks, which you define using <code>HealthCheckCustomConfig</code> when you create a service. You can\'t use it to change the status for Route 53 health checks, which you define using <code>HealthCheckConfig</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_HealthCheckCustomConfig.html">HealthCheckCustomConfig</a>.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InstanceNotFound',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InstanceNotFoundSchema)) },
          },
        },
        '481': {
          description: 'ServiceNotFound',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceNotFoundSchema)) },
          },
        },
        '482': {
          description: 'CustomHealthNotFound',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CustomHealthNotFoundSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidInput',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputSchema)) },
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
          'x-amz-target': Type.Literal(
            'Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus',
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateInstanceCustomHealthStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
