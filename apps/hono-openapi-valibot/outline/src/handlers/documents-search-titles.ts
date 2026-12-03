import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  PaginationSchema,
  DocumentFilterSchema,
  DocumentSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsSearchTitlesHandler = new Hono().post(
  '/documents.search_titles',
  describeRoute({
    tags: ['Documents'],
    summary: 'Search document titles',
    description:
      'This method allows you to search document titles with keywords. Unlike documents.search, this only searches titles and returns faster results.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  data: v.array(DocumentSchema),
                  policies: v.array(PolicySchema),
                  pagination: PaginationSchema,
                }),
              ),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'documentsSearchTitles',
  }),
  validator(
    'json',
    v.intersect([
      PaginationSchema,
      v.object({
        query: v.pipe(v.string(), v.description('Search query to match against document titles')),
        filters: v.optional(
          v.pipe(
            v.array(DocumentFilterSchema),
            v.description(
              'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
            ),
          ),
        ),
        collectionId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Filter to a specific collection. Deprecated – prefer the `filters` parameter.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Filter results based on user. Deprecated – prefer the `filters` parameter.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        documentId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Filter results based on content within a document and its children. Deprecated – prefer the `filters` parameter.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        statusFilter: v.optional(
          v.pipe(
            v.array(v.picklist(['draft', 'archived', 'published'])),
            v.description(
              'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        dateFilter: v.optional(
          v.pipe(
            v.picklist(['day', 'week', 'month', 'year']),
            v.description(
              'Any documents that have not been updated within the specified period will be filtered out. Deprecated – prefer the `filters` parameter with a date field and an ISO 8601 duration value.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        shareId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter results for the collection or document referenced by the shareId',
            ),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.picklist(['relevance', 'createdAt', 'updatedAt', 'title']),
            v.description('Specifies the attributes by which search results will be sorted'),
          ),
        ),
        direction: v.optional(
          v.pipe(
            v.picklist(['ASC', 'DESC']),
            v.description('Specifies the sort order with respect to sort field'),
          ),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
