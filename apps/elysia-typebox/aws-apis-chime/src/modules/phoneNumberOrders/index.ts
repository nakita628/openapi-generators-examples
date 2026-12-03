import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BadRequestExceptionSchema,
  CreatePhoneNumberOrderResponseSchema,
  E164PhoneNumberSchema,
  ForbiddenExceptionSchema,
  GetPhoneNumberOrderResponseSchema,
  GuidStringSchema,
  Iso8601TimestampSchema,
  ListPhoneNumberOrdersResponseSchema,
  NotFoundExceptionSchema,
  OrderedPhoneNumberSchema,
  OrderedPhoneNumberListSchema,
  OrderedPhoneNumberStatusSchema,
  PhoneNumberOrderSchema,
  PhoneNumberOrderListSchema,
  PhoneNumberOrderStatusSchema,
  PhoneNumberProductTypeSchema,
  ResourceLimitExceededExceptionSchema,
  ServiceFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  StringSchema,
  ThrottledClientExceptionSchema,
  UnauthorizedClientExceptionSchema,
} from '../../components/schemas'
import { PhoneNumberOrdersModel } from './model'

export const phoneNumberOrders = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BadRequestException: BadRequestExceptionSchema,
    CreatePhoneNumberOrderResponse: CreatePhoneNumberOrderResponseSchema,
    E164PhoneNumber: E164PhoneNumberSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    GetPhoneNumberOrderResponse: GetPhoneNumberOrderResponseSchema,
    GuidString: GuidStringSchema,
    Iso8601Timestamp: Iso8601TimestampSchema,
    ListPhoneNumberOrdersResponse: ListPhoneNumberOrdersResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    OrderedPhoneNumber: OrderedPhoneNumberSchema,
    OrderedPhoneNumberList: OrderedPhoneNumberListSchema,
    OrderedPhoneNumberStatus: OrderedPhoneNumberStatusSchema,
    PhoneNumberOrder: PhoneNumberOrderSchema,
    PhoneNumberOrderList: PhoneNumberOrderListSchema,
    PhoneNumberOrderStatus: PhoneNumberOrderStatusSchema,
    PhoneNumberProductType: PhoneNumberProductTypeSchema,
    ResourceLimitExceededException: ResourceLimitExceededExceptionSchema,
    ServiceFailureException: ServiceFailureExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    String: StringSchema,
    ThrottledClientException: ThrottledClientExceptionSchema,
    UnauthorizedClientException: UnauthorizedClientExceptionSchema,
  })
  .get('/phone-number-orders', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PhoneNumberOrdersModel.ListPhoneNumberOrdersQuery,
    headers: PhoneNumberOrdersModel.ListPhoneNumberOrdersHeaders,
    response: {
      200: 'ListPhoneNumberOrdersResponse',
      480: 'UnauthorizedClientException',
      481: 'ForbiddenException',
      482: 'BadRequestException',
      483: 'ThrottledClientException',
      484: 'ServiceUnavailableException',
      485: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description: "Lists the phone number orders for the administrator's Amazon Chime account.",
      operationId: 'ListPhoneNumberOrders',
    },
  })
  .post('/phone-number-orders', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PhoneNumberOrdersModel.CreatePhoneNumberOrderHeaders,
    body: PhoneNumberOrdersModel.CreatePhoneNumberOrderBody,
    response: {
      201: 'CreatePhoneNumberOrderResponse',
      480: 'BadRequestException',
      481: 'ForbiddenException',
      482: 'AccessDeniedException',
      483: 'UnauthorizedClientException',
      484: 'ThrottledClientException',
      485: 'ResourceLimitExceededException',
      486: 'ServiceUnavailableException',
      487: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        'Creates an order for phone numbers to be provisioned. For toll-free numbers, you cannot use the Amazon Chime Business Calling product type. For numbers outside the U.S., you must use the Amazon Chime SIP Media Application Dial-In product type.',
      operationId: 'CreatePhoneNumberOrder',
    },
  })
  .get('/phone-number-orders/:phoneNumberOrderId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PhoneNumberOrdersModel.GetPhoneNumberOrderParams,
    headers: PhoneNumberOrdersModel.GetPhoneNumberOrderHeaders,
    response: {
      200: 'GetPhoneNumberOrderResponse',
      480: 'UnauthorizedClientException',
      481: 'NotFoundException',
      482: 'ForbiddenException',
      483: 'BadRequestException',
      484: 'ThrottledClientException',
      485: 'ServiceUnavailableException',
      486: 'ServiceFailureException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves details for the specified phone number order, such as the order creation timestamp, phone numbers in E.164 format, product type, and order status.',
      operationId: 'GetPhoneNumberOrder',
    },
  })
