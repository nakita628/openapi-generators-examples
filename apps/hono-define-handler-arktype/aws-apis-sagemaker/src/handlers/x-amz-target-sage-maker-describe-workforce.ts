import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeWorkforceHandler } from '../routes'

export const xAmzTargetSageMakerDescribeWorkforceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeWorkforce',
  postXAmzTargetSageMakerDescribeWorkforceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
