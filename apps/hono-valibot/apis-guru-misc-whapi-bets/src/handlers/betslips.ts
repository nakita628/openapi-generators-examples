import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BetSlipRequestSchema } from '../components'

export const betslipsHandler = new Hono().post(
  '/betslips',
  sValidator('query', v.partial(v.object({ expanded: v.string() }))),
  sValidator(
    'header',
    v.object({
      apikey: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
      apisecret: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
    }),
  ),
  sValidator('json', BetSlipRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
