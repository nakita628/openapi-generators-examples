import { Hono } from 'hono'
import { postXAmzTargetFirehose20150804ListDeliveryStreamsHandler } from '../routes'

export const xAmzTargetFirehose20150804ListDeliveryStreamsHandler = new Hono().post(
  '/#X-Amz-Target=Firehose_20150804.ListDeliveryStreams',
  postXAmzTargetFirehose20150804ListDeliveryStreamsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
