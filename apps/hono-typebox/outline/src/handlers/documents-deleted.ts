import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaginationSchema, SortingSchema, DocumentsDeletedFilterSchema } from '../components'

export const documentsDeletedHandler = new Hono().post(
  '/documents.deleted',
  tbValidator(
    'json',
    Type.Intersect([
      PaginationSchema,
      SortingSchema,
      Type.Object({
        filters: Type.Optional(
          Type.Array(DocumentsDeletedFilterSchema, {
            description:
              'Structured filter expression, evaluated as an AND of top-level entries. Supported fields are `deletedAt` (date) and `deletedById` (uuid, identifier of the user who deleted the document).',
          }),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
