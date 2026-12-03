import { Hono } from 'hono'
import { postXAmzTargetGameLiftCreateLocationHandler } from '../routes'

export const xAmzTargetGameLiftCreateLocationHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.CreateLocation',
  postXAmzTargetGameLiftCreateLocationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
