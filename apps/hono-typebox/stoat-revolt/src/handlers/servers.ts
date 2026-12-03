import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
  .post('/servers/create', tbValidator('json', DataCreateServerSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/servers/:target',
    tbValidator('param', Type.Object({ target: IdSchema })),
    tbValidator(
      'query',
      Type.Object({
        include_channels: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/servers/:target',
    tbValidator('param', Type.Object({ target: IdSchema })),
    tbValidator(
      'query',
      Type.Object({
        leave_silently: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/servers/:target',
    tbValidator('param', Type.Object({ target: IdSchema })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    tbValidator('json', DataEditServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/servers/:target/ack', tbValidator('param', Type.Object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/servers/:server/channels',
    tbValidator('param', Type.Object({ server: IdSchema })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    tbValidator('json', DataCreateServerChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target/members',
    tbValidator('param', Type.Object({ target: IdSchema })),
    tbValidator(
      'query',
      Type.Object({
        exclude_offline: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:server_id/members/:member_id',
    tbValidator('param', Type.Object({ server_id: IdSchema, member_id: IdSchema })),
    tbValidator(
      'query',
      Type.Object({
        roles: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/servers/:server_id/members/:member_id',
    tbValidator('param', Type.Object({ server_id: IdSchema, member_id: IdSchema })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/servers/:server_id/members/:member_id',
    tbValidator('param', Type.Object({ server_id: IdSchema, member_id: IdSchema })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    tbValidator('json', DataMemberEditSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target/members_experimental_query',
    tbValidator('param', Type.Object({ target: IdSchema })),
    tbValidator(
      'query',
      Type.Object({
        query: Type.String({ description: 'String to search for' }),
        experimental_api: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/servers/:server/bans/:target',
    tbValidator('param', Type.Object({ server: IdSchema, target: IdSchema })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    tbValidator('json', DataBanCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/servers/:server/bans/:target',
    tbValidator('param', Type.Object({ server: IdSchema, target: IdSchema })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/servers/:target/bans', tbValidator('param', Type.Object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/servers/:target/invites',
    tbValidator('param', Type.Object({ target: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/:target/roles',
    tbValidator('param', Type.Object({ target: IdSchema })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    tbValidator('json', DataCreateRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target/roles/:role_id',
    tbValidator('param', Type.Object({ target: IdSchema, role_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/servers/:target/roles/:role_id',
    tbValidator('param', Type.Object({ target: IdSchema, role_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/servers/:target/roles/:role_id',
    tbValidator('param', Type.Object({ target: IdSchema, role_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    tbValidator('json', DataEditRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/servers/:target/permissions/:role_id',
    tbValidator('param', Type.Object({ target: IdSchema, role_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    tbValidator('json', DataSetServerRolePermissionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/servers/:target/permissions/default',
    tbValidator('param', Type.Object({ target: IdSchema })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    tbValidator('json', DataPermissionsValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target/emojis',
    tbValidator('param', Type.Object({ target: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/servers/:target/roles/ranks',
    tbValidator('param', Type.Object({ target: IdSchema })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    tbValidator('json', DataEditRoleRanksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target/audit_logs',
    tbValidator('param', Type.Object({ target: IdSchema })),
    tbValidator(
      'query',
      Type.Object({
        user: Type.Optional(
          Type.Union([
            Type.String({
              minLength: 26,
              maxLength: 26,
              description: 'Filter by who ran the action',
            }),
            Type.Null(),
          ]),
        ),
        target: Type.Optional(
          Type.Union([
            Type.String({
              minLength: 26,
              maxLength: 26,
              description: 'Filter by who the action is targetting',
            }),
            Type.Null(),
          ]),
        ),
        type: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), { description: 'Filter by the action type' }),
            Type.Null(),
          ]),
        ),
        before: Type.Optional(
          Type.Union([
            Type.String({
              minLength: 26,
              maxLength: 26,
              description: 'Entries before a certain entry id',
            }),
            Type.Null(),
          ]),
        ),
        after: Type.Optional(
          Type.Union([
            Type.String({
              minLength: 26,
              maxLength: 26,
              description: 'Entries after a certain entry id',
            }),
            Type.Null(),
          ]),
        ),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:server/discover',
    tbValidator('param', Type.Object({ server: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/servers/:server/discover',
    tbValidator('param', Type.Object({ server: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/servers/:server/discover',
    tbValidator('param', Type.Object({ server: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
