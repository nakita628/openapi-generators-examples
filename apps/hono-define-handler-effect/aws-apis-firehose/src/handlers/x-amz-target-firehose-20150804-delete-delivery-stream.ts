import { Hono } from 'hono'
import { postXAmzTargetFirehose20150804DeleteDeliveryStreamHandler } from '../routes'

export const xAmzTargetFirehose20150804DeleteDeliveryStreamHandler = new Hono().post(
  '/#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream',
  postXAmzTargetFirehose20150804DeleteDeliveryStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
