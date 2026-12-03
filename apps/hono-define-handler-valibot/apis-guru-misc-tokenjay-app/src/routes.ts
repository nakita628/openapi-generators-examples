import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActionSchema = v.partial(v.object({ id: v.string() }))

export type Action = v.InferOutput<typeof ActionSchema>

export const AddRequestResponseSchema = v.object({ ergoPayUrl: v.string(), requestId: v.string() })

export type AddRequestResponse = v.InferOutput<typeof AddRequestResponseSchema>

export const AgeUsdExchangeInfoSchema = v.object({
  bankFeeAmount: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  bankFeeDescription: v.string(),
  ergAmount: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  ergAmountDescription: v.string(),
  exchangeRate: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  jayFeeAmount: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  jayFeeDescription: v.string(),
  totalAmount: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type AgeUsdExchangeInfo = v.InferOutput<typeof AgeUsdExchangeInfoSchema>

export const AgeUsdInfoSchema = v.object({
  reserveRatio: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  sigRsvPrice: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  sigUsdPrice: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type AgeUsdInfo = v.InferOutput<typeof AgeUsdInfoSchema>

export const GenuineTokenSchema = v.object({
  issuer: v.optional(v.string()),
  tokenId: v.string(),
  tokenName: v.string(),
  uniqueName: v.boolean(),
})

export type GenuineToken = v.InferOutput<typeof GenuineTokenSchema>

export const CheckResponseSchema = v.object({
  genuine: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Flag with 0 unknown, 1 verified, 2 suspicious, 3 blocked (see EIP-21)'),
  ),
  token: v.optional(GenuineTokenSchema),
})

export type CheckResponse = v.InferOutput<typeof CheckResponseSchema>

export const CreatePaymentRequestSchema = v.object({
  message: v.optional(v.string()),
  nanoErg: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  receiverAddress: v.string(),
  senderAddress: v.optional(v.string()),
  tokenId: v.optional(v.string()),
  tokenRawAmount: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export type CreatePaymentRequest = v.InferOutput<typeof CreatePaymentRequestSchema>

export const ErgoPayResponseSchema = v.partial(
  v.object({
    address: v.string(),
    addresses: v.array(v.string()),
    message: v.string(),
    messageSeverity: v.picklist(['NONE', 'INFORMATION', 'WARNING', 'ERROR']),
    reducedTx: v.string(),
    reducedTxList: v.array(v.string()),
    replyTo: v.string(),
  }),
)

export type ErgoPayResponse = v.InferOutput<typeof ErgoPayResponseSchema>

export const FetchActionResponseSchema = v.partial(
  v.object({
    action: ActionSchema,
    appVersion: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type FetchActionResponse = v.InferOutput<typeof FetchActionResponseSchema>

export const MosaikManifestSchema = v.partial(
  v.object({
    appDescription: v.string(),
    appName: v.string(),
    appVersion: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    cacheLifetime: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    errorReportUrl: v.string(),
    iconUrl: v.string(),
    notificationCheckUrl: v.string(),
    onAppLoadedAction: v.string(),
    onResizeAction: v.string(),
    targetCanvasDimension: v.picklist(['COMPACT_WIDTH', 'MEDIUM_WIDTH', 'FULL_WIDTH']),
    targetMosaikVersion: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type MosaikManifest = v.InferOutput<typeof MosaikManifestSchema>

export const ViewElementSchema = v.partial(
  v.object({
    id: v.string(),
    onClickAction: v.string(),
    onLongPressAction: v.string(),
    visible: v.boolean(),
  }),
)

export type ViewElement = v.InferOutput<typeof ViewElementSchema>

export const MosaikAppSchema = v.partial(
  v.object({
    actions: v.array(ActionSchema),
    manifest: MosaikManifestSchema,
    view: ViewElementSchema,
  }),
)

export type MosaikApp = v.InferOutput<typeof MosaikAppSchema>

export const NodePeerSchema = v.object({
  blockHeight: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  blockchainApi: v.boolean(),
  headerHeight: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  lastSeen: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  name: v.string(),
  openRestApi: v.boolean(),
  responseTime: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  url: v.string(),
})

export type NodePeer = v.InferOutput<typeof NodePeerSchema>

export const NotificationCheckResponseSchema = v.partial(
  v.object({
    message: v.string(),
    messageTs: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    nextCheck: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type NotificationCheckResponse = v.InferOutput<typeof NotificationCheckResponseSchema>

export const PaymentRequestStateResponseSchema = v.object({
  paymentRequestState: v.picklist(['CREATED', 'WAITING', 'EXECUTED', 'INVALID']),
  requestId: v.string(),
  txId: v.optional(v.string()),
})

export type PaymentRequestStateResponse = v.InferOutput<typeof PaymentRequestStateResponseSchema>

export const TokenPriceSchema = v.object({
  available: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  displayName: v.string(),
  lastUpdated: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  price: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  tokenId: v.string(),
  volumeLastDay: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type TokenPrice = v.InferOutput<typeof TokenPriceSchema>

export const getAgeusdInfoHandler = defineHandler({})

export const getCancelbabelBoxIdHandler = defineHandler({ param: v.object({ boxId: v.string() }) })

export const getCreatebabelAddressHandler = defineHandler({
  param: v.object({ address: v.string() }),
  query: v.object({
    tokenId: v.string(),
    ergAmount: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    tokenAmount: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getMosaikBabelfeeIndexHandler = defineHandler({})

export const getMosaikBabelfeeNewofferHandler = defineHandler({})

export const postMosaikBabelfeeNewofferDoitHandler = defineHandler({
  json: v.record(v.string(), v.object({})),
})

export const postMosaikBabelfeeNewofferNewInputHandler = defineHandler({
  json: v.record(v.string(), v.object({})),
})

export const getMosaikBabelfeeNotificationcheckHandler = defineHandler({})

export const getMosaikBoxconsolidationIndexHandler = defineHandler({})

export const getMosaikBoxconsolidationConsolidateP2pkaddressHandler = defineHandler({
  param: v.object({ p2pkaddress: v.string() }),
})

export const getMosaikTokenburnHandler = defineHandler({})

export const getMosaikTokenburnGetUuidHandler = defineHandler({
  param: v.object({ uuid: v.string() }),
})

export const postMosaikTokenburnPrepareHandler = defineHandler({
  json: v.record(v.string(), v.object({})),
})

export const postPaymentAddrequestHandler = defineHandler({ json: CreatePaymentRequestSchema })

export const getPaymentStateRequestIdHandler = defineHandler({
  param: v.object({ requestId: v.string() }),
})

export const getPeersListHandler = defineHandler({
  query: v.object({
    unreachable: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    closedApi: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
})

export const getSigrsvExchangeIndexHandler = defineHandler({
  query: v.object({
    amount: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    address: v.string(),
    checkRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    executionFee: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
  }),
})

export const getSigrsvExchangeAmountInfoHandler = defineHandler({
  param: v.object({
    amount: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getSigrsvPriceHandler = defineHandler({})

export const getSigusdExchangeIndexHandler = defineHandler({
  query: v.object({
    amount: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    address: v.string(),
    checkRate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
    executionFee: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
  }),
})

export const getSigusdExchangeAmountInfoHandler = defineHandler({
  param: v.object({
    amount: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getSigusdPriceHandler = defineHandler({})

export const getTokensCheckTokenIdTokenNameHandler = defineHandler({
  param: v.object({ tokenId: v.string(), tokenName: v.string() }),
})

export const getTokensListBlockedHandler = defineHandler({})

export const getTokensListGenuineHandler = defineHandler({})

export const getTokensPricesAllHandler = defineHandler({})

export const getTokensPricesTokenIdHandler = defineHandler({
  param: v.object({ tokenId: v.string() }),
})
