import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const emojiListHandler = new Hono().get(
  '/emoji.list',
  tbValidator('query', Type.Object({ token: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
