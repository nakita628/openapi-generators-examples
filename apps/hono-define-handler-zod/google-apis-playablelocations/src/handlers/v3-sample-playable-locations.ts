import { Hono } from 'hono'
import { postV3SamplePlayableLocationsHandler } from '../routes'

export const v3SamplePlayableLocationsHandler = new Hono().post(
  '/v3:samplePlayableLocations',
  postV3SamplePlayableLocationsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
