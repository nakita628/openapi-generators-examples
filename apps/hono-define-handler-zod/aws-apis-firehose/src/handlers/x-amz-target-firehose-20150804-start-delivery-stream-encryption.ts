import { Hono } from 'hono'
import { postXAmzTargetFirehose20150804StartDeliveryStreamEncryptionHandler } from '../routes'

export const xAmzTargetFirehose20150804StartDeliveryStreamEncryptionHandler = new Hono().post(
  '/#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption',
  postXAmzTargetFirehose20150804StartDeliveryStreamEncryptionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
