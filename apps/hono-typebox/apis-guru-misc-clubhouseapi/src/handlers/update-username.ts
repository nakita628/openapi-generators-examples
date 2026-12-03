import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const updateUsernameHandler = new Hono().post(
  '/update_username',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
