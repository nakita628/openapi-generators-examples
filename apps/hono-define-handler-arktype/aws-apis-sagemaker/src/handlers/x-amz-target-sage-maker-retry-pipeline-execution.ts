import { Hono } from 'hono'
import { postXAmzTargetSageMakerRetryPipelineExecutionHandler } from '../routes'

export const xAmzTargetSageMakerRetryPipelineExecutionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.RetryPipelineExecution',
  postXAmzTargetSageMakerRetryPipelineExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
