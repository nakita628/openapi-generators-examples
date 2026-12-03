import { Hono } from 'hono'
import { postXAmzTargetGameLiftListLocationsHandler } from '../routes'

export const xAmzTargetGameLiftListLocationsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.ListLocations',
  postXAmzTargetGameLiftListLocationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
