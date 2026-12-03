import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ecosystem_id: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ecosystem_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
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
      Schema.toStandardSchemaV1(Schema.Struct({ ecosystem_id: Schema.String, id: Schema.String })),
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
      Schema.toStandardSchemaV1(Schema.Struct({ ecosystem_id: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ecosystem_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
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
      Schema.toStandardSchemaV1(Schema.Struct({ ecosystem_id: Schema.String, id: Schema.String })),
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
      Schema.toStandardSchemaV1(Schema.Struct({ ecosystem_id: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ecosystem_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          external_id: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(Schema.Struct({ ecosystem_id: Schema.String, id: Schema.String })),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ecosystem_id: Schema.String }))),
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
      Schema.toStandardSchemaV1(Schema.Struct({ ecosystem_id: Schema.String, id: Schema.String })),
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
      Schema.toStandardSchemaV1(Schema.Struct({ ecosystem_id: Schema.String, id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
