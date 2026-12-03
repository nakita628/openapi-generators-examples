import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateTrainingJobHandler } from '../routes'

export const xAmzTargetSageMakerUpdateTrainingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateTrainingJob',
  postXAmzTargetSageMakerUpdateTrainingJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
