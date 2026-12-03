import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeInstanceInformationHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeInstanceInformationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeInstanceInformation',
  postXAmzTargetAmazonSSMDescribeInstanceInformationHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
