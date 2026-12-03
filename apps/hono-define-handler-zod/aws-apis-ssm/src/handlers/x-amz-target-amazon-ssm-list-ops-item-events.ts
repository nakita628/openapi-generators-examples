import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMListOpsItemEventsHandler } from '../routes'

export const xAmzTargetAmazonSsmListOpsItemEventsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListOpsItemEvents',
  postXAmzTargetAmazonSSMListOpsItemEventsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
