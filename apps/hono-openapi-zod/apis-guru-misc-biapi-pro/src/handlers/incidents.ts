import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const incidentsHandler = new Hono().get(
  '/incidents',
  describeRoute({
    description:
      'By default, provide all incidents. Results are paginated. Some filters can be set via query parameters.<br><br>',
    responses: { '200': { description: 'standard HTTP response' } },
    summary: 'Get incidents logs.',
    tags: ['Timeline'],
  }),
  validator(
    'query',
    z.object({
      state: z.string().exactOptional(),
      id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      weboob_id: z.string().exactOptional(),
      start_date: z.string().exactOptional(),
      end_date: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
