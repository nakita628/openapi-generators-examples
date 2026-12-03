import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GroupSchema,
  UserSchema,
  GroupMembershipSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const groupsAddUserHandler = new Hono().post(
  '/groups.add_user',
  describeRoute({
    tags: ['Groups'],
    summary: 'Add a group member',
    description: 'This method allows you to add a user to the specified group.',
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
                    groups: z.array(GroupSchema).exactOptional(),
                    groupMemberships: z.array(GroupMembershipSchema).exactOptional(),
                  })
                  .exactOptional(),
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
    operationId: 'groupsAddUser',
  }),
  validator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Identifier for the group' }),
      userId: z.uuid().meta({ description: 'Identifier for the user to add to the group' }),
      permission: z
        .enum(['member', 'admin'])
        .meta({
          description:
            "The permission level for the user within the group. When omitted for a new membership this defaults to `member`, and an existing membership's permission is left unchanged.",
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
