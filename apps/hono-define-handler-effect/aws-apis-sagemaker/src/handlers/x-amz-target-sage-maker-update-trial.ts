import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateTrialHandler } from '../routes'

export const xAmzTargetSageMakerUpdateTrialHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateTrial',
  postXAmzTargetSageMakerUpdateTrialHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
