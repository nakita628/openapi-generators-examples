import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': 'string',
        'sort?': 'string',
        'filter[profile]?': 'string',
        'filter[hepid]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter[hep_alias]?': 'string',
      }),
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
    validator('param', type({ hepsubId: 'string' })),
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
    validator('param', type({ hepsubId: 'string' })),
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
    validator('param', type({ hepsubId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
