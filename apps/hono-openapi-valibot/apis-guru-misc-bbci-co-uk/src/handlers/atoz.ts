import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { IblSchema } from '../components'

export const atozHandler = new Hono().get(
  '/atoz/:letter/programmes',
  describeRoute({
    description: 'Get the Programmes whose title begins with the given initial character.',
    operationId: 'Get_Programmes AtoZ search_',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(IblSchema) } },
        description: 'Default response',
      },
    },
    security: [],
    summary: 'Programmes by initial title character',
    tags: ['A to Z'],
  }),
  validator('param', v.object({ letter: v.pipe(v.string(), v.regex(/[a-z](0-9)/)) })),
  validator(
    'query',
    v.object({
      rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
      page: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      initial_child_count: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(4),
          ),
          '4',
        ),
        v.metadata({ default: 4 }),
      ),
      sort: v.literal('title'),
      sort_direction: v.picklist(['asc', 'desc']),
      availability: v.optional(v.picklist(['all', 'available']), 'available'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
