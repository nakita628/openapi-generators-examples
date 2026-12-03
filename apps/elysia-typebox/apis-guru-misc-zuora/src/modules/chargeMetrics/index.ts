import { Elysia, t } from 'elysia'
import { ChargeMetricsModel } from './model'

export const chargeMetrics = new Elysia()
  .get('/charge-metrics/data/charge-metrics', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ChargeMetricsModel.GET_ChargeMetricsQuery,
    headers: ChargeMetricsModel.GET_ChargeMetricsHeaders,
    response: { 200: t.Void(), 400: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Charge Metrics'],
      summary: 'List charge metrics by time range',
      description:
        'Retrieves key charge metrics about rate plan charges that have changes in a specified time range.\n\nThe purpose of `fromTimestamp` and `toTimestamp` is to synchronize charge metrics data incrementally. \n',
      operationId: 'GET_ChargeMetrics',
    },
  })
  .get(
    '/charge-metrics/data/charge-metrics-discount-allocation-detail',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: ChargeMetricsModel.GET_ChargeMetricsDiscountAllocationDetailsQuery,
      headers: ChargeMetricsModel.GET_ChargeMetricsDiscountAllocationDetailsHeaders,
      response: { 200: t.Void(), 400: t.Void(), 429: t.Void(), 500: t.Void() },
      detail: {
        tags: ['Charge Metrics'],
        summary: 'List discount allocation details by time range',
        description:
          'Retrieves discount allocation details about rate plan charges that have changes in a specified time range.\n\nThe purpose of `fromTimestamp` and `toTimestamp` is to synchronize discount allocation details incrementally. \n',
        operationId: 'GET_ChargeMetricsDiscountAllocationDetails',
      },
    },
  )
