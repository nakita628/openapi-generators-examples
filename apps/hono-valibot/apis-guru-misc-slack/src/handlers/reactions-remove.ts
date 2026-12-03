import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const reactionsRemoveHandler = new Hono().post(
  '/reactions.remove',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      channel: v.optional(
        v.pipe(
          v.string(),
          v.description('Channel where the message to remove reaction from was posted.'),
        ),
      ),
      file: v.optional(v.pipe(v.string(), v.description('File to remove reaction from.'))),
      file_comment: v.optional(
        v.pipe(v.string(), v.description('File comment to remove reaction from.')),
      ),
      name: v.pipe(v.string(), v.description('Reaction (emoji) name.')),
      timestamp: v.optional(
        v.pipe(v.string(), v.description('Timestamp of the message to remove reaction from.')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
