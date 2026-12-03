import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BoardFieldsSchema, TrelloIDSchema, OrganizationFieldsSchema } from '../components'

export const organizationsHandler = new Hono()
  .post(
    '/organizations',
    sValidator(
      'query',
      v.object({
        displayName: v.string(),
        desc: v.optional(v.string()),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(3))),
        website: v.optional(v.pipe(v.string(), v.url())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organizations/:id', sValidator('param', v.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/organizations/:id',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          displayName: v.string(),
          desc: v.string(),
          website: v.string(),
          'prefs/associatedDomain': v.string(),
          'prefs/externalMembersDisabled': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'prefs/googleAppsVersion': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          'prefs/boardVisibilityRestrict/org': v.string(),
          'prefs/boardVisibilityRestrict/private': v.string(),
          'prefs/boardVisibilityRestrict/public': v.string(),
          'prefs/orgInviteRestrict': v.string(),
          'prefs/permissionLevel': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/organizations/:id', sValidator('param', v.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/organizations/:id/:field',
    sValidator('param', v.object({ id: TrelloIDSchema, field: OrganizationFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/actions',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/boards',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        filter: v.optional(
          v.picklist(['all', 'open', 'closed', 'members', 'organization', 'public']),
          'all',
        ),
        fields: v.optional(BoardFieldsSchema, 'all'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/exports',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:id/exports',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        attachments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/members',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:id/members',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        email: v.pipe(v.string(), v.email()),
        fullName: v.pipe(v.string(), v.minCodePoints(1)),
        type: v.optional(v.picklist(['admin', 'normal']), 'normal'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/memberships',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        filter: v.optional(
          v.picklist(['all', 'active', 'admin', 'deactivated', 'me', 'normal']),
          'all',
        ),
        member: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/memberships/:idMembership',
    sValidator('param', v.object({ id: TrelloIDSchema, idMembership: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        member: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/pluginData',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/tags',
    sValidator('param', v.object({ id: v.union([v.string(), TrelloIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:id/tags',
    sValidator('param', v.object({ id: v.union([v.string(), TrelloIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:id/members/:idMember',
    sValidator(
      'param',
      v.object({ id: TrelloIDSchema, idMember: v.union([v.string(), TrelloIDSchema]) }),
    ),
    sValidator('query', v.object({ type: v.picklist(['admin', 'normal']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/members/:idMember',
    sValidator(
      'param',
      v.object({
        id: v.union([
          TrelloIDSchema,
          v.pipe(v.string(), v.description('Name of the organization')),
        ]),
        idMember: TrelloIDSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:id/members/:idMember/deactivated',
    sValidator(
      'param',
      v.object({ id: TrelloIDSchema, idMember: v.union([TrelloIDSchema, v.string()]) }),
    ),
    sValidator(
      'query',
      v.object({
        value: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:id/logo',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.partial(v.object({ file: v.file() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/logo',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/members/:idMember/all',
    sValidator('param', v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/prefs/associatedDomain',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/prefs/orgInviteRestrict',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/tags/:idTag',
    sValidator('param', v.object({ id: v.string(), idTag: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/newBillableGuests/:idBoard',
    sValidator('param', v.object({ id: TrelloIDSchema, idBoard: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
