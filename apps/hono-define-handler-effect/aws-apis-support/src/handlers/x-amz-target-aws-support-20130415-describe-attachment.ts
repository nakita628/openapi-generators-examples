import { Hono } from 'hono'
import { postXAmzTargetAWSSupport20130415DescribeAttachmentHandler } from '../routes'

export const xAmzTargetAwsSupport20130415DescribeAttachmentHandler = new Hono().post(
  '/#X-Amz-Target=AWSSupport_20130415.DescribeAttachment',
  postXAmzTargetAWSSupport20130415DescribeAttachmentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
