import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const devicesHandler = new Hono().get(
  '/devices',
  tbValidator('query', Type.Object({ os: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
