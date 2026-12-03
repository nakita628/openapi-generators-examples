import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribeTrainingJobHandler } from '../routes'

export const xAmzTargetSageMakerDescribeTrainingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeTrainingJob',
  postXAmzTargetSageMakerDescribeTrainingJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
