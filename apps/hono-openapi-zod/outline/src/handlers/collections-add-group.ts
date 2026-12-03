import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                data: z
                  .object({
                    collectionGroupMemberships: z
                      .array(CollectionGroupMembershipSchema)
                      .exactOptional(),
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
    operationId: 'collectionsAddGroup',
  }),
  validator(
    'json',
    z.object({ id: z.uuid(), groupId: z.uuid(), permission: PermissionSchema.exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
