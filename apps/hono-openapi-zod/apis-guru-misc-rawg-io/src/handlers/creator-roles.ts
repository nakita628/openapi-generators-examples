import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                count: z.int(),
                next: z.url().nullable().exactOptional(),
                previous: z.url().nullable().exactOptional(),
                results: z.array(PositionSchema),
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
