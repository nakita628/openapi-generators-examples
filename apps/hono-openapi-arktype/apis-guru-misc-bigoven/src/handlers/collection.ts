import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'rpp?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pg?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'test?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sessionForLogging?': 'string',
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
