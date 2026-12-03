import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PaginationSchema,
  DocumentSchema,
  GroupSchema,
  PolicySchema,
  GroupMembershipSchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const groupMembershipsListHandler = new Hono().post(
  '/groupMemberships.list',
  describeRoute({
    tags: ['GroupMemberships'],
    summary: 'List group memberships',
    description:
      'List the documents that have been shared with groups the authenticated user belongs to, along with the associated group membership records.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'data?': type({
                  'groupMemberships?': type(GroupMembershipSchema).array(),
                  'groups?': type(GroupSchema).array(),
                  'documents?': type(DocumentSchema).array(),
                }),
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
    operationId: 'groupMembershipsList',
  }),
  validator(
    'json',
    type(PaginationSchema).and(
      type({
        'groupId?': type('string.uuid').describe('Filter to memberships for a specific group.'),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
