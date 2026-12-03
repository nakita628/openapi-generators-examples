import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      filters: z
        .object({
          fromDate: z
            .intersection(
              ISO8601DatetimeStringSchema,
              z.any().meta({ description: 'Request to describe Job log filters by date.' }),
            )
            .exactOptional(),
          jobIDs: z
            .intersection(
              DescribeJobsRequestFiltersJobIDsSchema,
              z.any().meta({ description: 'Request to describe Job log filters by job ID.' }),
            )
            .exactOptional(),
          toDate: z
            .intersection(
              ISO8601DatetimeStringSchema,
              z.any().meta({ description: 'Request to describe job log items by last date.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Request to describe Job log filters.' })
        .exactOptional(),
      maxResults: z
        .int()
        .min(1)
        .max(1000)
        .meta({ description: 'Request to describe job log items by max results.' })
        .exactOptional(),
      nextToken: z
        .string()
        .min(0)
        .max(2048)
        .meta({ description: 'Request to describe job log items by next token.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
