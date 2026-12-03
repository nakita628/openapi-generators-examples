import { t } from 'elysia'

export const GetCrossMargingTransferHistoryTypeParamsSchema = t.UnionEnum(['ROLL_IN', 'ROLL_OUT'], {
  default: undefined,
})

export const SpotBNBBurnParamsSchema = t.UnionEnum(['true', 'false'], {
  example: 'true',
  default: undefined,
})

export const InterestBNBBurnParamsSchema = t.UnionEnum(['true', 'false'], {
  example: 'false',
  default: undefined,
})

export const DepositHistoryParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const WithdrawHistoryParamsSchema = t.Integer({ format: 'int32', minimum: 0, maximum: 6 })

export const QueryConvertTransferParamsSchema = t.UnionEnum(['MAIN', 'CARD'], {
  default: undefined,
})

export const QuerySubAccountListParamsSchema = t.UnionEnum(['true', 'false'], {
  default: undefined,
})

export const AssetParamsSchema = t.String({ example: 'BTC' })

export const AmountParamsSchema = t.Number({ format: 'double', example: '1.01' })

export const CurrentParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  example: 1,
})

export const OptionalCoinParamsSchema = t.String({ example: 'BNB' })

export const CoinParamsSchema = t.String({ example: 'BNB' })

export const SideParamsSchema = t.UnionEnum(['SELL', 'BUY'], {
  example: 'SELL',
  default: undefined,
})

export const OptionalSideParamsSchema = t.UnionEnum(['SELL', 'BUY'], {
  example: 'SELL',
  default: undefined,
})

export const PositionSideParamsSchema = t.UnionEnum(['BOTH', 'LONG', 'SHORT'], {
  example: 'BOTH',
  default: undefined,
})

export const SizeParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  example: 100,
})

export const SymbolParamsSchema = t.String({ example: 'BNBUSDT' })

export const OptionalSymbolParamsSchema = t.String({ example: 'BNBUSDT' })

export const OptionalAssetParamsSchema = t.String({ example: 'BNB' })

export const LimitParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  example: 5,
})

export const Limit50ParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  example: 50,
})

export const ListenKeyParamsSchema = t.String({
  example: 'pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1',
})

export const FromIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const OffsetParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const OrderIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const OrderListIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const OrigClientOrderIdParamsSchema = t.String()

export const ListClientOrderIdParamsSchema = t.String()

export const NewClientOrderIdParamsSchema = t.String()

export const StrategyIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const StrategyTypeParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const NewOrderRespTypeParamsSchema = t.UnionEnum(['ACK', 'RESULT', 'FULL'], {
  default: undefined,
})

export const SelfTradePreventionModeParamsSchema = t.UnionEnum(
  ['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'],
  { example: 'EXPIRE_TAKER', default: undefined },
)

export const OcoNewOrderRespTypeParamsSchema = t.UnionEnum(['ACK', 'RESULT', 'FULL'], {
  default: undefined,
})

export const StartTimeParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const EndTimeParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const StartTimeReqParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const EndTimeReqParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const CollateralCoinReqParamsSchema = t.String({ example: 'BNB' })

export const CollateralCoinParamsSchema = t.String({ example: 'BNB' })

export const CollateralAmountParamsSchema = t.Number({ format: 'float', example: 50.5 })

export const LoanCoinReqParamsSchema = t.String({ example: 'BUSD' })

export const LoanCoinParamsSchema = t.String({ example: 'BUSD' })

export const LoanAmountParamsSchema = t.Number({ format: 'float', example: 100.1 })

export const PriceParamsSchema = t.Number({ format: 'double', example: 218 })

export const OptionalPriceParamsSchema = t.Number({ format: 'double', example: 219 })

export const QuantityParamsSchema = t.Number({ format: 'double', example: 1 })

export const OptionalQuantityParamsSchema = t.Number({ format: 'double', example: 1 })

export const RecvWindowParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  example: 5000,
})

export const TimestampParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const TimeInForceParamsSchema = t.UnionEnum(['GTC', 'IOC', 'FOK'], {
  example: 'GTC',
  default: undefined,
})

export const TypeParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const OrderTypeParamsSchema = t.UnionEnum(
  [
    'LIMIT',
    'MARKET',
    'STOP_LOSS',
    'STOP_LOSS_LIMIT',
    'TAKE_PROFIT',
    'TAKE_PROFIT_LIMIT',
    'LIMIT_MAKER',
  ],
  { example: 'LIMIT', default: undefined },
)

export const UnivTransferTypeParamsSchema = t.UnionEnum(
  [
    'MAIN_C2C',
    'MAIN_UMFUTURE',
    'MAIN_CMFUTURE',
    'MAIN_MARGIN',
    'MAIN_MINING',
    'C2C_MAIN',
    'C2C_UMFUTURE',
    'C2C_MINING',
    'C2C_MARGIN',
    'UMFUTURE_MAIN',
    'UMFUTURE_C2C',
    'UMFUTURE_MARGIN',
    'CMFUTURE_MAIN',
    'CMFUTURE_MARGIN',
    'MARGIN_MAIN',
    'MARGIN_UMFUTURE',
    'MARGIN_CMFUTURE',
    'MARGIN_MINING',
    'MARGIN_C2C',
    'MINING_MAIN',
    'MINING_UMFUTURE',
    'MINING_C2C',
    'MINING_MARGIN',
    'MAIN_PAY',
    'PAY_MAIN',
    'ISOLATEDMARGIN_MARGIN',
    'MARGIN_ISOLATEDMARGIN',
    'ISOLATEDMARGIN_ISOLATEDMARGIN',
  ],
  { example: 'MAIN_C2C', default: undefined },
)

export const SignatureParamsSchema = t.String()

export const StopPriceParamsSchema = t.Number({ format: 'double', example: 221.01 })

export const IsIsolatedMarginParamsSchema = t.UnionEnum(['TRUE', 'FALSE'], { default: undefined })

export const TransFromParamsSchema = t.UnionEnum(['SPOT', 'ISOLATED_MARGIN'], {
  example: 'SPOT',
  default: undefined,
})

export const OptionalTransFromParamsSchema = t.UnionEnum(['SPOT', 'ISOLATED_MARGIN'], {
  example: 'SPOT',
  default: undefined,
})

export const TransToParamsSchema = t.UnionEnum(['SPOT', 'ISOLATED_MARGIN'], {
  example: 'ISOLATED_MARGIN',
  default: undefined,
})

export const OptionalTransToParamsSchema = t.UnionEnum(['SPOT', 'ISOLATED_MARGIN'], {
  example: 'ISOLATED_MARGIN',
  default: undefined,
})

export const SymbolsParamsSchema = t.String({ example: 'BTCUSDT,BNBUSDT,ADAUSDT' })

export const ArraySymbolsParamsSchema = t.String({ example: '["BTCUSDT","BNBBTC"]' })

export const TickerTypeParamsSchema = t.UnionEnum(['FULL', 'MINI'], {
  example: 'FULL',
  default: undefined,
})

export const PermissionsParamsSchema = t.String({ example: "'SPOT' or ['MARGIN','LEVERAGED']" })

export const TransactionTypeParamsSchema = t.Integer({ format: 'int32', minimum: 0, maximum: 1 })

export const BeginTimeParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  example: 1626144956000,
})

export const PageParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  example: 1,
})

export const RowsParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  example: 300,
})

export const QuoteOrderQtyParamsSchema = t.Number({ format: 'double' })

export const IcebergQtyParamsSchema = t.Number({ format: 'double' })

export const FlexibleProductStatusParamsSchema = t.UnionEnum(
  ['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE'],
  { default: undefined },
)

export const OptionalFlexibleProductStatusParamsSchema = t.UnionEnum(
  ['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE'],
  { default: undefined },
)

export const OptionalFixedAndActivityProductStatusParamsSchema = t.UnionEnum(
  ['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE'],
  { default: undefined },
)

export const FeaturedParamsSchema = t.UnionEnum(['ALL', 'TRUE'], { default: undefined })

export const FlexibleProductIdParamsSchema = t.String()

export const FixedAndActivityProjectIdParamsSchema = t.String()

export const FlexibleProductTypeParamsSchema = t.UnionEnum(['FAST', 'NORMAL'], {
  default: undefined,
})

export const FixedAndActivityProductTypeParamsSchema = t.UnionEnum(
  ['ACTIVITY', 'CUSTOMIZED_FIXED'],
  { default: undefined },
)

export const SortByParamsSchema = t.UnionEnum(
  ['START_TIME', 'LOT_SIZE', 'INTEREST_RATE', 'DURATION'],
  { default: undefined },
)

export const IsSortAscParamsSchema = t.Boolean()

export const ProjectIdParamsSchema = t.String()

export const LotParamsSchema = t.String()

export const NeedBtcValuationParamsSchema = t.UnionEnum(['true', 'false'], { default: undefined })

export const LendingTypeParamsSchema = t.UnionEnum(['DAILY', 'ACTIVITY', 'CUSTOMIZED_FIXED'], {
  default: undefined,
})

export const OptionalPositionIdParamsSchema = t.String()

export const PositionIdParamsSchema = t.String()

export const PositionStatusParamsSchema = t.UnionEnum(['HOLDING', 'REDEEMED'], {
  default: undefined,
})

export const UserNameParamsSchema = t.String()

export const AlgoParamsSchema = t.String()

export const PageIndexParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const SortParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const SortColumnParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const WorkerStatusParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const StartDateParamsSchema = t.String()

export const EndDateParamsSchema = t.String()

export const PageSizeParamsSchema = t.String()

export const SmallPageSizeParamsSchema = t.String()

export const ConfigIdParamsSchema = t.String()

export const ToPoolUserParamsSchema = t.String()

export const HashRateParamsSchema = t.String()

export const WorkerNameParamsSchema = t.String()

export const BlvtTokenNameParamsSchema = t.String()

export const OptionalBlvtTokenNameParamsSchema = t.String()

export const PoolIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const OptionalPoolIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const QuoteAssetParamsSchema = t.String({ example: 'USDT' })

export const BaseAssetParamsSchema = t.String({ example: 'BUSD' })

export const QuoteQtyParamsSchema = t.Number({ format: 'double' })

export const SubAccountEmailParamsSchema = t.String()

export const OptionalSubAccountEmailParamsSchema = t.String()

export const OptionalSubAccountFromEmailParamsSchema = t.String()

export const OptionalSubAccountToEmailParamsSchema = t.String()

export const SubAccountFromEmailParamsSchema = t.String()

export const SubAccountToEmailParamsSchema = t.String()

export const FromSymbolParamsSchema = t.String({ example: 'BNBUSDT' })

export const ToSymbolParamsSchema = t.String({ example: 'BNBUSDT' })

export const IsolatedSymbolParamsSchema = t.String()

export const ArchivedParamsSchema = t.String()

export const SideEffectTypeParamsSchema = t.UnionEnum(
  ['NO_SIDE_EFFECT', 'MARGIN_BUY', 'AUTO_REPAY'],
  { default: undefined },
)

export const IntervalParamsSchema = t.UnionEnum(
  [
    '1s',
    '1m',
    '3m',
    '5m',
    '15m',
    '30m',
    '1h',
    '2h',
    '4h',
    '6h',
    '8h',
    '12h',
    '1d',
    '3d',
    '1w',
    '1M',
  ],
  { example: '"1m"', default: undefined },
)

export const CrossMarginAccountTransferTypeParamsSchema = t.Integer({
  format: 'int32',
  minimum: 1,
  maximum: 2,
})

export const LimitClientOrderIdParamsSchema = t.String()

export const LimitStrategyIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const LimitStrategyTypeParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const LimitIcebergQtyParamsSchema = t.Number({ format: 'double' })

export const StopClientOrderIdParamsSchema = t.String()

export const StopStrategyIdParamsSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const StopStrategyTypeParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
})

export const OcoStopPriceParamsSchema = t.Number({ format: 'double', example: 220 })

export const StopLimitPriceParamsSchema = t.Number({ format: 'double' })

export const StopIcebergQtyParamsSchema = t.Number({ format: 'double' })

export const StopLimitTimeInForceParamsSchema = t.UnionEnum(['GTC', 'FOK', 'IOC'], {
  default: undefined,
})

export const SubAccountApiKeyParamsSchema = t.String()

export const IpRestrictParamsSchema = t.Boolean()

export const ThirdPartyParamsSchema = t.Boolean()

export const ThirdPartyNameParamsSchema = t.String()

export const IpAddressParamsSchema = t.String()

export const OptionalIpAddressParamsSchema = t.String()

export const VipLevelParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  example: 1,
})

export const ClientTranIdParamsSchema = t.String()

export const OptionalTrailingDeltaParamsSchema = t.Number({ format: 'double' })

export const ProductIdParamsSchema = t.String()

export const OptionalIsIsolatedParamsSchema = t.String()

export const EmailParamsSchema = t.String()

export const PreventedMatchIdParamsSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  example: 1,
})

export const CancelRestrictionsParamsSchema = t.UnionEnum(['ONLY_NEW', 'ONLY_PARTIALLY_FILLED'], {
  example: 'ONLY_NEW',
  default: undefined,
})

export const NetworkParamsSchema = t.String({ example: 'BTC' })

export const TargetAssetParamsSchema = t.String({ example: 'BTC' })

export const AutoRepayParamsSchema = t.Boolean({ example: true })

export const AutoCompoundPlanParamsSchema = t.UnionEnum(['NONE', 'STANDARD', 'ADVANCE'], {
  default: undefined,
})

export const WorkingTypeParamsSchema = t.UnionEnum(['LIMIT', 'LIMIT_MAKER'], { default: undefined })

export const WorkingSideParamsSchema = t.UnionEnum(['BUY', 'SELL'], { default: undefined })

export const WorkingClientOrderIdParamsSchema = t.String()

export const WorkingPriceParamsSchema = t.Number({ format: 'double' })

export const WorkingQuantityParamsSchema = t.Number({ format: 'double' })

export const WorkingIcebergQtyParamsSchema = t.Number({ format: 'double' })

export const WorkingTimeInForceParamsSchema = t.UnionEnum(['GTC', 'IOC', 'FOK'], {
  default: undefined,
})

export const PendingTypeParamsSchema = t.UnionEnum(
  [
    'LIMIT',
    'MARKET',
    'STOP_LOSS',
    'STOP_LOSS_LIMIT',
    'TAKE_PROFIT',
    'TAKE_PROFIT_LIMIT',
    'LIMIT_MAKER',
  ],
  { default: undefined },
)

export const PendingSideParamsSchema = t.UnionEnum(['BUY', 'SELL'], { default: undefined })

export const PendingClientOrderIdParamsSchema = t.String()

export const PendingPriceParamsSchema = t.Number({ format: 'double' })

export const PendingStopPriceParamsSchema = t.Number({ format: 'double' })

export const PendingTrailingDeltaParamsSchema = t.Number({ format: 'double' })

export const PendingQuantityParamsSchema = t.Number({ format: 'double' })

export const PendingIcebergQtyParamsSchema = t.Number({ format: 'double' })

export const PendingTimeInForceParamsSchema = t.UnionEnum(['GTC', 'IOC', 'FOK'], {
  default: undefined,
})

export const PendingAboveTypeParamsSchema = t.UnionEnum(
  ['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT'],
  { default: undefined },
)

export const PendingAboveClientOrderIdParamsSchema = t.String()

export const PendingAbovePriceParamsSchema = t.Number({ format: 'double' })

export const PendingAboveStopPriceParamsSchema = t.Number({ format: 'double' })

export const PendingAboveTrailingDeltaParamsSchema = t.Number({ format: 'double' })

export const PendingAboveIcebergQtyParamsSchema = t.Number({ format: 'double' })

export const PendingAboveTimeInForceParamsSchema = t.UnionEnum(['GTC', 'IOC', 'FOK'], {
  default: undefined,
})

export const PendingBelowTypeParamsSchema = t.UnionEnum(
  ['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT'],
  { default: undefined },
)

export const PendingBelowClientOrderIdParamsSchema = t.String()

export const PendingBelowPriceParamsSchema = t.Number({ format: 'double' })

export const PendingBelowStopPriceParamsSchema = t.Number({ format: 'double' })

export const PendingBelowTrailingDeltaParamsSchema = t.Number({ format: 'double' })

export const PendingBelowIcebergQtyParamsSchema = t.Number({ format: 'double' })

export const PendingBelowTimeInForceParamsSchema = t.UnionEnum(['GTC', 'IOC', 'FOK'], {
  default: undefined,
})
