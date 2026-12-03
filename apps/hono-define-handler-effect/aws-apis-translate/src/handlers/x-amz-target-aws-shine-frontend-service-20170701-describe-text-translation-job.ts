import { Hono } from 'hono'
import { postXAmzTargetAWSShineFrontendService20170701DescribeTextTranslationJobHandler } from '../routes'

export const xAmzTargetAwsShineFrontendService20170701DescribeTextTranslationJobHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob',
    postXAmzTargetAWSShineFrontendService20170701DescribeTextTranslationJobHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
