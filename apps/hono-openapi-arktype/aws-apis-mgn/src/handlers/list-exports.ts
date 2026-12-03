import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UninitializedAccountExceptionSchema,
  ListExportsResponseSchema,
  ListExportsRequestFiltersExportIDsSchema,
} from '../components'

export const listExportsHandler = new Hono().post(
  '/ListExports',
  describeRoute({
    operationId: 'ListExports',
    description: 'List exports.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListExportsResponseSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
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
        'exportIDs?': type(ListExportsRequestFiltersExportIDsSchema).and(
          type('unknown').describe('List exports request filters export ids.'),
        ),
      }).describe('List exports request filters.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'List export request max results.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('List export request next token.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
