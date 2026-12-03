import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const collectionsMoveHandler = new Hono().post(
  '/collections.move',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the collection.' }),
      index: Type.String({
        description:
          'The fractional index to move the collection to, used for ordering in the sidebar.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
