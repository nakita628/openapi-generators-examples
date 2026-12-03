import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const listOrganismsHandler = new Hono().get(
  '/listOrganisms',
  describeRoute({
    description: 'listOrganisms',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Organism list', 'All functions'],
  }),
  validator(
    'query',
    z.object({
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
