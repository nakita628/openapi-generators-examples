import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StopTextTranslationJobRequestSchema } from '../components'

export const xAmzTargetAwsShineFrontendService20170701StopTextTranslationJobHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob',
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
        'x-amz-target': z.literal('AWSShineFrontendService_20170701.StopTextTranslationJob'),
      }),
    ),
    sValidator('json', StopTextTranslationJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
