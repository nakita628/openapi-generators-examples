import { Hono } from 'hono'
import { getMostsharedSectionTimePeriodJsonHandler } from '../routes'

export const mostsharedHandler = new Hono().get(
  '/mostshared/:section/:time-period.json',
  getMostsharedSectionTimePeriodJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
