import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const referencesHandler = new Hono().get(
  '/references/seatdetails/:aircraftCode/:cabinCode',
  sValidator('param', type({ aircraftCode: 'string', cabinCode: 'string' })),
  sValidator('query', type({ 'lang?': 'string' })),
  sValidator('header', type({ accept: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
