import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ISO8601DatetimeStringSchema, DescribeJobsRequestFiltersJobIDsSchema } from '../components'

export const describeJobsHandler = new Hono().post(
  '/DescribeJobs',
  sValidator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
  sValidator(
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
  sValidator(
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
