import * as v from 'valibot'

export const OrderTypeSchema = v.pipe(
  v.pipe(
    v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
    v.description("Market = '1'\nLimit = '2'\nStop = '3'\nStopLimit = '4'\n"),
  ),
  v.metadata({ ref: 'orderType' }),
)

export type OrderType = v.InferOutput<typeof OrderTypeSchema>

export const OrderStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['-1', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B', 'C', 'D', 'E']),
    v.description(
      "Status of the order\nInvalidOrderStatus = '-1'\nNew = '0'\nPartiallyFilled = '1'\nFilled = '2'\nDoneForTheDay = '3'\nCanceled = '4'\nReplaced = '5'\nPendingCancelReplace = '6'\nStopped = '7'\nRejected = '8'\nSuspended = '9'\nPendingNew = 'A'\nCalculated = 'B'\nExpired = 'C'\nAcceptedForBidding = 'D'\nPendingReplace = 'E'\n",
    ),
  ),
  v.metadata({ ref: 'orderStatus' }),
)

export type OrderStatus = v.InferOutput<typeof OrderStatusSchema>

export const TimeInForceSchema = v.pipe(
  v.pipe(
    v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(7)]),
    v.description(
      "Defines order's active lifetime.\nDay = '0'\nGTC (Good till Cancel) = '1'\nIOC (Immediate or Cancel) = '3'\nOpen = '2'\nClose = '7'\n",
    ),
  ),
  v.metadata({ ref: 'timeInForce' }),
)

export type TimeInForce = v.InferOutput<typeof TimeInForceSchema>

export const OrderStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ContractId: v.number(),
        CustomerOrderId: v.number(),
        FilledQuantity: v.number(),
        ListingExchange: v.string(),
        OrderType: OrderTypeSchema,
        OutsideRTH: v.string(),
        Price: v.number(),
        RemainingQuantity: v.number(),
        Side: v.union([v.literal(1), v.literal(2)]),
        Status: OrderStatusSchema,
        Ticker: v.string(),
        TimeInForce: TimeInForceSchema,
        TransactionTime: v.string(),
        Warning: v.string(),
      }),
    ),
    v.description('An object containing all the properties defining an order'),
  ),
  v.metadata({ ref: 'orderState' }),
)

export type OrderState = v.InferOutput<typeof OrderStateSchema>

export const CookieAuthSecurityScheme = { in: 'header', name: 'portal', type: 'apiKey' }
