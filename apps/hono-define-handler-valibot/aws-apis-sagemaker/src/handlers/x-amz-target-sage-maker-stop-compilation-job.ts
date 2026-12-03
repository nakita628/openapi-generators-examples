import { Hono } from 'hono'
import { postXAmzTargetSageMakerStopCompilationJobHandler } from '../routes'

export const xAmzTargetSageMakerStopCompilationJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopCompilationJob',
  postXAmzTargetSageMakerStopCompilationJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
