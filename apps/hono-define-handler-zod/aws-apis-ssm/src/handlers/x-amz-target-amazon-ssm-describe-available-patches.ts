import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeAvailablePatchesHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeAvailablePatchesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeAvailablePatches',
  postXAmzTargetAmazonSSMDescribeAvailablePatchesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
