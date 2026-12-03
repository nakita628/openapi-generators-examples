import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PaginationSchema, SortingSchema, DocumentsDeletedFilterSchema } from '../components'

export const documentsDeletedHandler = new Hono().post(
  '/documents.deleted',
  sValidator(
    'json',
    v.intersect([
      PaginationSchema,
      SortingSchema,
      v.partial(
        v.object({
          filters: v.pipe(
            v.array(DocumentsDeletedFilterSchema),
            v.description(
              'Structured filter expression, evaluated as an AND of top-level entries. Supported fields are `deletedAt` (date) and `deletedById` (uuid, identifier of the user who deleted the document).',
            ),
          ),
        }),
      ),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
