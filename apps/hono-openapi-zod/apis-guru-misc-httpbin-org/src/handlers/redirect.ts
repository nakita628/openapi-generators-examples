import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const redirectHandler = new Hono().get(
  '/redirect/:n',
  describeRoute({
    responses: { '302': { description: 'A redirection.' } },
    summary: '302 Redirects n times.',
    tags: ['Redirects'],
  }),
  validator(
    'param',
    z.object({
      n: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
