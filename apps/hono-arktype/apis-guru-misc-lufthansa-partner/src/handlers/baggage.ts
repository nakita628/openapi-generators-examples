import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const baggageHandler = new Hono().get(
  '/baggage/baggagetripandcontact/:searchID',
  sValidator('param', type({ searchID: 'string' })),
  sValidator('header', type({ accept: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
