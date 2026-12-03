import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaginationSchema,
  SortingSchema,
  DataAttributeSchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const dataAttributesListHandler = new Hono().post(
  '/dataAttributes.list',
  describeRoute({
    tags: ['DataAttributes'],
    summary: 'List all data attributes',
    description: 'List all data attributes.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({ 'data?': type(DataAttributeSchema).array(), 'pagination?': PaginationSchema }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'dataAttributesList',
  }),
  validator('json', type(PaginationSchema).and(SortingSchema)),
  (c) => { throw new Error('Not implemented') },
)
