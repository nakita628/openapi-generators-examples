import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const daemonsHandler = new Hono().get(
  '/daemons/:daemon/token',
  tbValidator('param', Type.Object({ daemon: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
