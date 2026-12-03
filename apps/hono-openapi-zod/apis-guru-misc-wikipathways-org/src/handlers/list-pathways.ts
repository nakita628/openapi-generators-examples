import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const listPathwaysHandler = new Hono().get(
  '/listPathways',
  describeRoute({
    description: 'listPathways',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Pathway list', 'All functions'],
  }),
  validator(
    'query',
    z.object({
      organism: z.string().exactOptional(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
