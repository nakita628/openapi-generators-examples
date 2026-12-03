import { Hono } from 'hono'
import { getMostviewedSectionTimePeriodJsonHandler } from '../routes'

export const mostviewedHandler = new Hono().get(
  '/mostviewed/:section/:time-period.json',
  getMostviewedSectionTimePeriodJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
