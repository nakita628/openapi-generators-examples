import { Hono } from 'hono'
import {
  getActionEnableMetricsCollectionHandler,
  postActionEnableMetricsCollectionHandler,
} from '../routes'

export const actionEnableMetricsCollectionHandler = new Hono()
  .get(
    '/#Action=EnableMetricsCollection',
    getActionEnableMetricsCollectionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=EnableMetricsCollection',
    postActionEnableMetricsCollectionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
