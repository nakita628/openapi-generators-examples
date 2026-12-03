import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                'data?': type(DocumentSchema).array(),
                'policies?': type(PolicySchema).array(),
                'pagination?': PaginationSchema,
              }),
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
    type(PaginationSchema).and(
      type({
        query: type('string').describe('Search query to match against document titles'),
        'filters?': type(DocumentFilterSchema)
          .array()
          .describe(
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `documentId`, `dateFilter` or `statusFilter` parameters.',
          ),
        'collectionId?': type('string.uuid').describe(
          'Filter to a specific collection. Deprecated – prefer the `filters` parameter.',
        ),
        'userId?': type('string.uuid').describe(
          'Filter results based on user. Deprecated – prefer the `filters` parameter.',
        ),
        'documentId?': type('string.uuid').describe(
          'Filter results based on content within a document and its children. Deprecated – prefer the `filters` parameter.',
        ),
        'statusFilter?': type("'draft' | 'archived' | 'published'")
          .array()
          .describe(
            'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
          ),
        'dateFilter?': type("'day' | 'week' | 'month' | 'year'").describe(
          'Any documents that have not been updated within the specified period will be filtered out. Deprecated – prefer the `filters` parameter with a date field and an ISO 8601 duration value.',
        ),
        'shareId?': type('string').describe(
          'Filter results for the collection or document referenced by the shareId',
        ),
        'sort?': type("'relevance' | 'createdAt' | 'updatedAt' | 'title'").describe(
          'Specifies the attributes by which search results will be sorted',
        ),
        'direction?': type("'ASC' | 'DESC'").describe(
          'Specifies the sort order with respect to sort field',
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
