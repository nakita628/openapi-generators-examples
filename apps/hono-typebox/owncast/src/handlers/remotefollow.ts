import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const remotefollowHandler = new Hono().post(
  '/remotefollow',
  tbValidator('json', Type.Object({ account: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
