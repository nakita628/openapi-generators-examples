import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProductCollectionSchema)) },
          },
        },
        '400': {
          description:
            'Bad Request. Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error400Schema, _400Schema]))),
            },
          },
        },
        '401': {
          description:
            'Authentication failed due to missing authorization header, or invalid authentication credentials.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error401Schema, _401Schema]))),
            },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/subscriptions'] }],
      tags: ['products'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 20,
                () => 'must be <= 20',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100000,
                () => 'must be <= 100000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          total_required: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProductSchema)) } },
        },
        '201': {
          description:
            'A successful request returns the HTTP `201 Created` status code and a JSON response body that shows product details.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProductSchema)) } },
        },
        '400': {
          description:
            'Bad Request. Request is not well-formed, syntactically incorrect, or violates schema.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error400Schema, ProductsCreate400Schema])),
              ),
            },
          },
        },
        '401': {
          description:
            'Authentication failed due to missing authorization header, or invalid authentication credentials.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error401Schema, _401Schema]))),
            },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error422Schema, _422Schema]))),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/subscriptions'] }],
      tags: ['products'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          prefer: Type.Optional(Type.String({ default: 'return=minimal' })),
          'paypal-request-id': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProductRequestPOSTSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProductSchema)) } },
        },
        '401': {
          description:
            'Authentication failed due to missing authorization header, or invalid authentication credentials.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error401Schema, _401Schema]))),
            },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'The specified resource does not exist.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error404Schema, _404Schema]))),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/subscriptions'] }],
      tags: ['products'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ product_id: Type.String() }))),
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
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error400Schema, ProductsPatch400Schema])),
              ),
            },
          },
        },
        '401': {
          description:
            'Authentication failed due to missing authorization header, or invalid authentication credentials.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error401Schema, _401Schema]))),
            },
          },
        },
        '403': {
          description: 'Authorization failed due to insufficient permissions.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error403Schema, _403Schema]))),
            },
          },
        },
        '404': {
          description: 'The specified resource does not exist.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Intersect([Error404Schema, _404Schema]))),
            },
          },
        },
        '422': {
          description:
            'The requested action could not be performed, semantically incorrect, or failed business validation.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([Error422Schema, ProductsPatch422Schema])),
              ),
            },
          },
        },
        '500': {
          description: 'An internal server error has occurred.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Error500Schema)) } },
        },
        default: DefaultResponse,
      },
      security: [{ Oauth2: ['https://uri.paypal.com/services/subscriptions'] }],
      tags: ['products'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ product_id: Type.String() }))),
    validator('json', toStandardSchemaV1(PatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
