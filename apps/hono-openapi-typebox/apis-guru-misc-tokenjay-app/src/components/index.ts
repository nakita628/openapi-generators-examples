import { Type, type Static } from 'typebox'

export const ActionSchema = Type.Object({ id: Type.Optional(Type.String()) }, { ref: 'Action' })

export type Action = Static<typeof ActionSchema>

export const AddRequestResponseSchema = Type.Object(
  { ergoPayUrl: Type.String(), requestId: Type.String() },
  { ref: 'AddRequestResponse' },
)

export type AddRequestResponse = Static<typeof AddRequestResponseSchema>

export const AgeUsdExchangeInfoSchema = Type.Object(
  {
    bankFeeAmount: Type.Integer(),
    bankFeeDescription: Type.String(),
    ergAmount: Type.Integer(),
    ergAmountDescription: Type.String(),
    exchangeRate: Type.Integer(),
    jayFeeAmount: Type.Integer(),
    jayFeeDescription: Type.String(),
    totalAmount: Type.Integer(),
  },
  { ref: 'AgeUsdExchangeInfo' },
)

export type AgeUsdExchangeInfo = Static<typeof AgeUsdExchangeInfoSchema>

export const AgeUsdInfoSchema = Type.Object(
  { reserveRatio: Type.Integer(), sigRsvPrice: Type.Integer(), sigUsdPrice: Type.Integer() },
  { ref: 'AgeUsdInfo' },
)

export type AgeUsdInfo = Static<typeof AgeUsdInfoSchema>

export const GenuineTokenSchema = Type.Object(
  {
    issuer: Type.Optional(Type.String()),
    tokenId: Type.String(),
    tokenName: Type.String(),
    uniqueName: Type.Boolean(),
  },
  { ref: 'GenuineToken' },
)

export type GenuineToken = Static<typeof GenuineTokenSchema>

export const CheckResponseSchema = Type.Object(
  {
    genuine: Type.Integer({
      description: 'Flag with 0 unknown, 1 verified, 2 suspicious, 3 blocked (see EIP-21)',
    }),
    token: Type.Optional(GenuineTokenSchema),
  },
  { ref: 'CheckResponse' },
)

export type CheckResponse = Static<typeof CheckResponseSchema>

export const CreatePaymentRequestSchema = Type.Object(
  {
    message: Type.Optional(Type.String()),
    nanoErg: Type.Integer(),
    receiverAddress: Type.String(),
    senderAddress: Type.Optional(Type.String()),
    tokenId: Type.Optional(Type.String()),
    tokenRawAmount: Type.Optional(Type.Integer()),
  },
  { ref: 'CreatePaymentRequest' },
)

export type CreatePaymentRequest = Static<typeof CreatePaymentRequestSchema>

export const ErgoPayResponseSchema = Type.Object(
  {
    address: Type.Optional(Type.String()),
    addresses: Type.Optional(Type.Array(Type.String())),
    message: Type.Optional(Type.String()),
    messageSeverity: Type.Optional(
      Type.Union([
        Type.Literal('NONE'),
        Type.Literal('INFORMATION'),
        Type.Literal('WARNING'),
        Type.Literal('ERROR'),
      ]),
    ),
    reducedTx: Type.Optional(Type.String()),
    reducedTxList: Type.Optional(Type.Array(Type.String())),
    replyTo: Type.Optional(Type.String()),
  },
  { ref: 'ErgoPayResponse' },
)

export type ErgoPayResponse = Static<typeof ErgoPayResponseSchema>

export const FetchActionResponseSchema = Type.Object(
  { action: Type.Optional(ActionSchema), appVersion: Type.Optional(Type.Integer()) },
  { ref: 'FetchActionResponse' },
)

export type FetchActionResponse = Static<typeof FetchActionResponseSchema>

export const MosaikManifestSchema = Type.Object(
  {
    appDescription: Type.Optional(Type.String()),
    appName: Type.Optional(Type.String()),
    appVersion: Type.Optional(Type.Integer()),
    cacheLifetime: Type.Optional(Type.Integer()),
    errorReportUrl: Type.Optional(Type.String()),
    iconUrl: Type.Optional(Type.String()),
    notificationCheckUrl: Type.Optional(Type.String()),
    onAppLoadedAction: Type.Optional(Type.String()),
    onResizeAction: Type.Optional(Type.String()),
    targetCanvasDimension: Type.Optional(
      Type.Union([
        Type.Literal('COMPACT_WIDTH'),
        Type.Literal('MEDIUM_WIDTH'),
        Type.Literal('FULL_WIDTH'),
      ]),
    ),
    targetMosaikVersion: Type.Optional(Type.Integer()),
  },
  { ref: 'MosaikManifest' },
)

export type MosaikManifest = Static<typeof MosaikManifestSchema>

export const ViewElementSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    onClickAction: Type.Optional(Type.String()),
    onLongPressAction: Type.Optional(Type.String()),
    visible: Type.Optional(Type.Boolean()),
  },
  { ref: 'ViewElement' },
)

export type ViewElement = Static<typeof ViewElementSchema>

export const MosaikAppSchema = Type.Object(
  {
    actions: Type.Optional(Type.Array(ActionSchema)),
    manifest: Type.Optional(MosaikManifestSchema),
    view: Type.Optional(ViewElementSchema),
  },
  { ref: 'MosaikApp' },
)

export type MosaikApp = Static<typeof MosaikAppSchema>

export const NodePeerSchema = Type.Object(
  {
    blockHeight: Type.Integer(),
    blockchainApi: Type.Boolean(),
    headerHeight: Type.Integer(),
    lastSeen: Type.Integer(),
    name: Type.String(),
    openRestApi: Type.Boolean(),
    responseTime: Type.Integer(),
    url: Type.String(),
  },
  { ref: 'NodePeer' },
)

export type NodePeer = Static<typeof NodePeerSchema>

export const NotificationCheckResponseSchema = Type.Object(
  {
    message: Type.Optional(Type.String()),
    messageTs: Type.Optional(Type.Integer()),
    nextCheck: Type.Optional(Type.Integer()),
  },
  { ref: 'NotificationCheckResponse' },
)

export type NotificationCheckResponse = Static<typeof NotificationCheckResponseSchema>

export const PaymentRequestStateResponseSchema = Type.Object(
  {
    paymentRequestState: Type.Union([
      Type.Literal('CREATED'),
      Type.Literal('WAITING'),
      Type.Literal('EXECUTED'),
      Type.Literal('INVALID'),
    ]),
    requestId: Type.String(),
    txId: Type.Optional(Type.String()),
  },
  { ref: 'PaymentRequestStateResponse' },
)

export type PaymentRequestStateResponse = Static<typeof PaymentRequestStateResponseSchema>

export const TokenPriceSchema = Type.Object(
  {
    available: Type.Integer(),
    displayName: Type.String(),
    lastUpdated: Type.Integer(),
    price: Type.Integer(),
    tokenId: Type.String(),
    volumeLastDay: Type.Integer(),
  },
  { ref: 'TokenPrice' },
)

export type TokenPrice = Static<typeof TokenPriceSchema>
