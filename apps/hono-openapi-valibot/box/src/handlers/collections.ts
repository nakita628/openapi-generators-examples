import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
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
    validator('param', v.object({ collection_id: v.string() })),
    validator(
      'query',
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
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
    validator('param', v.object({ collection_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
