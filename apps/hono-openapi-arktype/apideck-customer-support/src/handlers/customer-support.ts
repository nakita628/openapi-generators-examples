import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cursor?': 'string | null',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'fields?': 'string | null',
      }),
    ),
    validator(
      'header',
      type({
        'x-apideck-consumer-id': 'string',
        'x-apideck-app-id': 'string',
        'x-apideck-service-id?': 'string',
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'header',
      type({
        'x-apideck-consumer-id': 'string',
        'x-apideck-app-id': 'string',
        'x-apideck-service-id?': 'string',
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': 'string | null',
      }),
    ),
    validator(
      'header',
      type({
        'x-apideck-consumer-id': 'string',
        'x-apideck-app-id': 'string',
        'x-apideck-service-id?': 'string',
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'header',
      type({
        'x-apideck-consumer-id': 'string',
        'x-apideck-app-id': 'string',
        'x-apideck-service-id?': 'string',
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'header',
      type({
        'x-apideck-consumer-id': 'string',
        'x-apideck-app-id': 'string',
        'x-apideck-service-id?': 'string',
      }),
    ),
    validator('json', CustomerSupportCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
