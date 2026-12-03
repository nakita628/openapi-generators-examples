import { t } from 'elysia'

export const ActionSchema = t.Object({ id: t.Optional(t.String()) })

export const AddRequestResponseSchema = t.Object({ ergoPayUrl: t.String(), requestId: t.String() })

export const AgeUsdExchangeInfoSchema = t.Object({
  bankFeeAmount: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  bankFeeDescription: t.String(),
  ergAmount: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  ergAmountDescription: t.String(),
  exchangeRate: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  jayFeeAmount: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  jayFeeDescription: t.String(),
  totalAmount: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const AgeUsdInfoSchema = t.Object({
  reserveRatio: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  sigRsvPrice: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  sigUsdPrice: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const GenuineTokenSchema = t.Object({
  issuer: t.Optional(t.String()),
  tokenId: t.String(),
  tokenName: t.String(),
  uniqueName: t.Boolean(),
})

export const CheckResponseSchema = t.Object({
  genuine: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'Flag with 0 unknown, 1 verified, 2 suspicious, 3 blocked (see EIP-21)',
  }),
  token: t.Optional(GenuineTokenSchema),
})

export const CreatePaymentRequestSchema = t.Object({
  message: t.Optional(t.String()),
  nanoErg: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  receiverAddress: t.String(),
  senderAddress: t.Optional(t.String()),
  tokenId: t.Optional(t.String()),
  tokenRawAmount: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ErgoPayResponseSchema = t.Object({
  address: t.Optional(t.String()),
  addresses: t.Optional(t.Array(t.String())),
  message: t.Optional(t.String()),
  messageSeverity: t.Optional(
    t.UnionEnum(['NONE', 'INFORMATION', 'WARNING', 'ERROR'], { default: undefined }),
  ),
  reducedTx: t.Optional(t.String()),
  reducedTxList: t.Optional(t.Array(t.String())),
  replyTo: t.Optional(t.String()),
})

export const FetchActionResponseSchema = t.Object({
  action: t.Optional(ActionSchema),
  appVersion: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const MosaikManifestSchema = t.Object({
  appDescription: t.Optional(t.String()),
  appName: t.Optional(t.String()),
  appVersion: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  cacheLifetime: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  errorReportUrl: t.Optional(t.String()),
  iconUrl: t.Optional(t.String()),
  notificationCheckUrl: t.Optional(t.String()),
  onAppLoadedAction: t.Optional(t.String()),
  onResizeAction: t.Optional(t.String()),
  targetCanvasDimension: t.Optional(
    t.UnionEnum(['COMPACT_WIDTH', 'MEDIUM_WIDTH', 'FULL_WIDTH'], { default: undefined }),
  ),
  targetMosaikVersion: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const ViewElementSchema = t.Object({
  id: t.Optional(t.String()),
  onClickAction: t.Optional(t.String()),
  onLongPressAction: t.Optional(t.String()),
  visible: t.Optional(t.Boolean()),
})

export const MosaikAppSchema = t.Object({
  actions: t.Optional(t.Array(ActionSchema)),
  manifest: t.Optional(MosaikManifestSchema),
  view: t.Optional(ViewElementSchema),
})

export const NodePeerSchema = t.Object({
  blockHeight: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  blockchainApi: t.Boolean(),
  headerHeight: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  lastSeen: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  name: t.String(),
  openRestApi: t.Boolean(),
  responseTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  url: t.String(),
})

export const NotificationCheckResponseSchema = t.Object({
  message: t.Optional(t.String()),
  messageTs: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  nextCheck: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const PaymentRequestStateResponseSchema = t.Object({
  paymentRequestState: t.UnionEnum(['CREATED', 'WAITING', 'EXECUTED', 'INVALID'], {
    default: undefined,
  }),
  requestId: t.String(),
  txId: t.Optional(t.String()),
})

export const TokenPriceSchema = t.Object({
  available: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  displayName: t.String(),
  lastUpdated: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  price: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  tokenId: t.String(),
  volumeLastDay: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})
