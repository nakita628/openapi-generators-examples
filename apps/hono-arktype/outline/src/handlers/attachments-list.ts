import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaginationSchema, SortingSchema } from '../components'

export const attachmentsListHandler = new Hono().post(
  '/attachments.list',
  sValidator(
    'json',
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'documentId?': type('string.uuid').describe(
          'Filter to attachments associated with this document.',
        ),
        'userId?': type('string.uuid').describe('Filter to attachments uploaded by this user.'),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
