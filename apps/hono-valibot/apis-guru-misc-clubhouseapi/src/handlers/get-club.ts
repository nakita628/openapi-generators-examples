import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getClubHandler = new Hono().post(
  '/get_club',
  sValidator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
