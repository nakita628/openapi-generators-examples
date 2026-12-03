import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceDeleteThesaurusHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceDeleteThesaurusHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.DeleteThesaurus',
  postXAmzTargetAWSKendraFrontendServiceDeleteThesaurusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
