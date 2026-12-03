import { Hono } from 'hono'
import { postXAmzTargetSageMakerListTrialsHandler } from '../routes'

export const xAmzTargetSageMakerListTrialsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListTrials',
  postXAmzTargetSageMakerListTrialsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
