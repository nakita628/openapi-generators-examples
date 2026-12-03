import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const voiceHandler = new Hono().post(
  '/voice',
  describeRoute({
    operationId: 'Voice',
    responses: {
      '200': { content: { 'text/plain': { schema: resolver(type('string')) } }, description: 'OK' },
    },
    tags: ['voice'],
  }),
  validator(
    'query',
    type({
      to: 'string',
      text: type('string').narrow(
        (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
      ),
      'xml?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'from?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
