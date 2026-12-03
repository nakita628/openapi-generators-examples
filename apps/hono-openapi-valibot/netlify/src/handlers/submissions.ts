import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(SubmissionSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', v.object({ submission_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          query: v.string(),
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
  .delete(
    '/submissions/:submission_id',
    describeRoute({
      operationId: 'deleteSubmission',
      summary: 'Delete a form submission',
      tags: ['submission'],
      responses: { '204': { description: 'Deleted' }, default: ErrorResponse },
    }),
    validator('param', v.object({ submission_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
