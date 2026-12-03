import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
      z.object({
        'if-modified-since': z.string().exactOptional(),
        'if-none-match': z.string().exactOptional(),
      }),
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
      z.object({
        value: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
