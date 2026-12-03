import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  HealthControllerCheck200ResponseSchema,
  HealthControllerCheck503ResponseSchema,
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

export const healthHandler = new Hono()
  .get(
    '/health',
    describeRoute({
      operationId: 'HealthController_live',
      responses: { '200': { description: '' } },
      tags: ['Health'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/ready',
    describeRoute({
      operationId: 'HealthController_check',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HealthControllerCheck200ResponseSchema)),
            },
          },
          description: 'The Health Check is successful',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(HealthControllerCheck503ResponseSchema)),
            },
          },
          description: 'The Health Check is not successful',
        },
      },
      security: [{ bearer: [] }],
      tags: ['Health'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
