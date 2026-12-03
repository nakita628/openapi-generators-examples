import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteProjectHandler } from '../routes'

export const xAmzTargetSageMakerDeleteProjectHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteProject',
  postXAmzTargetSageMakerDeleteProjectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
