import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaginationSchema, SortingSchema, DocumentFilterSchema } from '../components'

export const documentsListHandler = new Hono().post(
  '/documents.list',
  sValidator(
    'json',
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        filters: z
          .array(DocumentFilterSchema)
          .meta({
            description:
              'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `parentDocumentId` or `statusFilter` parameters.',
          })
          .exactOptional(),
        collectionId: z
          .uuid()
          .meta({
            description:
              'Optionally filter to a specific collection. Deprecated – prefer the `filters` parameter.',
            deprecated: true,
          })
          .exactOptional(),
        userId: z
          .uuid()
          .meta({
            description:
              'Optionally filter to documents created by a specific user. Deprecated – prefer the `filters` parameter.',
            deprecated: true,
          })
          .exactOptional(),
        backlinkDocumentId: z.uuid().exactOptional(),
        parentDocumentId: z
          .uuid()
          .meta({
            description:
              'Optionally filter to child documents of a specific parent. Deprecated – prefer the `filters` parameter.',
            deprecated: true,
          })
          .exactOptional(),
        statusFilter: z
          .array(z.enum(['draft', 'archived', 'published']))
          .meta({
            description:
              'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
            deprecated: true,
          })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
