import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pinsAddHandler = new Hono().post(
  '/pins.add',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      channel: type('string').describe('Channel to pin the item in.'),
      'timestamp?': type('string').describe('Timestamp of the message to pin.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
