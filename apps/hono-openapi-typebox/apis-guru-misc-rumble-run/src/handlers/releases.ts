import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ComponentVersionSchema } from '../components'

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

export const releasesHandler = new Hono()
  .get(
    '/releases/agent/version',
    describeRoute({
      operationId: 'getLatestAgentVersion',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ComponentVersionSchema)) },
          },
          description: 'component version',
        },
      },
      summary: 'Returns latest agent version',
      tags: ['Public'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/releases/platform/version',
    describeRoute({
      operationId: 'getLatestPlatformVersion',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ComponentVersionSchema)) },
          },
          description: 'component version',
        },
      },
      summary: 'Returns latest platform version',
      tags: ['Public'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/releases/scanner/version',
    describeRoute({
      operationId: 'getLatestScannerVersion',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ComponentVersionSchema)) },
          },
          description: 'component version',
        },
      },
      summary: 'Returns latest scanner version',
      tags: ['Public'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
