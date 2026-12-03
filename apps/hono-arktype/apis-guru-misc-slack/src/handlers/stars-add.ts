import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const starsAddHandler = new Hono().post(
  '/stars.add',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      'channel?': type('string').describe(
        'Channel to add star to, or channel where the message to add star to was posted (used with `timestamp`).',
      ),
      'file?': type('string').describe('File to add star to.'),
      'file_comment?': type('string').describe('File comment to add star to.'),
      'timestamp?': type('string').describe('Timestamp of the message to add star to.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
