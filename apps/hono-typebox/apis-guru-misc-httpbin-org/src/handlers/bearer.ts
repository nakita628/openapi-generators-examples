import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const bearerHandler = new Hono().get(
  '/bearer',
  tbValidator('header', Type.Object({ authorization: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
