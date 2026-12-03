import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UninitializedAccountExceptionSchema,
  ValidationExceptionSchema,
  DescribeJobLogItemsResponseSchema,
} from '../components'

export const describeJobLogItemsHandler = new Hono().post(
  '/DescribeJobLogItems',
  describeRoute({
    operationId: 'DescribeJobLogItems',
    description: 'Retrieves detailed job log items with paging.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeJobLogItemsResponseSchema) } },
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
      jobID: type('string')
        .and(/^mgnjob-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
        .describe('Request to describe Job log job ID.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'Request to describe Job log item maximum results.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Request to describe Job log next token.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
