import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
