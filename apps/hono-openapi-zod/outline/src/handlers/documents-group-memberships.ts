import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PermissionSchema,
  PaginationSchema,
  GroupSchema,
  CollectionGroupMembershipSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsGroupMembershipsHandler = new Hono().post(
  '/documents.group_memberships',
  describeRoute({
    tags: ['Documents'],
    summary: 'List document group memberships',
    description: "This method allows you to list a document's group memberships.",
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: z
                  .object({
                    groups: z.array(GroupSchema).exactOptional(),
                    groupMemberships: z.array(CollectionGroupMembershipSchema).exactOptional(),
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
    operationId: 'documentsGroupMemberships',
  }),
  validator(
    'json',
    z.intersection(
      PaginationSchema,
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          }),
        query: z
          .string()
          .meta({ description: 'Filter memberships by group names' })
          .exactOptional(),
        permission: PermissionSchema.exactOptional(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
