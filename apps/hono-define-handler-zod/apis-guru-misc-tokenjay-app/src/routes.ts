import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActionSchema = z.object({ id: z.string().exactOptional() })

export type Action = z.infer<typeof ActionSchema>

export const AddRequestResponseSchema = z.object({ ergoPayUrl: z.string(), requestId: z.string() })

export type AddRequestResponse = z.infer<typeof AddRequestResponseSchema>

export const AgeUsdExchangeInfoSchema = z.object({
  bankFeeAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  bankFeeDescription: z.string(),
  ergAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  ergAmountDescription: z.string(),
  exchangeRate: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  jayFeeAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  jayFeeDescription: z.string(),
  totalAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type AgeUsdExchangeInfo = z.infer<typeof AgeUsdExchangeInfoSchema>

export const AgeUsdInfoSchema = z.object({
  reserveRatio: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  sigRsvPrice: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  sigUsdPrice: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type AgeUsdInfo = z.infer<typeof AgeUsdInfoSchema>

export const GenuineTokenSchema = z.object({
  issuer: z.string().exactOptional(),
  tokenId: z.string(),
  tokenName: z.string(),
  uniqueName: z.boolean(),
})

export type GenuineToken = z.infer<typeof GenuineTokenSchema>

export const CheckResponseSchema = z.object({
  genuine: z
    .int32()
    .meta({ description: 'Flag with 0 unknown, 1 verified, 2 suspicious, 3 blocked (see EIP-21)' }),
  token: GenuineTokenSchema.exactOptional(),
})

export type CheckResponse = z.infer<typeof CheckResponseSchema>

export const CreatePaymentRequestSchema = z.object({
  message: z.string().exactOptional(),
  nanoErg: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  receiverAddress: z.string(),
  senderAddress: z.string().exactOptional(),
  tokenId: z.string().exactOptional(),
  tokenRawAmount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type CreatePaymentRequest = z.infer<typeof CreatePaymentRequestSchema>

export const ErgoPayResponseSchema = z.object({
  address: z.string().exactOptional(),
  addresses: z.array(z.string()).exactOptional(),
  message: z.string().exactOptional(),
  messageSeverity: z.enum(['NONE', 'INFORMATION', 'WARNING', 'ERROR']).exactOptional(),
  reducedTx: z.string().exactOptional(),
  reducedTxList: z.array(z.string()).exactOptional(),
  replyTo: z.string().exactOptional(),
})

export type ErgoPayResponse = z.infer<typeof ErgoPayResponseSchema>

export const FetchActionResponseSchema = z.object({
  action: ActionSchema.exactOptional(),
  appVersion: z.int32().exactOptional(),
})

export type FetchActionResponse = z.infer<typeof FetchActionResponseSchema>

export const MosaikManifestSchema = z.object({
  appDescription: z.string().exactOptional(),
  appName: z.string().exactOptional(),
  appVersion: z.int32().exactOptional(),
  cacheLifetime: z.int32().exactOptional(),
  errorReportUrl: z.string().exactOptional(),
  iconUrl: z.string().exactOptional(),
  notificationCheckUrl: z.string().exactOptional(),
  onAppLoadedAction: z.string().exactOptional(),
  onResizeAction: z.string().exactOptional(),
  targetCanvasDimension: z.enum(['COMPACT_WIDTH', 'MEDIUM_WIDTH', 'FULL_WIDTH']).exactOptional(),
  targetMosaikVersion: z.int32().exactOptional(),
})

export type MosaikManifest = z.infer<typeof MosaikManifestSchema>

export const ViewElementSchema = z.object({
  id: z.string().exactOptional(),
  onClickAction: z.string().exactOptional(),
  onLongPressAction: z.string().exactOptional(),
  visible: z.boolean().exactOptional(),
})

export type ViewElement = z.infer<typeof ViewElementSchema>

export const MosaikAppSchema = z.object({
  actions: z.array(ActionSchema).exactOptional(),
  manifest: MosaikManifestSchema.exactOptional(),
  view: ViewElementSchema.exactOptional(),
})

export type MosaikApp = z.infer<typeof MosaikAppSchema>

export const NodePeerSchema = z.object({
  blockHeight: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  blockchainApi: z.boolean(),
  headerHeight: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  lastSeen: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  name: z.string(),
  openRestApi: z.boolean(),
  responseTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  url: z.string(),
})

export type NodePeer = z.infer<typeof NodePeerSchema>

export const NotificationCheckResponseSchema = z.object({
  message: z.string().exactOptional(),
  messageTs: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  nextCheck: z.int32().exactOptional(),
})

export type NotificationCheckResponse = z.infer<typeof NotificationCheckResponseSchema>

export const PaymentRequestStateResponseSchema = z.object({
  paymentRequestState: z.enum(['CREATED', 'WAITING', 'EXECUTED', 'INVALID']),
  requestId: z.string(),
  txId: z.string().exactOptional(),
})

export type PaymentRequestStateResponse = z.infer<typeof PaymentRequestStateResponseSchema>

export const TokenPriceSchema = z.object({
  available: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  displayName: z.string(),
  lastUpdated: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  price: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  tokenId: z.string(),
  volumeLastDay: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type TokenPrice = z.infer<typeof TokenPriceSchema>

export const getAgeusdInfoHandler = defineHandler({})

export const getCancelbabelBoxIdHandler = defineHandler({ param: z.object({ boxId: z.string() }) })

export const getCreatebabelAddressHandler = defineHandler({
  param: z.object({ address: z.string() }),
  query: z.object({
    tokenId: z.string(),
    ergAmount: z.coerce.bigint().pipe(z.int64()),
    tokenAmount: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const getMosaikBabelfeeIndexHandler = defineHandler({})

export const getMosaikBabelfeeNewofferHandler = defineHandler({})

export const postMosaikBabelfeeNewofferDoitHandler = defineHandler({
  json: z.record(z.string(), z.object({})),
})

export const postMosaikBabelfeeNewofferNewInputHandler = defineHandler({
  json: z.record(z.string(), z.object({})),
})

export const getMosaikBabelfeeNotificationcheckHandler = defineHandler({})

export const getMosaikBoxconsolidationIndexHandler = defineHandler({})

export const getMosaikBoxconsolidationConsolidateP2pkaddressHandler = defineHandler({
  param: z.object({ p2pkaddress: z.string() }),
})

export const getMosaikTokenburnHandler = defineHandler({})

export const getMosaikTokenburnGetUuidHandler = defineHandler({
  param: z.object({ uuid: z.string() }),
})

export const postMosaikTokenburnPrepareHandler = defineHandler({
  json: z.record(z.string(), z.object({})),
})

export const postPaymentAddrequestHandler = defineHandler({ json: CreatePaymentRequestSchema })

export const getPaymentStateRequestIdHandler = defineHandler({
  param: z.object({ requestId: z.string() }),
})

export const getPeersListHandler = defineHandler({
  query: z.object({
    unreachable: z.stringbool().default(false).exactOptional(),
    closedApi: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
})

export const getSigrsvExchangeIndexHandler = defineHandler({
  query: z.object({
    amount: z.coerce.bigint().pipe(z.int64()),
    address: z.string(),
    checkRate: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    executionFee: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
  }),
})

export const getSigrsvExchangeAmountInfoHandler = defineHandler({
  param: z.object({ amount: z.coerce.bigint().pipe(z.int64()) }),
})

export const getSigrsvPriceHandler = defineHandler({})

export const getSigusdExchangeIndexHandler = defineHandler({
  query: z.object({
    amount: z.coerce.bigint().pipe(z.int64()),
    address: z.string(),
    checkRate: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    executionFee: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
  }),
})

export const getSigusdExchangeAmountInfoHandler = defineHandler({
  param: z.object({ amount: z.coerce.bigint().pipe(z.int64()) }),
})

export const getSigusdPriceHandler = defineHandler({})

export const getTokensCheckTokenIdTokenNameHandler = defineHandler({
  param: z.object({ tokenId: z.string(), tokenName: z.string() }),
})

export const getTokensListBlockedHandler = defineHandler({})

export const getTokensListGenuineHandler = defineHandler({})

export const getTokensPricesAllHandler = defineHandler({})

export const getTokensPricesTokenIdHandler = defineHandler({
  param: z.object({ tokenId: z.string() }),
})
