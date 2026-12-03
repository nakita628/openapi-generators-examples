import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CollectionSchema } from '../components'

export const collectionHandler = new Hono().get(
  '/collection/:collectionId',
  describeRoute({
    summary: 'Get collection details',
    description: 'Returns full collection details in a JSON object.',
    tags: ['collection'],
    responses: {
      '200': {
        description: 'Collection details',
        content: { 'application/json': { schema: resolver(CollectionSchema) } },
      },
    },
  }),
  validator(
    'param',
    type({
      collectionId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  ),
  validator('query', type({ 'language?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
