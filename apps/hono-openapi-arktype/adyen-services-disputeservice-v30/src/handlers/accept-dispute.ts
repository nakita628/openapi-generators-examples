import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  AcceptDisputeRequestSchema,
  AcceptDisputeResponseSchema,
  ServiceErrorSchema,
} from '../components'

export const acceptDisputeHandler = new Hono().post(
  '/acceptDispute',
  describeRoute({
    tags: ['General'],
    summary: 'Accept a dispute',
    description: 'Accepts a specific dispute.',
    operationId: 'post-acceptDispute',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'accept-dispute': {
                $ref: '#/components/examples/post-acceptDispute-accept-dispute-200',
              },
            },
            schema: resolver(AcceptDisputeResponseSchema),
          },
        },
        description: 'OK - the request has succeeded.',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Bad Request - a problem reading or understanding the request.',
      },
      '401': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Unauthorized - authentication required.',
      },
      '403': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Forbidden - insufficient permissions to process the request.',
      },
      '422': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Unprocessable Entity - a request validation error.',
      },
      '500': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Internal Server Error - the server could not process the request.',
      },
    },
  }),
  validator('json', AcceptDisputeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
