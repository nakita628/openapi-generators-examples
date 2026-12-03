import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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

export const ipaliasesHandler = new Hono()
  .get(
    '/ipaliases',
    describeRoute({
      tags: ['Aliases'],
      summary: 'List IP aliases',
      operationId: 'ipaliasesList',
      responses: {
        '200': {
          description: 'List of IP aliases',
          content: { 'application/json': { schema: resolver(AliasListResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'filter[alias]?': 'string',
        'filter[ip]?': 'string',
        'filter[capture_id]?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ipaliases',
    describeRoute({
      tags: ['Aliases'],
      summary: 'Create IP alias (admin)',
      operationId: 'ipaliasesCreate',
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
    '/ipaliases/:aliasId',
    describeRoute({
      tags: ['Aliases'],
      summary: 'Update IP alias (admin)',
      operationId: 'ipaliasesUpdate',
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
    validator('param', type({ aliasId: 'string' })),
    validator('json', AliasStructSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipaliases/:aliasId',
    describeRoute({
      tags: ['Aliases'],
      summary: 'Delete IP alias (admin)',
      operationId: 'ipaliasesDelete',
      responses: {
        '204': { description: 'Deleted' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', type({ aliasId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
