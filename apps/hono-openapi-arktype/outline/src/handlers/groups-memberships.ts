import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaginationSchema,
  UserSchema,
  GroupMembershipSchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const groupsMembershipsHandler = new Hono().post(
  '/groups.memberships',
  describeRoute({
    tags: ['Groups'],
    summary: 'List all group members',
    description: 'List and filter all the members in a group.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'data?': type({
                  'users?': type(UserSchema).array(),
                  'groupMemberships?': type(GroupMembershipSchema).array(),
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
      '429': RateLimitedResponse,
    },
    operationId: 'groupsMemberships',
  }),
  validator(
    'json',
    type(PaginationSchema).and(
      type({
        id: type('string').describe('Group id'),
        'query?': type('string').describe('Filter memberships by user names'),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
