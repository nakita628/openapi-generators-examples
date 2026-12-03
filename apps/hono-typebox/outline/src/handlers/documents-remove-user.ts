import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const documentsRemoveUserHandler = new Hono().post(
  '/documents.remove_user',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      }),
      userId: Type.String({ format: 'uuid' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
