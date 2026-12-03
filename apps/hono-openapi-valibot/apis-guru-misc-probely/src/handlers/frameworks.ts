import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  IdSchema,
  FrameworkResponse,
  FrameworkListResponse,
  NotFoundErrorResponse,
  UnauthorizedErrorResponse,
} from '../components'

export const frameworksHandler = new Hono()
  .get(
    '/frameworks/',
    describeRoute({
      responses: { '200': FrameworkListResponse, '401': UnauthorizedErrorResponse },
      summary: 'List frameworks',
      tags: ['Frameworks'],
    }),
    validator(
      'query',
      v.object({
        page: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        length: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        ordering: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-changed'] }))),
        search: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/frameworks/:id/',
    describeRoute({
      responses: {
        '200': FrameworkResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Retrieve framework',
      tags: ['Frameworks'],
    }),
    validator('param', v.object({ id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
