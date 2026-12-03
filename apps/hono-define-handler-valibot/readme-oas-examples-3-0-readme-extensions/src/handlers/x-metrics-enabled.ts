import { Hono } from 'hono'
import { postXMetricsEnabledHandler, patchXMetricsEnabledHandler } from '../routes'

export const xMetricsEnabledHandler = new Hono()
  .post(
    '/x-metrics-enabled',
    postXMetricsEnabledHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/x-metrics-enabled',
    patchXMetricsEnabledHandler(async (c) => { throw new Error('Not implemented') }),
  )
