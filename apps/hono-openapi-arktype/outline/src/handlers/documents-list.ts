import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaginationSchema,
  SortingSchema,
  DocumentFilterSchema,
  DocumentSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsListHandler = new Hono().post(
  '/documents.list',
  describeRoute({
    tags: ['Documents'],
    summary: 'List all documents',
    description:
      'This method will list all published documents and draft documents belonging to the current user.',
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
    operationId: 'documentsList',
  }),
  validator(
    'json',
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'filters?': type(DocumentFilterSchema)
          .array()
          .describe(
            'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `collectionId`, `userId`, `parentDocumentId` or `statusFilter` parameters.',
          ),
        'collectionId?': type('string.uuid').describe(
          'Optionally filter to a specific collection. Deprecated – prefer the `filters` parameter.',
        ),
        'userId?': type('string.uuid').describe(
          'Optionally filter to documents created by a specific user. Deprecated – prefer the `filters` parameter.',
        ),
        'backlinkDocumentId?': 'string.uuid',
        'parentDocumentId?': type('string.uuid').describe(
          'Optionally filter to child documents of a specific parent. Deprecated – prefer the `filters` parameter.',
        ),
        'statusFilter?': type("'draft' | 'archived' | 'published'")
          .array()
          .describe(
            'Document statuses to include in results. Deprecated – prefer the `filters` parameter.',
          ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
