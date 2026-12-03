import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ target: IdSchema })),
    sValidator(
      'query',
      z.object({
        include_channels: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Whether to include channels' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/servers/:target',
    sValidator('param', z.object({ target: IdSchema })),
    sValidator(
      'query',
      z.object({
        leave_silently: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Whether to not send a leave message' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/servers/:target',
    sValidator('param', z.object({ target: IdSchema })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    sValidator('json', DataEditServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/servers/:target/ack', sValidator('param', z.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/servers/:server/channels',
    sValidator('param', z.object({ server: IdSchema })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    sValidator('json', DataCreateServerChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target/members',
    sValidator('param', z.object({ target: IdSchema })),
    sValidator(
      'query',
      z.object({
        exclude_offline: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Whether to exclude offline users' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:server_id/members/:member_id',
    sValidator('param', z.object({ server_id: IdSchema, member_id: IdSchema })),
    sValidator(
      'query',
      z.object({
        roles: z
          .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/servers/:server_id/members/:member_id',
    sValidator('param', z.object({ server_id: IdSchema, member_id: IdSchema })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/servers/:server_id/members/:member_id',
    sValidator('param', z.object({ server_id: IdSchema, member_id: IdSchema })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    sValidator('json', DataMemberEditSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target/members_experimental_query',
    sValidator('param', z.object({ target: IdSchema })),
    sValidator(
      'query',
      z.object({
        query: z.string().meta({ description: 'String to search for' }),
        experimental_api: z.stringbool().meta({ description: 'Discourage use of this API' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/servers/:server/bans/:target',
    sValidator('param', z.object({ server: IdSchema, target: IdSchema })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    sValidator('json', DataBanCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/servers/:server/bans/:target',
    sValidator('param', z.object({ server: IdSchema, target: IdSchema })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/servers/:target/bans', sValidator('param', z.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .get('/servers/:target/invites', sValidator('param', z.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/servers/:target/roles',
    sValidator('param', z.object({ target: IdSchema })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    sValidator('json', DataCreateRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target/roles/:role_id',
    sValidator('param', z.object({ target: IdSchema, role_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/servers/:target/roles/:role_id',
    sValidator('param', z.object({ target: IdSchema, role_id: z.string() })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/servers/:target/roles/:role_id',
    sValidator('param', z.object({ target: IdSchema, role_id: z.string() })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    sValidator('json', DataEditRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/servers/:target/permissions/:role_id',
    sValidator('param', z.object({ target: IdSchema, role_id: z.string() })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    sValidator('json', DataSetServerRolePermissionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/servers/:target/permissions/default',
    sValidator('param', z.object({ target: IdSchema })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    sValidator('json', DataPermissionsValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/servers/:target/emojis', sValidator('param', z.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/servers/:target/roles/ranks',
    sValidator('param', z.object({ target: IdSchema })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    sValidator('json', DataEditRoleRanksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target/audit_logs',
    sValidator('param', z.object({ target: IdSchema })),
    sValidator(
      'query',
      z.object({
        user: z
          .string()
          .length(26)
          .nullable()
          .meta({ description: 'Filter by who ran the action' })
          .exactOptional(),
        target: z
          .string()
          .length(26)
          .nullable()
          .meta({ description: 'Filter by who the action is targetting' })
          .exactOptional(),
        type: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'Filter by the action type' }),
          )
          .exactOptional(),
        before: z
          .string()
          .length(26)
          .nullable()
          .meta({ description: 'Entries before a certain entry id' })
          .exactOptional(),
        after: z
          .string()
          .length(26)
          .nullable()
          .meta({ description: 'Entries after a certain entry id' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n).max(100n))
              .nullable()
              .meta({ description: 'Maximum number of entries to fetch' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/servers/:server/discover', sValidator('param', z.object({ server: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put('/servers/:server/discover', sValidator('param', z.object({ server: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/servers/:server/discover',
    sValidator('param', z.object({ server: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
