import { Hono } from 'hono'
import {
  getVisualCrossingWebServicesRestServicesTimelineLocationHandler,
  getVisualCrossingWebServicesRestServicesTimelineLocationStartdateHandler,
  getVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddateHandler,
  getVisualCrossingWebServicesRestServicesWeatherdataForecastHandler,
  getVisualCrossingWebServicesRestServicesWeatherdataHistoryHandler,
} from '../routes'

export const visualCrossingWebServicesHandler = new Hono()
  .get(
    '/VisualCrossingWebServices/rest/services/timeline/:location',
    getVisualCrossingWebServicesRestServicesTimelineLocationHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/VisualCrossingWebServices/rest/services/timeline/:location/:startdate',
    getVisualCrossingWebServicesRestServicesTimelineLocationStartdateHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/VisualCrossingWebServices/rest/services/timeline/:location/:startdate/:enddate',
    getVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddateHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/VisualCrossingWebServices/rest/services/weatherdata/forecast',
    getVisualCrossingWebServicesRestServicesWeatherdataForecastHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/VisualCrossingWebServices/rest/services/weatherdata/history',
    getVisualCrossingWebServicesRestServicesWeatherdataHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
