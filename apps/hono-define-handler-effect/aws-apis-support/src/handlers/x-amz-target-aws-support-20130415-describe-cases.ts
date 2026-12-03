import { Hono } from 'hono'
import { postXAmzTargetAWSSupport20130415DescribeCasesHandler } from '../routes'

export const xAmzTargetAwsSupport20130415DescribeCasesHandler = new Hono().post(
  '/#X-Amz-Target=AWSSupport_20130415.DescribeCases',
  postXAmzTargetAWSSupport20130415DescribeCasesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
