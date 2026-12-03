import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                'response?': type({
                  'docs?': type(DocSchema).array(),
                  'meta?': type({
                    'hits?': 'number.integer',
                    'offset?': 'number.integer',
                    'time?': 'number.integer',
                  }),
                }),
              }),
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
    type({
      year: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1851 & number.integer <= 2030',
        ),
      month: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 12',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
