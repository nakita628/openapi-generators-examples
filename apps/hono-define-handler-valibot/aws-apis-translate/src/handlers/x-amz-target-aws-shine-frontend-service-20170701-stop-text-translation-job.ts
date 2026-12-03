import { Hono } from 'hono'
import { postXAmzTargetAWSShineFrontendService20170701StopTextTranslationJobHandler } from '../routes'

export const xAmzTargetAwsShineFrontendService20170701StopTextTranslationJobHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob',
    postXAmzTargetAWSShineFrontendService20170701StopTextTranslationJobHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
