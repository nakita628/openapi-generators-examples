import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { TagsCollectionSchema } from '../components'

export const tagsHandler = new Hono().get(
  '/tags',
  describeRoute({
    description: 'Returns an array of Tag objects',
    operationId: 'listTags',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(TagsCollectionSchema) } },
        description: 'Tags collection',
      },
    },
    summary: 'List Tags',
    tags: ['Tags'],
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
