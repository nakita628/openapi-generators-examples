import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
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
    validator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        raw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'x-apideck-consumer-id': v.string(),
        'x-apideck-app-id': v.string(),
        'x-apideck-service-id': v.optional(v.string()),
      }),
    ),
    validator('json', CustomerSupportCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
