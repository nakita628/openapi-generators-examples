import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeStudioLifecycleConfigHandler } from '../routes'

export const xAmzTargetSageMakerDescribeStudioLifecycleConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig',
  postXAmzTargetSageMakerDescribeStudioLifecycleConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
