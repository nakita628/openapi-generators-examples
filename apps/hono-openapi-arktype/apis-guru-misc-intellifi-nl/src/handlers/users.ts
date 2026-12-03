import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  IdReadOnlySchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  UserSchema,
  _200OkDeleteResponse,
  _200OkPutResponse,
  OkPostResponse,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'getUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(ResponseEnvelopeSchema).and(type({ 'results?': type(UserSchema).array() })),
              ),
            },
          },
          description: 'A JSON object containing a list of users',
        },
      },
      security: [{ CookieSid: [] }],
      summary: 'Get all users',
      tags: ['users'],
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
        'email?': 'string',
        'first_name?': 'string',
        'last_name?': 'string',
        'is_admin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_locked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'addUser',
      responses: { '201': OkPostResponse },
      security: [{ CookieSid: [] }],
      summary: 'Create user',
      tags: ['users'],
    }),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'getUserById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserSchema) } },
          description: 'A JSON object containing the user',
        },
      },
      security: [{ CookieSid: [] }],
      summary: 'Get user',
      tags: ['users'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'updateUser',
      responses: { '200': _200OkPutResponse },
      security: [{ CookieSid: [] }],
      summary: 'Update existing user',
      tags: ['users'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id',
    describeRoute({
      description: 'Can only be used by an **administrative** user.',
      operationId: 'deleteUser',
      responses: { '200': _200OkDeleteResponse },
      security: [{ CookieSid: [] }],
      summary: 'Delete user',
      tags: ['users'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
