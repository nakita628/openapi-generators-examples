import { Hono } from 'hono'
import { postXAmzTargetSageMakerDeleteWorkteamHandler } from '../routes'

export const xAmzTargetSageMakerDeleteWorkteamHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteWorkteam',
  postXAmzTargetSageMakerDeleteWorkteamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
