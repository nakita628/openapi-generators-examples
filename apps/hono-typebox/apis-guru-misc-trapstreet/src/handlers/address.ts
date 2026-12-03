import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const addressHandler = new Hono().get(
  '/:address',
  tbValidator('param', Type.Object({ address: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
