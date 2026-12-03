import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const betIdHandler = new Hono().put(
  '/:betId/cashin',
  sValidator('param', type({ betId: 'string' })),
  sValidator(
    'query',
    type({
      cashInValue: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      cashinBetDelayId: 'string',
    }),
  ),
  sValidator(
    'header',
    type({
      apikey: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
      apisecret: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
      apiticket: type('string').and(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
