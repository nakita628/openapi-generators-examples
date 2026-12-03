import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeParametersHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeParametersHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeParameters',
  postXAmzTargetAmazonSSMDescribeParametersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
