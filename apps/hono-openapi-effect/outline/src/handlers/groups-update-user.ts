import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(
                    Schema.Struct({
                      users: Schema.optionalKey(Schema.Array(UserSchema)),
                      groups: Schema.optionalKey(Schema.Array(GroupSchema)),
                      groupMemberships: Schema.optionalKey(Schema.Array(GroupMembershipSchema)),
                    }),
                  ),
                }),
              ),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the group',
        }),
        userId: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the user whose membership should be updated',
        }),
        permission: Schema.Literals(['member', 'admin']).annotate({
          description: 'The permission the user should have within the group',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
