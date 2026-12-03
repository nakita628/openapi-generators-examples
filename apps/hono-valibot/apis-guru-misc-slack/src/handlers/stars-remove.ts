import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const starsRemoveHandler = new Hono().post(
  '/stars.remove',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.partial(
      v.object({
        channel: v.pipe(
          v.string(),
          v.description(
            'Channel to remove star from, or channel where the message to remove star from was posted (used with `timestamp`).',
          ),
        ),
        file: v.pipe(v.string(), v.description('File to remove star from.')),
        file_comment: v.pipe(v.string(), v.description('File comment to remove star from.')),
        timestamp: v.pipe(
          v.string(),
          v.description('Timestamp of the message to remove star from.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
