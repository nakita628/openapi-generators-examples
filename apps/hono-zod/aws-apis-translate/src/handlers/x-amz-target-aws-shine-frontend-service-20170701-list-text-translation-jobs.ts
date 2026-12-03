import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ListTextTranslationJobsRequestSchema } from '../components'

export const xAmzTargetAwsShineFrontendService20170701ListTextTranslationJobsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs',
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
        'x-amz-target': z.literal('AWSShineFrontendService_20170701.ListTextTranslationJobs'),
      }),
    ),
    sValidator('json', ListTextTranslationJobsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
