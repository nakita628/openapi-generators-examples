import { Hono } from 'hono'
import { postXAmzTargetFirehose20150804DescribeDeliveryStreamHandler } from '../routes'

export const xAmzTargetFirehose20150804DescribeDeliveryStreamHandler = new Hono().post(
  '/#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream',
  postXAmzTargetFirehose20150804DescribeDeliveryStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
