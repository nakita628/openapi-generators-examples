import { Elysia } from 'elysia'
import {
  ApiErrorForbiddenSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  CurrencyOrNullSchema,
  OrderSchema,
  OrderExecuteInputSchema,
  OrderExecutionModeEnumSchema,
  OrderExecutionModeEnumOrNullSchema,
  OrderExecutionRecordObjectSchema,
  OrderObjectSchema,
  OrderObjectExtendedSchema,
  OrderStatusEnumSchema,
  OrdersPaginatedSchema,
  PaginationMetaSchema,
  QuoteBillingItemAddOnObjectSchema,
  QuoteBillingItemCouponObjectSchema,
  QuoteBillingItemPlanObjectSchema,
  QuoteBillingItemWalletCreditObjectSchema,
  QuoteBillingItemsSchema,
  QuoteOrderTypeEnumSchema,
} from '../../components/schemas'
import { OrdersModel } from './model'

export const orders = new Elysia()
  .model({
    ApiErrorForbidden: ApiErrorForbiddenSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    CurrencyOrNull: CurrencyOrNullSchema,
    Order: OrderSchema,
    OrderExecuteInput: OrderExecuteInputSchema,
    OrderExecutionModeEnum: OrderExecutionModeEnumSchema,
    OrderExecutionModeEnumOrNull: OrderExecutionModeEnumOrNullSchema,
    OrderExecutionRecordObject: OrderExecutionRecordObjectSchema,
    OrderObject: OrderObjectSchema,
    OrderObjectExtended: OrderObjectExtendedSchema,
    OrderStatusEnum: OrderStatusEnumSchema,
    OrdersPaginated: OrdersPaginatedSchema,
    PaginationMeta: PaginationMetaSchema,
    QuoteBillingItemAddOnObject: QuoteBillingItemAddOnObjectSchema,
    QuoteBillingItemCouponObject: QuoteBillingItemCouponObjectSchema,
    QuoteBillingItemPlanObject: QuoteBillingItemPlanObjectSchema,
    QuoteBillingItemWalletCreditObject: QuoteBillingItemWalletCreditObjectSchema,
    QuoteBillingItems: QuoteBillingItemsSchema,
    QuoteOrderTypeEnum: QuoteOrderTypeEnumSchema,
  })
  .get('/orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrdersModel.findAllOrdersQuery,
    response: {
      200: 'OrdersPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['orders'],
      summary: 'List all orders',
      description: 'This endpoint is used to list all existing orders.\nThis is a premium feature.',
      operationId: 'findAllOrders',
    },
  })
  .get('/orders/:lago_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.findOrderParams,
    response: {
      200: 'Order',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['orders'],
      summary: 'Retrieve an order',
      description:
        'This endpoint retrieves a specific order, along with the `billing_snapshot` its execution applies and the `execution_record` of what it produced.\nThis is a premium feature.',
      operationId: 'findOrder',
    },
  })
  .post('/orders/:lago_id/execute', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.executeOrderParams,
    body: 'OrderExecuteInput',
    response: {
      200: 'Order',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['orders'],
      summary: 'Execute an order',
      description:
        "This endpoint carries out an order on demand, without waiting for its `execute_at` schedule. It runs synchronously, so the response carries the resulting status and, when the execution fails, the reason it failed.\nAn `execute_in_lago` order applies the quoted deal, creating the subscriptions, coupons, wallets or one-off invoice it describes; an `order_only` order is simply marked as executed. What the execution produced is listed in `execution_record`.\nExecuting is idempotent: an order that has already been executed is returned untouched. An order whose previous execution failed is executed again, and a `422` is returned when the order carries no execution mode and none is provided in the body.\nRestating an `execution_mode` that differs from the one stored on the order updates it first, which only succeeds while the order is still `created`: a `failed` order can be retried, but not switched to another mode. That update also re-validates the order's own `execute_at` against the day the quoted deal stops being executable, so a `422` is possible even though no date was sent. An order carrying no `execute_at` is not bounded that way, and a deal whose term has passed then only fails when the execution runs.\nA `404` is not limited to an unknown order: when the execution cannot find a catalog record the quote pinned, such as a deleted plan, charge, coupon or the subscription being amended, the missing resource is reported as a `404` and the order is left `failed`.\nConcurrency is reported two ways. A mode change losing the race on the quote comes back as a `422` validation error, while the execution itself losing it comes back as a `422` carrying a lock code, because a scheduled execution relies on that error to be retried.\nThis is a premium feature.",
      operationId: 'executeOrder',
    },
  })
