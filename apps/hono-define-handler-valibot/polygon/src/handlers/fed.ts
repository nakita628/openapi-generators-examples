import { Hono } from 'hono'
import {
  getFedV1FundingConditionsHandler,
  getFedV1InflationHandler,
  getFedV1InflationExpectationsHandler,
  getFedV1LaborMarketHandler,
  getFedV1TreasuryYieldsHandler,
} from '../routes'

export const fedHandler = new Hono()
  .get(
    '/fed/v1/funding-conditions',
    getFedV1FundingConditionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fed/v1/inflation',
    getFedV1InflationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fed/v1/inflation-expectations',
    getFedV1InflationExpectationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fed/v1/labor-market',
    getFedV1LaborMarketHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/fed/v1/treasury-yields',
    getFedV1TreasuryYieldsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
