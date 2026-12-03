import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMListCommandsHandler } from '../routes'

export const xAmzTargetAmazonSsmListCommandsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListCommands',
  postXAmzTargetAmazonSSMListCommandsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
