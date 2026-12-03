import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                data: z
                  .object({
                    groups: z.array(GroupSchema).exactOptional(),
                    groupMemberships: z
                      .array(GroupMembershipSchema)
                      .meta({
                        description:
                          'A preview of memberships in the group, note that this is not all memberships which can be queried from `groups.memberships`.',
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                policies: z.array(PolicySchema).exactOptional(),
                pagination: PaginationSchema.exactOptional(),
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
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        userId: z
          .uuid()
          .meta({ description: 'Filter to groups including a specific user' })
          .exactOptional(),
        externalId: z
          .uuid()
          .meta({ description: 'Filter to groups matching an external ID' })
          .exactOptional(),
        query: z
          .uuid()
          .meta({ description: 'Filter to groups matching a search query' })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
