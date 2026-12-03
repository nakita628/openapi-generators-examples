import { Hono } from 'hono'
import { postXAmzTargetSageMakerListTrialComponentsHandler } from '../routes'

export const xAmzTargetSageMakerListTrialComponentsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListTrialComponents',
  postXAmzTargetSageMakerListTrialComponentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
