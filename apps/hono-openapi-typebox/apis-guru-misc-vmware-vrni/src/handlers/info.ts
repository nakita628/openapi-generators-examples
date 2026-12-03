import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { VersionResponseSchema } from '../components'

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

export const infoHandler = new Hono().get(
  '/info/version',
  describeRoute({
    description: 'Show version info',
    operationId: 'getVersion',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(VersionResponseSchema)) },
        },
        description: 'OK',
      },
      '401': { description: 'Unauthorized' },
    },
    security: [{ ApiKeyAuth: [] }],
    summary: 'Show version info',
    tags: ['Info'],
  }),
  (c) => { throw new Error('Not implemented') },
)
