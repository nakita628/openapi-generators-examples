import * as v from 'valibot'

export const ActionSchema = v.pipe(
  v.partial(v.object({ id: v.string() })),
  v.metadata({ ref: 'Action' }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const AddRequestResponseSchema = v.pipe(
  v.object({ ergoPayUrl: v.string(), requestId: v.string() }),
  v.metadata({ ref: 'AddRequestResponse' }),
)

export type AddRequestResponse = v.InferOutput<typeof AddRequestResponseSchema>

export const AgeUsdExchangeInfoSchema = v.pipe(
  v.object({
    bankFeeAmount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    bankFeeDescription: v.string(),
    ergAmount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    ergAmountDescription: v.string(),
    exchangeRate: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    jayFeeAmount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    jayFeeDescription: v.string(),
    totalAmount: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  v.metadata({ ref: 'AgeUsdExchangeInfo' }),
)

export type AgeUsdExchangeInfo = v.InferOutput<typeof AgeUsdExchangeInfoSchema>

export const AgeUsdInfoSchema = v.pipe(
  v.object({
    reserveRatio: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sigRsvPrice: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    sigUsdPrice: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  v.metadata({ ref: 'AgeUsdInfo' }),
)

export type AgeUsdInfo = v.InferOutput<typeof AgeUsdInfoSchema>

export const GenuineTokenSchema = v.pipe(
  v.object({
    issuer: v.optional(v.string()),
    tokenId: v.string(),
    tokenName: v.string(),
    uniqueName: v.boolean(),
  }),
  v.metadata({ ref: 'GenuineToken' }),
)

export type GenuineToken = v.InferOutput<typeof GenuineTokenSchema>

export const CheckResponseSchema = v.pipe(
  v.object({
    genuine: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Flag with 0 unknown, 1 verified, 2 suspicious, 3 blocked (see EIP-21)'),
    ),
    token: v.optional(GenuineTokenSchema),
  }),
  v.metadata({ ref: 'CheckResponse' }),
)

export type CheckResponse = v.InferOutput<typeof CheckResponseSchema>

export const CreatePaymentRequestSchema = v.pipe(
  v.object({
    message: v.optional(v.string()),
    nanoErg: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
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
  }),
  v.metadata({ ref: 'CreatePaymentRequest' }),
)

export type CreatePaymentRequest = v.InferOutput<typeof CreatePaymentRequestSchema>

export const ErgoPayResponseSchema = v.pipe(
  v.partial(
    v.object({
      address: v.string(),
      addresses: v.array(v.string()),
      message: v.string(),
      messageSeverity: v.picklist(['NONE', 'INFORMATION', 'WARNING', 'ERROR']),
      reducedTx: v.string(),
      reducedTxList: v.array(v.string()),
      replyTo: v.string(),
    }),
  ),
  v.metadata({ ref: 'ErgoPayResponse' }),
)

export type ErgoPayResponse = v.InferOutput<typeof ErgoPayResponseSchema>

export const FetchActionResponseSchema = v.pipe(
  v.partial(
    v.object({
      action: ActionSchema,
      appVersion: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'FetchActionResponse' }),
)

export type FetchActionResponse = v.InferOutput<typeof FetchActionResponseSchema>

export const MosaikManifestSchema = v.pipe(
  v.partial(
    v.object({
      appDescription: v.string(),
      appName: v.string(),
      appVersion: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      cacheLifetime: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
  ),
  v.metadata({ ref: 'MosaikManifest' }),
)

export type MosaikManifest = v.InferOutput<typeof MosaikManifestSchema>

export const ViewElementSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      onClickAction: v.string(),
      onLongPressAction: v.string(),
      visible: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'ViewElement' }),
)

export type ViewElement = v.InferOutput<typeof ViewElementSchema>

export const MosaikAppSchema = v.pipe(
  v.partial(
    v.object({
      actions: v.array(ActionSchema),
      manifest: MosaikManifestSchema,
      view: ViewElementSchema,
    }),
  ),
  v.metadata({ ref: 'MosaikApp' }),
)

export type MosaikApp = v.InferOutput<typeof MosaikAppSchema>

export const NodePeerSchema = v.pipe(
  v.object({
    blockHeight: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    blockchainApi: v.boolean(),
    headerHeight: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    lastSeen: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    openRestApi: v.boolean(),
    responseTime: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    url: v.string(),
  }),
  v.metadata({ ref: 'NodePeer' }),
)

export type NodePeer = v.InferOutput<typeof NodePeerSchema>

export const NotificationCheckResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'NotificationCheckResponse' }),
)

export type NotificationCheckResponse = v.InferOutput<typeof NotificationCheckResponseSchema>

export const PaymentRequestStateResponseSchema = v.pipe(
  v.object({
    paymentRequestState: v.picklist(['CREATED', 'WAITING', 'EXECUTED', 'INVALID']),
    requestId: v.string(),
    txId: v.optional(v.string()),
  }),
  v.metadata({ ref: 'PaymentRequestStateResponse' }),
)

export type PaymentRequestStateResponse = v.InferOutput<typeof PaymentRequestStateResponseSchema>

export const TokenPriceSchema = v.pipe(
  v.object({
    available: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    displayName: v.string(),
    lastUpdated: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    price: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    tokenId: v.string(),
    volumeLastDay: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  v.metadata({ ref: 'TokenPrice' }),
)

export type TokenPrice = v.InferOutput<typeof TokenPriceSchema>
