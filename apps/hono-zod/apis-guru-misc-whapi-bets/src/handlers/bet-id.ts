import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const betIdHandler = new Hono().put(
  '/:betId/cashin',
  sValidator('param', z.object({ betId: z.string() })),
  sValidator(
    'query',
    z.object({
      cashInValue: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      cashinBetDelayId: z.string(),
    }),
  ),
  sValidator(
    'header',
    z.object({
      apikey: z.string().regex(/^[a-zA-Z0-9]{19,50}$/),
      apisecret: z.string().regex(/^[a-zA-Z0-9]{19,50}$/),
      apiticket: z.string().regex(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
