import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BigOvenModelAPI2CollectionInfoSchema,
  BigOvenModelAPI2RecipeSearchResultSchema,
} from '../components'

export const collectionHandler = new Hono()
  .get(
    '/collection/:id',
    describeRoute({
      deprecated: false,
      operationId: 'Collection_GetCollection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BigOvenModelAPI2RecipeSearchResultSchema) },
            'application/xml': { schema: resolver(BigOvenModelAPI2RecipeSearchResultSchema) },
            'text/json': { schema: resolver(BigOvenModelAPI2RecipeSearchResultSchema) },
            'text/xml': { schema: resolver(BigOvenModelAPI2RecipeSearchResultSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a recipe collection. A recipe collection is a curated set of recipes.',
      tags: ['Collection'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        rpp: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pg: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        test: z.stringbool().exactOptional(),
        sessionForLogging: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collection/:id/meta',
    describeRoute({
      deprecated: false,
      operationId: 'Collection_GetCollectionMeta',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BigOvenModelAPI2CollectionInfoSchema) },
            'application/xml': { schema: resolver(BigOvenModelAPI2CollectionInfoSchema) },
            'text/json': { schema: resolver(BigOvenModelAPI2CollectionInfoSchema) },
            'text/xml': { schema: resolver(BigOvenModelAPI2CollectionInfoSchema) },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets a recipe collection metadata. A recipe collection is a curated set of recipes.',
      tags: ['Collection'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
