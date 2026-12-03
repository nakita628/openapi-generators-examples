import { Hono } from 'hono'
import { postXAmzTargetSageMakerDescribePipelineDefinitionForExecutionHandler } from '../routes'

export const xAmzTargetSageMakerDescribePipelineDefinitionForExecutionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution',
  postXAmzTargetSageMakerDescribePipelineDefinitionForExecutionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
