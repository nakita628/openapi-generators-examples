import { Hono } from 'hono'
import { postXAmzTargetGameLiftCreateFleetHandler } from '../routes'

export const xAmzTargetGameLiftCreateFleetHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.CreateFleet',
  postXAmzTargetGameLiftCreateFleetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
