import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UninitializedAccountExceptionSchema,
  ValidationExceptionSchema,
  DescribeJobsResponseSchema,
  ISO8601DatetimeStringSchema,
  DescribeJobsRequestFiltersJobIDsSchema,
} from '../components'

export const describeJobsHandler = new Hono().post(
  '/DescribeJobs',
  describeRoute({
    operationId: 'DescribeJobs',
    description:
      'Returns a list of Jobs. Use the JobsID and fromDate and toData filters to limit which jobs are returned. The response is sorted by creationDataTime - latest date first. Jobs are normally created by the StartTest, StartCutover, and TerminateTargetInstances APIs. Jobs are also created by DiagnosticLaunch and TerminateDiagnosticInstances, which are APIs available only to *Support* and only used in response to relevant support tickets.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeJobsResponseSchema) } },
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
