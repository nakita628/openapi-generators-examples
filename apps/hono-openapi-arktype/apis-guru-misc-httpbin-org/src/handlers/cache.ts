import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const cacheHandler = new Hono()
  .get(
    '/cache',
    describeRoute({
      responses: { '200': { description: 'Cached response' }, '304': { description: 'Modified' } },
      summary:
        'Returns a 304 if an If-Modified-Since header or If-None-Match is present. Returns the same as a GET otherwise.',
      tags: ['Response inspection'],
    }),
    validator('header', type({ 'if-modified-since?': 'string', 'if-none-match?': 'string' })),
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
      type({
        value: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
