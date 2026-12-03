import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const previewsHandler = new Hono().get(
  '/previews/:file_id/',
  sValidator('param', type({ file_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
