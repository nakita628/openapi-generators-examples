import { t } from 'elysia'
import { ActivityTypeFilterSchema, MarketSchema } from './schemas'

export const AccountDocumentTypeParamsSchema = t.UnionEnum(
  [
    'account_application',
    'account_statement',
    'crypto_account_statement',
    'options_application',
    'tax_statement',
    'trade_confirmation_json',
    'trade_confirmation',
  ],
  { example: 'account_statement', default: undefined },
)

export const AccountIDParamsSchema = t.String({ format: 'uuid' })

export const ActivityTypeParamsSchema = ActivityTypeFilterSchema

export const AfterParamsSchema = t.Date({ example: '2021-03-16T18:38:01.942282Z' })

export const AssetClassParamsSchema = t.Array(
  t.UnionEnum(['us_equity', 'us_option', 'crypto', 'all'], { default: undefined }),
)

export const DirectionParamsSchema = t.UnionEnum(['asc', 'desc'], {
  example: 'desc',
  default: undefined,
})

export const DocumentIDParamsSchema = t.String({ format: 'uuid' })

export const IdempotencyKeyParamsSchema = t.String({ maxLength: 36 })

export const LegacyIdempotencyKeyParamsSchema = t.String({ maxLength: 128 })

export const OrderIDParamsSchema = t.String({ format: 'uuid' })

export const PageTokenParamsSchema = t.String({ example: 'MA==' })

export const SortParamsSchema = t.UnionEnum(['asc', 'desc'], {
  example: 'desc',
  default: undefined,
})

export const SymbolsParamsSchema = t.String({ example: 'AAPL,TSLA,MSFT' })

export const UntilParamsSchema = t.Date({ example: '2021-03-16T18:38:01.942282Z' })

export const EndParamsSchema = t.Date()

export const LegacyDateTypeParamsSchema = t.UnionEnum(['TRADING', 'SETTLEMENT'], {
  default: undefined,
})

export const LegacyEndParamsSchema = t.Date()

export const LegacyStartParamsSchema = t.Date()

export const MarketParamsSchema = MarketSchema

export const MarketsParamsSchema = t.String()

export const StartParamsSchema = t.Date()

export const TimeParamsSchema = t.Date()

export const TimezoneParamsSchema = t.Literal('UTC')
