import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteStudioLifecycleConfigHandler } from '../routes'

export const xAmzTargetSageMakerDeleteStudioLifecycleConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig',
  postXAmzTargetSageMakerDeleteStudioLifecycleConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
