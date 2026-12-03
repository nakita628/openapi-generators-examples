import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const userBadgesJsonHandler = new Hono().post(
  '/user_badges.json',
  tbValidator('json', Type.Union([Type.Any(), Type.Any()])),
  (c) => { throw new Error('Not implemented') },
)
