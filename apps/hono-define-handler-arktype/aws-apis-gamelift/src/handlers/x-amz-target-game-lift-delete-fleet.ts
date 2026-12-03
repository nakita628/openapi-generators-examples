import { Hono } from 'hono'
import { postXAmzTargetGameLiftDeleteFleetHandler } from '../routes'

export const xAmzTargetGameLiftDeleteFleetHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DeleteFleet',
  postXAmzTargetGameLiftDeleteFleetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
