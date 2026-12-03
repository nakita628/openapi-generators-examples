import { Hono } from 'hono'
import { postXAmzTargetAWSShineFrontendService20170701ListLanguagesHandler } from '../routes'

export const xAmzTargetAwsShineFrontendService20170701ListLanguagesHandler = new Hono().post(
  '/#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages',
  postXAmzTargetAWSShineFrontendService20170701ListLanguagesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
