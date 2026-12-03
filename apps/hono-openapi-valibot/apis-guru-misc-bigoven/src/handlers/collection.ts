import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          rpp: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pg: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          test: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          sessionForLogging: v.string(),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
