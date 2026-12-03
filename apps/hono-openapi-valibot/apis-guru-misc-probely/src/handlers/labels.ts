import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  LabelSchema,
  IdSchema,
  BadRequestErrorResponse,
  LabelResponse,
  LabelListResponse,
  NoContentResponse,
  NotFoundErrorResponse,
  UnauthorizedErrorResponse,
} from '../components'

export const labelsHandler = new Hono()
  .get(
    '/labels/',
    describeRoute({
      responses: { '200': LabelListResponse, '401': UnauthorizedErrorResponse },
      summary: 'List labels',
      tags: ['Labels'],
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
  .post(
    '/labels/',
    describeRoute({
      responses: {
        '201': LabelResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
      },
      summary: 'Create label',
      tags: ['Labels'],
    }),
    validator('json', LabelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/labels/:id/',
    describeRoute({
      responses: {
        '200': LabelResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Retrieve framework',
      tags: ['Labels'],
    }),
    validator('param', v.object({ id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/:id/',
    describeRoute({
      responses: {
        '200': LabelResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Update label',
      tags: ['Labels'],
    }),
    validator('param', v.object({ id: IdSchema })),
    validator('json', LabelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/labels/:id/',
    describeRoute({
      responses: { '204': NoContentResponse, '401': UnauthorizedErrorResponse },
      summary: 'Delete label',
      tags: ['Labels'],
    }),
    validator('param', v.object({ id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/labels/:id/',
    describeRoute({
      responses: {
        '200': LabelResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Partial update',
      tags: ['Labels'],
    }),
    validator('param', v.object({ id: IdSchema })),
    validator('json', LabelSchema),
    (c) => { throw new Error('Not implemented') },
  )
