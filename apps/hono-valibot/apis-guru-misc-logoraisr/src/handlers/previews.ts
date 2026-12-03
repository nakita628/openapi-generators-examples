import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const previewsHandler = new Hono().get(
  '/previews/:file_id/',
  sValidator('param', v.object({ file_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
