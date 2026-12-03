import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'documentsMemberships',
  }),
  validator(
    'json',
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        v.metadata({ examples: ['hDYep1TPAM'] }),
      ),
      query: v.optional(
        v.pipe(v.string(), v.description('If set, will filter the results by user name')),
      ),
      permission: v.optional(PermissionSchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
