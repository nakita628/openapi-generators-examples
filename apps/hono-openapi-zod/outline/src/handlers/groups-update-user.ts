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

export const groupsUpdateUserHandler = new Hono().post(
  '/groups.update_user',
  describeRoute({
    tags: ['Groups'],
    summary: 'Update a group member',
    description:
      'Update the role of an existing member of a group, for example to promote them to a group admin or demote them back to a regular member.',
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
    operationId: 'groupsUpdateUser',
  }),
  validator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Identifier for the group' }),
      userId: z
        .uuid()
        .meta({ description: 'Identifier for the user whose membership should be updated' }),
      permission: z
        .enum(['member', 'admin'])
        .meta({ description: 'The permission the user should have within the group' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
