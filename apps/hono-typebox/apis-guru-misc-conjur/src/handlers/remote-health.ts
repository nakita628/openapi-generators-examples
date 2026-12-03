import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const remoteHealthHandler = new Hono().get(
  '/remote_health/:remote',
  tbValidator('param', Type.Object({ remote: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
