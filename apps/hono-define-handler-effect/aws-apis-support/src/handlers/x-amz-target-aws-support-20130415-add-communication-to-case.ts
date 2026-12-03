import { Hono } from 'hono'
import { postXAmzTargetAWSSupport20130415AddCommunicationToCaseHandler } from '../routes'

export const xAmzTargetAwsSupport20130415AddCommunicationToCaseHandler = new Hono().post(
  '/#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase',
  postXAmzTargetAWSSupport20130415AddCommunicationToCaseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
