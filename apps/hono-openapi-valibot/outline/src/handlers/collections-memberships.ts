import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  data: v.partial(
                    v.object({
                      users: v.array(UserSchema),
                      memberships: v.array(MembershipSchema),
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
    operationId: 'collectionsMemberships',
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
            v.description('Filter memberships by user names'),
            v.metadata({ examples: ['jenny'] }),
          ),
        ),
        permission: v.optional(PermissionSchema),
      }),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
