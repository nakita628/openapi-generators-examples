import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const inviteToAppHandler = new Hono().post(
  '/invite_to_app',
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
