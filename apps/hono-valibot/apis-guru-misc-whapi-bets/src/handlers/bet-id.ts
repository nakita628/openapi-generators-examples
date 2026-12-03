import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const betIdHandler = new Hono().put(
  '/:betId/cashin',
  sValidator('param', v.object({ betId: v.string() })),
  sValidator(
    'query',
    v.object({
      cashInValue: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      cashinBetDelayId: v.string(),
    }),
  ),
  sValidator(
    'header',
    v.object({
      apikey: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
      apisecret: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
      apiticket: v.pipe(v.string(), v.regex(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
