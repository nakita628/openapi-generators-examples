import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PermissionSchema,
  PaginationSchema,
  UserSchema,
  MembershipSchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const collectionsMembershipsHandler = new Hono().post(
  '/collections.memberships',
  describeRoute({
    tags: ['Collections'],
    summary: 'List all collection memberships',
    description:
      "This method allows you to list a collections individual memberships. It's important to note that memberships returned from this endpoint do not include group memberships.",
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
                pagination: PaginationSchema.exactOptional(),
              }),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'collectionsMemberships',
  }),
  validator(
    'json',
    z.intersection(
      PaginationSchema,
      z.object({
        id: z.uuid().meta({ description: 'Identifier for the collection' }),
        query: z
          .string()
          .meta({ description: 'Filter memberships by user names', examples: ['jenny'] })
          .exactOptional(),
        permission: PermissionSchema.exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
