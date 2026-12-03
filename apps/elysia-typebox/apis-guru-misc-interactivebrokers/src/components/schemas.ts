import { t } from 'elysia'

export const OrderTypeSchema = t.UnionEnum([1, 2, 3, 4], {
  description: "Market = '1'\nLimit = '2'\nStop = '3'\nStopLimit = '4'\n",
  default: undefined,
})

export const OrderStatusSchema = t.UnionEnum(
  ['-1', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B', 'C', 'D', 'E'],
  {
    description:
      "Status of the order\nInvalidOrderStatus = '-1'\nNew = '0'\nPartiallyFilled = '1'\nFilled = '2'\nDoneForTheDay = '3'\nCanceled = '4'\nReplaced = '5'\nPendingCancelReplace = '6'\nStopped = '7'\nRejected = '8'\nSuspended = '9'\nPendingNew = 'A'\nCalculated = 'B'\nExpired = 'C'\nAcceptedForBidding = 'D'\nPendingReplace = 'E'\n",
    default: undefined,
  },
)

export const TimeInForceSchema = t.UnionEnum([0, 1, 2, 3, 7], {
  description:
    "Defines order's active lifetime.\nDay = '0'\nGTC (Good till Cancel) = '1'\nIOC (Immediate or Cancel) = '3'\nOpen = '2'\nClose = '7'\n",
  default: undefined,
})

export const OrderStateSchema = t.Object(
  {
    ContractId: t.Optional(t.Number()),
    CustomerOrderId: t.Optional(t.Number()),
    FilledQuantity: t.Optional(t.Number()),
    ListingExchange: t.Optional(t.String()),
    OrderType: t.Optional(OrderTypeSchema),
    OutsideRTH: t.Optional(t.String()),
    Price: t.Optional(t.Number()),
    RemainingQuantity: t.Optional(t.Number()),
    Side: t.Optional(t.UnionEnum([1, 2], { default: undefined })),
    Status: t.Optional(OrderStatusSchema),
    Ticker: t.Optional(t.String()),
    TimeInForce: t.Optional(TimeInForceSchema),
    TransactionTime: t.Optional(t.String()),
    Warning: t.Optional(t.String()),
  },
  { description: 'An object containing all the properties defining an order' },
)
