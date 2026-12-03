import { Elysia } from 'elysia'
import {
  BatchRequestSchema,
  BatchRequestActionSchema,
  BatchResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
} from '../../components/schemas'
import { BatchModel } from './model'

export const batch = new Elysia()
  .model({
    BatchRequest: BatchRequestSchema,
    BatchRequestAction: BatchRequestActionSchema,
    BatchResponse: BatchResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
  })
  .post('/batch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: BatchModel.createBatchRequestQuery,
    body: BatchModel.createBatchRequestBody,
    response: {
      200: BatchModel.createBatchRequestResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Batch API'],
      summary: 'Submit parallel requests',
      description: "Make multiple requests in parallel to Asana's API.",
      operationId: 'createBatchRequest',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
