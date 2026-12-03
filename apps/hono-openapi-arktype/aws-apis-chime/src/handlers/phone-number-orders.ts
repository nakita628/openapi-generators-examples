import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UnauthorizedClientExceptionSchema,
  NotFoundExceptionSchema,
  ForbiddenExceptionSchema,
  BadRequestExceptionSchema,
  AccessDeniedExceptionSchema,
  ThrottledClientExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ServiceFailureExceptionSchema,
  E164PhoneNumberSchema,
  ResourceLimitExceededExceptionSchema,
  CreatePhoneNumberOrderResponseSchema,
  GetPhoneNumberOrderResponseSchema,
  ListPhoneNumberOrdersResponseSchema,
} from '../components'

export const phoneNumberOrdersHandler = new Hono()
  .get(
    '/phone-number-orders',
    describeRoute({
      operationId: 'ListPhoneNumberOrders',
      description: "Lists the phone number orders for the administrator's Amazon Chime account.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListPhoneNumberOrdersResponseSchema) },
          },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '483': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'next-token?': 'string',
        'max-results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 99'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone-number-orders',
    describeRoute({
      operationId: 'CreatePhoneNumberOrder',
      description:
        'Creates an order for phone numbers to be provisioned. For toll-free numbers, you cannot use the Amazon Chime Business Calling product type. For numbers outside the U.S., you must use the Amazon Chime SIP Media Application Dial-In product type.',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreatePhoneNumberOrderResponseSchema) },
          },
        },
        '480': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '481': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': { schema: resolver(ResourceLimitExceededExceptionSchema) },
          },
        },
        '486': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '487': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        ProductType: type(
          "'BusinessCalling' | 'VoiceConnector' | 'SipMediaApplicationDialIn'",
        ).describe('The phone number product type.'),
        E164PhoneNumbers: type(E164PhoneNumberSchema)
          .array()
          .describe('List of phone numbers, in E.164 format.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone-number-orders/:phoneNumberOrderId',
    describeRoute({
      operationId: 'GetPhoneNumberOrder',
      description:
        'Retrieves details for the specified phone number order, such as the order creation timestamp, phone numbers in E.164 format, product type, and order status.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetPhoneNumberOrderResponseSchema) } },
        },
        '480': {
          description: 'UnauthorizedClientException',
          content: { 'application/json': { schema: resolver(UnauthorizedClientExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ForbiddenException',
          content: { 'application/json': { schema: resolver(ForbiddenExceptionSchema) } },
        },
        '483': {
          description: 'BadRequestException',
          content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
        },
        '484': {
          description: 'ThrottledClientException',
          content: { 'application/json': { schema: resolver(ThrottledClientExceptionSchema) } },
        },
        '485': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '486': {
          description: 'ServiceFailureException',
          content: { 'application/json': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        phoneNumberOrderId: type('string').and(
          /[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/,
        ),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
