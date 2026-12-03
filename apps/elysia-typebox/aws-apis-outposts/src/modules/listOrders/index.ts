import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ISO8601TimestampSchema,
  InternalServerExceptionSchema,
  LineItemQuantitySchema,
  LineItemStatusCountsSchema,
  ListOrdersOutputSchema,
  NotFoundExceptionSchema,
  OrderIdSchema,
  OrderStatusSchema,
  OrderSummarySchema,
  OrderSummaryListDefinitionSchema,
  OrderTypeSchema,
  OutpostIdOnlySchema,
  TokenSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ListOrdersModel } from './model'

export const listOrders = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ISO8601Timestamp: ISO8601TimestampSchema,
    InternalServerException: InternalServerExceptionSchema,
    LineItemQuantity: LineItemQuantitySchema,
    LineItemStatusCounts: LineItemStatusCountsSchema,
    ListOrdersOutput: ListOrdersOutputSchema,
    NotFoundException: NotFoundExceptionSchema,
    OrderId: OrderIdSchema,
    OrderStatus: OrderStatusSchema,
    OrderSummary: OrderSummarySchema,
    OrderSummaryListDefinition: OrderSummaryListDefinitionSchema,
    OrderType: OrderTypeSchema,
    OutpostIdOnly: OutpostIdOnlySchema,
    Token: TokenSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/list-orders', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ListOrdersModel.ListOrdersQuery,
    headers: ListOrdersModel.ListOrdersHeaders,
    response: {
      200: 'ListOrdersOutput',
      480: 'ValidationException',
      481: 'NotFoundException',
      482: 'AccessDeniedException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Lists the Outpost orders for your Amazon Web Services account.',
      operationId: 'ListOrders',
    },
  })
