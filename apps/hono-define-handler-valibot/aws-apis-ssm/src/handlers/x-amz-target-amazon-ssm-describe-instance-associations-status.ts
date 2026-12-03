import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeInstanceAssociationsStatusHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeInstanceAssociationsStatusHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus',
  postXAmzTargetAmazonSSMDescribeInstanceAssociationsStatusHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
