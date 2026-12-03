import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const collectionsArchiveHandler = new Hono().post(
  '/collections.archive',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid', description: 'Unique identifier for the collection.' }),
      reason: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 2000,
            description:
              'An optional reason for archiving the collection. This is stored and returned as `deprecatedReason`.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
