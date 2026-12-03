import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const findInteractionsHandler = new Hono().get(
  '/findInteractions',
  describeRoute({
    description: 'findInteractionsFind interactions defined in WikiPathways pathways.',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Search', 'All functions'],
  }),
  validator(
    'query',
    z.object({
      query: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
