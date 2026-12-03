import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const smsHandler = new Hono().post(
  '/sms',
  sValidator(
    'query',
    z.object({
      'message-id': z.string(),
      delivered: z.union([z.literal(true), z.literal(false), z.literal(0), z.literal(1)]),
      timestamp: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
