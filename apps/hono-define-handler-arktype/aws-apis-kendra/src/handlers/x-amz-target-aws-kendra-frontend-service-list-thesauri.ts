import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceListThesauriHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceListThesauriHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.ListThesauri',
  postXAmzTargetAWSKendraFrontendServiceListThesauriHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
