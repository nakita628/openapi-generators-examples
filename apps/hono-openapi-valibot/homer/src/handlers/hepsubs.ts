import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  IdResponseSchema,
  HepsubSchemaSchema,
  HepsubResponseSchema,
  HepsubListResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  ServerErrorResponse,
} from '../components'

export const hepsubsHandler = new Hono()
  .get(
    '/hepsubs',
    describeRoute({
      tags: ['Hepsub'],
      summary: 'List HEP subscriptions',
      operationId: 'hepsubsList',
      responses: {
        '200': {
          description: 'HEP subscriptions',
          content: { 'application/json': { schema: resolver(HepsubListResponseSchema) } },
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
          'filter[profile]': v.string(),
          'filter[hepid]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'filter[hep_alias]': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hepsubs',
    describeRoute({
      tags: ['Hepsub'],
      summary: 'Create HEP subscription (admin)',
      operationId: 'hepsubsCreate',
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
    validator('json', HepsubSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hepsubs/:hepsubId',
    describeRoute({
      tags: ['Hepsub'],
      summary: 'HEP subscription by ID',
      operationId: 'hepsubsGet',
      responses: {
        '200': {
          description: 'HEP subscription',
          content: { 'application/json': { schema: resolver(HepsubResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', v.object({ hepsubId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/hepsubs/:hepsubId',
    describeRoute({
      tags: ['Hepsub'],
      summary: 'Update HEP subscription (admin)',
      operationId: 'hepsubsUpdate',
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
    validator('param', v.object({ hepsubId: v.string() })),
    validator('json', HepsubSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/hepsubs/:hepsubId',
    describeRoute({
      tags: ['Hepsub'],
      summary: 'Delete HEP subscription (admin)',
      operationId: 'hepsubsDelete',
      responses: {
        '204': { description: 'Deleted' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', v.object({ hepsubId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
