import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PermissionSchema,
  PaginationSchema,
  UserSchema,
  MembershipSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsMembershipsHandler = new Hono().post(
  '/documents.memberships',
  describeRoute({
    tags: ['Documents'],
    summary: 'List document memberships',
    description:
      'Users with direct membership to a document. To list all users with access to a document use `documents.users`.',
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
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'documentsMemberships',
  }),
  validator(
    'json',
    z.object({
      id: z
        .string()
        .meta({
          description:
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          examples: ['hDYep1TPAM'],
        }),
      query: z
        .string()
        .meta({ description: 'If set, will filter the results by user name' })
        .exactOptional(),
      permission: PermissionSchema.exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
