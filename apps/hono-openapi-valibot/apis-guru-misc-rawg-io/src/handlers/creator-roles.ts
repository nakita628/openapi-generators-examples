import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PositionSchema } from '../components'

export const creatorRolesHandler = new Hono().get(
  '/creator-roles',
  describeRoute({
    description: '',
    operationId: 'creator-roles_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.object({
                count: v.pipe(v.number(), v.integer()),
                next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                results: v.array(PositionSchema),
              }),
            ),
          },
        },
        description: '',
      },
    },
    summary: 'Get a list of creator positions (jobs).',
    tags: ['creator-roles'],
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
        page_size: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
