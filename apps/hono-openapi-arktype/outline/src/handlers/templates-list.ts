import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaginationSchema,
  SortingSchema,
  PolicySchema,
  TemplateSchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const templatesListHandler = new Hono().post(
  '/templates.list',
  describeRoute({
    tags: ['Templates'],
    summary: 'List all templates',
    description:
      'List all templates available to the current user. Optionally filter by collection. Templates not associated with a collection are workspace-wide.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'data?': type(TemplateSchema).array(),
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
    operationId: 'templatesList',
  }),
  validator(
    'json',
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'collectionId?': type('string.uuid').describe('Optionally filter to a specific collection'),
        'query?': type('string').describe('Search query to filter templates by title'),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
