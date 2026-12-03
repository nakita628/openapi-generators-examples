import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const chartHandler = new Hono()
  .get(
    '/chart',
    sValidator(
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
    sValidator(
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
