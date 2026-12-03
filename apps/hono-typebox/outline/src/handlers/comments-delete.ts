import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const commentsDeleteHandler = new Hono().post(
  '/comments.delete',
  tbValidator('json', Type.Object({ id: Type.String({ format: 'uuid' }) })),
  (c) => { throw new Error('Not implemented') },
)
