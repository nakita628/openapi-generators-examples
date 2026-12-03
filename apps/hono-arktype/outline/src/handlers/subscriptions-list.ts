import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaginationSchema } from '../components'

export const subscriptionsListHandler = new Hono().post(
  '/subscriptions.list',
  sValidator(
    'json',
    type(PaginationSchema).and(
      type({
        event: type("'documents'").describe('The type of event that is subscribed to.'),
        'documentId?': type('string').describe(
          'Filter to subscriptions for this document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
        ),
        'collectionId?': type('string.uuid').describe(
          'Filter to subscriptions for this collection. Provide exactly one of documentId or collectionId.',
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
