import { Hono } from 'hono'
import { postXAmzTargetSageMakerListActionsHandler } from '../routes'

export const xAmzTargetSageMakerListActionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListActions',
  postXAmzTargetSageMakerListActionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
