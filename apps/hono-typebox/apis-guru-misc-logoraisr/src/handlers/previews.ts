import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const previewsHandler = new Hono().get(
  '/previews/:file_id/',
  tbValidator('param', Type.Object({ file_id: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
