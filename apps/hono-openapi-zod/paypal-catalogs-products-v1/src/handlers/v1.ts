import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _422Schema,
  Error400Schema,
  Error401Schema,
  Error403Schema,
  Error404Schema,
  Error422Schema,
  Error500Schema,
  PatchRequestSchema,
  ProductSchema,
  ProductCollectionSchema,
  ProductRequestPOSTSchema,
  ProductsCreate400Schema,
  ProductsPatch400Schema,
  ProductsPatch422Schema,
  DefaultResponse,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/catalogs/products',
    describeRoute({
      summary: 'List products',
      description: 'Lists products.',
      operationId: 'products.list',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that lists products with details.',
          content: { 'application/json': { schema: resolver(ProductCollectionSchema) } },
        },
        '400': {
          description:
            'Bad Request. Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': { schema: resolver(z.intersection(Error400Schema, _400Schema)) },
          },
        },
        '401': {
          description:
            'Authentication failed due to missing authorization header, or invalid authentication credentials.',
          content: {
            'application/json': { schema: resolver(z.intersection(Error401Schema, _401Schema)) },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': { schema: resolver(z.intersection(Error403Schema, _403Schema)) },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(Error500Schema) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/subscriptions'] }],
      tags: ['products'],
    }),
    validator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(20),
          )
          .default(10)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        total_required: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/catalogs/products',
    describeRoute({
      summary: 'Create product',
      description: 'Creates a product.',
      operationId: 'products.create',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows product details.',
          content: { 'application/json': { schema: resolver(ProductSchema) } },
        },
        '201': {
          description:
            'A successful request returns the HTTP `201 Created` status code and a JSON response body that shows product details.',
          content: { 'application/json': { schema: resolver(ProductSchema) } },
        },
        '400': {
          description:
            'Bad Request. Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': {
              schema: resolver(z.intersection(Error400Schema, ProductsCreate400Schema)),
            },
          },
        },
        '401': {
          description:
            'Authentication failed due to missing authorization header, or invalid authentication credentials.',
          content: {
            'application/json': { schema: resolver(z.intersection(Error401Schema, _401Schema)) },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': { schema: resolver(z.intersection(Error403Schema, _403Schema)) },
          },
        },
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': { schema: resolver(z.intersection(Error422Schema, _422Schema)) },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(Error500Schema) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/subscriptions'] }],
      tags: ['products'],
    }),
    validator(
      'header',
      z.object({
        prefer: z.string().default('return=minimal').exactOptional(),
        'paypal-request-id': z.string().exactOptional(),
      }),
    ),
    validator('json', ProductRequestPOSTSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/catalogs/products/:product_id',
    describeRoute({
      summary: 'Show product details',
      description: 'Shows details for a product, by ID.',
      operationId: 'products.get',
      responses: {
        '200': {
          description:
            'A successful request returns the HTTP `200 OK` status code and a JSON response body that shows product details.',
          content: { 'application/json': { schema: resolver(ProductSchema) } },
        },
        '401': {
          description:
            'Authentication failed due to missing authorization header, or invalid authentication credentials.',
          content: {
            'application/json': { schema: resolver(z.intersection(Error401Schema, _401Schema)) },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': { schema: resolver(z.intersection(Error403Schema, _403Schema)) },
          },
        },
        '404': {
          description: 'The specified resource does not exist.',
          content: {
            'application/json': { schema: resolver(z.intersection(Error404Schema, _404Schema)) },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(Error500Schema) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/subscriptions'] }],
      tags: ['products'],
    }),
    validator('param', z.object({ product_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/catalogs/products/:product_id',
    describeRoute({
      summary: 'Update product',
      description:
        'Updates a product, by ID. You can patch these attributes and objects:<table><thead><tr><th>Attribute or object</th><th>Operations</th></tr></thead><tbody><tr><td><code>description</code></td><td>add, replace, remove</td></tr><tr><td><code>category</code></td><td>add, replace, remove</td></tr><tr><td><code>image_url</code></td><td>add, replace, remove</td></tr><tr><td><code>home_url</code></td><td>add, replace, remove</td></tr></tbody></table>',
      operationId: 'products.patch',
      responses: {
        '204': {
          description:
            'A successful request returns the HTTP `204 No Content` status code with no JSON response body.',
        },
        '400': {
          description:
            'Bad Request. Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': {
              schema: resolver(z.intersection(Error400Schema, ProductsPatch400Schema)),
            },
          },
        },
        '401': {
          description:
            'Authentication failed due to missing authorization header, or invalid authentication credentials.',
          content: {
            'application/json': { schema: resolver(z.intersection(Error401Schema, _401Schema)) },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': { schema: resolver(z.intersection(Error403Schema, _403Schema)) },
          },
        },
        '404': {
          description: 'The specified resource does not exist.',
          content: {
            'application/json': { schema: resolver(z.intersection(Error404Schema, _404Schema)) },
          },
        },
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(z.intersection(Error422Schema, ProductsPatch422Schema)),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(Error500Schema) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/subscriptions'] }],
      tags: ['products'],
    }),
    validator('param', z.object({ product_id: z.string() })),
    validator('json', PatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
