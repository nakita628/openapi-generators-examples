import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { WebConfigSchema, _500Response } from '../components'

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

export const configHandler = new Hono().get(
  '/config',
  describeRoute({
    summary: 'Get the web config',
    operationId: 'GetWebConfig',
    tags: ['Internal'],
    responses: {
      '200': {
        description: 'The current web config',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebConfigSchema)) } },
      },
      '500': _500Response,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
