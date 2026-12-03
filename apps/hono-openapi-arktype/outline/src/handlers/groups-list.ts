import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaginationSchema,
  SortingSchema,
  GroupSchema,
  PolicySchema,
  GroupMembershipSchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const groupsListHandler = new Hono().post(
  '/groups.list',
  describeRoute({
    tags: ['Groups'],
    summary: 'List all groups',
    description:
      'List all groups in the workspace. Groups are used to organize users and manage permissions for collections.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'data?': type({
                  'groups?': type(GroupSchema).array(),
                  'groupMemberships?': type(GroupMembershipSchema)
                    .array()
                    .describe(
                      'A preview of memberships in the group, note that this is not all memberships which can be queried from `groups.memberships`.',
                    ),
                }),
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
    operationId: 'groupsList',
  }),
  validator(
    'json',
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'userId?': type('string.uuid').describe('Filter to groups including a specific user'),
        'externalId?': type('string.uuid').describe('Filter to groups matching an external ID'),
        'query?': type('string.uuid').describe('Filter to groups matching a search query'),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
