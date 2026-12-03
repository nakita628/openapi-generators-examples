import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ target: IdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_channels: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Whether to include channels'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/servers/:target',
    sValidator('param', v.object({ target: IdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          leave_silently: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Whether to not send a leave message'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/servers/:target',
    sValidator('param', v.object({ target: IdSchema })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    sValidator('json', DataEditServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/servers/:target/ack', sValidator('param', v.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/servers/:server/channels',
    sValidator('param', v.object({ server: IdSchema })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    sValidator('json', DataCreateServerChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target/members',
    sValidator('param', v.object({ target: IdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          exclude_offline: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Whether to exclude offline users'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:server_id/members/:member_id',
    sValidator('param', v.object({ server_id: IdSchema, member_id: IdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          roles: v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/servers/:server_id/members/:member_id',
    sValidator('param', v.object({ server_id: IdSchema, member_id: IdSchema })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/servers/:server_id/members/:member_id',
    sValidator('param', v.object({ server_id: IdSchema, member_id: IdSchema })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    sValidator('json', DataMemberEditSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target/members_experimental_query',
    sValidator('param', v.object({ target: IdSchema })),
    sValidator(
      'query',
      v.object({
        query: v.pipe(v.string(), v.description('String to search for')),
        experimental_api: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Discourage use of this API'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/servers/:server/bans/:target',
    sValidator('param', v.object({ server: IdSchema, target: IdSchema })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    sValidator('json', DataBanCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/servers/:server/bans/:target',
    sValidator('param', v.object({ server: IdSchema, target: IdSchema })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/servers/:target/bans', sValidator('param', v.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .get('/servers/:target/invites', sValidator('param', v.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/servers/:target/roles',
    sValidator('param', v.object({ target: IdSchema })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    sValidator('json', DataCreateRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target/roles/:role_id',
    sValidator('param', v.object({ target: IdSchema, role_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/servers/:target/roles/:role_id',
    sValidator('param', v.object({ target: IdSchema, role_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/servers/:target/roles/:role_id',
    sValidator('param', v.object({ target: IdSchema, role_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    sValidator('json', DataEditRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/servers/:target/permissions/:role_id',
    sValidator('param', v.object({ target: IdSchema, role_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    sValidator('json', DataSetServerRolePermissionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/servers/:target/permissions/default',
    sValidator('param', v.object({ target: IdSchema })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    sValidator('json', DataPermissionsValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/servers/:target/emojis', sValidator('param', v.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/servers/:target/roles/ranks',
    sValidator('param', v.object({ target: IdSchema })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    sValidator('json', DataEditRoleRanksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target/audit_logs',
    sValidator('param', v.object({ target: IdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          user: v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(26))),
            v.description('Filter by who ran the action'),
          ),
          target: v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(26))),
            v.description('Filter by who the action is targetting'),
          ),
          type: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ),
            ),
            v.description('Filter by the action type'),
          ),
          before: v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(26))),
            v.description('Entries before a certain entry id'),
          ),
          after: v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(26))),
            v.description('Entries after a certain entry id'),
          ),
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(100n),
                ),
              ),
            ),
            v.description('Maximum number of entries to fetch'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/servers/:server/discover', sValidator('param', v.object({ server: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put('/servers/:server/discover', sValidator('param', v.object({ server: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/servers/:server/discover',
    sValidator('param', v.object({ server: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
