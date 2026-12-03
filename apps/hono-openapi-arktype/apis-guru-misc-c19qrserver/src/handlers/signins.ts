import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SigninSchema, KeyFailureResponse, UnauthorizedResponse } from '../components'

export const signinsHandler = new Hono().get(
  '/signins',
  describeRoute({
    description: 'Returns a list of signin objects sorted by signin ID descending.',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(SigninSchema).array()) } },
        description: 'Successful response',
      },
      '401': UnauthorizedResponse,
      '503': KeyFailureResponse,
    },
    summary: 'Get signin info',
    tags: ['Attendees signins'],
  }),
  validator(
    'query',
    type({
      'less_than?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'return_count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
