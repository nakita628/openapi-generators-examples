import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pinsRemoveHandler = new Hono().post(
  '/pins.remove',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      channel: type('string').describe('Channel where the item is pinned to.'),
      'timestamp?': type('string').describe('Timestamp of the message to un-pin.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
