import { Hono } from 'hono'
import { getMostemailedSectionTimePeriodJsonHandler } from '../routes'

export const mostemailedHandler = new Hono().get(
  '/mostemailed/:section/:time-period.json',
  getMostemailedSectionTimePeriodJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
