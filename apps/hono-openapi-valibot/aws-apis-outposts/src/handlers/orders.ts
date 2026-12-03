import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CancelOrderOutputSchema,
  ValidationExceptionSchema,
  ConflictExceptionSchema,
  AccessDeniedExceptionSchema,
  NotFoundExceptionSchema,
  InternalServerExceptionSchema,
  CreateOrderOutputSchema,
  LineItemRequestSchema,
  ServiceQuotaExceededExceptionSchema,
  GetOrderOutputSchema,
} from '../components'

export const ordersHandler = new Hono()
  .post(
    '/orders/:OrderId/cancel',
    describeRoute({
      operationId: 'CancelOrder',
      description: 'Cancels the specified order for an Outpost.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CancelOrderOutputSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        OrderId: v.pipe(
          v.string(),
          v.regex(/oo-[a-f0-9]{17}$/),
          v.minCodePoints(1),
          v.maxCodePoints(20),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders',
    describeRoute({
      operationId: 'CreateOrder',
      description: 'Creates an order for an Outpost.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateOrderOutputSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '484': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '485': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        OutpostIdentifier: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/),
            v.minCodePoints(1),
            v.maxCodePoints(180),
          ),
          v.description(' The ID or the Amazon Resource Name (ARN) of the Outpost. '),
        ),
        LineItems: v.pipe(
          v.pipe(v.array(LineItemRequestSchema), v.minLength(1), v.maxLength(20)),
          v.description('The line items that make up the order.'),
        ),
        PaymentOption: v.pipe(
          v.picklist(['ALL_UPFRONT', 'NO_UPFRONT', 'PARTIAL_UPFRONT']),
          v.description('The payment option.'),
        ),
        PaymentTerm: v.optional(
          v.pipe(v.picklist(['THREE_YEARS', 'ONE_YEAR']), v.description('The payment terms.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:OrderId',
    describeRoute({
      operationId: 'GetOrder',
      description: 'Gets information about the specified order.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetOrderOutputSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'NotFoundException',
          content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        OrderId: v.pipe(
          v.string(),
          v.regex(/oo-[a-f0-9]{17}$/),
          v.minCodePoints(1),
          v.maxCodePoints(20),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
