import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  PermissionSchema,
  CollectionGroupMembershipSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const collectionsAddGroupHandler = new Hono().post(
  '/collections.add_group',
  describeRoute({
    tags: ['Collections'],
    summary: 'Add a group to a collection',
    description: 'This method allows you to give all members in a group access to a collection.',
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
                      collectionGroupMemberships: Schema.optionalKey(
                        Schema.Array(CollectionGroupMembershipSchema),
                      ),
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
    operationId: 'collectionsAddGroup',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()),
        groupId: Schema.String.check(Schema.isUUID()),
        permission: Schema.optionalKey(PermissionSchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
