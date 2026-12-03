import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': 'string',
        'search?': 'string',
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
    validator('param', type({ id: IdSchema })),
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
    validator('param', type({ id: IdSchema })),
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
    validator('param', type({ id: IdSchema })),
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
    validator('param', type({ id: IdSchema })),
    validator('json', LabelSchema),
    (c) => { throw new Error('Not implemented') },
  )
