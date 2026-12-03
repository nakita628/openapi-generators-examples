import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaginationSchema,
  DocumentSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsViewedHandler = new Hono().post(
  '/documents.viewed',
  describeRoute({
    tags: ['Documents'],
    summary: 'List all recently viewed documents',
    description: 'This method will list all documents recently viewed by the current user.',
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
    operationId: 'documentsViewed',
  }),
  validator(
    'json',
    type(PaginationSchema).and(
      type({
        'sort?': type("'updatedAt' | 'createdAt'").describe(
          'The field to sort by. Note that sorting is by a column of the view record, not the document itself.',
        ),
        'direction?': "'ASC' | 'DESC'",
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
