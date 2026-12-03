import { Hono } from 'hono'
import { postXAmzTargetGameLiftDeleteFleetLocationsHandler } from '../routes'

export const xAmzTargetGameLiftDeleteFleetLocationsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DeleteFleetLocations',
  postXAmzTargetGameLiftDeleteFleetLocationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
