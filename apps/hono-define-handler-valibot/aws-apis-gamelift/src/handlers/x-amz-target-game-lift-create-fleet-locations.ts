import { Hono } from 'hono'
import { postXAmzTargetGameLiftCreateFleetLocationsHandler } from '../routes'

export const xAmzTargetGameLiftCreateFleetLocationsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.CreateFleetLocations',
  postXAmzTargetGameLiftCreateFleetLocationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
