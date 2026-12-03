import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const chartHandler = new Hono()
  .get(
    '/chart',
    sValidator(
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
    sValidator(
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
