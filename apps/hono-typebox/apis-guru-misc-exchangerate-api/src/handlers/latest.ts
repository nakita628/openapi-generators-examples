import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const latestHandler = new Hono().get(
  '/latest/:base_currency',
  tbValidator('param', Type.Object({ base_currency: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
