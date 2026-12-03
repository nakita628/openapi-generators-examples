import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const cacheHandler = new Hono()
  .get(
    '/cache',
    describeRoute({
      responses: { '200': { description: 'Cached response' }, '304': { description: 'Modified' } },
      summary:
        'Returns a 304 if an If-Modified-Since header or If-None-Match is present. Returns the same as a GET otherwise.',
      tags: ['Response inspection'],
    }),
    validator(
      'header',
      v.partial(v.object({ 'if-modified-since': v.string(), 'if-none-match': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cache/:value',
    describeRoute({
      responses: { '200': { description: 'Cache control set' } },
      summary: 'Sets a Cache-Control header for n seconds.',
      tags: ['Response inspection'],
    }),
    validator(
      'param',
      v.object({
        value: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
