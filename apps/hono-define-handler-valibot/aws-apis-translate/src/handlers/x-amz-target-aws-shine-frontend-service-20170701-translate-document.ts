import { Hono } from 'hono'
import { postXAmzTargetAWSShineFrontendService20170701TranslateDocumentHandler } from '../routes'

export const xAmzTargetAwsShineFrontendService20170701TranslateDocumentHandler = new Hono().post(
  '/#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument',
  postXAmzTargetAWSShineFrontendService20170701TranslateDocumentHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
