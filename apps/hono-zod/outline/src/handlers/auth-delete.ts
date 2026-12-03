import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const authDeleteHandler = new Hono().post(
  '/auth.delete',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
