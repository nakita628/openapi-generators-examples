import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, ErrorLimitSchema, OrderSchema, OrderListSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/orders',
    describeRoute({
      description:
        '<strong>API Resellers</strong><ul><li>This endpoint does not support subaccounts and therefore API Resellers should not supply an X-Shopper-Id header</li></ul>',
      operationId: 'list',
      responses: {
        '200': {
          content: {
            'application/javascript': { schema: resolver(OrderListSchema) },
            'application/json': { schema: resolver(OrderListSchema) },
            'application/xml': { schema: resolver(OrderListSchema) },
            'text/javascript': { schema: resolver(OrderListSchema) },
            'text/xml': { schema: resolver(OrderListSchema) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(ErrorLimitSchema) },
            'application/json': { schema: resolver(ErrorLimitSchema) },
            'application/xml': { schema: resolver(ErrorLimitSchema) },
            'text/javascript': { schema: resolver(ErrorLimitSchema) },
            'text/xml': { schema: resolver(ErrorLimitSchema) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Gateway timeout',
        },
      },
      summary:
        'Retrieve a list of orders for the authenticated shopper. Only one filter may be used at a time',
      tags: ['v1'],
    }),
    validator(
      'query',
      z.object({
        periodStart: z.string().exactOptional(),
        periodEnd: z.string().exactOptional(),
        domain: z.string().exactOptional(),
        productGroupId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        paymentProfileId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        parentOrderId: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(25)
          .exactOptional(),
        sort: z
          .enum([
            'createdAt',
            '-createdAt',
            'orderId',
            '-orderId',
            'pricing.total',
            '-pricing.total',
          ])
          .default('-createdAt')
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-shopper-id': z.string().exactOptional(),
        'x-market-id': z.string().default('en-US').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/orders/:orderId',
    describeRoute({
      description:
        '<strong>API Resellers</strong><ul><li>This endpoint does not support subaccounts and therefore API Resellers should not supply an X-Shopper-Id header</li></ul>',
      operationId: 'get',
      responses: {
        '200': {
          content: {
            'application/javascript': { schema: resolver(OrderSchema) },
            'application/json': { schema: resolver(OrderSchema) },
            'application/xml': { schema: resolver(OrderSchema) },
            'text/javascript': { schema: resolver(OrderSchema) },
            'text/xml': { schema: resolver(OrderSchema) },
          },
          description: 'Request was successful',
        },
        '400': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Request was malformed',
        },
        '401': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Authentication info not sent or invalid',
        },
        '403': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Authenticated user is not allowed access',
        },
        '404': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Resource not found',
        },
        '429': {
          content: {
            'application/javascript': { schema: resolver(ErrorLimitSchema) },
            'application/json': { schema: resolver(ErrorLimitSchema) },
            'application/xml': { schema: resolver(ErrorLimitSchema) },
            'text/javascript': { schema: resolver(ErrorLimitSchema) },
            'text/xml': { schema: resolver(ErrorLimitSchema) },
          },
          description: 'Too many requests received within interval',
        },
        '500': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Internal server error',
        },
        '504': {
          content: {
            'application/javascript': { schema: resolver(ErrorSchema) },
            'application/json': { schema: resolver(ErrorSchema) },
            'application/xml': { schema: resolver(ErrorSchema) },
            'text/javascript': { schema: resolver(ErrorSchema) },
            'text/xml': { schema: resolver(ErrorSchema) },
          },
          description: 'Gateway timeout',
        },
      },
      summary: 'Retrieve details for specified order',
      tags: ['v1'],
    }),
    validator('param', z.object({ orderId: z.string() })),
    validator(
      'header',
      z.object({
        'x-shopper-id': z.string().exactOptional(),
        'x-market-id': z.string().default('en-US').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
