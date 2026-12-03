import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ProductSchema,
  ResourceIdSchema,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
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

export const productsHandler = new Hono()
  .get(
    '/products',
    describeRoute({
      description: 'Retrieve a list of products.\n',
      operationId: 'GetProductCollection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ProductSchema))) },
          },
          description: 'A list of products was retrieved successfully.',
          headers: {
            'Pagination-Limit': { $ref: '#/components/headers/Pagination-Limit' },
            'Pagination-Offset': { $ref: '#/components/headers/Pagination-Offset' },
            'Pagination-Total': { $ref: '#/components/headers/Pagination-Total' },
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
      summary: 'Retrieve a list of products',
      tags: ['Products'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String()),
          sort: Type.Optional(Type.Array(Type.String())),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          q: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/products',
    describeRoute({
      description: 'Create a Product.\n',
      operationId: 'PostProduct',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProductSchema)) } },
          description: 'Product was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Create a Product',
      tags: ['Products'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    ),
    validator('json', toStandardSchemaV1(ProductSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/:id',
    describeRoute({
      description: 'Retrieve a product with specified identifier string.\n',
      operationId: 'GetProduct',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProductSchema)) } },
          description: 'Product was retrieved successfully.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a product',
      tags: ['Products'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/products/:id',
    describeRoute({
      description: 'Create a product with predefined identifier string.\n',
      operationId: 'PutProduct',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProductSchema)) } },
          description: 'Product was updated.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProductSchema)) } },
          description: 'Product was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Create a product with predefined ID',
      tags: ['Products'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    ),
    validator('json', toStandardSchemaV1(ProductSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/products/:id',
    describeRoute({
      description: 'Delete a product with predefined identifier string.\n',
      operationId: 'DeleteProduct',
      responses: {
        '204': {
          description: 'Product was deleted.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete a product',
      tags: ['Products'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
