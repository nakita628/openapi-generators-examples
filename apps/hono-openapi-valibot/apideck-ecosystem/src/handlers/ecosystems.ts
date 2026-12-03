import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ ecosystem_id: v.string() })),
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
    validator('param', v.object({ ecosystem_id: v.string() })),
    validator(
      'query',
      v.object({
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
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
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
    validator('param', v.object({ ecosystem_id: v.string(), id: v.string() })),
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
    validator('param', v.object({ ecosystem_id: v.string(), id: v.string() })),
    validator(
      'query',
      v.object({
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
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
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
    validator('param', v.object({ ecosystem_id: v.string() })),
    validator(
      'query',
      v.object({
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
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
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
    validator('param', v.object({ ecosystem_id: v.string(), id: v.string() })),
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
    validator('param', v.object({ ecosystem_id: v.string(), id: v.string() })),
    validator(
      'query',
      v.object({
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
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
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
    validator('param', v.object({ ecosystem_id: v.string() })),
    validator(
      'query',
      v.object({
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
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        external_id: v.optional(v.string()),
      }),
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
    validator('param', v.object({ ecosystem_id: v.string(), id: v.string() })),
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
    validator('param', v.object({ ecosystem_id: v.string() })),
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
    validator('param', v.object({ ecosystem_id: v.string(), id: v.string() })),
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
    validator('param', v.object({ ecosystem_id: v.string(), id: v.string() })),
    validator(
      'query',
      v.object({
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
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
