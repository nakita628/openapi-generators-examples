import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateProjectHandler } from '../routes'

export const xAmzTargetSageMakerCreateProjectHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateProject',
  postXAmzTargetSageMakerCreateProjectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
