import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GoogleApiHttpBodySchema, StatusV1GetBuildInfoResponseSchema } from '../components'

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

export const apiHandler = new Hono()
  .get(
    '/api/v1/status/buildinfo',
    describeRoute({
      tags: ['status.v1.StatusService'],
      summary: 'GetBuildInfo',
      description: 'Retrieve build information about the binary',
      operationId: 'status.v1.StatusService.GetBuildInfo',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StatusV1GetBuildInfoResponseSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/status/config',
    describeRoute({
      tags: ['status.v1.StatusService'],
      summary: 'GetConfig',
      description: 'Retrieve the running config',
      operationId: 'status.v1.StatusService.GetConfig',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GoogleApiHttpBodySchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/status/config/default',
    describeRoute({
      tags: ['status.v1.StatusService'],
      summary: 'GetDefaultConfig',
      operationId: 'status.v1.StatusService.GetDefaultConfig',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GoogleApiHttpBodySchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/status/config/diff',
    describeRoute({
      tags: ['status.v1.StatusService'],
      summary: 'GetDiffConfig',
      description: 'Retrieve the diff config to the defaults',
      operationId: 'status.v1.StatusService.GetDiffConfig',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GoogleApiHttpBodySchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
