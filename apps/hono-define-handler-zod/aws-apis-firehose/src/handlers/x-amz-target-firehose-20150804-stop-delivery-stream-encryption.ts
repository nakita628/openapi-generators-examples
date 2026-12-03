import { Hono } from 'hono'
import { postXAmzTargetFirehose20150804StopDeliveryStreamEncryptionHandler } from '../routes'

export const xAmzTargetFirehose20150804StopDeliveryStreamEncryptionHandler = new Hono().post(
  '/#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption',
  postXAmzTargetFirehose20150804StopDeliveryStreamEncryptionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
