import { Hono } from 'hono'
import { postXAmzTargetGameLiftDeleteLocationHandler } from '../routes'

export const xAmzTargetGameLiftDeleteLocationHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DeleteLocation',
  postXAmzTargetGameLiftDeleteLocationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
