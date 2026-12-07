import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    v.object({
      fontstack: v.string(),
      start: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      end: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
