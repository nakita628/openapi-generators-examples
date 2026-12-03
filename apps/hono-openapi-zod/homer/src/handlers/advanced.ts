import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'filter[category]': z.string().exactOptional(),
        'filter[param]': z.string().exactOptional(),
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
    validator('param', z.object({ guid: z.string() })),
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
    validator('param', z.object({ guid: z.string() })),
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
    validator('param', z.object({ guid: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
