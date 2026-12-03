import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dndEndSnoozeHandler = new Hono().post(
  '/dnd.endSnooze',
  tbValidator('header', Type.Object({ token: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
