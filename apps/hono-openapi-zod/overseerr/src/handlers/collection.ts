import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      collectionId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [537982] }),
    }),
  ),
  validator(
    'query',
    z.object({
      language: z
        .string()
        .meta({ examples: ['en'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
