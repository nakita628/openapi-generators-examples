import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const getPathwayHandler = new Hono().get(
  '/getPathway',
  describeRoute({
    description: 'getPathway',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Pathway information', 'All functions'],
  }),
  validator(
    'query',
    z.object({
      pwId: z.string(),
      revision: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
