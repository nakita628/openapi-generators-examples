import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202DescribeStreamSummaryHandler } from '../routes'

export const xAmzTargetKinesis20131202DescribeStreamSummaryHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary',
  postXAmzTargetKinesis20131202DescribeStreamSummaryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
