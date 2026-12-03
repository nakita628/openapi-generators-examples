import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const searchClubsHandler = new Hono().post(
  '/search_clubs',
  tbValidator('json', Type.Object({})),
  (c) => { throw new Error('Not implemented') },
)
