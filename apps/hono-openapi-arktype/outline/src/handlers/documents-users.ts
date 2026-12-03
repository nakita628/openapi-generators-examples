import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaginationSchema,
  UserSchema,
  PolicySchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsUsersHandler = new Hono().post(
  '/documents.users',
  describeRoute({
    tags: ['Documents'],
    summary: 'List document users',
    description:
      'All users with access to a document. To list only users with direct membership to the document use `documents.memberships`',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'data?': type(UserSchema).array(),
                'pagination?': PaginationSchema,
                'policies?': type(PolicySchema).array(),
              }),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'documentsUsers',
  }),
  validator(
    'json',
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'query?': type('string').describe('If set, will filter the results by user name.'),
      'userId?': type('string.uuid').describe(
        'If set, will filter the results to a specific user.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
