import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateTrialComponentHandler } from '../routes'

export const xAmzTargetSageMakerUpdateTrialComponentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateTrialComponent',
  postXAmzTargetSageMakerUpdateTrialComponentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
