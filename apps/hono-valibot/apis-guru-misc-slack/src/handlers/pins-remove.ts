import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const pinsRemoveHandler = new Hono().post(
  '/pins.remove',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      channel: v.pipe(v.string(), v.description('Channel where the item is pinned to.')),
      timestamp: v.optional(
        v.pipe(v.string(), v.description('Timestamp of the message to un-pin.')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
