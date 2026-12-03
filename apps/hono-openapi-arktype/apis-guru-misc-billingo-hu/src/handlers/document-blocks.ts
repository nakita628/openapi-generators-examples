import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
