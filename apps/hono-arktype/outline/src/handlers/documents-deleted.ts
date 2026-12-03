import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PaginationSchema, SortingSchema, DocumentsDeletedFilterSchema } from '../components'

export const documentsDeletedHandler = new Hono().post(
  '/documents.deleted',
  sValidator(
    'json',
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'filters?': type(DocumentsDeletedFilterSchema)
          .array()
          .describe(
            'Structured filter expression, evaluated as an AND of top-level entries. Supported fields are `deletedAt` (date) and `deletedById` (uuid, identifier of the user who deleted the document).',
          ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
