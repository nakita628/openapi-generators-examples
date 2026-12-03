import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const chartHandler = new Hono()
  .get(
    '/chart',
    describeRoute({
      description: 'Generate a chart based on the provided parameters.',
      responses: {
        '200': {
          content: {
            'image/jpeg': { schema: resolver(v.file()) },
            'image/png': { schema: resolver(v.file()) },
            'image/svg+xml': { schema: resolver(v.file()) },
            'image/webp': { schema: resolver(v.file()) },
          },
          description: 'A generated chart image.',
        },
      },
      summary: 'Generate a chart (GET)',
    }),
    validator(
      'query',
      v.partial(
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
            'image/jpeg': { schema: resolver(v.file()) },
            'image/png': { schema: resolver(v.file()) },
            'image/svg+xml': { schema: resolver(v.file()) },
            'image/webp': { schema: resolver(v.file()) },
          },
          description: 'A generated chart image.',
        },
      },
      summary: 'Generate a chart (POST)',
    }),
    validator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
