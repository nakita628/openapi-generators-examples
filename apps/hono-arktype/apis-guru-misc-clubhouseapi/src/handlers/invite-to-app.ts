import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const inviteToAppHandler = new Hono().post(
  '/invite_to_app',
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
