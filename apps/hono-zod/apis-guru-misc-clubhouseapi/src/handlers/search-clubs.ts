import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const searchClubsHandler = new Hono().post(
  '/search_clubs',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
