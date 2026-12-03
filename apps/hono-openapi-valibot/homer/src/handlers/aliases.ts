import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          'page[limit]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          'page[cursor]': v.string(),
          sort: v.string(),
          'filter[alias]': v.string(),
          'filter[ip]': v.string(),
          'filter[capture_id]': v.string(),
        }),
      ),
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
    validator('param', v.object({ aliasId: v.string() })),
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
    validator('param', v.object({ aliasId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
