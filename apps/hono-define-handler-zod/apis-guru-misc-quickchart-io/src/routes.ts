import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getChartHandler = defineHandler({
  query: z.object({
    chart: z.string().exactOptional(),
    width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.string().exactOptional(),
    backgroundColor: z.string().exactOptional(),
  }),
})

export const postChartHandler = defineHandler({
  json: z.object({
    backgroundColor: z
      .string()
      .meta({ description: 'The background color of the chart.' })
      .exactOptional(),
    chart: z
      .object({})
      .meta({ description: 'The chart configuration in JSON format.' })
      .exactOptional(),
    format: z
      .string()
      .meta({
        description: "The output format of the chart, e.g., 'png', 'jpg', 'svg', or 'webp'.",
      })
      .exactOptional(),
    height: z.int().meta({ description: 'The height of the chart in pixels.' }).exactOptional(),
    width: z.int().meta({ description: 'The width of the chart in pixels.' }).exactOptional(),
  }),
})

export const getQrHandler = defineHandler({
  query: z.object({
    text: z.string().exactOptional(),
    width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    format: z.string().exactOptional(),
    margin: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const postQrHandler = defineHandler({
  json: z.object({
    format: z
      .string()
      .meta({ description: "The output format of the QR code, e.g., 'png' or 'svg'." })
      .exactOptional(),
    height: z.int().meta({ description: 'The height of the QR code in pixels.' }).exactOptional(),
    margin: z
      .int()
      .meta({ description: 'The margin around the QR code in pixels.' })
      .exactOptional(),
    text: z
      .string()
      .meta({ description: 'The text to be encoded in the QR code.' })
      .exactOptional(),
    width: z.int().meta({ description: 'The width of the QR code in pixels.' }).exactOptional(),
  }),
})
