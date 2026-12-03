import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getcurrencyrateHandler = new Hono().get(
  '/getcurrencyrate',
  tbValidator('query', Type.Object({ license: Type.String(), symbol: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
