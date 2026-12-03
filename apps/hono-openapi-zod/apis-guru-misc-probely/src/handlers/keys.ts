import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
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
    validator('param', z.object({ id: IdSchema })),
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
    validator('param', z.object({ id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
