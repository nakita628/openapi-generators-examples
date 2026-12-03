import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GetCategoriesResponseResponse,
  GetCategoryResponseResponse,
  GetCollectionResponseResponse,
  GetCollectionsResponseResponse,
  GetEcosystemResponseResponse,
  GetListingResponseResponse,
  GetListingsResponseResponse,
  GetProductResponseResponse,
  GetProductsResponseResponse,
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

export const ecosystemsHandler = new Hono()
  .get(
    '/ecosystems/:ecosystem_id',
    describeRoute({
      description: 'Get ecosystem',
      operationId: 'ecosystemsOne',
      responses: { '200': GetEcosystemResponseResponse },
      summary: 'Get ecosystem',
      tags: ['Ecosystem'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ecosystem_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/categories',
    describeRoute({
      description: 'List categories',
      operationId: 'categoriesAll',
      responses: { '200': GetCategoriesResponseResponse },
      summary: 'List categories',
      tags: ['Category'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ecosystem_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/categories/:id',
    describeRoute({
      description: 'Get category',
      operationId: 'categoriesOne',
      responses: { '200': GetCategoryResponseResponse },
      summary: 'Get category',
      tags: ['Category'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ecosystem_id: Type.String(), id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/categories/:id/listings',
    describeRoute({
      description: 'List category listings',
      operationId: 'categoryListingsAll',
      responses: { '200': GetListingsResponseResponse },
      summary: 'List category listings',
      tags: ['Category'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ecosystem_id: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/collections',
    describeRoute({
      description: 'List collections',
      operationId: 'collectionsAll',
      responses: { '200': GetCollectionsResponseResponse },
      summary: 'List collections',
      tags: ['Collection'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ecosystem_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/collections/:id',
    describeRoute({
      description: 'Get collection',
      operationId: 'collectionsOne',
      responses: { '200': GetCollectionResponseResponse },
      summary: 'Get collection',
      tags: ['Collection'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ecosystem_id: Type.String(), id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/collections/:id/listings',
    describeRoute({
      description: 'List collection listings',
      operationId: 'collectionListingsAll',
      responses: { '200': GetListingsResponseResponse },
      summary: 'List collection listings',
      tags: ['Collection'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ecosystem_id: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/listings',
    describeRoute({
      description: 'List listings',
      operationId: 'listingsAll',
      responses: { '200': GetListingsResponseResponse },
      summary: 'List listings',
      tags: ['Listing'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ecosystem_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          external_id: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/listings/:id',
    describeRoute({
      description: 'Get listing',
      operationId: 'listingsOne',
      responses: { '200': GetListingResponseResponse },
      summary: 'Get listing',
      tags: ['Listing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ecosystem_id: Type.String(), id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/products',
    describeRoute({
      description: 'List products',
      operationId: 'productsAll',
      responses: { '200': GetProductsResponseResponse },
      summary: 'List products',
      tags: ['Product'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ecosystem_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/products/:id',
    describeRoute({
      description: 'Get product',
      operationId: 'productsOne',
      responses: { '200': GetProductResponseResponse },
      summary: 'Get product',
      tags: ['Product'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ecosystem_id: Type.String(), id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/products/:id/listings',
    describeRoute({
      description: 'List product listings',
      operationId: 'productListingsAll',
      responses: { '200': GetListingsResponseResponse },
      summary: 'List product listings',
      tags: ['Product'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ ecosystem_id: Type.String(), id: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
