import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateProjectHandler } from '../routes'

export const xAmzTargetSageMakerUpdateProjectHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateProject',
  postXAmzTargetSageMakerUpdateProjectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
