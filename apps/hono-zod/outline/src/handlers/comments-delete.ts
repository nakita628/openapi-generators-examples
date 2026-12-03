import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const commentsDeleteHandler = new Hono().post(
  '/comments.delete',
  sValidator('json', z.object({ id: z.uuid() })),
  (c) => { throw new Error('Not implemented') },
)
