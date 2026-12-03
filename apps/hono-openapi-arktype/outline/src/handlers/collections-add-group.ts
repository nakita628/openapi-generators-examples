import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                'data?': type({
                  'collectionGroupMemberships?': type(CollectionGroupMembershipSchema).array(),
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
    operationId: 'collectionsAddGroup',
  }),
  validator(
    'json',
    type({ id: 'string.uuid', groupId: 'string.uuid', 'permission?': PermissionSchema }),
  ),
  (c) => { throw new Error('Not implemented') },
)
