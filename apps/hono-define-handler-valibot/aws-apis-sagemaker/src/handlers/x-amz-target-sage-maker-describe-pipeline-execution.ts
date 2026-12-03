import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribePipelineExecutionHandler } from '../routes'

export const xAmzTargetSageMakerDescribePipelineExecutionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribePipelineExecution',
  postXAmzTargetSageMakerDescribePipelineExecutionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
