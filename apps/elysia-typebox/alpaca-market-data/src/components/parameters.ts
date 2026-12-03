import { t } from 'elysia'
import {
  CorporateActionEventTypeSchema,
  CryptoHistoricalLocSchema,
  CryptoLatestLocSchema,
  DataQualitySchema,
  EventIdSchema,
  MarketTypeSchema,
  OptionFeedSchema,
  RegionSchema,
  SortSchema,
  StockAdjustmentSchema,
  StockAuctionFeedSchema,
  StockHistoricalFeedSchema,
  StockLatestFeedSchema,
  StockV3HistoricalFeedSchema,
  StockV3LatestFeedSchema,
} from './schemas'

export const CasCusipsParamsSchema = t.String()

export const CasDataQualityParamsSchema = DataQualitySchema

export const CasEndParamsSchema = t.Date()

export const CasEventsLastEventIdParamsSchema = EventIdSchema

export const CasEventsRegionParamsSchema = t.UnionEnum(['all', 'us', 'non_us'], { default: 'all' })

export const CasEventsSinceParamsSchema = t.Date()

export const CasEventsSinceIdParamsSchema = EventIdSchema

export const CasEventsTypeParamsSchema = t.Array(CorporateActionEventTypeSchema)

export const CasEventsUntilParamsSchema = t.Date()

export const CasEventsUntilIdParamsSchema = EventIdSchema

export const CasIdsParamsSchema = t.String()

export const CasLimitParamsSchema = t.Integer({ minimum: 1, maximum: 1000, default: 100 })

export const CasRegionParamsSchema = RegionSchema

export const CasStartParamsSchema = t.Date()

export const CasSymbolsParamsSchema = t.String()

export const CasTypesParamsSchema = t.String()

export const CryptoHistoricalLocParamsSchema = CryptoHistoricalLocSchema

export const CryptoLatestLocParamsSchema = CryptoLatestLocSchema

export const CryptoSymbolsParamsSchema = t.String()

export const EndParamsSchema = t.Date()

export const EndUserIdParamsSchema = t.String({ format: 'uuid' })

export const IsinsParamsSchema = t.String()

export const LimitParamsSchema = t.Integer({ minimum: 1, maximum: 10000, default: 1000 })

export const MostActivesByParamsSchema = t.UnionEnum(['volume', 'trades'], { default: 'volume' })

export const MostActivesTopParamsSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 100,
  default: 10,
})

export const MoversMarketTypeParamsSchema = MarketTypeSchema

export const MoversTopParamsSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 50,
  default: 10,
})

export const NewsSortParamsSchema = t.UnionEnum(['asc', 'desc'], { default: 'desc' })

export const OptionFeedParamsSchema = OptionFeedSchema

export const OptionSnapshotLimitParamsSchema = t.Integer({
  minimum: 1,
  maximum: 1000,
  default: 100,
})

export const OptionSymbolsParamsSchema = t.String()

export const OptionUnderlyingSymbolParamsSchema = t.String()

export const OptionUpdatedSinceParamsSchema = t.Date()

export const PageTokenParamsSchema = t.String()

export const SortParamsSchema = t.Intersect([SortSchema, t.String()])

export const StartParamsSchema = t.Date()

export const StockAdjustmentParamsSchema = t.Array(StockAdjustmentSchema, {
  minItems: 1,
  default: ['raw'],
})

export const StockAsofParamsSchema = t.String()

export const StockAuctionFeedParamsSchema = StockAuctionFeedSchema

export const StockCurrencyParamsSchema = t.String()

export const StockHistoricalFeedParamsSchema = StockHistoricalFeedSchema

export const StockLatestFeedParamsSchema = StockLatestFeedSchema

export const StockSymbolParamsSchema = t.String()

export const StockSymbolsParamsSchema = t.String()

export const StockV3EndParamsSchema = t.Union([t.Date(), t.Date()])

export const StockV3HistoricalFeedParamsSchema = StockV3HistoricalFeedSchema

export const StockV3LatestFeedParamsSchema = StockV3LatestFeedSchema

export const StockV3PageSizeParamsSchema = t.Integer({ minimum: 1, maximum: 10000, default: 1000 })

export const StockV3SortParamsSchema = t.Intersect([SortSchema, t.String()])

export const StockV3StartParamsSchema = t.Union([t.Date(), t.Date()])

export const StockV3SymbolsParamsSchema = t.String()

export const SymbolParamsSchema = t.String()

export const TimeframeParamsSchema = t.String()

export const TradeSizeParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})
