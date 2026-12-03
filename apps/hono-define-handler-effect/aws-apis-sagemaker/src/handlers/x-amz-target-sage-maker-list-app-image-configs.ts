import { Hono } from 'hono'
import { postXAmzTargetSageMakerListAppImageConfigsHandler } from '../routes'

export const xAmzTargetSageMakerListAppImageConfigsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListAppImageConfigs',
  postXAmzTargetSageMakerListAppImageConfigsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
