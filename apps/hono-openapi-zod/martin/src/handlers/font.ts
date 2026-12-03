import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const fontHandler = new Hono().get(
  '/font/:fontstack/:start-:end',
  describeRoute({
    operationId: 'get_font',
    responses: {
      '200': { content: { 'application/x-protobuf': {} }, description: 'Glyph PBF range' },
      '400': { description: 'Invalid glyph range' },
      '404': { description: 'No matching font' },
    },
    tags: ['crate::srv'],
  }),
  validator(
    'param',
    z.object({
      fontstack: z.string(),
      start: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      ),
      end: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
