import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeAppImageConfigHandler } from '../routes'

export const xAmzTargetSageMakerDescribeAppImageConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeAppImageConfig',
  postXAmzTargetSageMakerDescribeAppImageConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
