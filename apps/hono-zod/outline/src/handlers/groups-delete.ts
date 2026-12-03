import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const groupsDeleteHandler = new Hono().post(
  '/groups.delete',
  sValidator('json', z.object({ id: z.uuid() })),
  (c) => { throw new Error('Not implemented') },
)
