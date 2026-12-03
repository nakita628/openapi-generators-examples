import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const searchClubsHandler = new Hono().post(
  '/search_clubs',
  sValidator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
