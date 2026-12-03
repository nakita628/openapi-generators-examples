import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const rangeHandler = new Hono().get(
  '/range/:numbytes',
  describeRoute({
    responses: { '200': { description: 'Bytes.' } },
    summary: 'Streams n random bytes generated with given seed, at given chunk size per packet.',
    tags: ['Dynamic data'],
  }),
  validator(
    'param',
    type({
      numbytes: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
