import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { SubmissionSchema, ErrorResponse } from '../components'

export const submissionsHandler = new Hono()
  .get(
    '/submissions/:submission_id',
    describeRoute({
      operationId: 'listFormSubmission',
      summary: 'Get a form submission',
      tags: ['submission'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.array(SubmissionSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ submission_id: z.string() })),
    validator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/submissions/:submission_id',
    describeRoute({
      operationId: 'deleteSubmission',
      summary: 'Delete a form submission',
      tags: ['submission'],
      responses: { '204': { description: 'Deleted' }, default: ErrorResponse },
    }),
    validator('param', z.object({ submission_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
