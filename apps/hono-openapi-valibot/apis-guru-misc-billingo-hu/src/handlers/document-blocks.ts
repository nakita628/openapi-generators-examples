import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DocumentBlockListSchema,
  BadRequestResponse,
  ServerErrorResponse,
  UnauthorizedResponse,
  UnprocessableEntityResponse,
} from '../components'

export const documentBlocksHandler = new Hono().get(
  '/document-blocks',
  describeRoute({
    description:
      'Returns a list of your document blocks. The document blocks are returned sorted by creation date, with the most recent document blocks appearing first.',
    operationId: 'ListDocumentBlock',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(DocumentBlockListSchema) } },
        description: 'Success response',
        headers: {
          'Retry-After': {
            description: 'How many seconds you have to wait before making new request.',
            schema: { format: 'int32', type: 'integer' },
          },
          'X-RateLimit-Limit': {
            description: 'Request limit per minute.',
            schema: { format: 'int32', type: 'integer' },
          },
          'X-RateLimit-Remaining': {
            description: 'The number of requests left for the time window.',
            schema: { format: 'int32', type: 'integer' },
          },
          'X-RateLimit-Reset': {
            description: 'The timestamp at which the current rate limit window resets.',
            schema: { format: 'int32', type: 'integer' },
          },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '422': UnprocessableEntityResponse,
      '500': ServerErrorResponse,
    },
    summary: 'List all document blocks',
    tags: ['DocumentBlock'],
  }),
  validator(
    'query',
    v.object({
      page: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
      per_page: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          '25',
        ),
        v.metadata({ default: 25 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
