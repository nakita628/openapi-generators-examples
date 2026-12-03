import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccessRequestSchema,
  PolicySchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const accessRequestsCreateHandler = new Hono().post(
  '/accessRequests.create',
  describeRoute({
    tags: ['AccessRequests'],
    summary: 'Create an access request',
    description:
      'Request access to a document. The request will be sent to users with permission to share the document for approval or dismissal.',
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
    operationId: 'accessRequestsCreate',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        documentId: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Identifier for the document to request access to.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
