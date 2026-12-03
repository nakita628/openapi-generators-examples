import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ ecosystem_id: z.string() })),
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
    validator('param', z.object({ ecosystem_id: z.string() })),
    validator(
      'query',
      z.object({
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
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
    validator('param', z.object({ ecosystem_id: z.string(), id: z.string() })),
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
    validator('param', z.object({ ecosystem_id: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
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
    validator('param', z.object({ ecosystem_id: z.string() })),
    validator(
      'query',
      z.object({
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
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
    validator('param', z.object({ ecosystem_id: z.string(), id: z.string() })),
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
    validator('param', z.object({ ecosystem_id: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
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
    validator('param', z.object({ ecosystem_id: z.string() })),
    validator(
      'query',
      z.object({
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
        external_id: z.string().exactOptional(),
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
    validator('param', z.object({ ecosystem_id: z.string(), id: z.string() })),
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
    validator('param', z.object({ ecosystem_id: z.string() })),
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
    validator('param', z.object({ ecosystem_id: z.string(), id: z.string() })),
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
    validator('param', z.object({ ecosystem_id: z.string(), id: z.string() })),
    validator(
      'query',
      z.object({
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
