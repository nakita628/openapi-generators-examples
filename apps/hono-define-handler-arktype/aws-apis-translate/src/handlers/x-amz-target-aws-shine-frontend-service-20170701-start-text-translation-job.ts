import { Hono } from 'hono'
import { postXAmzTargetAWSShineFrontendService20170701StartTextTranslationJobHandler } from '../routes'

export const xAmzTargetAwsShineFrontendService20170701StartTextTranslationJobHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob',
    postXAmzTargetAWSShineFrontendService20170701StartTextTranslationJobHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
