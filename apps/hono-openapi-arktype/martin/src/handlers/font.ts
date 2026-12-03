import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
    type({
      fontstack: 'string',
      start: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      end: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
