import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202StopStreamEncryptionHandler } from '../routes'

export const xAmzTargetKinesis20131202StopStreamEncryptionHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.StopStreamEncryption',
  postXAmzTargetKinesis20131202StopStreamEncryptionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
