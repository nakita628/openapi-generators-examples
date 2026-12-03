import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        content: { 'application/json': { schema: resolver(z.array(SubmissionSchema)) } },
      },
      default: ErrorResponse,
    },
  }),
  validator('param', z.object({ form_id: z.string() })),
  validator(
    'query',
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
