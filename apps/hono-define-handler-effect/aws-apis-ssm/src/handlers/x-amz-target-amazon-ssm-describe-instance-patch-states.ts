import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeInstancePatchStatesHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeInstancePatchStatesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeInstancePatchStates',
  postXAmzTargetAmazonSSMDescribeInstancePatchStatesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
