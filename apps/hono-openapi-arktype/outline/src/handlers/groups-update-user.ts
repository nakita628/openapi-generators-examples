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
    operationId: 'groupsUpdateUser',
  }),
  validator(
    'json',
    type({
      id: type('string.uuid').describe('Identifier for the group'),
      userId: type('string.uuid').describe(
        'Identifier for the user whose membership should be updated',
      ),
      permission: type("'member' | 'admin'").describe(
        'The permission the user should have within the group',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
