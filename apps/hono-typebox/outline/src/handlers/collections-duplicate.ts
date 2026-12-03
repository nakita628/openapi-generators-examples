import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const collectionsDuplicateHandler = new Hono().post(
  '/collections.duplicate',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({
        format: 'uuid',
        description: 'Unique identifier for the collection to duplicate.',
      }),
      name: Type.Optional(
        Type.String({
          maxLength: 100,
          description:
            "An optional name for the new collection. If omitted, the original collection's name is reused.",
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
