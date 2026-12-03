import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceCreateThesaurusHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceCreateThesaurusHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.CreateThesaurus',
  postXAmzTargetAWSKendraFrontendServiceCreateThesaurusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
