import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  SessionSchema,
  CreateSessionDTOSchema,
  UpdateSessionDTOSchema,
  SessionPaginatedResponseSchema,
} from '../components'

export const sessionHandler = new Hono()
  .get(
    '/session',
    describeRoute({
      operationId: 'SessionController_findAllPaginated',
      summary: 'List Sessions',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(SessionPaginatedResponseSchema) } },
        },
      },
      tags: ['Sessions'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
        ),
        'assistantId?': 'string',
        'assistantIdAny?': 'string',
        'squadId?': 'string',
        'workflowId?': 'string',
        'numberE164CheckEnabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'extension?': type('string').narrow(
          (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
        ),
        'assistantOverrides?': 'unknown',
        'squadOverrides?': 'unknown',
        'number?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        'sipUri?': 'string',
        'email?': type('string').narrow(
          (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
        ),
        'externalId?': type('string').narrow(
          (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
        ),
        'customerNumberAny?': 'string',
        'idAny?': 'string',
        'phoneNumberId?': 'string',
        'phoneNumberIdAny?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'sortOrder?': "'ASC' | 'DESC'",
        'sortBy?': "'createdAt' | 'duration' | 'cost'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 1000'),
        'createdAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtGe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAtLe?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/session',
    describeRoute({
      operationId: 'SessionController_create',
      summary: 'Create Session',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(SessionSchema) } },
        },
      },
      tags: ['Sessions'],
      security: [{ bearer: [] }],
    }),
    validator('json', CreateSessionDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/session/:id',
    describeRoute({
      operationId: 'SessionController_findOne',
      summary: 'Get Session',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(SessionSchema) } },
        },
      },
      tags: ['Sessions'],
      security: [{ bearer: [] }],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/session/:id',
    describeRoute({
      operationId: 'SessionController_remove',
      summary: 'Delete Session',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(SessionSchema) } },
        },
      },
      tags: ['Sessions'],
      security: [{ bearer: [] }],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/session/:id',
    describeRoute({
      operationId: 'SessionController_update',
      summary: 'Update Session',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(SessionSchema) } },
        },
      },
      tags: ['Sessions'],
      security: [{ bearer: [] }],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', UpdateSessionDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
