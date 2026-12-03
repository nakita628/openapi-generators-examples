import { Hono } from 'hono'
import {
  getV2beta1AccountsAccountIdEventsActivitiesEventIdHandler,
  getV2beta1EventsActivitiesHandler,
} from '../routes'

export const v2beta1Handler = new Hono()
  .get(
    '/v2beta1/accounts/:account_id/events/activities/:event_id',
    getV2beta1AccountsAccountIdEventsActivitiesEventIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta1/events/activities',
    getV2beta1EventsActivitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
