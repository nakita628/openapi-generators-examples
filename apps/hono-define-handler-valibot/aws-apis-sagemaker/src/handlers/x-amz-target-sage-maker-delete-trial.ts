import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteTrialHandler } from '../routes'

export const xAmzTargetSageMakerDeleteTrialHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteTrial',
  postXAmzTargetSageMakerDeleteTrialHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
