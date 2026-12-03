import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const commentsResolveHandler = new Hono().post(
  '/comments.resolve',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the comment.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
