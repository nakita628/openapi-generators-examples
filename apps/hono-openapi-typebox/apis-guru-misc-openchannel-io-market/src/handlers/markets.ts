import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { MarketSchema } from '../components'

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

export const marketsHandler = new Hono().get(
  '/markets/this',
  describeRoute({
    responses: {
      '400': { description: 'Bad Request - Required parameters are missing, malformed or invalid' },
      default: {
        content: { '*/*': { schema: resolver(toStandardSchemaV1(MarketSchema)) } },
        description: 'OK',
      },
    },
    summary: 'Returns the current marketplace',
    tags: ['markets : This marketplace'],
  }),
  (c) => { throw new Error('Not implemented') },
)
