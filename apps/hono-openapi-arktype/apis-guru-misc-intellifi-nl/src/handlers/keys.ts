import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  IdReadOnlySchema,
  KeySchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  _200OkDeleteResponse,
  _200OkPutResponse,
  OkPostResponse,
} from '../components'

export const keysHandler = new Hono()
  .get(
    '/keys',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'getKeys',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(ResponseEnvelopeSchema).and(type({ 'results?': type(KeySchema).array() })),
              ),
            },
          },
          description: 'A JSON object containing a list of keys',
        },
      },
      security: [{ CookieSid: [] }],
      summary: 'Get all keys',
      tags: ['keys'],
    }),
    validator(
      'query',
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': 'string',
        'before?': 'string',
        'before_id?': 'string',
        'from?': 'string',
        'from_id?': 'string',
        'id_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'populate?': 'string',
        'results_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'select?': 'string',
        'sort?': 'string',
        'until?': 'string',
        'until_id?': 'string',
        'timeout_s?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id?': IdReadOnlySchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'secret?': 'string',
        'label?': 'string',
        'is_read_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'addKey',
      responses: { '201': OkPostResponse },
      security: [{ CookieSid: [] }],
      summary: 'Create key',
      tags: ['keys'],
    }),
    validator('json', KeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:id',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'getKeyById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(KeySchema) } },
          description: 'A JSON object containing the key',
        },
      },
      security: [{ CookieSid: [] }],
      summary: 'Get key',
      tags: ['keys'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/keys/:id',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'updateKey',
      responses: { '200': _200OkPutResponse },
      security: [{ CookieSid: [] }],
      summary: 'Update existing key',
      tags: ['keys'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', KeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/keys/:id',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'deleteKey',
      responses: { '200': _200OkDeleteResponse },
      security: [{ CookieSid: [] }],
      summary: 'Delete key',
      tags: ['keys'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
