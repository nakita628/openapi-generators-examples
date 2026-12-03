import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  AccessRequestSchema,
  PolicySchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const accessRequestsApproveHandler = new Hono().post(
  '/accessRequests.approve',
  describeRoute({
    tags: ['AccessRequests'],
    summary: 'Approve an access request',
    description:
      'Approve a pending access request, granting the requesting user a membership on the document with the specified permission.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(AccessRequestSchema),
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
    operationId: 'accessRequestsApprove',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the access request.',
        }),
        permission: Schema.Literals(['read', 'read_write', 'admin'])
          .pipe(Schema.withDecodingDefault(Effect.succeed('read')))
          .annotate({ description: 'The permission to grant the requesting user.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
