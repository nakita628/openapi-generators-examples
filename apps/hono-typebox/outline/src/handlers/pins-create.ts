import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const pinsCreateHandler = new Hono().post(
  '/pins.create',
  tbValidator(
    'json',
    Type.Object({
      documentId: Type.String({
        description:
          'Identifier for the document to pin. Either the UUID or the urlId is acceptable.',
      }),
      collectionId: Type.Optional(
        Type.Union([
          Type.String({
            format: 'uuid',
            description:
              'Identifier for the collection to pin the document to. Omit to pin to the home screen.',
          }),
          Type.Null(),
        ]),
      ),
      index: Type.Optional(
        Type.String({
          description: 'An optional fractional index to control the position of the pin.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
