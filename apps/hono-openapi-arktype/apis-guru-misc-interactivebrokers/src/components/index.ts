import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const OrderTypeSchema = type('1 | 2 | 3 | 4')
  .describe("Market = '1'\nLimit = '2'\nStop = '3'\nStopLimit = '4'\n")
  .configure({ ref: 'orderType' })

export type OrderType = typeof OrderTypeSchema.infer

export const OrderStatusSchema = type(
  "'-1' | '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | 'A' | 'B' | 'C' | 'D' | 'E'",
)
  .describe(
    "Status of the order\nInvalidOrderStatus = '-1'\nNew = '0'\nPartiallyFilled = '1'\nFilled = '2'\nDoneForTheDay = '3'\nCanceled = '4'\nReplaced = '5'\nPendingCancelReplace = '6'\nStopped = '7'\nRejected = '8'\nSuspended = '9'\nPendingNew = 'A'\nCalculated = 'B'\nExpired = 'C'\nAcceptedForBidding = 'D'\nPendingReplace = 'E'\n",
  )
  .configure({ ref: 'orderStatus' })

export type OrderStatus = typeof OrderStatusSchema.infer

export const TimeInForceSchema = type('0 | 1 | 2 | 3 | 7')
  .describe(
    "Defines order's active lifetime.\nDay = '0'\nGTC (Good till Cancel) = '1'\nIOC (Immediate or Cancel) = '3'\nOpen = '2'\nClose = '7'\n",
  )
  .configure({ ref: 'timeInForce' })

export type TimeInForce = typeof TimeInForceSchema.infer

export const OrderStateSchema = type({
  'ContractId?': 'number',
  'CustomerOrderId?': 'number',
  'FilledQuantity?': 'number',
  'ListingExchange?': 'string',
  'OrderType?': OrderTypeSchema,
  'OutsideRTH?': 'string',
  'Price?': 'number',
  'RemainingQuantity?': 'number',
  'Side?': '1 | 2',
  'Status?': OrderStatusSchema,
  'Ticker?': 'string',
  'TimeInForce?': TimeInForceSchema,
  'TransactionTime?': 'string',
  'Warning?': 'string',
})
  .describe('An object containing all the properties defining an order')
  .configure({ ref: 'orderState' })

export type OrderState = typeof OrderStateSchema.infer

export const CookieAuthSecurityScheme = { in: 'header', name: 'portal', type: 'apiKey' }
