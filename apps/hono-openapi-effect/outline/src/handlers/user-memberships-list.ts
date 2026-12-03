import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(
                    Schema.Struct({
                      memberships: Schema.optionalKey(Schema.Array(MembershipSchema)),
                      documents: Schema.optionalKey(Schema.Array(DocumentSchema)),
                    }),
                  ),
                  pagination: Schema.optionalKey(PaginationSchema),
                  policies: Schema.optionalKey(Schema.Array(PolicySchema)),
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
  validator('json', Schema.toStandardSchemaV1(PaginationSchema)),
  (c) => { throw new Error('Not implemented') },
)
