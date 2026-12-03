import { Hono } from 'hono'
import { postXAmzTargetSageMakerListPipelineExecutionsHandler } from '../routes'

export const xAmzTargetSageMakerListPipelineExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListPipelineExecutions',
  postXAmzTargetSageMakerListPipelineExecutionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
