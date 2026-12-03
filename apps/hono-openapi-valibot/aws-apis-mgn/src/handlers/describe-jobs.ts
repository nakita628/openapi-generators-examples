import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.partial(
      v.object({
        filters: v.pipe(
          v.partial(
            v.object({
              fromDate: v.intersect([
                ISO8601DatetimeStringSchema,
                v.pipe(v.any(), v.description('Request to describe Job log filters by date.')),
              ]),
              jobIDs: v.intersect([
                DescribeJobsRequestFiltersJobIDsSchema,
                v.pipe(v.any(), v.description('Request to describe Job log filters by job ID.')),
              ]),
              toDate: v.intersect([
                ISO8601DatetimeStringSchema,
                v.pipe(v.any(), v.description('Request to describe job log items by last date.')),
              ]),
            }),
          ),
          v.description('Request to describe Job log filters.'),
        ),
        maxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          v.description('Request to describe job log items by max results.'),
        ),
        nextToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2048)),
          v.description('Request to describe job log items by next token.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
