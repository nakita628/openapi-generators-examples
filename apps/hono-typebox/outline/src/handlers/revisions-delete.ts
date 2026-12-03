import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const revisionsDeleteHandler = new Hono().post(
  '/revisions.delete',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the revision.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
