import { Hono } from 'hono'
import { getTimePeriodsHandler, getTimePeriodsTimePeriodGidHandler } from '../routes'

export const timePeriodsHandler = new Hono()
  .get(
    '/time_periods',
    getTimePeriodsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/time_periods/:time_period_gid',
    getTimePeriodsTimePeriodGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
