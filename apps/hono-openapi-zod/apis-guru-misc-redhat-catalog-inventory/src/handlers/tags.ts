import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      filter: z.object({}).exactOptional(),
      sort_by: z.object({}).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
