import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListJobsRequestSchema } from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceListJobsHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs',
  sValidator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('AWSIESnowballJobManagementService.ListJobs'),
    }),
  ),
  sValidator('json', ListJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
