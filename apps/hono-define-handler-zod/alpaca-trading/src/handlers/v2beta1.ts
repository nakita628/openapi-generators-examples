import { Hono } from 'hono'
import { getV2beta1EventsActivitiesHandler } from '../routes'

export const v2beta1Handler = new Hono().get(
  '/v2beta1/events/activities',
  getV2beta1EventsActivitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
