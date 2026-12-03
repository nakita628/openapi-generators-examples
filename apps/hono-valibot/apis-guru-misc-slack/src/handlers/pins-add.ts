import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const pinsAddHandler = new Hono().post(
  '/pins.add',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      channel: v.pipe(v.string(), v.description('Channel to pin the item in.')),
      timestamp: v.optional(v.pipe(v.string(), v.description('Timestamp of the message to pin.'))),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
