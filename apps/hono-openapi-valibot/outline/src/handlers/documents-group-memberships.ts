import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  data: v.partial(
                    v.object({
                      groups: v.array(GroupSchema),
                      groupMemberships: v.array(CollectionGroupMembershipSchema),
                    }),
                  ),
                  pagination: PaginationSchema,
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
    operationId: 'documentsGroupMemberships',
  }),
  validator(
    'json',
    v.intersect([
      PaginationSchema,
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.description('Filter memberships by group names'))),
        permission: v.optional(PermissionSchema),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
