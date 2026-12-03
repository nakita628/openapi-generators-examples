import { Hono } from 'hono'
import { postXAmzTargetGameLiftCreatePlayerSessionHandler } from '../routes'

export const xAmzTargetGameLiftCreatePlayerSessionHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.CreatePlayerSession',
  postXAmzTargetGameLiftCreatePlayerSessionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
