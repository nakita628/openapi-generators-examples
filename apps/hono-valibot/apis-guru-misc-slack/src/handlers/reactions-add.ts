import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const reactionsAddHandler = new Hono().post(
  '/reactions.add',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      channel: v.pipe(
        v.string(),
        v.description('Channel where the message to add reaction to was posted.'),
      ),
      name: v.pipe(v.string(), v.description('Reaction (emoji) name.')),
      timestamp: v.pipe(v.string(), v.description('Timestamp of the message to add reaction to.')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
