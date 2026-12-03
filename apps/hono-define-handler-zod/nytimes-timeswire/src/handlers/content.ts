import { Hono } from 'hono'
import {
  getContentSourceSectionJsonHandler,
  getContentSourceSectionTimePeriodJsonHandler,
} from '../routes'

export const contentHandler = new Hono()
  .get(
    '/content/:source/:section.json',
    getContentSourceSectionJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/content/:source/:section/:time-period.json',
    getContentSourceSectionTimePeriodJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
