import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getChartHandler = defineHandler({
  query: v.partial(
    v.object({
      chart: v.string(),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      format: v.string(),
      backgroundColor: v.string(),
    }),
  ),
})

export const postChartHandler = defineHandler({
  json: v.partial(
    v.object({
      backgroundColor: v.pipe(v.string(), v.description('The background color of the chart.')),
      chart: v.pipe(v.object({}), v.description('The chart configuration in JSON format.')),
      format: v.pipe(
        v.string(),
        v.description("The output format of the chart, e.g., 'png', 'jpg', 'svg', or 'webp'."),
      ),
      height: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The height of the chart in pixels.'),
      ),
      width: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The width of the chart in pixels.'),
      ),
    }),
  ),
})

export const getQrHandler = defineHandler({
  query: v.partial(
    v.object({
      text: v.string(),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      format: v.string(),
      margin: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const postQrHandler = defineHandler({
  json: v.partial(
    v.object({
      format: v.pipe(
        v.string(),
        v.description("The output format of the QR code, e.g., 'png' or 'svg'."),
      ),
      height: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The height of the QR code in pixels.'),
      ),
      margin: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The margin around the QR code in pixels.'),
      ),
      text: v.pipe(v.string(), v.description('The text to be encoded in the QR code.')),
      width: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The width of the QR code in pixels.'),
      ),
    }),
  ),
})
