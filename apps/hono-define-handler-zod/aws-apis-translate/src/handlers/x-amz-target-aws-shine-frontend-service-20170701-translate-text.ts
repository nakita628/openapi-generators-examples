import { Hono } from 'hono'
import { postXAmzTargetAWSShineFrontendService20170701TranslateTextHandler } from '../routes'

export const xAmzTargetAwsShineFrontendService20170701TranslateTextHandler = new Hono().post(
  '/#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText',
  postXAmzTargetAWSShineFrontendService20170701TranslateTextHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
