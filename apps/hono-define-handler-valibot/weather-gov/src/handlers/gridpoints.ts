import { Hono } from 'hono'
import {
  getGridpointsWfoXYHandler,
  getGridpointsWfoXYForecastHandler,
  getGridpointsWfoXYForecastHourlyHandler,
  getGridpointsWfoXYStationsHandler,
} from '../routes'

export const gridpointsHandler = new Hono()
  .get(
    '/gridpoints/:wfo/:x,:y',
    getGridpointsWfoXYHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gridpoints/:wfo/:x,:y/forecast',
    getGridpointsWfoXYForecastHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gridpoints/:wfo/:x,:y/forecast/hourly',
    getGridpointsWfoXYForecastHourlyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gridpoints/:wfo/:x,:y/stations',
    getGridpointsWfoXYStationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
