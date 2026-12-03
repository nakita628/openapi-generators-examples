import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GroupSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const groupsRemoveUserHandler = new Hono().post(
  '/groups.remove_user',
  describeRoute({
    tags: ['Groups'],
    summary: 'Remove a group member',
    description: 'This method allows you to remove a user from the group.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: z.object({ groups: z.array(GroupSchema).exactOptional() }).exactOptional(),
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
    operationId: 'groupsRemoveUser',
  }),
  validator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Identifier for the group' }),
      userId: z.uuid().meta({ description: 'Identifier for the user to remove from the group' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
