import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ISO8601DatetimeStringSchema, DescribeJobsRequestFiltersJobIDsSchema } from '../components'

export const describeJobsHandler = new Hono().post(
  '/DescribeJobs',
  sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
  sValidator(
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
  sValidator(
    'json',
    type({
      'filters?': type({
        'fromDate?': type(ISO8601DatetimeStringSchema).and(
          type('unknown').describe('Request to describe Job log filters by date.'),
        ),
        'jobIDs?': type(DescribeJobsRequestFiltersJobIDsSchema).and(
          type('unknown').describe('Request to describe Job log filters by job ID.'),
        ),
        'toDate?': type(ISO8601DatetimeStringSchema).and(
          type('unknown').describe('Request to describe job log items by last date.'),
        ),
      }).describe('Request to describe Job log filters.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'Request to describe job log items by max results.',
      ),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('Request to describe job log items by next token.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
