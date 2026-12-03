import { Schema } from 'effect'

export const OrderTypeSchema = Schema.Literals([1, 2, 3, 4])
  .annotate({ description: "Market = '1'\nLimit = '2'\nStop = '3'\nStopLimit = '4'\n" })
  .annotate({ identifier: 'orderType' })

export type OrderType = Schema.Schema.Type<typeof OrderTypeSchema>

export const OrderStatusSchema = Schema.Literals([
  '-1',
  '0',
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  'A',
  'B',
  'C',
  'D',
  'E',
])
  .annotate({
    description:
      "Status of the order\nInvalidOrderStatus = '-1'\nNew = '0'\nPartiallyFilled = '1'\nFilled = '2'\nDoneForTheDay = '3'\nCanceled = '4'\nReplaced = '5'\nPendingCancelReplace = '6'\nStopped = '7'\nRejected = '8'\nSuspended = '9'\nPendingNew = 'A'\nCalculated = 'B'\nExpired = 'C'\nAcceptedForBidding = 'D'\nPendingReplace = 'E'\n",
  })
  .annotate({ identifier: 'orderStatus' })

export type OrderStatus = Schema.Schema.Type<typeof OrderStatusSchema>

export const TimeInForceSchema = Schema.Literals([0, 1, 2, 3, 7])
  .annotate({
    description:
      "Defines order's active lifetime.\nDay = '0'\nGTC (Good till Cancel) = '1'\nIOC (Immediate or Cancel) = '3'\nOpen = '2'\nClose = '7'\n",
  })
  .annotate({ identifier: 'timeInForce' })

export type TimeInForce = Schema.Schema.Type<typeof TimeInForceSchema>

export const OrderStateSchema = Schema.Struct({
  ContractId: Schema.optionalKey(Schema.Number),
  CustomerOrderId: Schema.optionalKey(Schema.Number),
  FilledQuantity: Schema.optionalKey(Schema.Number),
  ListingExchange: Schema.optionalKey(Schema.String),
  OrderType: Schema.optionalKey(OrderTypeSchema),
  OutsideRTH: Schema.optionalKey(Schema.String),
  Price: Schema.optionalKey(Schema.Number),
  RemainingQuantity: Schema.optionalKey(Schema.Number),
  Side: Schema.optionalKey(Schema.Literals([1, 2])),
  Status: Schema.optionalKey(OrderStatusSchema),
  Ticker: Schema.optionalKey(Schema.String),
  TimeInForce: Schema.optionalKey(TimeInForceSchema),
  TransactionTime: Schema.optionalKey(Schema.String),
  Warning: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'An object containing all the properties defining an order' })
  .annotate({ identifier: 'orderState' })

export type OrderState = Schema.Schema.Type<typeof OrderStateSchema>

export const CookieAuthSecurityScheme = { in: 'header', name: 'portal', type: 'apiKey' }
