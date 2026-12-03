import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StopTextTranslationJobRequestSchema } from '../components'

export const xAmzTargetAwsShineFrontendService20170701StopTextTranslationJobHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob',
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
        'x-amz-target': "'AWSShineFrontendService_20170701.StopTextTranslationJob'",
      }),
    ),
    sValidator('json', StopTextTranslationJobRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
