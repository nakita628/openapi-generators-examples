import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const subscriptionsInfoHandler = new Hono().post(
  '/subscriptions.info',
  sValidator(
    'json',
    type({
      event: type("'documents'").describe('The type of event that is subscribed to.'),
      'documentId?': type('string').describe(
        'The subscribed document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
      ),
      'collectionId?': type('string.uuid').describe(
        'The subscribed collection. Provide exactly one of documentId or collectionId.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
