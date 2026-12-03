import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  IdResponseSchema,
  AuthTokenCreateSchema,
  AuthTokenUpdateSchema,
  AuthTokenCreateResponseSchema,
  AuthTokenResponseSchema,
  AuthTokenListResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  ServerErrorResponse,
} from '../components'

export const authTokensHandler = new Hono()
  .get(
    '/auth-tokens',
    describeRoute({
      tags: ['Tokens'],
      summary: 'List auth tokens (admin)',
      operationId: 'authTokensList',
      responses: {
        '200': {
          description: 'Tokens',
          content: { 'application/json': { schema: resolver(AuthTokenListResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'filter[name]': z.string().exactOptional(),
        'filter[active]': z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth-tokens',
    describeRoute({
      tags: ['Tokens'],
      summary: 'Create auth token (admin)',
      operationId: 'authTokensCreate',
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(AuthTokenCreateResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', AuthTokenCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth-tokens/:tokenId',
    describeRoute({
      tags: ['Tokens'],
      summary: 'Get auth token (admin)',
      operationId: 'authTokensGet',
      responses: {
        '200': {
          description: 'Token',
          content: { 'application/json': { schema: resolver(AuthTokenResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', z.object({ tokenId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth-tokens/:tokenId',
    describeRoute({
      tags: ['Tokens'],
      summary: 'Update auth token (admin)',
      operationId: 'authTokensUpdate',
      responses: {
        '200': {
          description: 'Updated',
          content: { 'application/json': { schema: resolver(IdResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', z.object({ tokenId: z.string() })),
    validator('json', AuthTokenUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth-tokens/:tokenId',
    describeRoute({
      tags: ['Tokens'],
      summary: 'Delete auth token (admin)',
      operationId: 'authTokensDelete',
      responses: {
        '204': { description: 'Deleted' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', z.object({ tokenId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
