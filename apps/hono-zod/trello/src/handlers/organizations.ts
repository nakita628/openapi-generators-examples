import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BoardFieldsSchema, TrelloIDSchema, OrganizationFieldsSchema } from '../components'

export const organizationsHandler = new Hono()
  .post(
    '/organizations',
    sValidator(
      'query',
      z.object({
        displayName: z.string(),
        desc: z.string().exactOptional(),
        name: z.string().min(3).exactOptional(),
        website: z.url().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organizations/:id', sValidator('param', z.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/organizations/:id',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        displayName: z.string().exactOptional(),
        desc: z.string().exactOptional(),
        website: z.string().exactOptional(),
        'prefs/associatedDomain': z.string().exactOptional(),
        'prefs/externalMembersDisabled': z.stringbool().exactOptional(),
        'prefs/googleAppsVersion': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'prefs/boardVisibilityRestrict/org': z.string().exactOptional(),
        'prefs/boardVisibilityRestrict/private': z.string().exactOptional(),
        'prefs/boardVisibilityRestrict/public': z.string().exactOptional(),
        'prefs/orgInviteRestrict': z.string().exactOptional(),
        'prefs/permissionLevel': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/organizations/:id', sValidator('param', z.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/organizations/:id/:field',
    sValidator('param', z.object({ id: TrelloIDSchema, field: OrganizationFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/actions',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/boards',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        filter: z
          .enum(['all', 'open', 'closed', 'members', 'organization', 'public'])
          .default('all')
          .exactOptional(),
        fields: BoardFieldsSchema.default('all').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/exports',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:id/exports',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ attachments: z.stringbool().default(true).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/members',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:id/members',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        email: z.email(),
        fullName: z.string().min(1),
        type: z.enum(['admin', 'normal']).default('normal').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/memberships',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        filter: z
          .enum(['all', 'active', 'admin', 'deactivated', 'me', 'normal'])
          .default('all')
          .exactOptional(),
        member: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/memberships/:idMembership',
    sValidator('param', z.object({ id: TrelloIDSchema, idMembership: TrelloIDSchema })),
    sValidator('query', z.object({ member: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/pluginData',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/tags',
    sValidator('param', z.object({ id: z.union([z.string(), TrelloIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:id/tags',
    sValidator('param', z.object({ id: z.union([z.string(), TrelloIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:id/members/:idMember',
    sValidator(
      'param',
      z.object({ id: TrelloIDSchema, idMember: z.union([z.string(), TrelloIDSchema]) }),
    ),
    sValidator('query', z.object({ type: z.enum(['admin', 'normal']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/members/:idMember',
    sValidator(
      'param',
      z.object({
        id: z.union([TrelloIDSchema, z.string().meta({ description: 'Name of the organization' })]),
        idMember: TrelloIDSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:id/members/:idMember/deactivated',
    sValidator(
      'param',
      z.object({ id: TrelloIDSchema, idMember: z.union([TrelloIDSchema, z.string()]) }),
    ),
    sValidator('query', z.object({ value: z.stringbool() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:id/logo',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ file: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/logo',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/members/:idMember/all',
    sValidator('param', z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/prefs/associatedDomain',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/prefs/orgInviteRestrict',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:id/tags/:idTag',
    sValidator('param', z.object({ id: z.string(), idTag: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:id/newBillableGuests/:idBoard',
    sValidator('param', z.object({ id: TrelloIDSchema, idBoard: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
