import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  PermissionSchema,
  PaginationSchema,
  GroupSchema,
  CollectionGroupMembershipSchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const collectionsGroupMembershipsHandler = new Hono().post(
  '/collections.group_memberships',
  describeRoute({
    tags: ['Collections'],
    summary: 'List all collection group members',
    description:
      'This method allows you to list a collections group memberships. This is the list of groups that have been given access to the collection.',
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
                      collectionGroupMemberships: v.array(CollectionGroupMembershipSchema),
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
      '429': RateLimitedResponse,
    },
    operationId: 'collectionsGroupMemberships',
  }),
  validator(
    'json',
    v.intersect([
      PaginationSchema,
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the collection'),
        ),
        query: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter memberships by group names'),
            v.metadata({ examples: ['developers'] }),
          ),
        ),
        permission: v.optional(PermissionSchema),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
