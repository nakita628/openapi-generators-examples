import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateAppImageConfigHandler } from '../routes'

export const xAmzTargetSageMakerUpdateAppImageConfigHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateAppImageConfig',
  postXAmzTargetSageMakerUpdateAppImageConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
