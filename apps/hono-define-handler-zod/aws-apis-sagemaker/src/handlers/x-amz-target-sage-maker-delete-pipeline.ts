import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeletePipelineHandler } from '../routes'

export const xAmzTargetSageMakerDeletePipelineHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeletePipeline',
  postXAmzTargetSageMakerDeletePipelineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
