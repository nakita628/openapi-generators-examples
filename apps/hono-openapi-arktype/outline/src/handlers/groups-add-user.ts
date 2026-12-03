import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                'data?': type({
                  'users?': type(UserSchema).array(),
                  'groups?': type(GroupSchema).array(),
                  'groupMemberships?': type(GroupMembershipSchema).array(),
                }),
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
    type({
      id: type('string.uuid').describe('Identifier for the group'),
      userId: type('string.uuid').describe('Identifier for the user to add to the group'),
      'permission?': type("'member' | 'admin'").describe(
        "The permission level for the user within the group. When omitted for a new membership this defaults to `member`, and an existing membership's permission is left unchanged.",
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
