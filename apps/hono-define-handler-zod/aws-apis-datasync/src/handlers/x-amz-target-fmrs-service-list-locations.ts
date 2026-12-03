import { Hono } from 'hono'
import { postXAmzTargetFmrsServiceListLocationsHandler } from '../routes'

export const xAmzTargetFmrsServiceListLocationsHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.ListLocations',
  postXAmzTargetFmrsServiceListLocationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
