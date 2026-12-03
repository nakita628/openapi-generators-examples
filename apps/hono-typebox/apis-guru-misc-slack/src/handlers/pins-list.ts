import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const pinsListHandler = new Hono().get(
  '/pins.list',
  tbValidator('query', Type.Object({ token: Type.String(), channel: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
