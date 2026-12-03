import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  SearchRequestSchema,
  SearchResponseSchema,
  ErrorResponseSchema,
  X402PaymentChallengeSchema,
  SearchStreamChunkSchema,
  BadRequestResponseResponse,
  UnauthorizedResponseResponse,
  ForbiddenResponseResponse,
  TooManyRequestsResponseResponse,
  InternalServerErrorResponseResponse,
  ServiceUnavailableResponseResponse,
} from '../components'

export const searchHandler = new Hono().post(
  '/search',
  describeRoute({
    operationId: 'search',
    summary: 'Search',
    description:
      'Perform a search with an Exa prompt-engineered query and retrieve a list of relevant results. Optionally get contents.',
    responses: {
      '200': {
        description: 'OK',
        headers: {
          'x-request-id': { $ref: '#/components/headers/XRequestId' },
          'x-exa-queued': { $ref: '#/components/headers/XExaQueued' },
          'x-exa-queue-ms': { $ref: '#/components/headers/XExaQueueMs' },
        },
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(SearchResponseSchema)) },
          'text/event-stream': {
            schema: resolver(Schema.toStandardSchemaV1(SearchStreamChunkSchema)),
          },
        },
      },
      '400': BadRequestResponseResponse,
      '401': UnauthorizedResponseResponse,
      '402': {
        description:
          'Payment required. API-key requests receive the standard error envelope when the team is out of credits or a spending budget is exceeded. On x402-priced endpoints, requests without an API key receive an x402 payment challenge with tag `X402_PAYMENT_REQUIRED` that describes how to pay.',
        headers: { 'x-request-id': { $ref: '#/components/headers/XRequestId' } },
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Union([ErrorResponseSchema, X402PaymentChallengeSchema]),
              ),
            ),
          },
        },
      },
      '403': ForbiddenResponseResponse,
      '429': TooManyRequestsResponseResponse,
      '500': InternalServerErrorResponseResponse,
      '503': ServiceUnavailableResponseResponse,
    },
  }),
  validator('json', Schema.toStandardSchemaV1(SearchRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
