import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const previewsHandler = new Hono().get(
  '/previews/:file_id/',
  sValidator('param', z.object({ file_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
