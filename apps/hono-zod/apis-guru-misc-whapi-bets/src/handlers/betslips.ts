import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BetSlipRequestSchema } from '../components'

export const betslipsHandler = new Hono().post(
  '/betslips',
  sValidator('query', z.object({ expanded: z.string().exactOptional() })),
  sValidator(
    'header',
    z.object({
      apikey: z.string().regex(/^[a-zA-Z0-9]{19,50}$/),
      apisecret: z.string().regex(/^[a-zA-Z0-9]{19,50}$/),
    }),
  ),
  sValidator('json', BetSlipRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
