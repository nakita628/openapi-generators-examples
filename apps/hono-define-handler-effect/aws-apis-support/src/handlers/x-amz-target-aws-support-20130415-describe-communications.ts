import { Hono } from 'hono'
import { postXAmzTargetAWSSupport20130415DescribeCommunicationsHandler } from '../routes'

export const xAmzTargetAwsSupport20130415DescribeCommunicationsHandler = new Hono().post(
  '/#X-Amz-Target=AWSSupport_20130415.DescribeCommunications',
  postXAmzTargetAWSSupport20130415DescribeCommunicationsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
