import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pinsDeleteHandler = new Hono().post(
  '/pins.delete',
  sValidator('json', type({ id: type('string.uuid').describe('Unique identifier for the pin.') })),
  (c) => { throw new Error('Not implemented') },
)
