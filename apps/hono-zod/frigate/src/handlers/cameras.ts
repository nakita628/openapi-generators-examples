import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const camerasHandler = new Hono().delete(
  '/cameras/:camera_name',
  sValidator('param', z.object({ camera_name: z.string() })),
  sValidator('query', z.object({ delete_exports: z.stringbool().default(false).exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
