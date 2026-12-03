import { Hono } from 'hono'
import { postXAmzTargetSageMakerListPipelineParametersForExecutionHandler } from '../routes'

export const xAmzTargetSageMakerListPipelineParametersForExecutionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListPipelineParametersForExecution',
  postXAmzTargetSageMakerListPipelineParametersForExecutionHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
