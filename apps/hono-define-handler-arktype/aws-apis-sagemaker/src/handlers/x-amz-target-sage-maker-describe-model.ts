import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeModelHandler } from '../routes'

export const xAmzTargetSageMakerDescribeModelHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeModel',
  postXAmzTargetSageMakerDescribeModelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
