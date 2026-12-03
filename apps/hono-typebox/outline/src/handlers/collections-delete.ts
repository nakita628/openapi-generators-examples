import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const collectionsDeleteHandler = new Hono().post(
  '/collections.delete',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid' }),
      reason: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 2000,
            description:
              'An optional reason for deleting the collection. This is stored and returned as `deprecatedReason`.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
