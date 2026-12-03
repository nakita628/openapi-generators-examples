import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const createPathwayHandler = new Hono().post(
  '/createPathway',
  describeRoute({
    description:
      'createPathwayCreate a new pathway on the wiki with the given GPML code.<br>Note: To create/modify pathways via the web service, you need to have an account with web service write permissions. Please contact us to request write access for the web service.',
    responses: { '200': { description: 'everything ok' } },
    tags: ['All functions', 'Write (create/update/delete)'],
  }),
  validator(
    'query',
    z.object({
      gpml: z.string(),
      auth: z.string(),
      username: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
