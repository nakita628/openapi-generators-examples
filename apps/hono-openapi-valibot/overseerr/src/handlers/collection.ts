import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      collectionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [537982] }),
      ),
    }),
  ),
  validator(
    'query',
    v.partial(v.object({ language: v.pipe(v.string(), v.metadata({ examples: ['en'] })) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
