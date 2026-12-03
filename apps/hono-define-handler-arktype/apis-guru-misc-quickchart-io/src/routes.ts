import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getChartHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postChartHandler = defineHandler({
  json: {
    '~standard': type({
      'backgroundColor?': type('string').describe('The background color of the chart.'),
      'chart?': type({}).describe('The chart configuration in JSON format.'),
      'format?': type('string').describe(
        "The output format of the chart, e.g., 'png', 'jpg', 'svg', or 'webp'.",
      ),
      'height?': type('number.integer').describe('The height of the chart in pixels.'),
      'width?': type('number.integer').describe('The width of the chart in pixels.'),
    })['~standard'],
  },
})

export const getQrHandler = defineHandler({
  query: {
    '~standard': type({
      'text?': 'string',
      'width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'height?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': 'string',
      'margin?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postQrHandler = defineHandler({
  json: {
    '~standard': type({
      'format?': type('string').describe("The output format of the QR code, e.g., 'png' or 'svg'."),
      'height?': type('number.integer').describe('The height of the QR code in pixels.'),
      'margin?': type('number.integer').describe('The margin around the QR code in pixels.'),
      'text?': type('string').describe('The text to be encoded in the QR code.'),
      'width?': type('number.integer').describe('The width of the QR code in pixels.'),
    })['~standard'],
  },
})
