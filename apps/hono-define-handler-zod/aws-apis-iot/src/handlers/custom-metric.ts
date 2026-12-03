import { Hono } from 'hono'
import {
  getCustomMetricMetricNameHandler,
  postCustomMetricMetricNameHandler,
  deleteCustomMetricMetricNameHandler,
  patchCustomMetricMetricNameHandler,
} from '../routes'

export const customMetricHandler = new Hono()
  .get(
    '/custom-metric/:metricName',
    getCustomMetricMetricNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/custom-metric/:metricName',
    postCustomMetricMetricNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/custom-metric/:metricName',
    deleteCustomMetricMetricNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/custom-metric/:metricName',
    patchCustomMetricMetricNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
