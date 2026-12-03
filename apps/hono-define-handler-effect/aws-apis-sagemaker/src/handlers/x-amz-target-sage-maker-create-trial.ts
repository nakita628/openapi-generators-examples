import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateTrialHandler } from '../routes'

export const xAmzTargetSageMakerCreateTrialHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateTrial',
  postXAmzTargetSageMakerCreateTrialHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
