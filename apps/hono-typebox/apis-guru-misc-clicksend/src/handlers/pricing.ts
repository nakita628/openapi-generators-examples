import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const pricingHandler = new Hono().get(
  '/pricing/:country?currency=:currency',
  tbValidator('param', Type.Object({ country: Type.String(), currency: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
