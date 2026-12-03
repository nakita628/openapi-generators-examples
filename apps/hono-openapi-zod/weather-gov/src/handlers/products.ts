import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        location: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        office: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^[A-Z]{4}$/)),
          )
          .exactOptional(),
        wmoid: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^[A-Z]{4}\d{2}$/)),
          )
          .exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^\w{3}$/)),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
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
    validator('param', z.object({ productId: z.string() })),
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
    validator('param', z.object({ typeId: z.string() })),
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
    validator('param', z.object({ typeId: z.string() })),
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
    validator('param', z.object({ locationId: z.string() })),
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
    validator('param', z.object({ typeId: z.string(), locationId: z.string() })),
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
    validator('param', z.object({ typeId: z.string(), locationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
