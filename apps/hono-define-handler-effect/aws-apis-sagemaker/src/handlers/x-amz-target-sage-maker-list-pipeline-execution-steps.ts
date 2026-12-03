import { Hono } from 'hono'
import { postXAmzTargetSageMakerListPipelineExecutionStepsHandler } from '../routes'

export const xAmzTargetSageMakerListPipelineExecutionStepsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListPipelineExecutionSteps',
  postXAmzTargetSageMakerListPipelineExecutionStepsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
