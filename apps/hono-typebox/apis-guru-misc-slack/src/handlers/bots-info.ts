import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const botsInfoHandler = new Hono().get(
  '/bots.info',
  tbValidator('query', Type.Object({ token: Type.String(), bot: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
