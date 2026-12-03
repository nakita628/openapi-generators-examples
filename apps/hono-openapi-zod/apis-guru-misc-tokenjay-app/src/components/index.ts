import * as z from 'zod'

export const ActionSchema = z.object({ id: z.string().exactOptional() }).meta({ ref: 'Action' })

export type Action = z.infer<typeof ActionSchema>

export const AddRequestResponseSchema = z
  .object({ ergoPayUrl: z.string(), requestId: z.string() })
  .meta({ ref: 'AddRequestResponse' })

export type AddRequestResponse = z.infer<typeof AddRequestResponseSchema>

export const AgeUsdExchangeInfoSchema = z
  .object({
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
  .meta({ ref: 'AgeUsdExchangeInfo' })

export type AgeUsdExchangeInfo = z.infer<typeof AgeUsdExchangeInfoSchema>

export const AgeUsdInfoSchema = z
  .object({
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
  .meta({ ref: 'AgeUsdInfo' })

export type AgeUsdInfo = z.infer<typeof AgeUsdInfoSchema>

export const GenuineTokenSchema = z
  .object({
    issuer: z.string().exactOptional(),
    tokenId: z.string(),
    tokenName: z.string(),
    uniqueName: z.boolean(),
  })
  .meta({ ref: 'GenuineToken' })

export type GenuineToken = z.infer<typeof GenuineTokenSchema>

export const CheckResponseSchema = z
  .object({
    genuine: z
      .int32()
      .meta({
        description: 'Flag with 0 unknown, 1 verified, 2 suspicious, 3 blocked (see EIP-21)',
      }),
    token: GenuineTokenSchema.exactOptional(),
  })
  .meta({ ref: 'CheckResponse' })

export type CheckResponse = z.infer<typeof CheckResponseSchema>

export const CreatePaymentRequestSchema = z
  .object({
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
  .meta({ ref: 'CreatePaymentRequest' })

export type CreatePaymentRequest = z.infer<typeof CreatePaymentRequestSchema>

export const ErgoPayResponseSchema = z
  .object({
    address: z.string().exactOptional(),
    addresses: z.array(z.string()).exactOptional(),
    message: z.string().exactOptional(),
    messageSeverity: z.enum(['NONE', 'INFORMATION', 'WARNING', 'ERROR']).exactOptional(),
    reducedTx: z.string().exactOptional(),
    reducedTxList: z.array(z.string()).exactOptional(),
    replyTo: z.string().exactOptional(),
  })
  .meta({ ref: 'ErgoPayResponse' })

export type ErgoPayResponse = z.infer<typeof ErgoPayResponseSchema>

export const FetchActionResponseSchema = z
  .object({ action: ActionSchema.exactOptional(), appVersion: z.int32().exactOptional() })
  .meta({ ref: 'FetchActionResponse' })

export type FetchActionResponse = z.infer<typeof FetchActionResponseSchema>

export const MosaikManifestSchema = z
  .object({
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
  .meta({ ref: 'MosaikManifest' })

export type MosaikManifest = z.infer<typeof MosaikManifestSchema>

export const ViewElementSchema = z
  .object({
    id: z.string().exactOptional(),
    onClickAction: z.string().exactOptional(),
    onLongPressAction: z.string().exactOptional(),
    visible: z.boolean().exactOptional(),
  })
  .meta({ ref: 'ViewElement' })

export type ViewElement = z.infer<typeof ViewElementSchema>

export const MosaikAppSchema = z
  .object({
    actions: z.array(ActionSchema).exactOptional(),
    manifest: MosaikManifestSchema.exactOptional(),
    view: ViewElementSchema.exactOptional(),
  })
  .meta({ ref: 'MosaikApp' })

export type MosaikApp = z.infer<typeof MosaikAppSchema>

export const NodePeerSchema = z
  .object({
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
  .meta({ ref: 'NodePeer' })

export type NodePeer = z.infer<typeof NodePeerSchema>

export const NotificationCheckResponseSchema = z
  .object({
    message: z.string().exactOptional(),
    messageTs: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    nextCheck: z.int32().exactOptional(),
  })
  .meta({ ref: 'NotificationCheckResponse' })

export type NotificationCheckResponse = z.infer<typeof NotificationCheckResponseSchema>

export const PaymentRequestStateResponseSchema = z
  .object({
    paymentRequestState: z.enum(['CREATED', 'WAITING', 'EXECUTED', 'INVALID']),
    requestId: z.string(),
    txId: z.string().exactOptional(),
  })
  .meta({ ref: 'PaymentRequestStateResponse' })

export type PaymentRequestStateResponse = z.infer<typeof PaymentRequestStateResponseSchema>

export const TokenPriceSchema = z
  .object({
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
  .meta({ ref: 'TokenPrice' })

export type TokenPrice = z.infer<typeof TokenPriceSchema>
