import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const pinsInfoHandler = new Hono().post(
  '/pins.info',
  tbValidator(
    'json',
    Type.Object({
      documentId: Type.String({
        format: 'uuid',
        description: 'Identifier for the pinned document.',
      }),
      collectionId: Type.Optional(
        Type.Union([
          Type.String({
            format: 'uuid',
            description: 'Identifier for the collection. Omit to retrieve the home screen pin.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
