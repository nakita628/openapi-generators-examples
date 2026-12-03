import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateSpaceHandler } from '../routes'

export const xAmzTargetSageMakerUpdateSpaceHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateSpace',
  postXAmzTargetSageMakerUpdateSpaceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
