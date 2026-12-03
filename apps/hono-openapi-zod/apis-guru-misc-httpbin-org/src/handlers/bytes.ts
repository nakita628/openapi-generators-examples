import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const bytesHandler = new Hono().get(
  '/bytes/:n',
  describeRoute({
    responses: { '200': { description: 'Bytes.' } },
    summary: 'Returns n random bytes generated with given seed',
    tags: ['Dynamic data'],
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
