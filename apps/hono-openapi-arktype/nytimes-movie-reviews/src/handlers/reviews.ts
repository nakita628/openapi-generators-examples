import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { MovieSchema } from '../components'

export const reviewsHandler = new Hono()
  .get(
    '/reviews/search.json',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'copyright?': 'string',
                  'num_results?': 'number.integer',
                  'results?': type(MovieSchema).array(),
                  'status?': 'string',
                }),
              ),
            },
          },
          description: 'An array of Movies',
        },
      },
    }),
    validator(
      'query',
      type({
        'query?': 'string',
        'critics-pick?': "'Y' | 'N'",
        'reviewer?': 'string',
        'publication-date?': 'string',
        'opening-date?': 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reviews/:resource-type.json',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'copyright?': 'string',
                  'num_results?': 'number.integer',
                  'results?': type(MovieSchema).array(),
                  'status?': 'string',
                }),
              ),
            },
          },
          description: 'An array of Movies',
        },
      },
    }),
    validator('param', type({ 'resource-type': "'all' | 'picks'" })),
    validator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order?': "'by-title' | 'by-publication-date' | 'by-opening-date'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
