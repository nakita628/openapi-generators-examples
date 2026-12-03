import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const getColoredPathwayHandler = new Hono().get(
  '/getColoredPathway',
  describeRoute({
    description: 'getColoredPathwayGet a colored image version of the pathway.',
    responses: { '200': { description: 'everything ok' } },
    tags: ['All functions', 'Download'],
  }),
  validator(
    'query',
    z.object({
      pwId: z.string(),
      revision: z.string(),
      graphId: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.any()),
      ),
      color: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.any()),
      ),
      fileType: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
