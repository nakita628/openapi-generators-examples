import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DocSchema } from '../components'

export const yearHandler = new Hono().get(
  '/:year/:month.json',
  describeRoute({
    description:
      'The Archive API provides lists of NYT articles by month going back to 1851.  Simply pass in the year and month you want and it returns a JSON object with all articles for that month.\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  response: v.partial(
                    v.object({
                      docs: v.array(DocSchema),
                      meta: v.partial(
                        v.object({
                          hits: v.pipe(v.number(), v.integer()),
                          offset: v.pipe(v.number(), v.integer()),
                          time: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'The docs requested.',
      },
    },
    summary: 'Archive API',
    tags: ['Archive'],
  }),
  validator(
    'param',
    v.object({
      year: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1851, maximum: 2030 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1851),
            v.maxValue(2030),
          ),
          '2016',
        ),
        v.metadata({ default: 2016 }),
      ),
      month: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 12 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(12),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
