import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  IdResponseSchema,
  HepScriptUpsertSchema,
  HepScriptListResponseSchema,
  HepScriptResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  ServerErrorResponse,
} from '../components'

export const scriptsHandler = new Hono()
  .get(
    '/scripts',
    describeRoute({
      tags: ['Settings'],
      summary: 'List HEP scripts',
      operationId: 'scriptsList',
      responses: {
        '200': {
          description: 'List of HEP scripts',
          content: { 'application/json': { schema: resolver(HepScriptListResponseSchema) } },
        },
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
          'filter[profile]': v.string(),
          'filter[type]': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scripts',
    describeRoute({
      tags: ['Settings'],
      summary: 'Create HEP script (admin)',
      operationId: 'scriptsCreate',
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
    validator('json', HepScriptUpsertSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/:scriptId',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get HEP script by ID',
      operationId: 'scriptsGet',
      responses: {
        '200': {
          description: 'HEP script',
          content: { 'application/json': { schema: resolver(HepScriptResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', v.object({ scriptId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scripts/:scriptId',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update HEP script (admin)',
      operationId: 'scriptsUpdate',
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
    validator('param', v.object({ scriptId: v.string() })),
    validator('json', HepScriptUpsertSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scripts/:scriptId',
    describeRoute({
      tags: ['Settings'],
      summary: 'Delete HEP script (admin)',
      operationId: 'scriptsDelete',
      responses: {
        '204': { description: 'Deleted' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', v.object({ scriptId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
