import { Hono } from 'hono'
import { getMetricValuesThingNameMetricNameStartTimeEndTimeHandler } from '../routes'

export const metricValuesThingNameMetricNameStartTimeEndTimeHandler = new Hono().get(
  '/metric-values#thingName&metricName&startTime&endTime',
  getMetricValuesThingNameMetricNameStartTimeEndTimeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
