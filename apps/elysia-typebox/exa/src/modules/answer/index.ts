import { Elysia } from 'elysia'
import {
  AnswerRequestSchema,
  AnswerResponseSchema,
  CostDollarsOutputSchema,
  ErrorResponseSchema,
  JsonValueSchema,
} from '../../components/schemas'
import { AnswerModel } from './model'

export const answer = new Elysia()
  .model({
    AnswerRequest: AnswerRequestSchema,
    AnswerResponse: AnswerResponseSchema,
    CostDollarsOutput: CostDollarsOutputSchema,
    ErrorResponse: ErrorResponseSchema,
    JsonValue: JsonValueSchema,
  })
  .post('/answer', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AnswerRequest',
    response: {
      200: 'AnswerResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      429: 'ErrorResponse',
      500: 'ErrorResponse',
      503: 'ErrorResponse',
    },
    detail: {
      tags: [],
      summary: 'Answer',
      description:
        'Performs a search based on the query and generates either a direct answer or a detailed summary with citations, depending on the query type.',
      operationId: 'answer',
    },
  })
