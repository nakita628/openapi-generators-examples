import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EcommerceCustomersFilterSchema,
  EcommerceOrdersFilterSchema,
  BadRequestResponseResponse,
  GetEcommerceCustomerResponseResponse,
  GetEcommerceCustomersResponseResponse,
  GetEcommerceOrderResponseResponse,
  GetEcommerceOrdersResponseResponse,
  GetProductResponseResponse,
  GetProductsResponseResponse,
  GetStoreResponseResponse,
  NotFoundResponseResponse,
  PaymentRequiredResponseResponse,
  UnauthorizedResponseResponse,
  UnexpectedErrorResponseResponse,
  UnprocessableResponseResponse,
} from '../components'

export const ecommerceHandler = new Hono()
  .get(
    '/ecommerce/customers',
    describeRoute({
      description: 'List Customers',
      operationId: 'customersAll',
      responses: {
        '200': GetEcommerceCustomersResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List Customers',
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
        'filter?': EcommerceCustomersFilterSchema,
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
  .get(
    '/ecommerce/customers/:id',
    describeRoute({
      description: 'Get Customer',
      operationId: 'customersOne',
      responses: {
        '200': GetEcommerceCustomerResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get Customer',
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
  .get(
    '/ecommerce/orders',
    describeRoute({
      description: 'List Orders',
      operationId: 'ordersAll',
      responses: {
        '200': GetEcommerceOrdersResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List Orders',
      tags: ['Orders'],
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
        'filter?': EcommerceOrdersFilterSchema,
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
  .get(
    '/ecommerce/orders/:id',
    describeRoute({
      description: 'Get Order',
      operationId: 'ordersOne',
      responses: {
        '200': GetEcommerceOrderResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get Order',
      tags: ['Orders'],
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
  .get(
    '/ecommerce/products',
    describeRoute({
      description: 'List Products',
      operationId: 'productsAll',
      responses: {
        '200': GetProductsResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'List Products',
      tags: ['Products'],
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
  .get(
    '/ecommerce/products/:id',
    describeRoute({
      description: 'Get Product',
      operationId: 'productsOne',
      responses: {
        '200': GetProductResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get Product',
      tags: ['Products'],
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
  .get(
    '/ecommerce/store',
    describeRoute({
      description: 'Get Store',
      operationId: 'storesOne',
      responses: {
        '200': GetStoreResponseResponse,
        '400': BadRequestResponseResponse,
        '401': UnauthorizedResponseResponse,
        '402': PaymentRequiredResponseResponse,
        '404': NotFoundResponseResponse,
        '422': UnprocessableResponseResponse,
        default: UnexpectedErrorResponseResponse,
      },
      security: [{ apiKey: [] }],
      summary: 'Get Store',
      tags: ['Stores'],
    }),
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
