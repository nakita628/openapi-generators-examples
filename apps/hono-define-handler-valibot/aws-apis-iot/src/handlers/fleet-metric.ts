import { Hono } from 'hono'
import {
  getFleetMetricMetricNameHandler,
  putFleetMetricMetricNameHandler,
  deleteFleetMetricMetricNameHandler,
  patchFleetMetricMetricNameHandler,
} from '../routes'

export const fleetMetricHandler = new Hono()
  .get(
    '/fleet-metric/:metricName',
    getFleetMetricMetricNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/fleet-metric/:metricName',
    putFleetMetricMetricNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/fleet-metric/:metricName',
    deleteFleetMetricMetricNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/fleet-metric/:metricName',
    patchFleetMetricMetricNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
