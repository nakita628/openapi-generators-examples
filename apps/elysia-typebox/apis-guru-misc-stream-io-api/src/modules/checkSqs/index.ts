import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  CheckSQSRequestSchema,
  CheckSQSResponseSchema,
} from '../../components/schemas'
import { CheckSqsModel } from './model'

export const checkSqs = new Elysia()
  .model({
    APIError: APIErrorSchema,
    CheckSQSRequest: CheckSQSRequestSchema,
    CheckSQSResponse: CheckSQSResponseSchema,
  })
  .post('/check_sqs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CheckSQSRequest',
    response: { 201: 'CheckSQSResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Settings', 'Testing'],
      summary: 'Check SQS',
      description: 'Validates Amazon SQS credentials',
      operationId: 'CheckSQS',
    },
  })
