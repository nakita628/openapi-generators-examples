import { Hono } from 'hono'
import { postXAmzTargetAWSSupport20130415AddAttachmentsToSetHandler } from '../routes'

export const xAmzTargetAwsSupport20130415AddAttachmentsToSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet',
  postXAmzTargetAWSSupport20130415AddAttachmentsToSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
