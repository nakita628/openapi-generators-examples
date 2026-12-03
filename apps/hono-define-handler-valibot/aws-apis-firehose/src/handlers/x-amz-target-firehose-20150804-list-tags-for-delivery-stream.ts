import { Hono } from 'hono'
import { postXAmzTargetFirehose20150804ListTagsForDeliveryStreamHandler } from '../routes'

export const xAmzTargetFirehose20150804ListTagsForDeliveryStreamHandler = new Hono().post(
  '/#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream',
  postXAmzTargetFirehose20150804ListTagsForDeliveryStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
