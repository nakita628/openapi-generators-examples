import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { MagazinesQueryOrderbySchema, SearchQuerySortSchema, MagazinesSchema } from '../components'

export const magazinesHandler = new Hono().get(
  '/magazines',
  describeRoute({
    tags: ['magazines'],
    operationId: 'getMagazines',
    responses: {
      '200': {
        description: 'Returns magazines collection',
        content: { 'application/json': { schema: resolver(MagazinesSchema) } },
      },
      '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
    },
  }),
  validator(
    'query',
    v.partial(
      v.object({
        page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        q: v.string(),
        order_by: MagazinesQueryOrderbySchema,
        sort: SearchQuerySortSchema,
        letter: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
