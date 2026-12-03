import { Hono } from 'hono'
import { postXAmzTargetAWSSupport20130415CreateCaseHandler } from '../routes'

export const xAmzTargetAwsSupport20130415CreateCaseHandler = new Hono().post(
  '/#X-Amz-Target=AWSSupport_20130415.CreateCase',
  postXAmzTargetAWSSupport20130415CreateCaseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
