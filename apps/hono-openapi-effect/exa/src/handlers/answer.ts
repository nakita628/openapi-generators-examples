import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AnswerRequestSchema,
  AnswerResponseSchema,
  AnswerStreamChunkSchema,
  BadRequestResponseResponse,
  UnauthorizedResponseResponse,
  ForbiddenResponseResponse,
  TooManyRequestsResponseResponse,
  InternalServerErrorResponseResponse,
  ServiceUnavailableResponseResponse,
  PaymentRequiredResponseResponse,
} from '../components'

export const answerHandler = new Hono().post(
  '/answer',
  describeRoute({
    operationId: 'answer',
    summary: 'Answer',
    description:
      'Performs a search based on the query and generates either a direct answer or a detailed summary with citations, depending on the query type.',
    responses: {
      '200': {
        description: 'OK',
        headers: {
          'x-request-id': { $ref: '#/components/headers/XRequestId' },
          'x-exa-queued': { $ref: '#/components/headers/XExaQueued' },
          'x-exa-queue-ms': { $ref: '#/components/headers/XExaQueueMs' },
        },
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(AnswerResponseSchema)) },
          'text/event-stream': {
            schema: resolver(Schema.toStandardSchemaV1(AnswerStreamChunkSchema)),
          },
        },
      },
      '400': BadRequestResponseResponse,
      '401': UnauthorizedResponseResponse,
      '402': PaymentRequiredResponseResponse,
      '403': ForbiddenResponseResponse,
      '429': TooManyRequestsResponseResponse,
      '500': InternalServerErrorResponseResponse,
      '503': ServiceUnavailableResponseResponse,
    },
  }),
  validator('json', Schema.toStandardSchemaV1(AnswerRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
