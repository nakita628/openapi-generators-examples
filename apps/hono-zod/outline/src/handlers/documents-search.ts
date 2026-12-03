import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PaginationSchema, DocumentFilterSchema } from '../components'

export const documentsSearchHandler = new Hono().post(
  '/documents.search',
  sValidator(
    'json',
    z.intersection(
      PaginationSchema,
      z.object({
        query: z
          .string()
          .meta({ examples: ['hiring'] })
          .exactOptional(),
        filters: z
          .array(DocumentFilterSchema)
          .meta({
            description:
              'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
          })
          .exactOptional(),
        userId: z
          .uuid()
          .meta({
            description:
              'Any documents that have not been edited by the user identifier will be filtered out. Deprecated – prefer the `filters` parameter.',
            deprecated: true,
          })
          .exactOptional(),
        collectionId: z
          .uuid()
          .meta({
            description:
              'A collection to search within. Deprecated – prefer the `filters` parameter.',
            deprecated: true,
          })
          .exactOptional(),
        documentId: z
          .uuid()
          .meta({
            description:
              'A document to search within. Deprecated – prefer the `filters` parameter.',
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
        dateFilter: z
          .enum(['day', 'week', 'month', 'year'])
          .meta({
            description:
              'Any documents that have not been updated within the specified period will be filtered out. Deprecated – prefer the `filters` parameter with a date field and an ISO 8601 duration value.',
            examples: ['month'],
            deprecated: true,
          })
          .exactOptional(),
        shareId: z
          .string()
          .meta({
            description: 'Filter results to the collection or document referenced by the shareId',
          })
          .exactOptional(),
        snippetMinWords: z
          .number()
          .default(20)
          .meta({ description: 'Minimum number of words to show in search result snippets' })
          .exactOptional(),
        snippetMaxWords: z
          .number()
          .default(30)
          .meta({ description: 'Maximum number of words to show in search result snippets' })
          .exactOptional(),
        sort: z
          .enum(['relevance', 'createdAt', 'updatedAt', 'title'])
          .meta({ description: 'Specifies the attributes by which search results will be sorted' })
          .exactOptional(),
        direction: z
          .enum(['ASC', 'DESC'])
          .meta({ description: 'Specifies the sort order with respect to sort field' })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
