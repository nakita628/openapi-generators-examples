import { Hono } from 'hono'
import {
  getSearchMetricNamesHandler,
  postSearchMetricNamesHandler,
  getSearchLabelNamesHandler,
  postSearchLabelNamesHandler,
  getSearchLabelValuesHandler,
  postSearchLabelValuesHandler,
} from '../routes'

export const searchHandler = new Hono()
  .get(
    '/search/metric_names',
    getSearchMetricNamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/search/metric_names',
    postSearchMetricNamesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/label_names',
    getSearchLabelNamesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/search/label_names',
    postSearchLabelNamesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/search/label_values',
    getSearchLabelValuesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/search/label_values',
    postSearchLabelValuesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
