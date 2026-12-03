import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  APIKeySchema,
  IdSchema,
  APIKeyResponse,
  APIKeyListResponse,
  ForbiddenErrorResponse,
  NoContentResponse,
  UnauthorizedErrorResponse,
} from '../components'

export const keysHandler = new Hono()
  .get(
    '/keys/',
    describeRoute({
      responses: {
        '200': APIKeyListResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'List API keys allowed to operate on account',
      tags: ['API Keys'],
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
    '/keys/',
    describeRoute({
      responses: {
        '201': APIKeyResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'Create account API key',
      tags: ['API Keys'],
    }),
    validator('json', APIKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:id/',
    describeRoute({
      responses: {
        '200': APIKeyResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'Retrieve account API key',
      tags: ['API Keys'],
    }),
    validator('param', type({ id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/keys/:id/',
    describeRoute({
      responses: {
        '204': NoContentResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
      },
      summary: 'Delete account API key',
      tags: ['API Keys'],
    }),
    validator('param', type({ id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
