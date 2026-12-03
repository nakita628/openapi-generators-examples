import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const checkSubscriptionHandler = new Hono().get(
  '/check-subscription/:id',
  tbValidator('param', Type.Object({ id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
