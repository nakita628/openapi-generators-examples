import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  PaginationSchema,
  DocumentSchema,
  StarSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const starsListHandler = new Hono().post(
  '/stars.list',
  describeRoute({
    tags: ['Stars'],
    summary: 'List all stars',
    description:
      'List all starred documents for the authenticated user. Stars allow users to bookmark important documents for quick access in the sidebar.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  data: v.partial(
                    v.object({ stars: v.array(StarSchema), documents: v.array(DocumentSchema) }),
                  ),
                  pagination: PaginationSchema,
                  policies: v.array(PolicySchema),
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
    operationId: 'starsList',
  }),
  validator('json', PaginationSchema),
  (c) => { throw new Error('Not implemented') },
)
