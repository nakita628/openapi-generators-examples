import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(v.array(SubmissionSchema)) } },
      },
      default: ErrorResponse,
    },
  }),
  validator('param', v.object({ form_id: v.string() })),
  validator(
    'query',
    v.partial(
      v.object({
        page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        per_page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
