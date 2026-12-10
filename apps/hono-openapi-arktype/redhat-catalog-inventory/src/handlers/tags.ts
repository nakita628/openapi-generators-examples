import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { TagsCollectionSchema } from '../components'

export const tagsHandler = new Hono().get(
  '/tags',
  describeRoute({
    tags: ['Tags'],
    summary: 'List Tags',
    operationId: 'listTags',
    description: 'Returns an array of Tag objects',
    responses: {
      '200': {
        description: 'Tags collection',
        content: { 'application/json': { schema: resolver(TagsCollectionSchema) } },
      },
    },
  }),
  validator(
    'query',
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': type({}),
      'sort_by?': type({}),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
