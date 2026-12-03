import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BoardFieldsSchema,
  TrelloIDSchema,
  MemberFieldsSchema,
  OrganizationFieldsSchema,
} from '../components'

export const enterprisesHandler = new Hono()
  .get(
    '/enterprises/:id',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        members: z.string().default('none').exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials, username')
          .exactOptional(),
        member_filter: z.string().default('none').exactOptional(),
        member_sort: z.string().exactOptional(),
        member_sortBy: z.string().default('none').exactOptional(),
        member_sortOrder: z.string().default('id').exactOptional(),
        member_startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        member_count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        organizations: z.string().default('none').exactOptional(),
        organization_fields: z.string().default('none').exactOptional(),
        organization_paid_accounts: z.stringbool().default(false).exactOptional(),
        organization_memberships: z.string().default('none').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/auditlog',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/admins',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({ fields: z.string().default('fullName, userName').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/signupUrl',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        authenticate: z.stringbool().default(false).exactOptional(),
        confirmationAccepted: z.stringbool().default(false).exactOptional(),
        returnUrl: z.url().nullable().default(null).exactOptional(),
        tosAccepted: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/members/query',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        licensed: z.stringbool().default(false).exactOptional(),
        deactivated: z.stringbool().default(false).exactOptional(),
        collaborator: z.stringbool().default(false).exactOptional(),
        managed: z.stringbool().exactOptional(),
        admin: z.stringbool().default(false).exactOptional(),
        activeSince: z.string().default('none').exactOptional(),
        inactiveSince: z.string().default('none').exactOptional(),
        search: z.string().default('none').exactOptional(),
        cursor: z.string().default('none').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/members',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('avatarHash, fullName, initials, username').exactOptional(),
        filter: z.string().nullable().exactOptional(),
        sort: z.string().exactOptional(),
        sortBy: z.string().exactOptional(),
        sortOrder: z
          .enum(['ascending', 'descending', 'asc', 'desc'])
          .nullable()
          .default(null)
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(9999),
          )
          .exactOptional(),
        count: z.string().default('none').exactOptional(),
        organization_fields: z.string().default('displayName').exactOptional(),
        board_fields: z.string().default('name').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/members/:idMember',
    sValidator('param', z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('avatarHash, fullName, initials, username').exactOptional(),
        organization_fields: z.string().default('displayName').exactOptional(),
        board_fields: z.string().default('name').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/transferrable/organization/:idOrganization',
    sValidator('param', z.object({ id: TrelloIDSchema, idOrganization: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/transferrable/bulk/:idOrganizations',
    sValidator(
      'param',
      z.object({
        id: TrelloIDSchema,
        idOrganizations: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.union([
              z.object({
                id: TrelloIDSchema.exactOptional(),
                name: z.string().exactOptional(),
                displayName: z
                  .string()
                  .meta({ examples: ['Organization Name'] })
                  .exactOptional(),
                dateLastActivity: z.iso
                  .date()
                  .meta({ examples: ['2018-10-17T19:10:14.808Z'] })
                  .exactOptional(),
                prefs: z
                  .object({
                    boardVisibilityRestrict: z.object({}).exactOptional(),
                    boardDeleteRestrict: z.object({}).exactOptional(),
                    attachmentRestrictions: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.enum(['computer', 'trello', 'google-drive', 'box', 'onedrive', 'link']),
                        ),
                      )
                      .exactOptional(),
                    permissionLevel: z
                      .enum(['org', 'private', 'public', 'enterprise', 'domain'])
                      .meta({ examples: ['private'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                idEnterprise: TrelloIDSchema.exactOptional(),
                offering: z
                  .string()
                  .meta({ examples: ['trello.enterprise'] })
                  .exactOptional(),
                url: z
                  .url()
                  .meta({ examples: ['https://trello.com/w/<name>'] })
                  .exactOptional(),
                idBoards: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(TrelloIDSchema),
                  )
                  .exactOptional(),
                memberships: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(TrelloIDSchema),
                  )
                  .exactOptional(),
                premiumFeatures: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
              }),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprises/$:id/enterpriseJoinRequest/bulk',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        idOrganizations: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.union([
              z.object({
                id: TrelloIDSchema.exactOptional(),
                name: z.string().exactOptional(),
                displayName: z
                  .string()
                  .meta({ examples: ['Organization Name'] })
                  .exactOptional(),
                dateLastActivity: z.iso
                  .date()
                  .meta({ examples: ['2018-10-17T19:10:14.808Z'] })
                  .exactOptional(),
                prefs: z
                  .object({
                    boardVisibilityRestrict: z.object({}).exactOptional(),
                    boardDeleteRestrict: z.object({}).exactOptional(),
                    attachmentRestrictions: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.enum(['computer', 'trello', 'google-drive', 'box', 'onedrive', 'link']),
                        ),
                      )
                      .exactOptional(),
                    permissionLevel: z
                      .enum(['org', 'private', 'public', 'enterprise', 'domain'])
                      .meta({ examples: ['private'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                idEnterprise: TrelloIDSchema.exactOptional(),
                offering: z
                  .string()
                  .meta({ examples: ['trello.enterprise'] })
                  .exactOptional(),
                url: z
                  .url()
                  .meta({ examples: ['https://trello.com/w/<name>'] })
                  .exactOptional(),
                idBoards: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(TrelloIDSchema),
                  )
                  .exactOptional(),
                memberships: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(TrelloIDSchema),
                  )
                  .exactOptional(),
                premiumFeatures: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
              }),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/claimableOrganizations',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
        activeSince: z.string().exactOptional(),
        inactiveSince: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/pendingOrganizations',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        activeSince: z.string().exactOptional(),
        inactiveSince: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enterprises/:id/tokens',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ expiration: z.string().default('none').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/organizations',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        fields: OrganizationFieldsSchema.default('all').exactOptional(),
        filter: z.string().default('all').exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(9999),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(100),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprises/:id/organizations',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ idOrganization: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprises/:id/members/:idMember/licensed',
    sValidator('param', z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    sValidator('query', z.object({ value: z.stringbool() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprises/:id/members/:idMember/deactivated',
    sValidator('param', z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        value: z.stringbool(),
        fields: MemberFieldsSchema.default(
          'avatarHash, fullName, initials, username',
        ).exactOptional(),
        organization_fields: OrganizationFieldsSchema.default('displayName').exactOptional(),
        board_fields: BoardFieldsSchema.default('name').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprises/:id/admins/:idMember',
    sValidator('param', z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enterprises/:id/admins/:idMember',
    sValidator('param', z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enterprises/:id/organizations/:idOrg',
    sValidator('param', z.object({ id: TrelloIDSchema, idOrg: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/organizations/bulk/:idOrganizations',
    sValidator(
      'param',
      z.object({
        id: TrelloIDSchema,
        idOrganizations: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.union([
              z.object({
                id: TrelloIDSchema.exactOptional(),
                name: z.string().exactOptional(),
                displayName: z
                  .string()
                  .meta({ examples: ['Organization Name'] })
                  .exactOptional(),
                dateLastActivity: z.iso
                  .date()
                  .meta({ examples: ['2018-10-17T19:10:14.808Z'] })
                  .exactOptional(),
                prefs: z
                  .object({
                    boardVisibilityRestrict: z.object({}).exactOptional(),
                    boardDeleteRestrict: z.object({}).exactOptional(),
                    attachmentRestrictions: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.enum(['computer', 'trello', 'google-drive', 'box', 'onedrive', 'link']),
                        ),
                      )
                      .exactOptional(),
                    permissionLevel: z
                      .enum(['org', 'private', 'public', 'enterprise', 'domain'])
                      .meta({ examples: ['private'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                idEnterprise: TrelloIDSchema.exactOptional(),
                offering: z
                  .string()
                  .meta({ examples: ['trello.enterprise'] })
                  .exactOptional(),
                url: z
                  .url()
                  .meta({ examples: ['https://trello.com/w/<name>'] })
                  .exactOptional(),
                idBoards: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(TrelloIDSchema),
                  )
                  .exactOptional(),
                memberships: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(TrelloIDSchema),
                  )
                  .exactOptional(),
                premiumFeatures: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
              }),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
