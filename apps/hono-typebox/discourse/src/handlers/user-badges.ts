import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const userBadgesHandler = new Hono().get(
  '/user-badges/:username.json',
  tbValidator('param', Type.Object({ username: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
