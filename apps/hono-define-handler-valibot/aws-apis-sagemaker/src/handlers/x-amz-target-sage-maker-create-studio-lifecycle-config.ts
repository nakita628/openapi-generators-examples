import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateStudioLifecycleConfigHandler } from '../routes'

export const xAmzTargetSageMakerCreateStudioLifecycleConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig',
  postXAmzTargetSageMakerCreateStudioLifecycleConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
