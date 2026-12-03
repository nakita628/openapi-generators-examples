import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DefendDisputeRequestSchema,
  DefendDisputeResponseSchema,
  ServiceErrorSchema,
} from '../components'

export const defendDisputeHandler = new Hono().post(
  '/defendDispute',
  describeRoute({
    tags: ['General'],
    summary: 'Defend a dispute',
    description: 'Defends a specific dispute.',
    operationId: 'post-defendDispute',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'defend-dispute': {
                $ref: '#/components/examples/post-defendDispute-defend-dispute-200',
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(DefendDisputeResponseSchema)),
          },
        },
        description: 'OK - the request has succeeded.',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Bad Request - a problem reading or understanding the request.',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unauthorized - authentication required.',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Forbidden - insufficient permissions to process the request.',
      },
      '422': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unprocessable Entity - a request validation error.',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Internal Server Error - the server could not process the request.',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(DefendDisputeRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
