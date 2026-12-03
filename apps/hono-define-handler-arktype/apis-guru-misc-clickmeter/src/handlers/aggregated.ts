import { Hono } from 'hono'
import {
  getAggregatedHandler,
  getAggregatedListHandler,
  getAggregatedSummaryConversionsHandler,
  getAggregatedSummaryDatapointsHandler,
  getAggregatedSummaryGroupsHandler,
} from '../routes'

export const aggregatedHandler = new Hono()
  .get(
    '/aggregated',
    getAggregatedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aggregated/list',
    getAggregatedListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aggregated/summary/conversions',
    getAggregatedSummaryConversionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aggregated/summary/datapoints',
    getAggregatedSummaryDatapointsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aggregated/summary/groups',
    getAggregatedSummaryGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
