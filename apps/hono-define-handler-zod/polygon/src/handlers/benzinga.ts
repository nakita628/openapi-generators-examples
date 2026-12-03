import { Hono } from 'hono'
import {
  getBenzingaV1AnalystInsightsHandler,
  getBenzingaV1AnalystsHandler,
  getBenzingaV1BullsBearsSayHandler,
  getBenzingaV1ConsensusRatingsTickerHandler,
  getBenzingaV1EarningsHandler,
  getBenzingaV1FirmsHandler,
  getBenzingaV1GuidanceHandler,
  getBenzingaV1RatingsHandler,
  getBenzingaV2NewsHandler,
} from '../routes'

export const benzingaHandler = new Hono()
  .get(
    '/benzinga/v1/analyst-insights',
    getBenzingaV1AnalystInsightsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/benzinga/v1/analysts',
    getBenzingaV1AnalystsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/benzinga/v1/bulls-bears-say',
    getBenzingaV1BullsBearsSayHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/benzinga/v1/consensus-ratings/:ticker',
    getBenzingaV1ConsensusRatingsTickerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/benzinga/v1/earnings',
    getBenzingaV1EarningsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/benzinga/v1/firms',
    getBenzingaV1FirmsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/benzinga/v1/guidance',
    getBenzingaV1GuidanceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/benzinga/v1/ratings',
    getBenzingaV1RatingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/benzinga/v2/news',
    getBenzingaV2NewsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
