import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PermissionSchema,
  UserSchema,
  MembershipSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const collectionsAddUserHandler = new Hono().post(
  '/collections.add_user',
  describeRoute({
    tags: ['Collections'],
    summary: 'Add a collection user',
    description: 'This method allows you to add a user membership to the specified collection.',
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
                    memberships: z.array(MembershipSchema).exactOptional(),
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
    operationId: 'collectionsAddUser',
  }),
  validator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Identifier for the collection' }),
      userId: z.uuid().meta({ description: 'Identifier for the user to add to the collection' }),
      permission: PermissionSchema.exactOptional(),
      owner: z
        .boolean()
        .meta({
          description:
            'Whether the user is an owner of the collection. Owners are responsible for the collection and can manage its access. An owner must be granted the manage permission.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
