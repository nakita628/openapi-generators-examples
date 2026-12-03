import { Hono } from 'hono'
import { postXAmzTargetFirehose20150804CreateDeliveryStreamHandler } from '../routes'

export const xAmzTargetFirehose20150804CreateDeliveryStreamHandler = new Hono().post(
  '/#X-Amz-Target=Firehose_20150804.CreateDeliveryStream',
  postXAmzTargetFirehose20150804CreateDeliveryStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
