import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const authDeleteHandler = new Hono().post(
  '/auth.delete',
  sValidator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
