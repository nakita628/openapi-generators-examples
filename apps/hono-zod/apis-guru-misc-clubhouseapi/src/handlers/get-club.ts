import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getClubHandler = new Hono().post(
  '/get_club',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
