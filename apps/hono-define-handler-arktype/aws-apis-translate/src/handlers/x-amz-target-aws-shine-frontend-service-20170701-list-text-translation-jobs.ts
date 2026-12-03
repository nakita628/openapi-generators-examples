import { Hono } from 'hono'
import { postXAmzTargetAWSShineFrontendService20170701ListTextTranslationJobsHandler } from '../routes'

export const xAmzTargetAwsShineFrontendService20170701ListTextTranslationJobsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs',
    postXAmzTargetAWSShineFrontendService20170701ListTextTranslationJobsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
