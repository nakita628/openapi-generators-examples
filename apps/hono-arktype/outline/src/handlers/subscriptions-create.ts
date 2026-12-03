import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const subscriptionsCreateHandler = new Hono().post(
  '/subscriptions.create',
  sValidator(
    'json',
    type({
      event: type("'documents'").describe('The type of event to subscribe to.'),
      'documentId?': type('string').describe(
        'The document to subscribe to. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
      ),
      'collectionId?': type('string.uuid').describe(
        'The collection to subscribe to. Provide exactly one of documentId or collectionId.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
