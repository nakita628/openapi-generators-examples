import * as z from 'zod'

export const OrderTypeSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
  .meta({ description: "Market = '1'\nLimit = '2'\nStop = '3'\nStopLimit = '4'\n" })
  .meta({ ref: 'orderType' })

export type OrderType = z.infer<typeof OrderTypeSchema>

export const OrderStatusSchema = z
  .enum(['-1', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B', 'C', 'D', 'E'])
  .meta({
    description:
      "Status of the order\nInvalidOrderStatus = '-1'\nNew = '0'\nPartiallyFilled = '1'\nFilled = '2'\nDoneForTheDay = '3'\nCanceled = '4'\nReplaced = '5'\nPendingCancelReplace = '6'\nStopped = '7'\nRejected = '8'\nSuspended = '9'\nPendingNew = 'A'\nCalculated = 'B'\nExpired = 'C'\nAcceptedForBidding = 'D'\nPendingReplace = 'E'\n",
  })
  .meta({ ref: 'orderStatus' })

export type OrderStatus = z.infer<typeof OrderStatusSchema>

export const TimeInForceSchema = z
  .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(7)])
  .meta({
    description:
      "Defines order's active lifetime.\nDay = '0'\nGTC (Good till Cancel) = '1'\nIOC (Immediate or Cancel) = '3'\nOpen = '2'\nClose = '7'\n",
  })
  .meta({ ref: 'timeInForce' })

export type TimeInForce = z.infer<typeof TimeInForceSchema>

export const OrderStateSchema = z
  .object({
    ContractId: z.number().exactOptional(),
    CustomerOrderId: z.number().exactOptional(),
    FilledQuantity: z.number().exactOptional(),
    ListingExchange: z.string().exactOptional(),
    OrderType: OrderTypeSchema.exactOptional(),
    OutsideRTH: z.string().exactOptional(),
    Price: z.number().exactOptional(),
    RemainingQuantity: z.number().exactOptional(),
    Side: z.union([z.literal(1), z.literal(2)]).exactOptional(),
    Status: OrderStatusSchema.exactOptional(),
    Ticker: z.string().exactOptional(),
    TimeInForce: TimeInForceSchema.exactOptional(),
    TransactionTime: z.string().exactOptional(),
    Warning: z.string().exactOptional(),
  })
  .meta({ description: 'An object containing all the properties defining an order' })
  .meta({ ref: 'orderState' })

export type OrderState = z.infer<typeof OrderStateSchema>

export const CookieAuthSecurityScheme = { in: 'header', name: 'portal', type: 'apiKey' }
