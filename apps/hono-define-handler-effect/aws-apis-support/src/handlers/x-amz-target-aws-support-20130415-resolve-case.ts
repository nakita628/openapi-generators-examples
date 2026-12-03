import { Hono } from 'hono'
import { postXAmzTargetAWSSupport20130415ResolveCaseHandler } from '../routes'

export const xAmzTargetAwsSupport20130415ResolveCaseHandler = new Hono().post(
  '/#X-Amz-Target=AWSSupport_20130415.ResolveCase',
  postXAmzTargetAWSSupport20130415ResolveCaseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
