import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OtoroshiHealthSchema } from '../components'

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
    deprecated: false,
    description: 'Import the full state of Otoroshi as a file',
    operationId: 'health',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(OtoroshiHealthSchema)) },
        },
        description: 'Successful operation',
      },
      '400': {
        description: 'Bad resource format. Take another look to the swagger, or open an issue :)',
      },
      '404': { description: 'Resource not found or does not exist' },
    },
    summary: 'Return current Otoroshi health',
    tags: ['health'],
  }),
  (c) => { throw new Error('Not implemented') },
)
