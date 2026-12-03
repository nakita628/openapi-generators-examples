import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const reactionsRemoveHandler = new Hono().post(
  '/reactions.remove',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      'channel?': type('string').describe(
        'Channel where the message to remove reaction from was posted.',
      ),
      'file?': type('string').describe('File to remove reaction from.'),
      'file_comment?': type('string').describe('File comment to remove reaction from.'),
      name: type('string').describe('Reaction (emoji) name.'),
      'timestamp?': type('string').describe('Timestamp of the message to remove reaction from.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
