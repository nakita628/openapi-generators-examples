import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeInstancePatchesHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeInstancePatchesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeInstancePatches',
  postXAmzTargetAmazonSSMDescribeInstancePatchesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
