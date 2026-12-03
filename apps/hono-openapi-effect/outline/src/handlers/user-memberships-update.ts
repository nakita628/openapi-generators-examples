import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  MembershipSchema,
  PolicySchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const userMembershipsUpdateHandler = new Hono().post(
  '/userMemberships.update',
  describeRoute({
    tags: ['UserMemberships'],
    summary: 'Update a document membership',
    description:
      "Update the authenticated user's membership of a shared document, used to reorder documents in the sidebar.",
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(MembershipSchema),
                  policies: Schema.optionalKey(Schema.Array(PolicySchema)),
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
    operationId: 'userMembershipsUpdate',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the membership.',
        }),
        index: Schema.String.annotate({
          description: 'The fractional index to move the document to in the sidebar.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
