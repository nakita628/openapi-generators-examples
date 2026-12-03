import { Hono } from 'hono'
import { postXAmzTargetSageMakerQueryLineageHandler } from '../routes'

export const xAmzTargetSageMakerQueryLineageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.QueryLineage',
  postXAmzTargetSageMakerQueryLineageHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
