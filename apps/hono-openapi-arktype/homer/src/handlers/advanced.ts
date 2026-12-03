import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  IdResponseSchema,
  GlobalSettingUpsertSchema,
  GlobalSettingListResponseSchema,
  GlobalSettingResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  ServerErrorResponse,
} from '../components'

export const advancedHandler = new Hono()
  .get(
    '/advanced',
    describeRoute({
      tags: ['Settings'],
      summary: 'List global settings',
      operationId: 'advancedList',
      responses: {
        '200': {
          description: 'List of global settings',
          content: { 'application/json': { schema: resolver(GlobalSettingListResponseSchema) } },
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
        'filter[category]?': 'string',
        'filter[param]?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/advanced',
    describeRoute({
      tags: ['Settings'],
      summary: 'Create global setting (admin)',
      operationId: 'advancedCreate',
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
    validator('json', GlobalSettingUpsertSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/advanced/:guid',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get global setting by GUID',
      operationId: 'advancedGet',
      responses: {
        '200': {
          description: 'Global setting',
          content: { 'application/json': { schema: resolver(GlobalSettingResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', type({ guid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/advanced/:guid',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update global setting (admin)',
      operationId: 'advancedUpdate',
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
    validator('param', type({ guid: 'string' })),
    validator('json', GlobalSettingUpsertSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/advanced/:guid',
    describeRoute({
      tags: ['Settings'],
      summary: 'Delete global setting (admin)',
      operationId: 'advancedDelete',
      responses: {
        '204': { description: 'Deleted' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', type({ guid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
