import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateTrialComponentHandler } from '../routes'

export const xAmzTargetSageMakerCreateTrialComponentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateTrialComponent',
  postXAmzTargetSageMakerCreateTrialComponentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
