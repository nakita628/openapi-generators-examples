import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CustomerSupportCustomerSchema,
  BadRequestResponseResponse,
  CreateCustomerSupportCustomerResponseResponse,
  DeleteCustomerSupportCustomerResponseResponse,
  GetCustomerSupportCustomerResponseResponse,
  GetCustomerSupportCustomersResponseResponse,
  NotFoundResponseResponse,
  PaymentRequiredResponseResponse,
  UnauthorizedResponseResponse,
  UnexpectedErrorResponseResponse,
  UnprocessableResponseResponse,
  UpdateCustomerSupportCustomerResponseResponse,
} from '../components'

export const customerSupportHandler = new Hono()
  .get(
    '/customer-support/customers',
    describeRoute({
      description: 'List Customer Support Customers',
      operationId: 'customersAll',
      responses: {
        '200': GetCustomerSupportCustomersResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List Customer Support Customers',
      tags: ['Customers'],
    }),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer-support/customers',
    describeRoute({
      description: 'Create Customer Support Customer',
      operationId: 'customersAdd',
      responses: {
        '201': CreateCustomerSupportCustomerResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Create Customer Support Customer',
      tags: ['Customers'],
    }),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    validator('json', CustomerSupportCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customer-support/customers/:id',
    describeRoute({
      description: 'Get Customer Support Customer',
      operationId: 'customersOne',
      responses: {
        '200': GetCustomerSupportCustomerResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get Customer Support Customer',
      tags: ['Customers'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customer-support/customers/:id',
    describeRoute({
      description: 'Delete Customer Support Customer',
      operationId: 'customersDelete',
      responses: {
        '200': DeleteCustomerSupportCustomerResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Delete Customer Support Customer',
      tags: ['Customers'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/customer-support/customers/:id',
    describeRoute({
      description: 'Update Customer Support Customer',
      operationId: 'customersUpdate',
      responses: {
        '200': UpdateCustomerSupportCustomerResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Update Customer Support Customer',
      tags: ['Customers'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ raw: z.stringbool().default(false).exactOptional() })),
    validator(
      'header',
      z.object({
        'x-apideck-consumer-id': z.string(),
        'x-apideck-app-id': z.string(),
        'x-apideck-service-id': z.string().exactOptional(),
      }),
    ),
    validator('json', CustomerSupportCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
