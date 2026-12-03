import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { HealthCheckSchemaSchema } from '../components'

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

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    tags: ['Operational'],
    operationId: 'getHealth',
    summary: 'Get instance operational status',
    description:
      'This operation returns information about whether this Unleash instance is healthy and ready to serve requests or not. Typically used by your deployment orchestrator (e.g. Kubernetes, Docker Swarm, Mesos, et al.).',
    responses: {
      '200': {
        description: 'healthCheckSchema',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(HealthCheckSchemaSchema)) },
        },
      },
      '500': {
        description: 'healthCheckSchema',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(HealthCheckSchemaSchema)) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
