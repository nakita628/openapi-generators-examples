import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PurgeSchema } from '../components'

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

export const purgeHandler = new Hono().post(
  '/purge',
  describeRoute({
    operationId: 'purgeCache',
    summary: 'Purge cached content',
    description: "Purges cached content from Netlify's CDN. Supports purging by Cache-Tag.",
    tags: ['purge'],
    responses: {
      '202': {
        description:
          'Accepted. The purge is queued and propagates across the CDN asynchronously. The response has no body and there is no status resource to poll for completion.',
      },
      '400': { description: 'Invalid request parameters' },
      '404': { description: 'Site not found' },
    },
  }),
  validator('json', toStandardSchemaV1(PurgeSchema)),
  (c) => { throw new Error('Not implemented') },
)
