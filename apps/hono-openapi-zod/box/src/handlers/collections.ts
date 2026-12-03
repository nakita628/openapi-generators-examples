import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClientErrorSchema,
  CollectionSchema,
  CollectionsSchema,
  ItemsOffsetPaginatedSchema,
} from '../components'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    describeRoute({
      operationId: 'get_collections',
      summary: 'List all collections',
      description:
        'Retrieves all collections for a given user.\n\nCurrently, only the `favorites` collection\nis supported.',
      responses: {
        '200': {
          description: 'Returns all collections for the given user.',
          content: { 'application/json': { schema: resolver(CollectionsSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Collections'],
    }),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id/items',
    describeRoute({
      operationId: 'get_collections_id_items',
      summary: 'List collection items',
      description: 'Retrieves the files and/or folders contained within\nthis collection.',
      responses: {
        '200': {
          description: 'Returns an array of items in the collection.',
          content: { 'application/json': { schema: resolver(ItemsOffsetPaginatedSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Collections'],
    }),
    validator('param', z.object({ collection_id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection_id',
    describeRoute({
      operationId: 'get_collections_id',
      summary: 'Get collection by ID',
      description: 'Retrieves a collection by its ID.',
      responses: {
        '200': {
          description: 'Returns an array of items in the collection.',
          content: { 'application/json': { schema: resolver(CollectionSchema) } },
        },
        default: {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['Collections'],
    }),
    validator('param', z.object({ collection_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
