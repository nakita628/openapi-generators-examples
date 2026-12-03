import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const followHandler = new Hono().post(
  '/follow',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
