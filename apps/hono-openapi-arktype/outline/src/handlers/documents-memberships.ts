import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PermissionSchema,
  PaginationSchema,
  UserSchema,
  MembershipSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsMembershipsHandler = new Hono().post(
  '/documents.memberships',
  describeRoute({
    tags: ['Documents'],
    summary: 'List document memberships',
    description:
      'Users with direct membership to a document. To list all users with access to a document use `documents.users`.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'data?': type({
                  'users?': type(UserSchema).array(),
                  'memberships?': type(MembershipSchema).array(),
                }),
                'pagination?': PaginationSchema,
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
    operationId: 'documentsMemberships',
  }),
  validator(
    'json',
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'query?': type('string').describe('If set, will filter the results by user name'),
      'permission?': PermissionSchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
