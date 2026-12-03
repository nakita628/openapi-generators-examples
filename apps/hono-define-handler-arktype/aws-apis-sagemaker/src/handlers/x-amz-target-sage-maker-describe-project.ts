import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeProjectHandler } from '../routes'

export const xAmzTargetSageMakerDescribeProjectHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeProject',
  postXAmzTargetSageMakerDescribeProjectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
