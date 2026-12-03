import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TypeaheadResponseSchema,
  BadRequestResponse,
  ServerErrorResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const typeaheadHandler = new Hono().get(
  '/typeahead',
  describeRoute({
    description: 'Suggest search terms, podcast genres, and podcasts.',
    operationId: 'typeahead',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(TypeaheadResponseSchema) } },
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
    summary: 'Typeahead search',
    tags: ['Search API'],
  }),
  validator(
    'query',
    v.object({
      q: v.pipe(v.string(), v.metadata({ examples: ['star wars'] })),
      show_podcasts: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
          '0',
        ),
        v.metadata({ examples: [1], default: 0 }),
      ),
      show_genres: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
          '0',
        ),
        v.metadata({ examples: [1], default: 0 }),
      ),
      safe_mode: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
          '0',
        ),
        v.metadata({ examples: [0], default: 0 }),
      ),
    }),
  ),
  validator('header', v.object({ 'x-listenapi-key': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
