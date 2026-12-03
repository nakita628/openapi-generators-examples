import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const collectionsRemoveUserHandler = new Hono().post(
  '/collections.remove_user',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Identifier for the collection' }),
      userId: Type.String({
        format: 'uuid',
        description: 'Identifier for the user to remove from the collection',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
