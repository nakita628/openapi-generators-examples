import { Hono } from 'hono'
import { postXAmzTargetSageMakerStopTransformJobHandler } from '../routes'

export const xAmzTargetSageMakerStopTransformJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopTransformJob',
  postXAmzTargetSageMakerStopTransformJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
