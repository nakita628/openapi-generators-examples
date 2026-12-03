import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const baggageHandler = new Hono().get(
  '/baggage/baggagetripandcontact/:searchID',
  sValidator('param', v.object({ searchID: v.string() })),
  sValidator('header', v.object({ accept: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
