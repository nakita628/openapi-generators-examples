import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const servicesHandler = new Hono().get(
  '/services',
  sValidator(
    'query',
    z.object({
      mobile: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.literal(1),
      ),
      funcs: z.literal('getLatestNewsForChatGPT'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
