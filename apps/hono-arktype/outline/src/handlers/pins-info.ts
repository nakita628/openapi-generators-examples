import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pinsInfoHandler = new Hono().post(
  '/pins.info',
  sValidator(
    'json',
    type({
      documentId: type('string.uuid').describe('Identifier for the pinned document.'),
      'collectionId?': type('string.uuid | null').describe(
        'Identifier for the collection. Omit to retrieve the home screen pin.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
