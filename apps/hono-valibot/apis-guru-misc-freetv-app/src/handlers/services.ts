import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const servicesHandler = new Hono().get(
  '/services',
  sValidator(
    'query',
    v.object({
      mobile: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [1] }),
        v.transform((input) => Number(input)),
        v.literal(1),
      ),
      funcs: v.literal('getLatestNewsForChatGPT'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
