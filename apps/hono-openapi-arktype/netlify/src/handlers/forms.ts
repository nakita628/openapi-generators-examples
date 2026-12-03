import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SubmissionSchema, ErrorResponse } from '../components'

export const formsHandler = new Hono().get(
  '/forms/:form_id/submissions',
  describeRoute({
    operationId: 'listFormSubmissions',
    summary: "List a form's submissions",
    tags: ['submission'],
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(type(SubmissionSchema).array()) } },
      },
      default: ErrorResponse,
    },
  }),
  validator('param', type({ form_id: 'string' })),
  validator(
    'query',
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
