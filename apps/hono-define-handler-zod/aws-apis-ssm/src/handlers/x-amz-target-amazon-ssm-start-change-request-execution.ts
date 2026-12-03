import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMStartChangeRequestExecutionHandler } from '../routes'

export const xAmzTargetAmazonSsmStartChangeRequestExecutionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.StartChangeRequestExecution',
  postXAmzTargetAmazonSSMStartChangeRequestExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
