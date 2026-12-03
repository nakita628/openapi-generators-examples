import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  data: v.partial(
                    v.object({
                      users: v.array(UserSchema),
                      groupMemberships: v.array(GroupMembershipSchema),
                    }),
                  ),
                  pagination: PaginationSchema,
                }),
              ),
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
    v.intersect([
      PaginationSchema,
      v.object({
        id: v.pipe(
          v.string(),
          v.description('Group id'),
          v.metadata({ examples: ['a32c2ee6-fbde-4654-841b-0eabdc71b812'] }),
        ),
        query: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter memberships by user names'),
            v.metadata({ examples: ['jenny'] }),
          ),
        ),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
