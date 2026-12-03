import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const baggageHandler = new Hono().get(
  '/baggage/baggagetripandcontact/:searchID',
  sValidator('param', z.object({ searchID: z.string() })),
  sValidator('header', z.object({ accept: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
