import { Hono } from 'hono'
import { postXAmzTargetSageMakerStopTrainingJobHandler } from '../routes'

export const xAmzTargetSageMakerStopTrainingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopTrainingJob',
  postXAmzTargetSageMakerStopTrainingJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
