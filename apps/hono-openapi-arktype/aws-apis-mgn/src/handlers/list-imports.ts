import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UninitializedAccountExceptionSchema,
  ValidationExceptionSchema,
  ListImportsResponseSchema,
  ImportIDsFilterSchema,
} from '../components'

export const listImportsHandler = new Hono().post(
  '/ListImports',
  describeRoute({
    operationId: 'ListImports',
    description: 'List imports.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListImportsResponseSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      'filters?': type({
        'importIDs?': type(ImportIDsFilterSchema).and(
          type('unknown').describe('List imports request filters import IDs.'),
        ),
      }).describe('List imports request filters.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'List imports request max results.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('List imports request next token.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
