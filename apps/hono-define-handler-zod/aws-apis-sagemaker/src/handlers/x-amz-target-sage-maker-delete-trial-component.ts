import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteTrialComponentHandler } from '../routes'

export const xAmzTargetSageMakerDeleteTrialComponentHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteTrialComponent',
  postXAmzTargetSageMakerDeleteTrialComponentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
