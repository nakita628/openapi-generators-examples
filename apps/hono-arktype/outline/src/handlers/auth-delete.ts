import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const authDeleteHandler = new Hono().post(
  '/auth.delete',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
