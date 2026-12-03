import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pinsCreateHandler = new Hono().post(
  '/pins.create',
  sValidator(
    'json',
    type({
      documentId: type('string').describe(
        'Identifier for the document to pin. Either the UUID or the urlId is acceptable.',
      ),
      'collectionId?': type('string.uuid | null').describe(
        'Identifier for the collection to pin the document to. Omit to pin to the home screen.',
      ),
      'index?': type('string').describe(
        'An optional fractional index to control the position of the pin.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
