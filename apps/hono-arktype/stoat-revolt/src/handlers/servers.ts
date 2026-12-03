import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  IdSchema,
  DataCreateServerSchema,
  DataEditServerSchema,
  DataCreateServerChannelSchema,
  DataMemberEditSchema,
  DataBanCreateSchema,
  DataCreateRoleSchema,
  DataEditRoleSchema,
  DataSetServerRolePermissionSchema,
  DataPermissionsValueSchema,
  DataEditRoleRanksSchema,
} from '../components'

export const serversHandler = new Hono()
  .post('/servers/create', sValidator('json', DataCreateServerSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/servers/:target',
    sValidator('param', type({ target: IdSchema })),
    sValidator(
      'query',
      type({
        'include_channels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether to include channels'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/servers/:target',
    sValidator('param', type({ target: IdSchema })),
    sValidator(
      'query',
      type({
        'leave_silently?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether to not send a leave message'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/servers/:target',
    sValidator('param', type({ target: IdSchema })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    sValidator('json', DataEditServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/servers/:target/ack', sValidator('param', type({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/servers/:server/channels',
    sValidator('param', type({ server: IdSchema })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    sValidator('json', DataCreateServerChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target/members',
    sValidator('param', type({ target: IdSchema })),
    sValidator(
      'query',
      type({
        'exclude_offline?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether to exclude offline users'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:server_id/members/:member_id',
    sValidator('param', type({ server_id: IdSchema, member_id: IdSchema })),
    sValidator(
      'query',
      type({
        'roles?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/servers/:server_id/members/:member_id',
    sValidator('param', type({ server_id: IdSchema, member_id: IdSchema })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/servers/:server_id/members/:member_id',
    sValidator('param', type({ server_id: IdSchema, member_id: IdSchema })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    sValidator('json', DataMemberEditSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target/members_experimental_query',
    sValidator('param', type({ target: IdSchema })),
    sValidator(
      'query',
      type({
        query: type('string').describe('String to search for'),
        experimental_api: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Discourage use of this API'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/servers/:server/bans/:target',
    sValidator('param', type({ server: IdSchema, target: IdSchema })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    sValidator('json', DataBanCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/servers/:server/bans/:target',
    sValidator('param', type({ server: IdSchema, target: IdSchema })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/servers/:target/bans', sValidator('param', type({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .get('/servers/:target/invites', sValidator('param', type({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/servers/:target/roles',
    sValidator('param', type({ target: IdSchema })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    sValidator('json', DataCreateRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target/roles/:role_id',
    sValidator('param', type({ target: IdSchema, role_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/servers/:target/roles/:role_id',
    sValidator('param', type({ target: IdSchema, role_id: 'string' })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/servers/:target/roles/:role_id',
    sValidator('param', type({ target: IdSchema, role_id: 'string' })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    sValidator('json', DataEditRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/servers/:target/permissions/:role_id',
    sValidator('param', type({ target: IdSchema, role_id: 'string' })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    sValidator('json', DataSetServerRolePermissionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/servers/:target/permissions/default',
    sValidator('param', type({ target: IdSchema })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    sValidator('json', DataPermissionsValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/servers/:target/emojis', sValidator('param', type({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/servers/:target/roles/ranks',
    sValidator('param', type({ target: IdSchema })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    sValidator('json', DataEditRoleRanksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target/audit_logs',
    sValidator('param', type({ target: IdSchema })),
    sValidator(
      'query',
      type({
        'user?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
          ),
        )
          .or('null')
          .describe('Filter by who ran the action'),
        'target?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
          ),
        )
          .or('null')
          .describe('Filter by who the action is targetting'),
        'type?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('Filter by the action type'),
        ),
        'before?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
          ),
        )
          .or('null')
          .describe('Entries before a certain entry id'),
        'after?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
          ),
        )
          .or('null')
          .describe('Entries after a certain entry id'),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
              .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
          )
            .or('null')
            .describe('Maximum number of entries to fetch'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/servers/:server/discover', sValidator('param', type({ server: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put('/servers/:server/discover', sValidator('param', type({ server: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/servers/:server/discover', sValidator('param', type({ server: IdSchema })), (c) => { throw new Error('Not implemented') })
