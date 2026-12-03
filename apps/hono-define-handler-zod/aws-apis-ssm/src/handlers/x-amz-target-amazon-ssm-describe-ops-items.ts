import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeOpsItemsHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeOpsItemsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeOpsItems',
  postXAmzTargetAmazonSSMDescribeOpsItemsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
