import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeInventoryDeletionsHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeInventoryDeletionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeInventoryDeletions',
  postXAmzTargetAmazonSSMDescribeInventoryDeletionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
