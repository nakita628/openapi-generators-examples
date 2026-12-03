import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const linksHandler = new Hono().get(
  '/links/:n/:offset',
  describeRoute({
    responses: { '200': { description: 'HTML links.' } },
    summary: 'Generate a page containing n links to other pages which do the same.',
    tags: ['Dynamic data'],
  }),
  validator(
    'param',
    z.object({
      n: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      offset: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
