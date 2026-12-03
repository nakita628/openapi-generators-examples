import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CacheInvalidationRequestSchemaSchema, _400Response, _500Response } from '../components'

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

export const cachekeyHandler = new Hono().post(
  '/cachekey/invalidate',
  describeRoute({
    description:
      'Takes a list of datasources, finds the associated cache records and invalidates them and removes the database records',
    responses: {
      '201': { description: 'cache was successfully invalidated' },
      '400': _400Response,
      '500': _500Response,
    },
    security: [{ jwt: [] }],
    tags: ['CacheRestApi'],
  }),
  validator('json', toStandardSchemaV1(CacheInvalidationRequestSchemaSchema)),
  (c) => { throw new Error('Not implemented') },
)
