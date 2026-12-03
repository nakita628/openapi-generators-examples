import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const baggageHandler = new Hono().get(
  '/baggage/baggagetripandcontact/:searchID',
  tbValidator('param', Type.Object({ searchID: Type.String() })),
  tbValidator('header', Type.Object({ accept: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
