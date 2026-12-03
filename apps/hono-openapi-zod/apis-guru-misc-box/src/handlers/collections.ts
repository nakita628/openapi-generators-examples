import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ClientErrorSchema, CollectionsSchema, ItemsSchema } from '../components'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    describeRoute({
      description:
        'Retrieves all collections for a given user.\n\nCurrently, only the `favorites` collection\nis supported.',
      operationId: 'get_collections',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CollectionsSchema) } },
          description: 'Returns all collections for the given user',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List all collections',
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
      description: 'Retrieves the files and/or folders contained within\nthis collection.',
      operationId: 'get_collections_id_items',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ItemsSchema) } },
          description: 'Returns an array of items in the collection.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List collection items',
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
