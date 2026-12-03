import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const starsRemoveHandler = new Hono().post(
  '/stars.remove',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      'channel?': type('string').describe(
        'Channel to remove star from, or channel where the message to remove star from was posted (used with `timestamp`).',
      ),
      'file?': type('string').describe('File to remove star from.'),
      'file_comment?': type('string').describe('File comment to remove star from.'),
      'timestamp?': type('string').describe('Timestamp of the message to remove star from.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
