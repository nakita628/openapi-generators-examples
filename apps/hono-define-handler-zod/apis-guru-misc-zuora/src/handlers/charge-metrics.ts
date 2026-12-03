import { Hono } from 'hono'
import {
  getChargeMetricsDataChargeMetricsHandler,
  getChargeMetricsDataChargeMetricsDiscountAllocationDetailHandler,
} from '../routes'

export const chargeMetricsHandler = new Hono()
  .get(
    '/charge-metrics/data/charge-metrics',
    getChargeMetricsDataChargeMetricsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/charge-metrics/data/charge-metrics-discount-allocation-detail',
    getChargeMetricsDataChargeMetricsDiscountAllocationDetailHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
