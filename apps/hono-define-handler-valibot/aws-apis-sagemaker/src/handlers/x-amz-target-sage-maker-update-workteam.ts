import { Hono } from 'hono'
import { postXAmzTargetSageMakerUpdateWorkteamHandler } from '../routes'

export const xAmzTargetSageMakerUpdateWorkteamHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateWorkteam',
  postXAmzTargetSageMakerUpdateWorkteamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
