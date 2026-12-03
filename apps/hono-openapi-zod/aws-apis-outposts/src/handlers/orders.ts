import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        OrderId: z
          .string()
          .regex(/oo-[a-f0-9]{17}$/)
          .min(1)
          .max(20),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        OutpostIdentifier: z
          .string()
          .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
          .min(1)
          .max(180)
          .meta({ description: ' The ID or the Amazon Resource Name (ARN) of the Outpost. ' }),
        LineItems: z
          .array(LineItemRequestSchema)
          .min(1)
          .max(20)
          .meta({ description: 'The line items that make up the order.' }),
        PaymentOption: z
          .enum(['ALL_UPFRONT', 'NO_UPFRONT', 'PARTIAL_UPFRONT'])
          .meta({ description: 'The payment option.' }),
        PaymentTerm: z
          .enum(['THREE_YEARS', 'ONE_YEAR'])
          .meta({ description: 'The payment terms.' })
          .exactOptional(),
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
      z.object({
        OrderId: z
          .string()
          .regex(/oo-[a-f0-9]{17}$/)
          .min(1)
          .max(20),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
