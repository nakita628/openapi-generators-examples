import { Hono } from 'hono'
import {
  getActionDisableMetricsCollectionHandler,
  postActionDisableMetricsCollectionHandler,
} from '../routes'

export const actionDisableMetricsCollectionHandler = new Hono()
  .get(
    '/#Action=DisableMetricsCollection',
    getActionDisableMetricsCollectionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisableMetricsCollection',
    postActionDisableMetricsCollectionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
