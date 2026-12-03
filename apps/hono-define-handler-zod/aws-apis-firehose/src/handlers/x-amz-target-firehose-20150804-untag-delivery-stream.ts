import { Hono } from 'hono'
import { postXAmzTargetFirehose20150804UntagDeliveryStreamHandler } from '../routes'

export const xAmzTargetFirehose20150804UntagDeliveryStreamHandler = new Hono().post(
  '/#X-Amz-Target=Firehose_20150804.UntagDeliveryStream',
  postXAmzTargetFirehose20150804UntagDeliveryStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
