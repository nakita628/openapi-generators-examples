import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceUpdateThesaurusHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceUpdateThesaurusHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.UpdateThesaurus',
  postXAmzTargetAWSKendraFrontendServiceUpdateThesaurusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
