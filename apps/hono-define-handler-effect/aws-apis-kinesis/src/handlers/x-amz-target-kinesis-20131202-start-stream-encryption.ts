import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202StartStreamEncryptionHandler } from '../routes'

export const xAmzTargetKinesis20131202StartStreamEncryptionHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.StartStreamEncryption',
  postXAmzTargetKinesis20131202StartStreamEncryptionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
