import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const reactionsAddHandler = new Hono().post(
  '/reactions.add',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      channel: type('string').describe('Channel where the message to add reaction to was posted.'),
      name: type('string').describe('Reaction (emoji) name.'),
      timestamp: type('string').describe('Timestamp of the message to add reaction to.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
