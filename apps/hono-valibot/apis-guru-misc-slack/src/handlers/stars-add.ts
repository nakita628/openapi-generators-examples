import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const starsAddHandler = new Hono().post(
  '/stars.add',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.partial(
      v.object({
        channel: v.pipe(
          v.string(),
          v.description(
            'Channel to add star to, or channel where the message to add star to was posted (used with `timestamp`).',
          ),
        ),
        file: v.pipe(v.string(), v.description('File to add star to.')),
        file_comment: v.pipe(v.string(), v.description('File comment to add star to.')),
        timestamp: v.pipe(v.string(), v.description('Timestamp of the message to add star to.')),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
