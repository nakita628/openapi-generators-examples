import { Hono } from 'hono'
import { postXAmzTargetSageMakerStopAutoMLJobHandler } from '../routes'

export const xAmzTargetSageMakerStopAutoMlJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopAutoMLJob',
  postXAmzTargetSageMakerStopAutoMLJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
