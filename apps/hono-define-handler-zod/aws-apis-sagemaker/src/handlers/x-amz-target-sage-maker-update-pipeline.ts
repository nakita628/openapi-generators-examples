import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdatePipelineHandler } from '../routes'

export const xAmzTargetSageMakerUpdatePipelineHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdatePipeline',
  postXAmzTargetSageMakerUpdatePipelineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
