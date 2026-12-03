import { Type, type Static } from 'typebox'

export const OrderTypeSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
  { ref: 'orderType', description: "Market = '1'\nLimit = '2'\nStop = '3'\nStopLimit = '4'\n" },
)

export type OrderType = Static<typeof OrderTypeSchema>

export const OrderStatusSchema = Type.Union(
  [
    Type.Literal('-1'),
    Type.Literal('0'),
    Type.Literal('1'),
    Type.Literal('2'),
    Type.Literal('3'),
    Type.Literal('4'),
    Type.Literal('5'),
    Type.Literal('6'),
    Type.Literal('7'),
    Type.Literal('8'),
    Type.Literal('9'),
    Type.Literal('A'),
    Type.Literal('B'),
    Type.Literal('C'),
    Type.Literal('D'),
    Type.Literal('E'),
  ],
  {
    ref: 'orderStatus',
    description:
      "Status of the order\nInvalidOrderStatus = '-1'\nNew = '0'\nPartiallyFilled = '1'\nFilled = '2'\nDoneForTheDay = '3'\nCanceled = '4'\nReplaced = '5'\nPendingCancelReplace = '6'\nStopped = '7'\nRejected = '8'\nSuspended = '9'\nPendingNew = 'A'\nCalculated = 'B'\nExpired = 'C'\nAcceptedForBidding = 'D'\nPendingReplace = 'E'\n",
  },
)

export type OrderStatus = Static<typeof OrderStatusSchema>

export const TimeInForceSchema = Type.Union(
  [Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(7)],
  {
    ref: 'timeInForce',
    description:
      "Defines order's active lifetime.\nDay = '0'\nGTC (Good till Cancel) = '1'\nIOC (Immediate or Cancel) = '3'\nOpen = '2'\nClose = '7'\n",
  },
)

export type TimeInForce = Static<typeof TimeInForceSchema>

export const OrderStateSchema = Type.Object(
  {
    ContractId: Type.Optional(Type.Number()),
    CustomerOrderId: Type.Optional(Type.Number()),
    FilledQuantity: Type.Optional(Type.Number()),
    ListingExchange: Type.Optional(Type.String()),
    OrderType: Type.Optional(OrderTypeSchema),
    OutsideRTH: Type.Optional(Type.String()),
    Price: Type.Optional(Type.Number()),
    RemainingQuantity: Type.Optional(Type.Number()),
    Side: Type.Optional(Type.Union([Type.Literal(1), Type.Literal(2)])),
    Status: Type.Optional(OrderStatusSchema),
    Ticker: Type.Optional(Type.String()),
    TimeInForce: Type.Optional(TimeInForceSchema),
    TransactionTime: Type.Optional(Type.String()),
    Warning: Type.Optional(Type.String()),
  },
  { ref: 'orderState', description: 'An object containing all the properties defining an order' },
)

export type OrderState = Static<typeof OrderStateSchema>

export const CookieAuthSecurityScheme = { in: 'header', name: 'portal', type: 'apiKey' }
