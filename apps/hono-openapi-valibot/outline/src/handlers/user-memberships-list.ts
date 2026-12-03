import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  PaginationSchema,
  DocumentSchema,
  MembershipSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const userMembershipsListHandler = new Hono().post(
  '/userMemberships.list',
  describeRoute({
    tags: ['UserMemberships'],
    summary: 'List document memberships',
    description:
      'List the documents that have been shared directly with the authenticated user, along with the associated membership records.',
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
                      memberships: v.array(MembershipSchema),
                      documents: v.array(DocumentSchema),
                    }),
                  ),
                  pagination: PaginationSchema,
                  policies: v.array(PolicySchema),
                }),
              ),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'userMembershipsList',
  }),
  validator('json', PaginationSchema),
  (c) => { throw new Error('Not implemented') },
)
