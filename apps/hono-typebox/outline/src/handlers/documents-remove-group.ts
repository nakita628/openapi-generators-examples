import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const documentsRemoveGroupHandler = new Hono().post(
  '/documents.remove_group',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({
        description:
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      }),
      groupId: Type.String({ format: 'uuid' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
