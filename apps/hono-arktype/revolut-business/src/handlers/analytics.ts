import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AnalyticsSpendingSearchRequestSchema,
  AnalyticsSpendingBreakdownSearchRequestSchema,
  AnalyticsIncomeSearchRequestSchema,
  AnalyticsIncomeBreakdownSearchRequestSchema,
  AnalyticsCashflowSearchRequestSchema,
  AnalyticsTotalWealthSearchRequestSchema,
  AnalyticsTotalWealthBreakdownSearchRequestSchema,
} from '../components'

export const analyticsHandler = new Hono()
  .post(
    '/analytics/spending/search',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    sValidator('json', AnalyticsSpendingSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/spending/breakdown/search',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    sValidator('json', AnalyticsSpendingBreakdownSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/income/search',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    sValidator('json', AnalyticsIncomeSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/income/breakdown/search',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    sValidator('json', AnalyticsIncomeBreakdownSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/cashflow/search',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    sValidator('json', AnalyticsCashflowSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/total-wealth/search',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    sValidator('json', AnalyticsTotalWealthSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/total-wealth/breakdown/search',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    sValidator('json', AnalyticsTotalWealthBreakdownSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
