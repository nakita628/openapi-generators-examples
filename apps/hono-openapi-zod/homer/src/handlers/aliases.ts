import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  IdResponseSchema,
  AliasStructSchema,
  AliasListResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  ServerErrorResponse,
} from '../components'

export const aliasesHandler = new Hono()
  .get(
    '/aliases',
    describeRoute({
      tags: ['Aliases'],
      summary: 'List aliases',
      operationId: 'aliasesList',
      responses: {
        '200': {
          description: 'Aliases',
          content: { 'application/json': { schema: resolver(AliasListResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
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
        'filter[alias]': z.string().exactOptional(),
        'filter[ip]': z.string().exactOptional(),
        'filter[capture_id]': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/aliases',
    describeRoute({
      tags: ['Aliases'],
      summary: 'Create alias (admin)',
      operationId: 'aliasesCreate',
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(IdResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', AliasStructSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/aliases/:aliasId',
    describeRoute({
      tags: ['Aliases'],
      summary: 'Update alias (admin)',
      operationId: 'aliasesUpdate',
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
    validator('param', z.object({ aliasId: z.string() })),
    validator('json', AliasStructSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/aliases/:aliasId',
    describeRoute({
      tags: ['Aliases'],
      summary: 'Delete alias (admin)',
      operationId: 'aliasesDelete',
      responses: {
        '204': { description: 'Deleted' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', z.object({ aliasId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
