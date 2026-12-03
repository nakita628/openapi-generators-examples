import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const collectionsRemoveGroupHandler = new Hono().post(
  '/collections.remove_group',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Identifier for the collection' }),
      groupId: Type.String({ format: 'uuid' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
