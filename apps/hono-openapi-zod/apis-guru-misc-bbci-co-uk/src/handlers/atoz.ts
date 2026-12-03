import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('param', z.object({ letter: z.string().regex(/[a-z](0-9)/) })),
  validator(
    'query',
    z.object({
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      page: z.coerce.bigint().pipe(z.int64()),
      per_page: z.coerce.bigint().pipe(z.int64()),
      initial_child_count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(4),
        )
        .default(4),
      sort: z.literal('title'),
      sort_direction: z.enum(['asc', 'desc']),
      availability: z.enum(['all', 'available']).default('available'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
