import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const commentsUnresolveHandler = new Hono().post(
  '/comments.unresolve',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the comment.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
