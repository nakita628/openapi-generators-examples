import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const bytesHandler = new Hono().get(
  '/bytes/:n',
  describeRoute({
    responses: { '200': { description: 'Bytes.' } },
    summary: 'Returns n random bytes generated with given seed',
    tags: ['Dynamic data'],
  }),
  validator(
    'param',
    type({
      n: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
