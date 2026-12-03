import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const getXrefListHandler = new Hono().get(
  '/getXrefList',
  describeRoute({
    description: 'getXrefList',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Download', 'All functions'],
  }),
  validator(
    'query',
    z.object({
      pwId: z.string(),
      code: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
