import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaginationSchema,
  SortingSchema,
  PolicySchema,
  ApiKeySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const apiKeysListHandler = new Hono().post(
  '/apiKeys.list',
  describeRoute({
    tags: ['ApiKeys'],
    summary: 'List API keys',
    description:
      'List API keys for the authenticated user, or for all users in the workspace when called by an administrator. The secret key `value` is never included in this response.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'data?': type(ApiKeySchema).array(),
                'pagination?': PaginationSchema,
                'policies?': type(PolicySchema).array(),
              }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'apiKeysList',
  }),
  validator(
    'json',
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'userId?': type('string.uuid').describe(
          'Filter to keys belonging to this user (admin only).',
        ),
        'query?': type('string').describe('Filter to keys whose name matches this search term.'),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
