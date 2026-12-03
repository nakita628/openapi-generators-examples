import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListDominantLanguageDetectionJobsRequestSchema } from '../components'

export const xAmzTargetComprehend20171127ListDominantLanguageDetectionJobsHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ListDominantLanguageDetectionJobs',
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
      'x-amz-target': z.literal('Comprehend_20171127.ListDominantLanguageDetectionJobs'),
    }),
  ),
  sValidator('json', ListDominantLanguageDetectionJobsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
