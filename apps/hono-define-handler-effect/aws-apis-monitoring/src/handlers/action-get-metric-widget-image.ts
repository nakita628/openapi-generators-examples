import { Hono } from 'hono'
import {
  getActionGetMetricWidgetImageHandler,
  postActionGetMetricWidgetImageHandler,
} from '../routes'

export const actionGetMetricWidgetImageHandler = new Hono()
  .get(
    '/#Action=GetMetricWidgetImage',
    getActionGetMetricWidgetImageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetMetricWidgetImage',
    postActionGetMetricWidgetImageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
