import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateHubHandler } from '../routes'

export const xAmzTargetSageMakerCreateHubHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateHub',
  postXAmzTargetSageMakerCreateHubHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
