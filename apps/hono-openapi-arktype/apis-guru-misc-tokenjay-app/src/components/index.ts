import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ActionSchema = type({ 'id?': 'string' }).configure({ ref: 'Action' })

export type Action = typeof ActionSchema.infer

export const AddRequestResponseSchema = type({
  ergoPayUrl: 'string',
  requestId: 'string',
}).configure({ ref: 'AddRequestResponse' })

export type AddRequestResponse = typeof AddRequestResponseSchema.infer

export const AgeUsdExchangeInfoSchema = type({
  bankFeeAmount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  bankFeeDescription: 'string',
  ergAmount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  ergAmountDescription: 'string',
  exchangeRate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  jayFeeAmount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  jayFeeDescription: 'string',
  totalAmount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'AgeUsdExchangeInfo' })

export type AgeUsdExchangeInfo = typeof AgeUsdExchangeInfoSchema.infer

export const AgeUsdInfoSchema = type({
  reserveRatio: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  sigRsvPrice: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  sigUsdPrice: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'AgeUsdInfo' })

export type AgeUsdInfo = typeof AgeUsdInfoSchema.infer

export const GenuineTokenSchema = type({
  'issuer?': 'string',
  tokenId: 'string',
  tokenName: 'string',
  uniqueName: 'boolean',
}).configure({ ref: 'GenuineToken' })

export type GenuineToken = typeof GenuineTokenSchema.infer

export const CheckResponseSchema = type({
  genuine: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Flag with 0 unknown, 1 verified, 2 suspicious, 3 blocked (see EIP-21)',
  ),
  'token?': GenuineTokenSchema,
}).configure({ ref: 'CheckResponse' })

export type CheckResponse = typeof CheckResponseSchema.infer

export const CreatePaymentRequestSchema = type({
  'message?': 'string',
  nanoErg: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  receiverAddress: 'string',
  'senderAddress?': 'string',
  'tokenId?': 'string',
  'tokenRawAmount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'CreatePaymentRequest' })

export type CreatePaymentRequest = typeof CreatePaymentRequestSchema.infer

export const ErgoPayResponseSchema = type({
  'address?': 'string',
  'addresses?': 'string[]',
  'message?': 'string',
  'messageSeverity?': "'NONE' | 'INFORMATION' | 'WARNING' | 'ERROR'",
  'reducedTx?': 'string',
  'reducedTxList?': 'string[]',
  'replyTo?': 'string',
}).configure({ ref: 'ErgoPayResponse' })

export type ErgoPayResponse = typeof ErgoPayResponseSchema.infer

export const FetchActionResponseSchema = type({
  'action?': ActionSchema,
  'appVersion?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'FetchActionResponse' })

export type FetchActionResponse = typeof FetchActionResponseSchema.infer

export const MosaikManifestSchema = type({
  'appDescription?': 'string',
  'appName?': 'string',
  'appVersion?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'cacheLifetime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'errorReportUrl?': 'string',
  'iconUrl?': 'string',
  'notificationCheckUrl?': 'string',
  'onAppLoadedAction?': 'string',
  'onResizeAction?': 'string',
  'targetCanvasDimension?': "'COMPACT_WIDTH' | 'MEDIUM_WIDTH' | 'FULL_WIDTH'",
  'targetMosaikVersion?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'MosaikManifest' })

export type MosaikManifest = typeof MosaikManifestSchema.infer

export const ViewElementSchema = type({
  'id?': 'string',
  'onClickAction?': 'string',
  'onLongPressAction?': 'string',
  'visible?': 'boolean',
}).configure({ ref: 'ViewElement' })

export type ViewElement = typeof ViewElementSchema.infer

export const MosaikAppSchema = type({
  'actions?': type(ActionSchema).array(),
  'manifest?': MosaikManifestSchema,
  'view?': ViewElementSchema,
}).configure({ ref: 'MosaikApp' })

export type MosaikApp = typeof MosaikAppSchema.infer

export const NodePeerSchema = type({
  blockHeight: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  blockchainApi: 'boolean',
  headerHeight: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  lastSeen: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: 'string',
  openRestApi: 'boolean',
  responseTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  url: 'string',
}).configure({ ref: 'NodePeer' })

export type NodePeer = typeof NodePeerSchema.infer

export const NotificationCheckResponseSchema = type({
  'message?': 'string',
  'messageTs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'nextCheck?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'NotificationCheckResponse' })

export type NotificationCheckResponse = typeof NotificationCheckResponseSchema.infer

export const PaymentRequestStateResponseSchema = type({
  paymentRequestState: "'CREATED' | 'WAITING' | 'EXECUTED' | 'INVALID'",
  requestId: 'string',
  'txId?': 'string',
}).configure({ ref: 'PaymentRequestStateResponse' })

export type PaymentRequestStateResponse = typeof PaymentRequestStateResponseSchema.infer

export const TokenPriceSchema = type({
  available: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  displayName: 'string',
  lastUpdated: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  price: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  tokenId: 'string',
  volumeLastDay: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'TokenPrice' })

export type TokenPrice = typeof TokenPriceSchema.infer
