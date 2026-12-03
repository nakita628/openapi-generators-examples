import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeInstancePatchStatesForPatchGroupHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeInstancePatchStatesForPatchGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeInstancePatchStatesForPatchGroup',
  postXAmzTargetAmazonSSMDescribeInstancePatchStatesForPatchGroupHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
