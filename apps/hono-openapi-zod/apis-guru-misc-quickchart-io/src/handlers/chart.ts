import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const chartHandler = new Hono()
  .get(
    '/chart',
    describeRoute({
      description: 'Generate a chart based on the provided parameters.',
      responses: {
        '200': {
          content: {
            'image/jpeg': { schema: resolver(z.file()) },
            'image/png': { schema: resolver(z.file()) },
            'image/svg+xml': { schema: resolver(z.file()) },
            'image/webp': { schema: resolver(z.file()) },
          },
          description: 'A generated chart image.',
        },
      },
      summary: 'Generate a chart (GET)',
    }),
    validator(
      'query',
      z.object({
        chart: z.string().exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        format: z.string().exactOptional(),
        backgroundColor: z.string().exactOptional(),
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
            'image/jpeg': { schema: resolver(z.file()) },
            'image/png': { schema: resolver(z.file()) },
            'image/svg+xml': { schema: resolver(z.file()) },
            'image/webp': { schema: resolver(z.file()) },
          },
          description: 'A generated chart image.',
        },
      },
      summary: 'Generate a chart (POST)',
    }),
    validator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
