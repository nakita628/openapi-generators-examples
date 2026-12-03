import { Elysia } from 'elysia'
import {
  ApiErrorForbiddenSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  OrderExecutionModeEnumSchema,
  OrderFormSchema,
  OrderFormMarkAsSignedInputSchema,
  OrderFormObjectSchema,
  OrderFormStatusEnumSchema,
  OrderFormVoidReasonEnumSchema,
  OrderFormsPaginatedSchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { OrderFormsModel } from './model'

export const orderForms = new Elysia()
  .model({
    ApiErrorForbidden: ApiErrorForbiddenSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    OrderExecutionModeEnum: OrderExecutionModeEnumSchema,
    OrderForm: OrderFormSchema,
    OrderFormMarkAsSignedInput: OrderFormMarkAsSignedInputSchema,
    OrderFormObject: OrderFormObjectSchema,
    OrderFormStatusEnum: OrderFormStatusEnumSchema,
    OrderFormVoidReasonEnum: OrderFormVoidReasonEnumSchema,
    OrderFormsPaginated: OrderFormsPaginatedSchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/order_forms', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrderFormsModel.findAllOrderFormsQuery,
    response: {
      200: 'OrderFormsPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['order_forms'],
      summary: 'List all order forms',
      description:
        'This endpoint is used to list all existing order forms.\nThis is a premium feature.',
      operationId: 'findAllOrderForms',
    },
  })
  .get('/order_forms/:lago_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrderFormsModel.findOrderFormParams,
    response: {
      200: 'OrderForm',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['order_forms'],
      summary: 'Retrieve an order form',
      description: 'This endpoint retrieves a specific order form.\nThis is a premium feature.',
      operationId: 'findOrderForm',
    },
  })
  .post('/order_forms/:lago_id/mark_as_signed', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrderFormsModel.markOrderFormAsSignedParams,
    body: 'OrderFormMarkAsSignedInput',
    response: {
      200: 'OrderForm',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['order_forms'],
      summary: 'Mark an order form as signed',
      description:
        "This endpoint records the customer's signature on an order form, and creates the order that carries the quoted deal out.\nOnly a `generated` order form can be signed, so a `422` is returned once the order form has been signed, has expired or has been voided.\nAn `execute_at` landing on or after the day the quoted deal stops being executable is rejected as well, so the order can never be scheduled past the term it bills.\nA concurrent write on the same quote is reported as a `422` rather than retried, so a duplicated call can fail while the first one is still in flight.\nThis is a premium feature.",
      operationId: 'markOrderFormAsSigned',
    },
  })
  .post('/order_forms/:lago_id/void', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrderFormsModel.voidOrderFormParams,
    response: {
      200: 'OrderForm',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['order_forms'],
      summary: 'Void an order form',
      description:
        'This endpoint voids an order form, with the `manual` reason, and cascades to the quote version it was generated from, which is voided with the `cascade_of_voided` reason.\nOnly a `generated` order form can be voided, so a `422` is returned once the order form has been signed, has expired or has already been voided.\nA concurrent write on the same quote is reported as a `422` rather than retried, so a duplicated call can fail while the first one is still in flight.\nThis is a premium feature.',
      operationId: 'voidOrderForm',
    },
  })
