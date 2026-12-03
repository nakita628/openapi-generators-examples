import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const getUserByOrcidHandler = new Hono().get(
  '/getUserByOrcid',
  describeRoute({
    description: 'getUserByOrcid',
    responses: { '200': { description: 'everything ok' } },
    tags: ['User management', 'All functions'],
  }),
  validator(
    'query',
    z.object({
      orcid: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
