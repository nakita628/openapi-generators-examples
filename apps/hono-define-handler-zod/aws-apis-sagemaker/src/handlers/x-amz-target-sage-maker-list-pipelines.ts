import { Hono } from 'hono'
import { postXAmzTargetSageMakerListPipelinesHandler } from '../routes'

export const xAmzTargetSageMakerListPipelinesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListPipelines',
  postXAmzTargetSageMakerListPipelinesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
