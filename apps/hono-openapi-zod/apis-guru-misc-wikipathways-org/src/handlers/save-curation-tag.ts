import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const saveCurationTagHandler = new Hono().get(
  '/saveCurationTag',
  describeRoute({
    description: 'saveCurationTag',
    responses: { '200': { description: 'everything ok' } },
    tags: ['All functions', 'Write (create/update/delete)', 'Curation tags'],
  }),
  validator(
    'query',
    z.object({
      pwId: z.string(),
      tagName: z.string(),
      text: z.string(),
      revision: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      auth: z.string(),
      username: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
