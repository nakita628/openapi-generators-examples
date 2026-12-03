import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const AccountSchema = Schema.Struct({
  makerCommission: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [15] }),
  takerCommission: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [15] }),
  buyerCommission: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [0] }),
  sellerCommission: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [0] }),
  commissionRates: Schema.Struct({
    maker: Schema.String.annotate({ jsonSchemaExamples: ['0.00150000'] }),
    taker: Schema.String.annotate({ jsonSchemaExamples: ['0.00150000'] }),
    buyer: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
    seller: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
  }),
  canTrade: Schema.Boolean,
  canWithdraw: Schema.Boolean,
  canDeposit: Schema.Boolean,
  brokered: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  requireSelfTradePrevention: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  preventSor: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  updateTime: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [123456789] }),
  accountType: Schema.String.annotate({ jsonSchemaExamples: ['SPOT'] }),
  balances: Schema.Array(
    Schema.Struct({
      asset: Schema.String.annotate({ jsonSchemaExamples: ['BTC'] }),
      free: Schema.String.annotate({ jsonSchemaExamples: ['4723846.89208129'] }),
      locked: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
    }),
  ),
  permissions: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['SPOT'] })),
  uid: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [354937868] }),
}).annotate({ identifier: 'account' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const OrderSchema = Schema.Struct({
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBBTC'] }),
  origClientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['msXkySR3u5uYwpvRMFsi3u'] }),
  orderId: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [28] }),
  orderListId: Schema.Union([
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
    )
    .annotate({ description: 'Unless OCO, value will be -1', jsonSchemaExamples: [-1] }),
  clientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  transactTime: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [1507725176595] }),
  price: Schema.String.annotate({ jsonSchemaExamples: ['1.00000000'] }),
  origQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  executedQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  cummulativeQuoteQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  status: Schema.String.annotate({ jsonSchemaExamples: ['FILLED'] }),
  timeInForce: Schema.String.annotate({ jsonSchemaExamples: ['GTC'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['LIMIT'] }),
  side: Schema.String.annotate({ jsonSchemaExamples: ['SELL'] }),
  selfTradePreventionMode: Schema.String.annotate({ jsonSchemaExamples: ['NONE'] }),
}).annotate({ identifier: 'order' })

export type Order = Schema.Schema.Type<typeof OrderSchema>

export const OcoOrderSchema = Schema.Struct({
  orderListId: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [1929] }),
  contingencyType: Schema.String.annotate({ jsonSchemaExamples: ['OCO'] }),
  listStatusType: Schema.String.annotate({ jsonSchemaExamples: ['ALL_DONE'] }),
  listOrderStatus: Schema.String.annotate({ jsonSchemaExamples: ['ALL_DONE'] }),
  listClientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['C3wyj4WVEktd7u9aVBRXcN'] }),
  transactionTime: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [1574040868128] }),
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBBTC'] }),
  orders: Schema.Array(
    Schema.Struct({
      symbol: Schema.String,
      orderId: Schema.Union([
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
      clientOrderId: Schema.String,
    }),
  ).annotate({
    jsonSchemaExamples: [
      [
        { symbol: 'BNBBTC', orderId: 2, clientOrderId: 'pO9ufTiFGg3nw2fOdgeOXa' },
        { symbol: 'BNBBTC', orderId: 3, clientOrderId: 'TXOvglzXuaubXAaENpaRCB' },
      ],
    ],
  }),
  orderReports: Schema.Array(
    Schema.Struct({
      symbol: Schema.String,
      origClientOrderId: Schema.String,
      orderId: Schema.Union([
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
      orderListId: Schema.Union([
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
      clientOrderId: Schema.String,
      price: Schema.String,
      origQty: Schema.String,
      executedQty: Schema.String,
      cummulativeQuoteQty: Schema.String,
      status: Schema.String,
      timeInForce: Schema.String,
      type: Schema.String,
      side: Schema.String,
      stopPrice: Schema.String,
      selfTradePreventionMode: Schema.String,
      transactTime: Schema.Union([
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
    }),
  ).annotate({
    jsonSchemaExamples: [
      [
        {
          symbol: 'BNBBTC',
          origClientOrderId: 'pO9ufTiFGg3nw2fOdgeOXa',
          orderId: 2,
          orderListId: 0,
          clientOrderId: 'unfWT8ig8i0uj6lPuYLez6',
          price: '1.00000000',
          origQty: '10.00000000',
          executedQty: '0.00000000',
          cummulativeQuoteQty: '0.00000000',
          status: 'CANCELED',
          timeInForce: 'GTC',
          type: 'STOP_LOSS_LIMIT',
          side: 'SELL',
          stopPrice: '1.00000000',
          transactTime: 1688005070874,
        },
        {
          symbol: 'BNBBTC',
          origClientOrderId: 'TXOvglzXuaubXAaENpaRCB',
          orderId: 3,
          orderListId: 0,
          clientOrderId: 'unfWT8ig8i0uj6lPuYLez6',
          price: '3.00000000',
          origQty: '10.00000000',
          executedQty: '0.00000000',
          cummulativeQuoteQty: '0.00000000',
          status: 'CANCELED',
          timeInForce: 'GTC',
          type: 'LIMIT_MAKER',
          side: 'SELL',
          selfTradePreventionMode: 'NONE',
          transactTime: 1688005070874,
        },
      ],
    ],
  }),
}).annotate({ identifier: 'ocoOrder' })

export type OcoOrder = Schema.Schema.Type<typeof OcoOrderSchema>

export const MarginOcoOrderSchema = Schema.Struct({
  orderListId: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [0] }),
  contingencyType: Schema.String.annotate({ jsonSchemaExamples: ['OCO'] }),
  listStatusType: Schema.String.annotate({ jsonSchemaExamples: ['ALL_DONE'] }),
  listOrderStatus: Schema.String.annotate({ jsonSchemaExamples: ['ALL_DONE'] }),
  listClientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['C3wyj4WVEktd7u9aVBRXcN'] }),
  transactionTime: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [1574040868128] }),
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
  isIsolated: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  orders: Schema.Array(
    Schema.Struct({
      symbol: Schema.String,
      orderId: Schema.Union([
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
      clientOrderId: Schema.String,
    }).annotate({
      jsonSchemaExamples: [
        [
          { symbol: 'BNBUSDT', orderId: 2, clientOrderId: 'pO9ufTiFGg3nw2fOdgeOXa' },
          { symbol: 'BNBUSDT', orderId: 3, clientOrderId: 'TXOvglzXuaubXAaENpaRCB' },
        ],
      ],
    }),
  ),
  orderReports: Schema.Array(
    Schema.Struct({
      symbol: Schema.String,
      origClientOrderId: Schema.String,
      orderId: Schema.Union([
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
      orderListId: Schema.Union([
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
      clientOrderId: Schema.String,
      price: Schema.String,
      origQty: Schema.String,
      executedQty: Schema.String,
      cummulativeQuoteQty: Schema.String,
      status: Schema.String,
      timeInForce: Schema.String,
      type: Schema.String,
      side: Schema.String,
      stopPrice: Schema.String,
    }).annotate({
      jsonSchemaExamples: [
        [
          {
            symbol: 'BNBUSDT',
            origClientOrderId: 'pO9ufTiFGg3nw2fOdgeOXa',
            orderId: 2,
            orderListId: 0,
            clientOrderId: 'unfWT8ig8i0uj6lPuYLez6',
            price: '1.00000000',
            origQty: '10.00000000',
            executedQty: '0.00000000',
            cummulativeQuoteQty: '0.00000000',
            status: 'CANCELED',
            timeInForce: 'GTC',
            type: 'STOP_LOSS_LIMIT',
            side: 'SELL',
            stopPrice: '1.00000000',
          },
          {
            symbol: 'BNBUSDT',
            origClientOrderId: 'TXOvglzXuaubXAaENpaRCB',
            orderId: 3,
            orderListId: 0,
            clientOrderId: 'unfWT8ig8i0uj6lPuYLez6',
            price: '3.00000000',
            origQty: '10.00000000',
            executedQty: '0.00000000',
            cummulativeQuoteQty: '0.00000000',
            status: 'CANCELED',
            timeInForce: 'GTC',
            type: 'LIMIT_MAKER',
            side: 'SELL',
          },
        ],
      ],
    }),
  ),
}).annotate({ identifier: 'marginOcoOrder' })

export type MarginOcoOrder = Schema.Schema.Type<typeof MarginOcoOrderSchema>

export const OrderDetailsSchema = Schema.Struct({
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['LTCBTC'] }),
  orderId: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [1] }),
  orderListId: Schema.Union([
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
    )
    .annotate({ description: 'Unless OCO, value will be -1', jsonSchemaExamples: [-1] }),
  clientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['myOrder1'] }),
  price: Schema.String.annotate({ jsonSchemaExamples: ['0.1'] }),
  origQty: Schema.String.annotate({ jsonSchemaExamples: ['1.0'] }),
  executedQty: Schema.String.annotate({ jsonSchemaExamples: ['0.0'] }),
  cummulativeQuoteQty: Schema.String.annotate({ jsonSchemaExamples: ['0.0'] }),
  status: Schema.String.annotate({ jsonSchemaExamples: ['NEW'] }),
  timeInForce: Schema.String.annotate({ jsonSchemaExamples: ['GTC'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['LIMIT'] }),
  side: Schema.String.annotate({ jsonSchemaExamples: ['BUY'] }),
  stopPrice: Schema.String.annotate({ jsonSchemaExamples: ['0.0'] }),
  icebergQty: Schema.String.annotate({ jsonSchemaExamples: ['0.0'] }),
  time: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [1499827319559] }),
  updateTime: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [1499827319559] }),
  isWorking: Schema.Boolean,
  workingTime: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [1499827319559] }),
  origQuoteOrderQty: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
  selfTradePreventionMode: Schema.String.annotate({ jsonSchemaExamples: ['NONE'] }),
  preventedMatchId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
  ),
  preventedQuantity: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['1.200000'] }),
  ),
}).annotate({ identifier: 'orderDetails' })

export type OrderDetails = Schema.Schema.Type<typeof OrderDetailsSchema>

export const OrderResponseAckSchema = Schema.Struct({
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
  orderId: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [28] }),
  orderListId: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [-1] }),
  clientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  transactTime: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [1507725176595] }),
}).annotate({ identifier: 'orderResponseAck' })

export type OrderResponseAck = Schema.Schema.Type<typeof OrderResponseAckSchema>

export const OrderResponseResultSchema = Schema.Struct({
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
  orderId: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [28] }),
  orderListId: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [-1] }),
  clientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  transactTime: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [1507725176595] }),
  price: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
  origQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  executedQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  cummulativeQuoteQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  status: Schema.String.annotate({ jsonSchemaExamples: ['FILLED'] }),
  timeInForce: Schema.String.annotate({ jsonSchemaExamples: ['GTC'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['MARKET'] }),
  side: Schema.String.annotate({ jsonSchemaExamples: ['SELL'] }),
  strategyId: Schema.optionalKey(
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
      )
      .annotate({ jsonSchemaExamples: [1] }),
  ),
  strategyType: Schema.optionalKey(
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
      )
      .annotate({ jsonSchemaExamples: [1000000] }),
  ),
  workingTime: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [1507725176595] }),
  selfTradePreventionMode: Schema.String.annotate({ jsonSchemaExamples: ['NONE'] }),
}).annotate({ identifier: 'orderResponseResult' })

export type OrderResponseResult = Schema.Schema.Type<typeof OrderResponseResultSchema>

export const OrderResponseFullSchema = Schema.Struct({
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
  orderId: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [28] }),
  orderListId: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [-1] }),
  clientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  transactTime: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [1507725176595] }),
  price: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
  origQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  executedQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  cummulativeQuoteQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  status: Schema.String.annotate({ jsonSchemaExamples: ['FILLED'] }),
  timeInForce: Schema.String.annotate({ jsonSchemaExamples: ['GTC'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['MARKET'] }),
  side: Schema.String.annotate({ jsonSchemaExamples: ['SELL'] }),
  strategyId: Schema.optionalKey(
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
      )
      .annotate({ jsonSchemaExamples: [1] }),
  ),
  strategyType: Schema.optionalKey(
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
      )
      .annotate({ jsonSchemaExamples: [1000000] }),
  ),
  workingTime: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [1507725176595] }),
  selfTradePreventionMode: Schema.String.annotate({ jsonSchemaExamples: ['NONE'] }),
  fills: Schema.Array(
    Schema.Struct({
      price: Schema.String.annotate({ jsonSchemaExamples: ['4000.00000000'] }),
      qty: Schema.String.annotate({ jsonSchemaExamples: ['1.00000000'] }),
      commission: Schema.String.annotate({ jsonSchemaExamples: ['4.00000000'] }),
      commissionAsset: Schema.String.annotate({ jsonSchemaExamples: ['USDT'] }),
    }),
  ),
}).annotate({ identifier: 'orderResponseFull' })

export type OrderResponseFull = Schema.Schema.Type<typeof OrderResponseFullSchema>

export const MarginOrderSchema = Schema.Struct({
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['LTCBTC'] }),
  orderId: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [28] }),
  origClientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['msXkySR3u5uYwpvRMFsi3u'] }),
  clientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  price: Schema.String.annotate({ jsonSchemaExamples: ['1.00000000'] }),
  origQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  executedQty: Schema.String.annotate({ jsonSchemaExamples: ['8.00000000'] }),
  cummulativeQuoteQty: Schema.String.annotate({ jsonSchemaExamples: ['8.00000000'] }),
  status: Schema.String.annotate({ jsonSchemaExamples: ['CANCELED'] }),
  timeInForce: Schema.String.annotate({ jsonSchemaExamples: ['GTC'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['LIMIT'] }),
  side: Schema.String.annotate({ jsonSchemaExamples: ['SELL'] }),
}).annotate({ identifier: 'marginOrder' })

export type MarginOrder = Schema.Schema.Type<typeof MarginOrderSchema>

export const MarginOrderDetailSchema = Schema.Struct({
  clientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['ZwfQzuDIGpceVhKW5DvCmO'] }),
  cummulativeQuoteQty: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
  executedQty: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
  icebergQty: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
  isWorking: Schema.Boolean,
  orderId: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [213205622] }),
  origQty: Schema.String.annotate({ jsonSchemaExamples: ['0.30000000'] }),
  price: Schema.String.annotate({ jsonSchemaExamples: ['0.00493630'] }),
  side: Schema.String.annotate({ jsonSchemaExamples: ['SELL'] }),
  status: Schema.String.annotate({ jsonSchemaExamples: ['NEW'] }),
  stopPrice: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBBTC'] }),
  isIsolated: Schema.Boolean,
  time: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [1562133008725] }),
  timeInForce: Schema.String.annotate({ jsonSchemaExamples: ['GTC'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['LIMIT'] }),
  updateTime: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [1562133008725] }),
  selfTradePreventionMode: Schema.String.annotate({ jsonSchemaExamples: ['NONE'] }),
}).annotate({ identifier: 'marginOrderDetail' })

export type MarginOrderDetail = Schema.Schema.Type<typeof MarginOrderDetailSchema>

export const CanceledMarginOrderDetailSchema = Schema.Struct({
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] }),
  isIsolated: Schema.Boolean,
  origClientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['E6APeyTJvkMvLMYMqu1KQ4'] }),
  orderId: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [11] }),
  orderListId: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [-1] }),
  clientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['pXLV6Hz6mprAcVYpVMTGgx'] }),
  price: Schema.String.annotate({ jsonSchemaExamples: ['0.089853'] }),
  origQty: Schema.String.annotate({ jsonSchemaExamples: ['0.178622'] }),
  executedQty: Schema.String.annotate({ jsonSchemaExamples: ['0.000000'] }),
  cummulativeQuoteQty: Schema.String.annotate({ jsonSchemaExamples: ['0.000000'] }),
  status: Schema.String.annotate({ jsonSchemaExamples: ['CANCELED'] }),
  timeInForce: Schema.String.annotate({ jsonSchemaExamples: ['GTC'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['LIMIT'] }),
  side: Schema.String.annotate({ jsonSchemaExamples: ['BUY'] }),
}).annotate({ identifier: 'canceledMarginOrderDetail' })

export type CanceledMarginOrderDetail = Schema.Schema.Type<typeof CanceledMarginOrderDetailSchema>

export const MarginOrderResponseAckSchema = Schema.Struct({
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
  orderId: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [28] }),
  clientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  isIsolated: Schema.Boolean,
  transactTime: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [1507725176595] }),
}).annotate({ identifier: 'marginOrderResponseAck' })

export type MarginOrderResponseAck = Schema.Schema.Type<typeof MarginOrderResponseAckSchema>

export const MarginOrderResponseResultSchema = Schema.Struct({
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
  orderId: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [28] }),
  clientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  transactTime: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [1507725176595] }),
  price: Schema.String.annotate({ jsonSchemaExamples: ['1.00000000'] }),
  origQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  executedQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  cummulativeQuoteQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  status: Schema.String.annotate({ jsonSchemaExamples: ['FILLED'] }),
  timeInForce: Schema.String.annotate({ jsonSchemaExamples: ['GTC'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['MARKET'] }),
  isIsolated: Schema.Boolean,
  side: Schema.String.annotate({ jsonSchemaExamples: ['SELL'] }),
}).annotate({ identifier: 'marginOrderResponseResult' })

export type MarginOrderResponseResult = Schema.Schema.Type<typeof MarginOrderResponseResultSchema>

export const MarginOrderResponseFullSchema = Schema.Struct({
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
  orderId: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [28] }),
  clientOrderId: Schema.String.annotate({ jsonSchemaExamples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  transactTime: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [1507725176595] }),
  price: Schema.String.annotate({ jsonSchemaExamples: ['1.00000000'] }),
  origQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  executedQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  cummulativeQuoteQty: Schema.String.annotate({ jsonSchemaExamples: ['10.00000000'] }),
  status: Schema.String.annotate({ jsonSchemaExamples: ['FILLED'] }),
  timeInForce: Schema.String.annotate({ jsonSchemaExamples: ['GTC'] }),
  type: Schema.String.annotate({ jsonSchemaExamples: ['MARKET'] }),
  side: Schema.String.annotate({ jsonSchemaExamples: ['SELL'] }),
  marginBuyBorrowAmount: Schema.Number.annotate({
    description: 'will not return if no margin trade happens',
    jsonSchemaExamples: [5],
  }),
  marginBuyBorrowAsset: Schema.String.annotate({
    description: 'will not return if no margin trade happens',
    jsonSchemaExamples: ['BTC'],
  }),
  isIsolated: Schema.Boolean,
  fills: Schema.Array(
    Schema.Struct({
      price: Schema.String.annotate({ jsonSchemaExamples: ['4000.00000000'] }),
      qty: Schema.String.annotate({ jsonSchemaExamples: ['1.00000000'] }),
      commission: Schema.String.annotate({ jsonSchemaExamples: ['4.00000000'] }),
      commissionAsset: Schema.String.annotate({ jsonSchemaExamples: ['USDT'] }),
    }),
  ),
}).annotate({ identifier: 'marginOrderResponseFull' })

export type MarginOrderResponseFull = Schema.Schema.Type<typeof MarginOrderResponseFullSchema>

export const MarginTradeSchema = Schema.Struct({
  commission: Schema.String.annotate({ jsonSchemaExamples: ['0.00006000'] }),
  commissionAsset: Schema.String.annotate({ jsonSchemaExamples: ['BTC'] }),
  id: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [28] }),
  isBestMatch: Schema.Boolean,
  isBuyer: Schema.Boolean,
  isMaker: Schema.Boolean,
  orderId: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [28] }),
  price: Schema.String.annotate({ jsonSchemaExamples: ['0.02000000'] }),
  qty: Schema.String.annotate({ jsonSchemaExamples: ['1.02000000'] }),
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBBTC'] }),
  isIsolated: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  time: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [1507725176595] }),
}).annotate({ identifier: 'marginTrade' })

export type MarginTrade = Schema.Schema.Type<typeof MarginTradeSchema>

export const MarginTransferDetailsSchema = Schema.Struct({
  rows: Schema.Array(
    Schema.Struct({
      amount: Schema.String.annotate({ jsonSchemaExamples: ['0.10000000'] }),
      asset: Schema.String.annotate({ jsonSchemaExamples: ['BNB'] }),
      status: Schema.String.annotate({ jsonSchemaExamples: ['CONFIRMED'] }),
      timestamp: Schema.Union([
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
        )
        .annotate({ jsonSchemaExamples: [1566898617000] }),
      txId: Schema.Union([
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
        )
        .annotate({ jsonSchemaExamples: [5240372201] }),
      type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ROLL_IN'] })),
      transFrom: Schema.String.annotate({ jsonSchemaExamples: ['SPOT'] }),
      transTo: Schema.String.annotate({ jsonSchemaExamples: ['ISOLATED_MARGIN'] }),
    }),
  ),
  total: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [1] }),
}).annotate({ identifier: 'marginTransferDetails' })

export type MarginTransferDetails = Schema.Schema.Type<typeof MarginTransferDetailsSchema>

export const IsolatedMarginAccountInfoSchema = Schema.Struct({
  assets: Schema.Array(
    Schema.Struct({
      baseAsset: Schema.Struct({
        asset: Schema.String.annotate({ jsonSchemaExamples: ['BTC'] }),
        borrowEnabled: Schema.Boolean,
        borrowed: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        free: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        interest: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        locked: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        netAsset: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        netAssetOfBtc: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        repayEnabled: Schema.Boolean,
        totalAsset: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
      }),
      quoteAsset: Schema.Struct({
        asset: Schema.String.annotate({ jsonSchemaExamples: ['USDT'] }),
        borrowEnabled: Schema.Boolean,
        borrowed: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        free: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        interest: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        locked: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        netAsset: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        netAssetOfBtc: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        repayEnabled: Schema.Boolean,
        totalAsset: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
      }),
      symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
      isolatedCreated: Schema.Boolean,
      enabled: Schema.Boolean.annotate({ description: 'true-enabled, false-disabled' }),
      marginLevel: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
      marginLevelStatus: Schema.String.annotate({
        description: '"EXCESSIVE", "NORMAL", "MARGIN_CALL", "PRE_LIQUIDATION", "FORCE_LIQUIDATION"',
        jsonSchemaExamples: ['EXCESSIVE'],
      }),
      marginRatio: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
      indexPrice: Schema.String.annotate({ jsonSchemaExamples: ['10000.00000000'] }),
      liquidatePrice: Schema.String.annotate({ jsonSchemaExamples: ['1000.00000000'] }),
      liquidateRate: Schema.String.annotate({ jsonSchemaExamples: ['1.00000000'] }),
      tradeEnabled: Schema.Boolean,
    }),
  ),
  totalAssetOfBtc: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
  totalLiabilityOfBtc: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
  totalNetAssetOfBtc: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
}).annotate({ identifier: 'isolatedMarginAccountInfo' })

export type IsolatedMarginAccountInfo = Schema.Schema.Type<typeof IsolatedMarginAccountInfoSchema>

export const BookTickerSchema = Schema.Struct({
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBBTC'] }),
  bidPrice: Schema.String.annotate({ jsonSchemaExamples: ['16.36240000'] }),
  bidQty: Schema.String.annotate({ jsonSchemaExamples: ['256.78000000'] }),
  askPrice: Schema.String.annotate({ jsonSchemaExamples: ['16.36450000'] }),
  askQty: Schema.String.annotate({ jsonSchemaExamples: ['12.56000000'] }),
}).annotate({ identifier: 'bookTicker' })

export type BookTicker = Schema.Schema.Type<typeof BookTickerSchema>

export const BookTickerListSchema = Schema.Array(BookTickerSchema).annotate({
  identifier: 'bookTickerList',
})

export type BookTickerList = Schema.Schema.Type<typeof BookTickerListSchema>

export const PriceTickerSchema = Schema.Struct({
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBBTC'] }),
  price: Schema.String.annotate({ jsonSchemaExamples: ['0.17160000'] }),
}).annotate({ identifier: 'priceTicker' })

export type PriceTicker = Schema.Schema.Type<typeof PriceTickerSchema>

export const PriceTickerListSchema = Schema.Array(PriceTickerSchema).annotate({
  identifier: 'priceTickerList',
})

export type PriceTickerList = Schema.Schema.Type<typeof PriceTickerListSchema>

export const RepaymentInfoSchema = Schema.Struct({
  loanCoin: Schema.String.annotate({ jsonSchemaExamples: ['BUSD'] }),
  remainingPrincipal: Schema.String.annotate({ jsonSchemaExamples: ['100.5'] }),
  remainingInterest: Schema.String.annotate({ jsonSchemaExamples: ['0'] }),
  collateralCoin: Schema.String.annotate({ jsonSchemaExamples: ['BNB'] }),
  remainingCollateral: Schema.String.annotate({ jsonSchemaExamples: ['5.253'] }),
  currentLTV: Schema.String.annotate({ jsonSchemaExamples: ['0.25'] }),
  repayStatus: Schema.String.annotate({ jsonSchemaExamples: ['Repaying'] }),
}).annotate({ identifier: 'repaymentInfo' })

export type RepaymentInfo = Schema.Schema.Type<typeof RepaymentInfoSchema>

export const RepaymentInfo2Schema = Schema.Struct({
  loanCoin: Schema.String.annotate({ jsonSchemaExamples: ['BUSD'] }),
  collateralCoin: Schema.String.annotate({ jsonSchemaExamples: ['BNB'] }),
  repayStatus: Schema.String.annotate({ jsonSchemaExamples: ['Repaying'] }),
}).annotate({ identifier: 'repaymentInfo2' })

export type RepaymentInfo2 = Schema.Schema.Type<typeof RepaymentInfo2Schema>

export const TickerSchema = Schema.Struct({
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBBTC'] }),
  priceChange: Schema.String.annotate({ jsonSchemaExamples: ['0.17160000'] }),
  priceChangePercent: Schema.String.annotate({ jsonSchemaExamples: ['1.060'] }),
  prevClosePrice: Schema.String.annotate({ jsonSchemaExamples: ['16.35920000'] }),
  lastPrice: Schema.String.annotate({ jsonSchemaExamples: ['27.84000000'] }),
  bidPrice: Schema.String.annotate({ jsonSchemaExamples: ['16.34488284'] }),
  bidQty: Schema.String.annotate({ jsonSchemaExamples: ['16.34488284'] }),
  askPrice: Schema.String.annotate({ jsonSchemaExamples: ['16.35920000'] }),
  askQty: Schema.String.annotate({ jsonSchemaExamples: ['25.06000000'] }),
  openPrice: Schema.String.annotate({ jsonSchemaExamples: ['16.18760000'] }),
  highPrice: Schema.String.annotate({ jsonSchemaExamples: ['16.55000000'] }),
  lowPrice: Schema.String.annotate({ jsonSchemaExamples: ['16.16940000'] }),
  volume: Schema.String.annotate({ jsonSchemaExamples: ['1678279.95000000'] }),
  quoteVolume: Schema.String.annotate({ jsonSchemaExamples: ['27431289.14792300'] }),
  openTime: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [1592808788637] }),
  closeTime: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [1592895188637] }),
  firstId: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [62683296] }),
  lastId: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [62739253] }),
  count: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [55958] }),
}).annotate({ identifier: 'ticker' })

export type Ticker = Schema.Schema.Type<typeof TickerSchema>

export const TickerListSchema = Schema.Array(TickerSchema).annotate({ identifier: 'tickerList' })

export type TickerList = Schema.Schema.Type<typeof TickerListSchema>

export const DayTickerSchema = Schema.Struct({
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
  priceChange: Schema.String.annotate({
    description: 'Absolute price change',
    jsonSchemaExamples: ['-83.13000000'],
  }),
  priceChangePercent: Schema.String.annotate({
    description: 'Relative price change in percent',
    jsonSchemaExamples: ['-0.317'],
  }),
  weightedAvgPrice: Schema.String.annotate({
    description: 'quoteVolume / volume',
    jsonSchemaExamples: ['26234.58803036'],
  }),
  openPrice: Schema.String.annotate({ jsonSchemaExamples: ['26304.80000000'] }),
  highPrice: Schema.String.annotate({ jsonSchemaExamples: ['26397.46000000'] }),
  lowPrice: Schema.String.annotate({ jsonSchemaExamples: ['26088.34000000'] }),
  lastPrice: Schema.String.annotate({ jsonSchemaExamples: ['26221.67000000'] }),
  volume: Schema.String.annotate({
    description: 'Volume in base asset',
    jsonSchemaExamples: ['18495.35066000'],
  }),
  quoteVolume: Schema.String.annotate({
    description: 'Volume in quote asset',
    jsonSchemaExamples: ['485217905.04210480'],
  }),
  openTime: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [1695686400000] }),
  closeTime: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [1695772799999] }),
  firstId: Schema.Union([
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
    )
    .annotate({
      description: 'Trade ID of the first trade in the interval',
      jsonSchemaExamples: [3220151555],
    }),
  lastId: Schema.Union([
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
    )
    .annotate({
      description: 'Trade ID of the last trade in the interval',
      jsonSchemaExamples: [3220849281],
    }),
  count: Schema.Union([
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
    )
    .annotate({ description: 'Number of trades in the interval', jsonSchemaExamples: [697727] }),
}).annotate({ identifier: 'dayTicker' })

export type DayTicker = Schema.Schema.Type<typeof DayTickerSchema>

export const DayTickerListSchema = Schema.Array(DayTickerSchema).annotate({
  identifier: 'dayTickerList',
})

export type DayTickerList = Schema.Schema.Type<typeof DayTickerListSchema>

export const MyTradeSchema = Schema.Struct({
  symbol: Schema.String.annotate({ jsonSchemaExamples: ['BNBBTC'] }),
  id: Schema.Union([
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
    )
    .annotate({ description: 'Trade id', jsonSchemaExamples: [28457] }),
  orderId: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [100234] }),
  orderListId: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [-1] }),
  price: Schema.String.annotate({ description: 'Price', jsonSchemaExamples: ['4.00000100'] }),
  qty: Schema.String.annotate({
    description: 'Amount of base asset',
    jsonSchemaExamples: ['12.00000000'],
  }),
  quoteQty: Schema.String.annotate({
    description: 'Amount of quote asset',
    jsonSchemaExamples: ['48.000012'],
  }),
  commission: Schema.String.annotate({ jsonSchemaExamples: ['10.10000000'] }),
  commissionAsset: Schema.String.annotate({ jsonSchemaExamples: ['BNB'] }),
  time: Schema.Union([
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
    )
    .annotate({ description: 'Trade timestamp', jsonSchemaExamples: [1499865549590] }),
  isBuyer: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  isMaker: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  isBestMatch: Schema.Boolean,
}).annotate({ identifier: 'myTrade' })

export type MyTrade = Schema.Schema.Type<typeof MyTradeSchema>

export const TransactionSchema = Schema.Struct({
  tranId: Schema.Union([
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
    )
    .annotate({ description: 'transaction id', jsonSchemaExamples: [345196462] }),
}).annotate({ identifier: 'transaction' })

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const TradeSchema = Schema.Struct({
  id: Schema.Union([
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
    )
    .annotate({ description: 'trade id', jsonSchemaExamples: [345196462] }),
  price: Schema.String.annotate({ description: 'price', jsonSchemaExamples: ['9638.99000000'] }),
  qty: Schema.String.annotate({
    description: 'amount of base asset',
    jsonSchemaExamples: ['0.02077200'],
  }),
  quoteQty: Schema.String.annotate({
    description: 'amount of quote asset',
    jsonSchemaExamples: ['0.02077200'],
  }),
  time: Schema.Union([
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
    )
    .annotate({
      description: 'Trade executed timestamp, as same as `T` in the stream',
      jsonSchemaExamples: [1592887772684],
    }),
  isBuyerMaker: Schema.Boolean,
  isBestMatch: Schema.Boolean,
}).annotate({ identifier: 'trade' })

export type Trade = Schema.Schema.Type<typeof TradeSchema>

export const AggTradeSchema = Schema.Struct({
  a: Schema.Union([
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
    )
    .annotate({ description: 'Aggregate tradeId', jsonSchemaExamples: [26129] }),
  p: Schema.String.annotate({ description: 'Price', jsonSchemaExamples: ['0.01633102'] }),
  q: Schema.String.annotate({ description: 'Quantity', jsonSchemaExamples: ['4.70443515'] }),
  f: Schema.Union([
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
    )
    .annotate({ description: 'First tradeId', jsonSchemaExamples: [27781] }),
  l: Schema.Union([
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
    )
    .annotate({ description: 'Last tradeId', jsonSchemaExamples: [27781] }),
  T: Schema.Boolean.annotate({ description: 'Timestamp', jsonSchemaExamples: [1498793709153] }),
  m: Schema.Boolean.annotate({ description: 'Was the buyer the maker?' }),
  M: Schema.Boolean.annotate({ description: 'Was the trade the best price match?' }),
}).annotate({ identifier: 'aggTrade' })

export type AggTrade = Schema.Schema.Type<typeof AggTradeSchema>

export const BnbBurnStatusSchema = Schema.Struct({
  spotBNBBurn: Schema.Boolean,
  interestBNBBurn: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
}).annotate({ identifier: 'bnbBurnStatus' })

export type BnbBurnStatus = Schema.Schema.Type<typeof BnbBurnStatusSchema>

export const SnapshotSpotSchema = Schema.Struct({
  code: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [200] }),
  msg: Schema.String.annotate({ jsonSchemaExamples: [''] }),
  snapshotVos: Schema.Array(
    Schema.Struct({
      data: Schema.Struct({
        balances: Schema.Array(
          Schema.Struct({
            asset: Schema.String.annotate({ jsonSchemaExamples: ['BTC'] }),
            free: Schema.String.annotate({ jsonSchemaExamples: ['0.2'] }),
            locked: Schema.String.annotate({ jsonSchemaExamples: ['0.001'] }),
          }),
        ),
        totalAssetOfBtc: Schema.String.annotate({ jsonSchemaExamples: ['0.09905021'] }),
      }),
      type: Schema.String.annotate({ jsonSchemaExamples: ['spot'] }),
      updateTime: Schema.Union([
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
        )
        .annotate({ jsonSchemaExamples: [1576281599000] }),
    }),
  ),
}).annotate({ identifier: 'snapshotSpot' })

export type SnapshotSpot = Schema.Schema.Type<typeof SnapshotSpotSchema>

export const SnapshotMarginSchema = Schema.Struct({
  code: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [200] }),
  msg: Schema.String.annotate({ jsonSchemaExamples: [''] }),
  snapshotVos: Schema.Array(
    Schema.Struct({
      data: Schema.Struct({
        marginLevel: Schema.String.annotate({ jsonSchemaExamples: ['2748.02909813'] }),
        totalAssetOfBtc: Schema.String.annotate({ jsonSchemaExamples: ['0.00274803'] }),
        totalLiabilityOfBtc: Schema.String.annotate({ jsonSchemaExamples: ['0.00000100'] }),
        totalNetAssetOfBtc: Schema.String.annotate({ jsonSchemaExamples: ['0.00274750'] }),
        userAssets: Schema.Array(
          Schema.Struct({
            asset: Schema.String.annotate({ jsonSchemaExamples: ['XRP'] }),
            borrowed: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
            free: Schema.String.annotate({ jsonSchemaExamples: ['1.00000000'] }),
            interest: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
            locked: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
            netAsset: Schema.String.annotate({ jsonSchemaExamples: ['1.00000000'] }),
          }),
        ),
      }),
      type: Schema.String.annotate({ jsonSchemaExamples: ['margin'] }),
      updateTime: Schema.Union([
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
        )
        .annotate({ jsonSchemaExamples: [1576281599000] }),
    }),
  ),
}).annotate({ identifier: 'snapshotMargin' })

export type SnapshotMargin = Schema.Schema.Type<typeof SnapshotMarginSchema>

export const SnapshotFuturesSchema = Schema.Struct({
  code: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [200] }),
  msg: Schema.String.annotate({ jsonSchemaExamples: [''] }),
  snapshotVos: Schema.Array(
    Schema.Struct({
      data: Schema.Struct({
        assets: Schema.Array(
          Schema.Struct({
            asset: Schema.String.annotate({ jsonSchemaExamples: ['USDT'] }),
            marginBalance: Schema.String.annotate({ jsonSchemaExamples: ['118.99782335'] }),
            walletBalance: Schema.String.annotate({ jsonSchemaExamples: ['120.23811389'] }),
          }),
        ),
        position: Schema.Array(
          Schema.Struct({
            entryPrice: Schema.String.annotate({ jsonSchemaExamples: ['7130.41000000'] }),
            markPrice: Schema.String.annotate({ jsonSchemaExamples: ['7257.66239673'] }),
            positionAmt: Schema.String.annotate({ jsonSchemaExamples: ['0.01000000'] }),
            symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
            unRealizedProfit: Schema.String.annotate({ jsonSchemaExamples: ['1.24029054'] }),
          }),
        ),
      }),
      type: Schema.String.annotate({ jsonSchemaExamples: ['futures'] }),
      updateTime: Schema.Union([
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
        )
        .annotate({ jsonSchemaExamples: [1576281599000] }),
    }),
  ),
}).annotate({ identifier: 'snapshotFutures' })

export type SnapshotFutures = Schema.Schema.Type<typeof SnapshotFuturesSchema>

export const SubAccountUSDTFuturesDetailsSchema = Schema.Struct({
  futureAccountResp: Schema.Struct({
    email: Schema.String.annotate({ jsonSchemaExamples: ['abc@test.com'] }),
    assets: Schema.Array(
      Schema.Struct({
        asset: Schema.String.annotate({ jsonSchemaExamples: ['USDT'] }),
        initialMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        maintenanceMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        marginBalance: Schema.String.annotate({ jsonSchemaExamples: ['0.88308000'] }),
        maxWithdrawAmount: Schema.String.annotate({ jsonSchemaExamples: ['0.88308000'] }),
        openOrderInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        positionInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        unrealizedProfit: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        walletBalance: Schema.String.annotate({ jsonSchemaExamples: ['0.88308000'] }),
      }),
    ),
    canDeposit: Schema.Boolean,
    canTrade: Schema.Boolean,
    canWithdraw: Schema.Boolean,
    feeTier: Schema.Union([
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
      )
      .annotate({ jsonSchemaExamples: [2] }),
    maxWithdrawAmount: Schema.String.annotate({ jsonSchemaExamples: ['0.88308000'] }),
    totalInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
    totalMaintenanceMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
    totalMarginBalance: Schema.String.annotate({ jsonSchemaExamples: ['0.88308000'] }),
    totalOpenOrderInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
    totalPositionInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
    totalUnrealizedProfit: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
    totalWalletBalance: Schema.String.annotate({ jsonSchemaExamples: ['0.88308000'] }),
    updateTime: Schema.Union([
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
      )
      .annotate({ jsonSchemaExamples: [1576756674610] }),
  }),
}).annotate({ identifier: 'subAccountUSDTFuturesDetails' })

export type SubAccountUSDTFuturesDetails = Schema.Schema.Type<
  typeof SubAccountUSDTFuturesDetailsSchema
>

export const SubAccountCOINFuturesDetailsSchema = Schema.Struct({
  email: Schema.String.annotate({ jsonSchemaExamples: ['abc@test.com'] }),
  assets: Schema.Array(
    Schema.Struct({
      asset: Schema.String.annotate({ jsonSchemaExamples: ['BTC'] }),
      initialMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
      maintenanceMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
      marginBalance: Schema.String.annotate({ jsonSchemaExamples: ['0.88308000'] }),
      maxWithdrawAmount: Schema.String.annotate({ jsonSchemaExamples: ['0.88308000'] }),
      openOrderInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
      positionInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
      unrealizedProfit: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
      walletBalance: Schema.String.annotate({ jsonSchemaExamples: ['0.88308000'] }),
    }),
  ),
  canDeposit: Schema.Boolean,
  canTrade: Schema.Boolean,
  canWithdraw: Schema.Boolean,
  feeTier: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [2] }),
  updateTime: Schema.Union([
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
    )
    .annotate({ jsonSchemaExamples: [1598959682001] }),
}).annotate({ identifier: 'subAccountCOINFuturesDetails' })

export type SubAccountCOINFuturesDetails = Schema.Schema.Type<
  typeof SubAccountCOINFuturesDetailsSchema
>

export const SubAccountUSDTFuturesSummarySchema = Schema.Struct({
  futureAccountSummaryResp: Schema.Struct({
    totalInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['9.83137400'] }),
    totalMaintenanceMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.41568700'] }),
    totalMarginBalance: Schema.String.annotate({ jsonSchemaExamples: ['23.03235621'] }),
    totalOpenOrderInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['9.00000000'] }),
    totalPositionInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.83137400'] }),
    totalUnrealizedProfit: Schema.String.annotate({ jsonSchemaExamples: ['0.03219710'] }),
    totalWalletBalance: Schema.String.annotate({ jsonSchemaExamples: ['22.15879444'] }),
    asset: Schema.String.annotate({
      description: 'The sum of BUSD and USDT',
      jsonSchemaExamples: ['USD'],
    }),
    subAccountList: Schema.Array(
      Schema.Struct({
        email: Schema.String.annotate({ jsonSchemaExamples: ['123@test.com'] }),
        totalInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['9.00000000'] }),
        totalMaintenanceMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        totalMarginBalance: Schema.String.annotate({ jsonSchemaExamples: ['22.12659734'] }),
        totalOpenOrderInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['9.00000000'] }),
        totalPositionInitialMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        totalUnrealizedProfit: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
        totalWalletBalance: Schema.String.annotate({ jsonSchemaExamples: ['22.12659734'] }),
        asset: Schema.String.annotate({
          description: 'The sum of BUSD and USDT',
          jsonSchemaExamples: ['USD'],
        }),
      }),
    ),
  }),
}).annotate({ identifier: 'subAccountUSDTFuturesSummary' })

export type SubAccountUSDTFuturesSummary = Schema.Schema.Type<
  typeof SubAccountUSDTFuturesSummarySchema
>

export const SubAccountCOINFuturesSummarySchema = Schema.Struct({
  deliveryAccountSummaryResp: Schema.Struct({
    totalMarginBalanceOfBTC: Schema.String.annotate({ jsonSchemaExamples: [25.03221121] }),
    totalUnrealizedProfitOfBTC: Schema.String.annotate({ jsonSchemaExamples: [0.1223341] }),
    totalWalletBalanceOfBTC: Schema.String.annotate({ jsonSchemaExamples: [22.15879444] }),
    asset: Schema.String.annotate({ jsonSchemaExamples: ['BTC'] }),
    subAccountList: Schema.Array(
      Schema.Struct({
        email: Schema.String.annotate({ jsonSchemaExamples: ['123@test.com'] }),
        totalMarginBalance: Schema.String.annotate({ jsonSchemaExamples: [22.12659734] }),
        totalUnrealizedProfit: Schema.String.annotate({ jsonSchemaExamples: [0] }),
        totalWalletBalance: Schema.String.annotate({ jsonSchemaExamples: [22.12659734] }),
        asset: Schema.String.annotate({ jsonSchemaExamples: ['BTC'] }),
      }),
    ),
  }),
}).annotate({ identifier: 'subAccountCOINFuturesSummary' })

export type SubAccountCOINFuturesSummary = Schema.Schema.Type<
  typeof SubAccountCOINFuturesSummarySchema
>

export const SubAccountUSDTFuturesPositionRiskSchema = Schema.Struct({
  futurePositionRiskVos: Schema.Array(
    Schema.Struct({
      entryPrice: Schema.String.annotate({ jsonSchemaExamples: ['9975.12000'] }),
      leverage: Schema.String.annotate({
        description: 'current initial leverage',
        jsonSchemaExamples: ['50'],
      }),
      maxNotional: Schema.String.annotate({
        description: 'notional value limit of current initial leverage',
        jsonSchemaExamples: ['1000000'],
      }),
      liquidationPrice: Schema.String.annotate({ jsonSchemaExamples: ['7963.54'] }),
      markPrice: Schema.String.annotate({ jsonSchemaExamples: ['9973.50770517'] }),
      positionAmount: Schema.String.annotate({ jsonSchemaExamples: ['0.010'] }),
      symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT'] }),
      unrealizedProfit: Schema.String.annotate({ jsonSchemaExamples: ['-0.01612295'] }),
    }),
  ),
}).annotate({ identifier: 'subAccountUSDTFuturesPositionRisk' })

export type SubAccountUSDTFuturesPositionRisk = Schema.Schema.Type<
  typeof SubAccountUSDTFuturesPositionRiskSchema
>

export const SubAccountCOINFuturesPositionRiskSchema = Schema.Struct({
  deliveryPositionRiskVos: Schema.Array(
    Schema.Struct({
      entryPrice: Schema.String.annotate({ jsonSchemaExamples: ['9975.12000'] }),
      markPrice: Schema.String.annotate({ jsonSchemaExamples: ['9973.50770517'] }),
      leverage: Schema.String.annotate({ jsonSchemaExamples: ['20'] }),
      isolated: Schema.String.annotate({ jsonSchemaExamples: [false] }),
      isolatedWallet: Schema.String.annotate({ jsonSchemaExamples: ['9973.50770517'] }),
      isolatedMargin: Schema.String.annotate({ jsonSchemaExamples: ['0.00000000'] }),
      isAutoAddMargin: Schema.String.annotate({ jsonSchemaExamples: ['false'] }),
      positionSide: Schema.String.annotate({ jsonSchemaExamples: ['BOTH'] }),
      positionAmount: Schema.String.annotate({ jsonSchemaExamples: ['1.230'] }),
      symbol: Schema.String.annotate({ jsonSchemaExamples: ['BTCUSD_201225'] }),
      unrealizedProfit: Schema.String.annotate({ jsonSchemaExamples: ['-0.01612295'] }),
    }),
  ),
}).annotate({ identifier: 'subAccountCOINFuturesPositionRisk' })

export type SubAccountCOINFuturesPositionRisk = Schema.Schema.Type<
  typeof SubAccountCOINFuturesPositionRiskSchema
>

export const ErrorSchema = Schema.Struct({
  code: Schema.Union([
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
    )
    .annotate({ description: 'Error code' }),
  msg: Schema.String.annotate({
    description: 'Error message',
    jsonSchemaExamples: ['error message'],
  }),
}).annotate({ identifier: 'error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const GetCrossMargingTransferHistoryTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['ROLL_IN', 'ROLL_OUT'])),
)
export const SpotBNBBurnParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
  ),
)
export const InterestBNBBurnParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['false'] }),
  ),
)
export const DepositHistoryParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt32()),
  ),
)
export const WithdrawHistoryParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(6)),
  ),
)
export const QueryConvertTransferParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['MAIN', 'CARD'])),
)
export const QuerySubAccountListParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['true', 'false'])),
)
export const AssetParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['BTC'] })),
)
export const AmountParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .annotate({ jsonSchemaExamples: ['1.01'] }),
  ),
)
export const CurrentParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      .annotate({ jsonSchemaExamples: [1] }),
  ),
)
export const OptionalCoinParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['BNB'] })),
)
export const CoinParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['BNB'] })),
)
export const SideParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['SELL', 'BUY']).annotate({ jsonSchemaExamples: ['SELL'] }),
  ),
)
export const OptionalSideParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['SELL', 'BUY']).annotate({ jsonSchemaExamples: ['SELL'] }),
  ),
)
export const PositionSideParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['BOTH', 'LONG', 'SHORT']).annotate({ jsonSchemaExamples: ['BOTH'] }),
  ),
)
export const SizeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      .annotate({ jsonSchemaExamples: [100] }),
  ),
)
export const SymbolParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] })),
)
export const OptionalSymbolParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] })),
)
export const OptionalAssetParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['BNB'] })),
)
export const LimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      .annotate({ jsonSchemaExamples: [5] }),
  ),
)
export const Limit50ParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      .annotate({ jsonSchemaExamples: [50] }),
  ),
)
export const ListenKeyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({
      jsonSchemaExamples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'],
    }),
  ),
)
export const FromIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ),
)
export const OffsetParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt32()),
  ),
)
export const OrderIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ),
)
export const OrderListIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ),
)
export const OrigClientOrderIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ListClientOrderIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const NewClientOrderIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const StrategyIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ),
)
export const StrategyTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ),
)
export const NewOrderRespTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['ACK', 'RESULT', 'FULL'])),
)
export const SelfTradePreventionModeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']).annotate({
      jsonSchemaExamples: ['EXPIRE_TAKER'],
    }),
  ),
)
export const OcoNewOrderRespTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['ACK', 'RESULT', 'FULL'])),
)
export const StartTimeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ),
)
export const EndTimeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ),
)
export const StartTimeReqParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ),
)
export const EndTimeReqParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ),
)
export const CollateralCoinReqParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['BNB'] })),
)
export const CollateralCoinParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['BNB'] })),
)
export const CollateralAmountParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }))
      .annotate({ jsonSchemaExamples: [50.5] }),
  ),
)
export const LoanCoinReqParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['BUSD'] })),
)
export const LoanCoinParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['BUSD'] })),
)
export const LoanAmountParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }))
      .annotate({ jsonSchemaExamples: [100.1] }),
  ),
)
export const PriceParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .annotate({ jsonSchemaExamples: [218] }),
  ),
)
export const OptionalPriceParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .annotate({ jsonSchemaExamples: [219] }),
  ),
)
export const QuantityParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .annotate({ jsonSchemaExamples: [1] }),
  ),
)
export const OptionalQuantityParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .annotate({ jsonSchemaExamples: [1] }),
  ),
)
export const RecvWindowParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ).annotate({ jsonSchemaExamples: [5000] }),
  ),
)
export const TimestampParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ),
)
export const TimeInForceParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['GTC', 'IOC', 'FOK']).annotate({ jsonSchemaExamples: ['GTC'] }),
  ),
)
export const TypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ),
)
export const OrderTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
      'LIMIT',
      'MARKET',
      'STOP_LOSS',
      'STOP_LOSS_LIMIT',
      'TAKE_PROFIT',
      'TAKE_PROFIT_LIMIT',
      'LIMIT_MAKER',
    ]).annotate({ jsonSchemaExamples: ['LIMIT'] }),
  ),
)
export const UnivTransferTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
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
    ]).annotate({ jsonSchemaExamples: ['MAIN_C2C'] }),
  ),
)
export const SignatureParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const StopPriceParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .annotate({ jsonSchemaExamples: [221.01] }),
  ),
)
export const IsIsolatedMarginParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['TRUE', 'FALSE'])),
)
export const TransFromParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['SPOT', 'ISOLATED_MARGIN']).annotate({ jsonSchemaExamples: ['SPOT'] }),
  ),
)
export const OptionalTransFromParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['SPOT', 'ISOLATED_MARGIN']).annotate({ jsonSchemaExamples: ['SPOT'] }),
  ),
)
export const TransToParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['SPOT', 'ISOLATED_MARGIN']).annotate({
      jsonSchemaExamples: ['ISOLATED_MARGIN'],
    }),
  ),
)
export const OptionalTransToParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['SPOT', 'ISOLATED_MARGIN']).annotate({
      jsonSchemaExamples: ['ISOLATED_MARGIN'],
    }),
  ),
)
export const SymbolsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['BTCUSDT,BNBUSDT,ADAUSDT'] }),
  ),
)
export const ArraySymbolsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['["BTCUSDT","BNBBTC"]'] }),
  ),
)
export const TickerTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['FULL', 'MINI']).annotate({ jsonSchemaExamples: ['FULL'] }),
  ),
)
export const PermissionsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ["'SPOT' or ['MARGIN','LEVERAGED']"] }),
  ),
)
export const TransactionTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
  ),
)
export const BeginTimeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ).annotate({ jsonSchemaExamples: [1626144956000] }),
  ),
)
export const PageParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      .annotate({ jsonSchemaExamples: [1] }),
  ),
)
export const RowsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      .annotate({ jsonSchemaExamples: [300] }),
  ),
)
export const QuoteOrderQtyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const IcebergQtyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const FlexibleProductStatusParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE'])),
)
export const OptionalFlexibleProductStatusParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE'])),
)
export const OptionalFixedAndActivityProductStatusParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE'])),
)
export const FeaturedParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['ALL', 'TRUE'])),
)
export const FlexibleProductIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FixedAndActivityProjectIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const FlexibleProductTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['FAST', 'NORMAL'])),
)
export const FixedAndActivityProductTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['ACTIVITY', 'CUSTOMIZED_FIXED'])),
)
export const SortByParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['START_TIME', 'LOT_SIZE', 'INTEREST_RATE', 'DURATION']),
  ),
)
export const IsSortAscParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const ProjectIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const LotParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const NeedBtcValuationParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['true', 'false'])),
)
export const LendingTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['DAILY', 'ACTIVITY', 'CUSTOMIZED_FIXED'])),
)
export const OptionalPositionIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PositionIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PositionStatusParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['HOLDING', 'REDEEMED'])),
)
export const UserNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AlgoParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PageIndexParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt32()),
  ),
)
export const SortParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt32()),
  ),
)
export const SortColumnParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt32()),
  ),
)
export const WorkerStatusParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt32()),
  ),
)
export const StartDateParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const EndDateParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PageSizeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SmallPageSizeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ConfigIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ToPoolUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const HashRateParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const WorkerNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const BlvtTokenNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OptionalBlvtTokenNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PoolIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ),
)
export const OptionalPoolIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ),
)
export const QuoteAssetParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['USDT'] })),
)
export const BaseAssetParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['BUSD'] })),
)
export const QuoteQtyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const SubAccountEmailParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OptionalSubAccountEmailParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const OptionalSubAccountFromEmailParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const OptionalSubAccountToEmailParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const SubAccountFromEmailParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SubAccountToEmailParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FromSymbolParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] })),
)
export const ToSymbolParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['BNBUSDT'] })),
)
export const IsolatedSymbolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ArchivedParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SideEffectTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['NO_SIDE_EFFECT', 'MARGIN_BUY', 'AUTO_REPAY'])),
)
export const IntervalParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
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
    ]).annotate({ jsonSchemaExamples: ['"1m"'] }),
  ),
)
export const CrossMarginAccountTransferTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(2)),
  ),
)
export const LimitClientOrderIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const LimitStrategyIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ),
)
export const LimitStrategyTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ),
)
export const LimitIcebergQtyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const StopClientOrderIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const StopStrategyIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ),
)
export const StopStrategyTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ),
)
export const OcoStopPriceParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .annotate({ jsonSchemaExamples: [220] }),
  ),
)
export const StopLimitPriceParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const StopIcebergQtyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const StopLimitTimeInForceParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['GTC', 'FOK', 'IOC'])),
)
export const SubAccountApiKeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const IpRestrictParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const ThirdPartyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const ThirdPartyNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const IpAddressParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OptionalIpAddressParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const VipLevelParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      .annotate({ jsonSchemaExamples: [1] }),
  ),
)
export const ClientTranIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OptionalTrailingDeltaParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const ProductIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OptionalIsIsolatedParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const EmailParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PreventedMatchIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ).annotate({ jsonSchemaExamples: [1] }),
  ),
)
export const CancelRestrictionsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['ONLY_NEW', 'ONLY_PARTIALLY_FILLED']).annotate({
      jsonSchemaExamples: ['ONLY_NEW'],
    }),
  ),
)
export const NetworkParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['BTC'] })),
)
export const TargetAssetParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['BTC'] })),
)
export const AutoRepayParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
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
      .annotate({ jsonSchemaExamples: [true] }),
  ),
)
export const AutoCompoundPlanParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['NONE', 'STANDARD', 'ADVANCE'])),
)
export const WorkingTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['LIMIT', 'LIMIT_MAKER'])),
)
export const WorkingSideParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['BUY', 'SELL'])),
)
export const WorkingClientOrderIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const WorkingPriceParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const WorkingQuantityParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const WorkingIcebergQtyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const WorkingTimeInForceParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['GTC', 'IOC', 'FOK'])),
)
export const PendingTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
      'LIMIT',
      'MARKET',
      'STOP_LOSS',
      'STOP_LOSS_LIMIT',
      'TAKE_PROFIT',
      'TAKE_PROFIT_LIMIT',
      'LIMIT_MAKER',
    ]),
  ),
)
export const PendingSideParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['BUY', 'SELL'])),
)
export const PendingClientOrderIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PendingPriceParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const PendingStopPriceParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const PendingTrailingDeltaParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const PendingQuantityParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const PendingIcebergQtyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const PendingTimeInForceParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['GTC', 'IOC', 'FOK'])),
)
export const PendingAboveTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT'])),
)
export const PendingAboveClientOrderIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const PendingAbovePriceParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const PendingAboveStopPriceParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const PendingAboveTrailingDeltaParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const PendingAboveIcebergQtyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const PendingAboveTimeInForceParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['GTC', 'IOC', 'FOK'])),
)
export const PendingBelowTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT'])),
)
export const PendingBelowClientOrderIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const PendingBelowPriceParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const PendingBelowStopPriceParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const PendingBelowTrailingDeltaParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const PendingBelowIcebergQtyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
      Schema.decodeTo(
        Schema.Finite,
        SchemaTransformation.transform({
          decode: (input) => Number(input),
          encode: (output) => String(output),
        }),
      ),
    ),
  ),
)
export const PendingBelowTimeInForceParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['GTC', 'IOC', 'FOK'])),
)

export const ApiKeyAuthSecurityScheme = {
  name: 'X-MBX-APIKEY',
  in: 'header',
  description: 'Binance Public API Key',
  type: 'apiKey',
}
