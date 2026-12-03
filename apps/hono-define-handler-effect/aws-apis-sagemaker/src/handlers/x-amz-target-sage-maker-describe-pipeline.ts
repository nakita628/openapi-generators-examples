import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribePipelineHandler } from '../routes'

export const xAmzTargetSageMakerDescribePipelineHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribePipeline',
  postXAmzTargetSageMakerDescribePipelineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
