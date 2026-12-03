import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const findPathwaysByXrefHandler = new Hono().get(
  '/findPathwaysByXref',
  describeRoute({
    description: 'findPathwaysByXref',
    responses: { '200': { description: 'everything ok' } },
    tags: ['All functions', 'Search'],
  }),
  validator(
    'query',
    z.object({
      ids: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.any()),
      ),
      codes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.any()),
        )
        .exactOptional(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
