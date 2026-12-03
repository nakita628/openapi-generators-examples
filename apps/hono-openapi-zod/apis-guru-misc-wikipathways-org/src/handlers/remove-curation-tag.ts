import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const removeCurationTagHandler = new Hono().get(
  '/removeCurationTag',
  describeRoute({
    description: 'removeCurationTagRemove a curation tag from a pathway.',
    responses: { '200': { description: 'everything ok' } },
    tags: ['All functions', 'Search'],
  }),
  validator(
    'query',
    z.object({
      pwId: z.string(),
      tagName: z.string(),
      auth: z.string(),
      username: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
