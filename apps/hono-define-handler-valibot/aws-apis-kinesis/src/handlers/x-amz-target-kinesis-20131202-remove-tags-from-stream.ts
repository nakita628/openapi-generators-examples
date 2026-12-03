import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202RemoveTagsFromStreamHandler } from '../routes'

export const xAmzTargetKinesis20131202RemoveTagsFromStreamHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream',
  postXAmzTargetKinesis20131202RemoveTagsFromStreamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
