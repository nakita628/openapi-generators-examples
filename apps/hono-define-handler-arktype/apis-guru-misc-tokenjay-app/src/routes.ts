import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ActionSchema = type({ 'id?': 'string' })

export type Action = typeof ActionSchema.infer

export const AddRequestResponseSchema = type({ ergoPayUrl: 'string', requestId: 'string' })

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
})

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
})

export type AgeUsdInfo = typeof AgeUsdInfoSchema.infer

export const GenuineTokenSchema = type({
  'issuer?': 'string',
  tokenId: 'string',
  tokenName: 'string',
  uniqueName: 'boolean',
})

export type GenuineToken = typeof GenuineTokenSchema.infer

export const CheckResponseSchema = type({
  genuine: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Flag with 0 unknown, 1 verified, 2 suspicious, 3 blocked (see EIP-21)',
  ),
  'token?': GenuineTokenSchema,
})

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
})

export type CreatePaymentRequest = typeof CreatePaymentRequestSchema.infer

export const ErgoPayResponseSchema = type({
  'address?': 'string',
  'addresses?': 'string[]',
  'message?': 'string',
  'messageSeverity?': "'NONE' | 'INFORMATION' | 'WARNING' | 'ERROR'",
  'reducedTx?': 'string',
  'reducedTxList?': 'string[]',
  'replyTo?': 'string',
})

export type ErgoPayResponse = typeof ErgoPayResponseSchema.infer

export const FetchActionResponseSchema = type({
  'action?': ActionSchema,
  'appVersion?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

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
})

export type MosaikManifest = typeof MosaikManifestSchema.infer

export const ViewElementSchema = type({
  'id?': 'string',
  'onClickAction?': 'string',
  'onLongPressAction?': 'string',
  'visible?': 'boolean',
})

export type ViewElement = typeof ViewElementSchema.infer

export const MosaikAppSchema = type({
  'actions?': type(ActionSchema).array(),
  'manifest?': MosaikManifestSchema,
  'view?': ViewElementSchema,
})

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
})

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
})

export type NotificationCheckResponse = typeof NotificationCheckResponseSchema.infer

export const PaymentRequestStateResponseSchema = type({
  paymentRequestState: "'CREATED' | 'WAITING' | 'EXECUTED' | 'INVALID'",
  requestId: 'string',
  'txId?': 'string',
})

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
})

export type TokenPrice = typeof TokenPriceSchema.infer

export const getAgeusdInfoHandler = defineHandler({})

export const getCancelbabelBoxIdHandler = defineHandler({
  param: { '~standard': type({ boxId: 'string' })['~standard'] },
})

export const getCreatebabelAddressHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  query: {
    '~standard': type({
      tokenId: 'string',
      ergAmount: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      tokenAmount: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getMosaikBabelfeeIndexHandler = defineHandler({})

export const getMosaikBabelfeeNewofferHandler = defineHandler({})

export const postMosaikBabelfeeNewofferDoitHandler = defineHandler({
  json: { '~standard': type({ '[string]': type({}) })['~standard'] },
})

export const postMosaikBabelfeeNewofferNewInputHandler = defineHandler({
  json: { '~standard': type({ '[string]': type({}) })['~standard'] },
})

export const getMosaikBabelfeeNotificationcheckHandler = defineHandler({})

export const getMosaikBoxconsolidationIndexHandler = defineHandler({})

export const getMosaikBoxconsolidationConsolidateP2pkaddressHandler = defineHandler({
  param: { '~standard': type({ p2pkaddress: 'string' })['~standard'] },
})

export const getMosaikTokenburnHandler = defineHandler({})

export const getMosaikTokenburnGetUuidHandler = defineHandler({
  param: { '~standard': type({ uuid: 'string' })['~standard'] },
})

export const postMosaikTokenburnPrepareHandler = defineHandler({
  json: { '~standard': type({ '[string]': type({}) })['~standard'] },
})

export const postPaymentAddrequestHandler = defineHandler({
  json: { '~standard': CreatePaymentRequestSchema['~standard'] },
})

export const getPaymentStateRequestIdHandler = defineHandler({
  param: { '~standard': type({ requestId: 'string' })['~standard'] },
})

export const getPeersListHandler = defineHandler({
  query: {
    '~standard': type({
      'unreachable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'closedApi?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getSigrsvExchangeIndexHandler = defineHandler({
  query: {
    '~standard': type({
      amount: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      address: 'string',
      'checkRate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'executionFee?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getSigrsvExchangeAmountInfoHandler = defineHandler({
  param: {
    '~standard': type({
      amount: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getSigrsvPriceHandler = defineHandler({})

export const getSigusdExchangeIndexHandler = defineHandler({
  query: {
    '~standard': type({
      amount: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      address: 'string',
      'checkRate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'executionFee?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getSigusdExchangeAmountInfoHandler = defineHandler({
  param: {
    '~standard': type({
      amount: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})

export const getSigusdPriceHandler = defineHandler({})

export const getTokensCheckTokenIdTokenNameHandler = defineHandler({
  param: { '~standard': type({ tokenId: 'string', tokenName: 'string' })['~standard'] },
})

export const getTokensListBlockedHandler = defineHandler({})

export const getTokensListGenuineHandler = defineHandler({})

export const getTokensPricesAllHandler = defineHandler({})

export const getTokensPricesTokenIdHandler = defineHandler({
  param: { '~standard': type({ tokenId: 'string' })['~standard'] },
})
