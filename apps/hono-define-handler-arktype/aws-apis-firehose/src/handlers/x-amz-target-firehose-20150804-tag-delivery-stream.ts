import { Hono } from 'hono'
import { postXAmzTargetFirehose20150804TagDeliveryStreamHandler } from '../routes'

export const xAmzTargetFirehose20150804TagDeliveryStreamHandler = new Hono().post(
  '/#X-Amz-Target=Firehose_20150804.TagDeliveryStream',
  postXAmzTargetFirehose20150804TagDeliveryStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
