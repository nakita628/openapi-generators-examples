import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ArticleSchema,
  CollectionSchema,
  CollectionCompleteSchema,
  CollectionSearchSchema,
  CollectionVersionsSchema,
} from '../components'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    describeRoute({
      description: 'Returns a list of public collections',
      operationId: 'collections_list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(CollectionSchema)) } },
          description: 'OK. An array of collections',
          headers: {
            'X-Cursor': {
              description:
                'Unique hash used for bypassing the item retrieval limit of 9,000 entities.',
              schema: { type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '422': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      security: [],
      summary: 'Public Collections',
      tags: ['collections'],
    }),
    validator(
      'query',
      z.object({
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
        order: z
          .enum(['published_date', 'modified_date', 'views', 'shares', 'cites'])
          .default('published_date')
          .exactOptional(),
        order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        institution: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        published_since: z.string().exactOptional(),
        modified_since: z.string().exactOptional(),
        group: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        resource_doi: z.string().exactOptional(),
        doi: z.string().exactOptional(),
        handle: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-cursor': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/search',
    describeRoute({
      description: 'Returns a list of public collections',
      operationId: 'collections_search',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(CollectionSchema)) } },
          description: 'OK. An array of collections',
          headers: {
            'X-Cursor': {
              description:
                'Unique hash used for bypassing the item retrieval limit of 9,000 entities.',
              schema: { type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '422': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      security: [],
      summary: 'Public Collections Search',
      tags: ['collections'],
    }),
    validator('header', z.object({ 'x-cursor': z.uuid().exactOptional() })),
    validator('json', CollectionSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id',
    describeRoute({
      description: 'View a collection',
      operationId: 'collection_details',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CollectionCompleteSchema) } },
          description: 'OK. Collection representation',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [],
      summary: 'Collection details',
      tags: ['collections'],
    }),
    validator('param', z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/articles',
    describeRoute({
      description: 'Returns a list of public collection articles',
      operationId: 'collection_articles',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ArticleSchema)) } },
          description: 'OK. An array of articles belonging to the collection',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
        '422': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      security: [],
      summary: 'Public Collection Articles',
      tags: ['collections'],
    }),
    validator('param', z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    validator(
      'query',
      z.object({
        page: z.coerce.bigint().pipe(z.int64().min(1n).max(5000n)).exactOptional(),
        page_size: z.coerce
          .bigint()
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n).max(5000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/versions',
    describeRoute({
      description: 'Returns a list of public collection Versions',
      operationId: 'collection_versions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(CollectionVersionsSchema)) } },
          description: 'OK. An array of versions',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [],
      summary: 'Collection Versions list',
      tags: ['collections'],
    }),
    validator('param', z.object({ collection_id: z.coerce.bigint().pipe(z.int64().min(1n)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/versions/:version_id',
    describeRoute({
      description: 'View details for a certain version of a collection',
      operationId: 'collection_version_details',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CollectionCompleteSchema) } },
          description: 'OK. Collection for that version',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [],
      summary: 'Collection Version details',
      tags: ['collections'],
    }),
    validator(
      'param',
      z.object({
        collection_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        version_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
