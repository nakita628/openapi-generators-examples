import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
      offset: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      filter: v.optional(v.object({})),
      sort_by: v.optional(v.object({})),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
