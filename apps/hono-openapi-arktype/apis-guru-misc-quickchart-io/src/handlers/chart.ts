import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const chartHandler = new Hono()
  .get(
    '/chart',
    describeRoute({
      description: 'Generate a chart based on the provided parameters.',
      responses: {
        '200': {
          content: {
            'image/jpeg': { schema: resolver(type('File')) },
            'image/png': { schema: resolver(type('File')) },
            'image/svg+xml': { schema: resolver(type('File')) },
            'image/webp': { schema: resolver(type('File')) },
          },
          description: 'A generated chart image.',
        },
      },
      summary: 'Generate a chart (GET)',
    }),
    validator(
      'query',
      type({
        'chart?': 'string',
        'width?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'height?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': 'string',
        'backgroundColor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chart',
    describeRoute({
      description: 'Generate a chart based on the provided configuration in the request body.',
      responses: {
        '200': {
          content: {
            'image/jpeg': { schema: resolver(type('File')) },
            'image/png': { schema: resolver(type('File')) },
            'image/svg+xml': { schema: resolver(type('File')) },
            'image/webp': { schema: resolver(type('File')) },
          },
          description: 'A generated chart image.',
        },
      },
      summary: 'Generate a chart (POST)',
    }),
    validator(
      'json',
      type({
        'backgroundColor?': type('string').describe('The background color of the chart.'),
        'chart?': type({}).describe('The chart configuration in JSON format.'),
        'format?': type('string').describe(
          "The output format of the chart, e.g., 'png', 'jpg', 'svg', or 'webp'.",
        ),
        'height?': type('number.integer').describe('The height of the chart in pixels.'),
        'width?': type('number.integer').describe('The width of the chart in pixels.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
