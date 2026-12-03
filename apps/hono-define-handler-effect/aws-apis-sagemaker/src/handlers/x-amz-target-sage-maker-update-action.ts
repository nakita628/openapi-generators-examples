import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateActionHandler } from '../routes'

export const xAmzTargetSageMakerUpdateActionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateAction',
  postXAmzTargetSageMakerUpdateActionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
