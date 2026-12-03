import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                data: z
                  .object({
                    users: z.array(UserSchema).exactOptional(),
                    groupMemberships: z.array(GroupMembershipSchema).exactOptional(),
                  })
                  .exactOptional(),
                pagination: PaginationSchema.exactOptional(),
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
    z.intersection(
      PaginationSchema,
      z.object({
        id: z
          .string()
          .meta({ description: 'Group id', examples: ['a32c2ee6-fbde-4654-841b-0eabdc71b812'] }),
        query: z
          .string()
          .meta({ description: 'Filter memberships by user names', examples: ['jenny'] })
          .exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
