import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  RelatedSearchesResponseSchema,
  BadRequestResponse,
  ServerErrorResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const relatedSearchesHandler = new Hono().get(
  '/related_searches',
  describeRoute({
    description:
      'Suggest related search terms. The results are more comprehensive than from `GET /typeahead`. This endpoint is available only in the PRO/ENTERPRISE plan.',
    operationId: 'getRelatedSearches',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RelatedSearchesResponseSchema)),
          },
        },
        description: 'OK',
        headers: {
          'X-ListenAPI-FreeQuota': { $ref: '#/components/headers/X-ListenAPI-FreeQuota' },
          'X-ListenAPI-NextBillingDate': {
            $ref: '#/components/headers/X-ListenAPI-NextBillingDate',
          },
          'X-ListenAPI-Usage': { $ref: '#/components/headers/X-ListenAPI-Usage' },
          'X-listenAPI-Latency-Seconds': {
            $ref: '#/components/headers/X-listenAPI-Latency-Seconds',
          },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '429': TooManyRequestsResponse,
      '5XX': ServerErrorResponse,
    },
    summary: 'Fetch related search terms',
    tags: ['Search API'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ q: Schema.String.annotate({ jsonSchemaExamples: ['evergrande'] }) }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
