import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pinsUpdateHandler = new Hono().post(
  '/pins.update',
  sValidator(
    'json',
    type({
      id: type('string.uuid').describe('Unique identifier for the pin.'),
      index: type('string').describe('The fractional index to move the pin to.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
