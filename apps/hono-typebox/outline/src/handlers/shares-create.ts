import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sharesCreateHandler = new Hono().post(
  '/shares.create',
  tbValidator('json', Type.Union([Type.Any(), Type.Any()])),
  (c) => { throw new Error('Not implemented') },
)
