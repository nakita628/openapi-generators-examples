import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaginationSchema, SortingSchema } from '../components'

export const eventsListHandler = new Hono().post(
  '/events.list',
  sValidator(
    'json',
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'name?': type('string').describe(
          'Filter to a specific event, e.g. "collections.create". Event names are in the format "objects.verb"',
        ),
        'actorId?': type('string.uuid').describe('Filter to events performed by the selected user'),
        'documentId?': type('string.uuid').describe(
          'Filter to events performed in the selected document',
        ),
        'collectionId?': type('string.uuid').describe(
          'Filter to events performed in the selected collection',
        ),
        'auditLog?': type('boolean').describe(
          'Whether to return detailed events suitable for an audit log. Without this flag less detailed event types will be returned.',
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
