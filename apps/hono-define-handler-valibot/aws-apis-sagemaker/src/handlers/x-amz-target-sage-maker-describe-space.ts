import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeSpaceHandler } from '../routes'

export const xAmzTargetSageMakerDescribeSpaceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeSpace',
  postXAmzTargetSageMakerDescribeSpaceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
