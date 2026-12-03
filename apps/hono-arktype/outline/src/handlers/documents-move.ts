import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const documentsMoveHandler = new Hono().post(
  '/documents.move',
  sValidator(
    'json',
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'collectionId?': 'string.uuid',
      'parentDocumentId?': 'string.uuid',
      'index?': type('number').describe('The position index in the collection structure'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
