import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ActionSchema = Schema.Struct({ id: Schema.optionalKey(Schema.String) })

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const AddRequestResponseSchema = Schema.Struct({
  ergoPayUrl: Schema.String,
  requestId: Schema.String,
})

export type AddRequestResponse = Schema.Schema.Type<typeof AddRequestResponseSchema>

export const AgeUsdExchangeInfoSchema = Schema.Struct({
  bankFeeAmount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  bankFeeDescription: Schema.String,
  ergAmount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ergAmountDescription: Schema.String,
  exchangeRate: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  jayFeeAmount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  jayFeeDescription: Schema.String,
  totalAmount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
})

export type AgeUsdExchangeInfo = Schema.Schema.Type<typeof AgeUsdExchangeInfoSchema>

export const AgeUsdInfoSchema = Schema.Struct({
  reserveRatio: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  sigRsvPrice: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  sigUsdPrice: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
})

export type AgeUsdInfo = Schema.Schema.Type<typeof AgeUsdInfoSchema>

export const GenuineTokenSchema = Schema.Struct({
  issuer: Schema.optionalKey(Schema.String),
  tokenId: Schema.String,
  tokenName: Schema.String,
  uniqueName: Schema.Boolean,
})

export type GenuineToken = Schema.Schema.Type<typeof GenuineTokenSchema>

export const CheckResponseSchema = Schema.Struct({
  genuine: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Flag with 0 unknown, 1 verified, 2 suspicious, 3 blocked (see EIP-21)',
  }),
  token: Schema.optionalKey(GenuineTokenSchema),
})

export type CheckResponse = Schema.Schema.Type<typeof CheckResponseSchema>

export const CreatePaymentRequestSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  nanoErg: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  receiverAddress: Schema.String,
  senderAddress: Schema.optionalKey(Schema.String),
  tokenId: Schema.optionalKey(Schema.String),
  tokenRawAmount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type CreatePaymentRequest = Schema.Schema.Type<typeof CreatePaymentRequestSchema>

export const ErgoPayResponseSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String),
  addresses: Schema.optionalKey(Schema.Array(Schema.String)),
  message: Schema.optionalKey(Schema.String),
  messageSeverity: Schema.optionalKey(Schema.Literals(['NONE', 'INFORMATION', 'WARNING', 'ERROR'])),
  reducedTx: Schema.optionalKey(Schema.String),
  reducedTxList: Schema.optionalKey(Schema.Array(Schema.String)),
  replyTo: Schema.optionalKey(Schema.String),
})

export type ErgoPayResponse = Schema.Schema.Type<typeof ErgoPayResponseSchema>

export const FetchActionResponseSchema = Schema.Struct({
  action: Schema.optionalKey(ActionSchema),
  appVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type FetchActionResponse = Schema.Schema.Type<typeof FetchActionResponseSchema>

export const MosaikManifestSchema = Schema.Struct({
  appDescription: Schema.optionalKey(Schema.String),
  appName: Schema.optionalKey(Schema.String),
  appVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  cacheLifetime: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  errorReportUrl: Schema.optionalKey(Schema.String),
  iconUrl: Schema.optionalKey(Schema.String),
  notificationCheckUrl: Schema.optionalKey(Schema.String),
  onAppLoadedAction: Schema.optionalKey(Schema.String),
  onResizeAction: Schema.optionalKey(Schema.String),
  targetCanvasDimension: Schema.optionalKey(
    Schema.Literals(['COMPACT_WIDTH', 'MEDIUM_WIDTH', 'FULL_WIDTH']),
  ),
  targetMosaikVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type MosaikManifest = Schema.Schema.Type<typeof MosaikManifestSchema>

export const ViewElementSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  onClickAction: Schema.optionalKey(Schema.String),
  onLongPressAction: Schema.optionalKey(Schema.String),
  visible: Schema.optionalKey(Schema.Boolean),
})

export type ViewElement = Schema.Schema.Type<typeof ViewElementSchema>

export const MosaikAppSchema = Schema.Struct({
  actions: Schema.optionalKey(Schema.Array(ActionSchema)),
  manifest: Schema.optionalKey(MosaikManifestSchema),
  view: Schema.optionalKey(ViewElementSchema),
})

export type MosaikApp = Schema.Schema.Type<typeof MosaikAppSchema>

export const NodePeerSchema = Schema.Struct({
  blockHeight: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  blockchainApi: Schema.Boolean,
  headerHeight: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  lastSeen: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  name: Schema.String,
  openRestApi: Schema.Boolean,
  responseTime: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  url: Schema.String,
})

export type NodePeer = Schema.Schema.Type<typeof NodePeerSchema>

export const NotificationCheckResponseSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  messageTs: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  nextCheck: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type NotificationCheckResponse = Schema.Schema.Type<typeof NotificationCheckResponseSchema>

export const PaymentRequestStateResponseSchema = Schema.Struct({
  paymentRequestState: Schema.Literals(['CREATED', 'WAITING', 'EXECUTED', 'INVALID']),
  requestId: Schema.String,
  txId: Schema.optionalKey(Schema.String),
})

export type PaymentRequestStateResponse = Schema.Schema.Type<
  typeof PaymentRequestStateResponseSchema
>

export const TokenPriceSchema = Schema.Struct({
  available: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  displayName: Schema.String,
  lastUpdated: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  price: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  tokenId: Schema.String,
  volumeLastDay: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
})

export type TokenPrice = Schema.Schema.Type<typeof TokenPriceSchema>

export const getAgeusdInfoHandler = defineHandler({})

export const getCancelbabelBoxIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ boxId: Schema.String })),
})

export const getCreatebabelAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tokenId: Schema.String,
      ergAmount: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      tokenAmount: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getMosaikBabelfeeIndexHandler = defineHandler({})

export const getMosaikBabelfeeNewofferHandler = defineHandler({})

export const postMosaikBabelfeeNewofferDoitHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
})

export const postMosaikBabelfeeNewofferNewInputHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
})

export const getMosaikBabelfeeNotificationcheckHandler = defineHandler({})

export const getMosaikBoxconsolidationIndexHandler = defineHandler({})

export const getMosaikBoxconsolidationConsolidateP2pkaddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ p2pkaddress: Schema.String })),
})

export const getMosaikTokenburnHandler = defineHandler({})

export const getMosaikTokenburnGetUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String })),
})

export const postMosaikTokenburnPrepareHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({}))),
})

export const postPaymentAddrequestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreatePaymentRequestSchema),
})

export const getPaymentStateRequestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ requestId: Schema.String })),
})

export const getPeersListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      unreachable: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      closedApi: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
})

export const getSigrsvExchangeIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      amount: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      address: Schema.String,
      checkRate: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
      executionFee: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
    }),
  ),
})

export const getSigrsvExchangeAmountInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      amount: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getSigrsvPriceHandler = defineHandler({})

export const getSigusdExchangeIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      amount: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      address: Schema.String,
      checkRate: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
      executionFee: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
    }),
  ),
})

export const getSigusdExchangeAmountInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      amount: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getSigusdPriceHandler = defineHandler({})

export const getTokensCheckTokenIdTokenNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tokenId: Schema.String, tokenName: Schema.String }),
  ),
})

export const getTokensListBlockedHandler = defineHandler({})

export const getTokensListGenuineHandler = defineHandler({})

export const getTokensPricesAllHandler = defineHandler({})

export const getTokensPricesTokenIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String })),
})
