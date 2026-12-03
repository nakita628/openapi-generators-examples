import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const searchUsersHandler = new Hono().post(
  '/search_users',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
