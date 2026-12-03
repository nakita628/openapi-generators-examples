import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  data: v.partial(
                    v.object({
                      groups: v.array(GroupSchema),
                      groupMemberships: v.pipe(
                        v.array(GroupMembershipSchema),
                        v.description(
                          'A preview of memberships in the group, note that this is not all memberships which can be queried from `groups.memberships`.',
                        ),
                      ),
                    }),
                  ),
                  policies: v.array(PolicySchema),
                  pagination: PaginationSchema,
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
    operationId: 'groupsList',
  }),
  validator(
    'json',
    v.intersect([
      PaginationSchema,
      SortingSchema,
      v.partial(
        v.object({
          userId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Filter to groups including a specific user'),
          ),
          externalId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Filter to groups matching an external ID'),
          ),
          query: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Filter to groups matching a search query'),
          ),
        }),
      ),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
