import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TextProductSchema,
  TextProductCollectionSchema,
  TextProductTypeCollectionSchema,
  TextProductLocationCollectionSchema,
  ErrorResponse,
} from '../components'

export const productsHandler = new Hono()
  .get(
    '/products',
    describeRoute({
      description: 'Returns a list of text products',
      operationId: 'products_query',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'application/ld+json': { schema: resolver(TextProductCollectionSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      type({
        'location?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'office?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('string').and(/^[A-Z]{4}$/)).array(),
        ),
        'wmoid?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('string').and(/^[A-Z]{4}\d{2}$/)).array(),
        ),
        'type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type('string').and(/^\w{3}$/)).array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/locations',
    describeRoute({
      description: 'Returns a list of valid text product issuance locations',
      operationId: 'product_locations',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/ld+json': { schema: resolver(TextProductLocationCollectionSchema) },
          },
        },
        default: ErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/types',
    describeRoute({
      description: 'Returns a list of valid text product types and codes',
      operationId: 'product_types',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'application/ld+json': { schema: resolver(TextProductTypeCollectionSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/:productId',
    describeRoute({
      description: 'Returns a specific text product',
      operationId: 'product',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'application/ld+json': { schema: resolver(TextProductSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', type({ productId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/types/:typeId',
    describeRoute({
      description: 'Returns a list of text products of a given type',
      operationId: 'products_type',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'application/ld+json': { schema: resolver(TextProductCollectionSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', type({ typeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/types/:typeId/locations',
    describeRoute({
      description:
        'Returns a list of valid text product issuance locations for a given product type',
      operationId: 'products_type_locations',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: {
            'application/ld+json': { schema: resolver(TextProductLocationCollectionSchema) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', type({ typeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/locations/:locationId/types',
    describeRoute({
      description: 'Returns a list of valid text product types for a given issuance location',
      operationId: 'location_products',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'application/ld+json': { schema: resolver(TextProductTypeCollectionSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', type({ locationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/types/:typeId/locations/:locationId',
    describeRoute({
      description: 'Returns a list of text products of a given type for a given issuance location',
      operationId: 'products_type_location',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'application/ld+json': { schema: resolver(TextProductCollectionSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', type({ typeId: 'string', locationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/types/:typeId/locations/:locationId/latest',
    describeRoute({
      description:
        'Returns latest text products of a given type for a given issuance location with product text',
      operationId: 'latest_product_type_location',
      responses: {
        '200': {
          description: 'success',
          headers: {
            'X-Correlation-Id': { $ref: '#/components/headers/CorrelationId' },
            'X-Request-Id': { $ref: '#/components/headers/RequestId' },
            'X-Server-Id': { $ref: '#/components/headers/ServerId' },
          },
          content: { 'application/ld+json': { schema: resolver(TextProductSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', type({ typeId: 'string', locationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
