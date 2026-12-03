import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const getPathwayInfoHandler = new Hono().get(
  '/getPathwayInfo',
  describeRoute({
    description:
      'getPathwayInfoGet some general info about the pathway, such as the name, species, without downloading the GPML.',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Pathway information', 'All functions'],
  }),
  validator(
    'query',
    z.object({
      pwId: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
