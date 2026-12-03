import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202DescribeStreamHandler } from '../routes'

export const xAmzTargetKinesis20131202DescribeStreamHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.DescribeStream',
  postXAmzTargetKinesis20131202DescribeStreamHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
