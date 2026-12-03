import { t } from 'elysia'

export const AggregateAdjustedParamsSchema = t.Boolean()

export const AggregateDateParamsSchema = t.String()

export const AggregateLimitMax50000ParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const AggregateMultiplierParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const AggregateSortParamsSchema = t.UnionEnum(['asc', 'desc'], { default: undefined })

export const AggregateTimeFromParamsSchema = t.String()

export const AggregateTimeToParamsSchema = t.String()

export const AggregateTimespanParamsSchema = t.UnionEnum(
  ['second', 'minute', 'hour', 'day', 'week', 'month', 'quarter', 'year'],
  { default: undefined },
)

export const CryptoTickerPathParamParamsSchema = t.String()

export const CryptoTickersQueryParamParamsSchema = t.Array(t.String())

export const ForexTickerPathParamParamsSchema = t.String()

export const ForexTickersQueryParamParamsSchema = t.Array(t.String())

export const GeneralTickerPathParamParamsSchema = t.String()

export const IncludeOTCParamsSchema = t.Boolean()

export const IndicesAggregateTimeFromParamsSchema = t.String()

export const IndicesAggregateTimeToParamsSchema = t.String()

export const IndicesTickerPathParamParamsSchema = t.String()

export const LimitMax10000ParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const LimitMax50000ParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const LimitNoMaxParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const OptionsTickerPathParamParamsSchema = t.String()

export const ReverseOrderParamsSchema = t.Boolean()

export const SnapshotDirectionParamsSchema = t.UnionEnum(['gainers', 'losers'], {
  default: undefined,
})

export const StocksTickerPathParamParamsSchema = t.String()

export const TickersQueryParamParamsSchema = t.Array(t.String())
