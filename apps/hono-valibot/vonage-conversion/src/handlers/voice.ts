import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const voiceHandler = new Hono().post(
  '/voice',
  sValidator(
    'query',
    v.object({
      'message-id': v.string(),
      delivered: v.union([v.literal(true), v.literal(false), v.literal(0), v.literal(1)]),
      timestamp: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
