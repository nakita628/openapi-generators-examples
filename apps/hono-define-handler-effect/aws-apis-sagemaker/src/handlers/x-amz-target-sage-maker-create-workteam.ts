import { Hono } from 'hono'
import { postXAmzTargetSageMakerCreateWorkteamHandler } from '../routes'

export const xAmzTargetSageMakerCreateWorkteamHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateWorkteam',
  postXAmzTargetSageMakerCreateWorkteamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
