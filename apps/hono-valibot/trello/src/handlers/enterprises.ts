import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  BoardFieldsSchema,
  TrelloIDSchema,
  MemberFieldsSchema,
  OrganizationFieldsSchema,
} from '../components'

export const enterprisesHandler = new Hono()
  .get(
    '/enterprises/:id',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string(), 'all'),
        members: v.optional(v.string(), 'none'),
        member_fields: v.optional(v.string(), 'avatarHash, fullName, initials, username'),
        member_filter: v.optional(v.string(), 'none'),
        member_sort: v.optional(v.string()),
        member_sortBy: v.optional(v.string(), 'none'),
        member_sortOrder: v.optional(v.string(), 'id'),
        member_startIndex: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        member_count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        organizations: v.optional(v.string(), 'none'),
        organization_fields: v.optional(v.string(), 'none'),
        organization_paid_accounts: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        organization_memberships: v.optional(v.string(), 'none'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/auditlog',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/admins',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.object({ fields: v.optional(v.string(), 'fullName, userName') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/signupUrl',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        authenticate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        confirmationAccepted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        returnUrl: v.optional(v.nullable(v.pipe(v.string(), v.url())), null),
        tosAccepted: v.optional(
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
    '/enterprises/:id/members/query',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        licensed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        deactivated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        collaborator: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        managed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        admin: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        activeSince: v.optional(v.string(), 'none'),
        inactiveSince: v.optional(v.string(), 'none'),
        search: v.optional(v.string(), 'none'),
        cursor: v.optional(v.string(), 'none'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/members',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string(), 'avatarHash, fullName, initials, username'),
        filter: v.optional(v.nullable(v.string())),
        sort: v.optional(v.string()),
        sortBy: v.optional(v.string()),
        sortOrder: v.optional(
          v.nullable(v.picklist(['ascending', 'descending', 'asc', 'desc'])),
          null,
        ),
        startIndex: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(9999),
          ),
        ),
        count: v.optional(v.string(), 'none'),
        organization_fields: v.optional(v.string(), 'displayName'),
        board_fields: v.optional(v.string(), 'name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/members/:idMember',
    sValidator('param', v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string(), 'avatarHash, fullName, initials, username'),
        organization_fields: v.optional(v.string(), 'displayName'),
        board_fields: v.optional(v.string(), 'name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/transferrable/organization/:idOrganization',
    sValidator('param', v.object({ id: TrelloIDSchema, idOrganization: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/transferrable/bulk/:idOrganizations',
    sValidator(
      'param',
      v.object({
        id: TrelloIDSchema,
        idOrganizations: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.partial(
                v.object({
                  id: TrelloIDSchema,
                  name: v.string(),
                  displayName: v.pipe(v.string(), v.metadata({ examples: ['Organization Name'] })),
                  dateLastActivity: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                    v.metadata({ examples: ['2018-10-17T19:10:14.808Z'] }),
                  ),
                  prefs: v.partial(
                    v.object({
                      boardVisibilityRestrict: v.object({}),
                      boardDeleteRestrict: v.object({}),
                      attachmentRestrictions: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.picklist([
                            'computer',
                            'trello',
                            'google-drive',
                            'box',
                            'onedrive',
                            'link',
                          ]),
                        ),
                      ),
                      permissionLevel: v.pipe(
                        v.picklist(['org', 'private', 'public', 'enterprise', 'domain']),
                        v.metadata({ examples: ['private'] }),
                      ),
                    }),
                  ),
                  idEnterprise: TrelloIDSchema,
                  offering: v.pipe(v.string(), v.metadata({ examples: ['trello.enterprise'] })),
                  url: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.metadata({ examples: ['https://trello.com/w/<name>'] }),
                  ),
                  idBoards: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(TrelloIDSchema),
                  ),
                  memberships: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(TrelloIDSchema),
                  ),
                  premiumFeatures: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                }),
              ),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprises/$:id/enterpriseJoinRequest/bulk',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        idOrganizations: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.partial(
                v.object({
                  id: TrelloIDSchema,
                  name: v.string(),
                  displayName: v.pipe(v.string(), v.metadata({ examples: ['Organization Name'] })),
                  dateLastActivity: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                    v.metadata({ examples: ['2018-10-17T19:10:14.808Z'] }),
                  ),
                  prefs: v.partial(
                    v.object({
                      boardVisibilityRestrict: v.object({}),
                      boardDeleteRestrict: v.object({}),
                      attachmentRestrictions: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.picklist([
                            'computer',
                            'trello',
                            'google-drive',
                            'box',
                            'onedrive',
                            'link',
                          ]),
                        ),
                      ),
                      permissionLevel: v.pipe(
                        v.picklist(['org', 'private', 'public', 'enterprise', 'domain']),
                        v.metadata({ examples: ['private'] }),
                      ),
                    }),
                  ),
                  idEnterprise: TrelloIDSchema,
                  offering: v.pipe(v.string(), v.metadata({ examples: ['trello.enterprise'] })),
                  url: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.metadata({ examples: ['https://trello.com/w/<name>'] }),
                  ),
                  idBoards: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(TrelloIDSchema),
                  ),
                  memberships: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(TrelloIDSchema),
                  ),
                  premiumFeatures: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                }),
              ),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/claimableOrganizations',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          cursor: v.string(),
          name: v.string(),
          activeSince: v.string(),
          inactiveSince: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/pendingOrganizations',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.partial(v.object({ activeSince: v.string(), inactiveSince: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enterprises/:id/tokens',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.object({ expiration: v.optional(v.string(), 'none') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/organizations',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(OrganizationFieldsSchema, 'all'),
        filter: v.optional(v.string(), 'all'),
        startIndex: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 9999 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(9999),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(100),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprises/:id/organizations',
    sValidator('param', v.object({ id: TrelloIDSchema })),
    sValidator('query', v.object({ idOrganization: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprises/:id/members/:idMember/licensed',
    sValidator('param', v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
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
  .put(
    '/enterprises/:id/members/:idMember/deactivated',
    sValidator('param', v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    sValidator(
      'query',
      v.object({
        value: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        fields: v.optional(MemberFieldsSchema, 'avatarHash, fullName, initials, username'),
        organization_fields: v.optional(OrganizationFieldsSchema, 'displayName'),
        board_fields: v.optional(BoardFieldsSchema, 'name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/enterprises/:id/admins/:idMember',
    sValidator('param', v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enterprises/:id/admins/:idMember',
    sValidator('param', v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/enterprises/:id/organizations/:idOrg',
    sValidator('param', v.object({ id: TrelloIDSchema, idOrg: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enterprises/:id/organizations/bulk/:idOrganizations',
    sValidator(
      'param',
      v.object({
        id: TrelloIDSchema,
        idOrganizations: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.partial(
                v.object({
                  id: TrelloIDSchema,
                  name: v.string(),
                  displayName: v.pipe(v.string(), v.metadata({ examples: ['Organization Name'] })),
                  dateLastActivity: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                    v.metadata({ examples: ['2018-10-17T19:10:14.808Z'] }),
                  ),
                  prefs: v.partial(
                    v.object({
                      boardVisibilityRestrict: v.object({}),
                      boardDeleteRestrict: v.object({}),
                      attachmentRestrictions: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.picklist([
                            'computer',
                            'trello',
                            'google-drive',
                            'box',
                            'onedrive',
                            'link',
                          ]),
                        ),
                      ),
                      permissionLevel: v.pipe(
                        v.picklist(['org', 'private', 'public', 'enterprise', 'domain']),
                        v.metadata({ examples: ['private'] }),
                      ),
                    }),
                  ),
                  idEnterprise: TrelloIDSchema,
                  offering: v.pipe(v.string(), v.metadata({ examples: ['trello.enterprise'] })),
                  url: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.metadata({ examples: ['https://trello.com/w/<name>'] }),
                  ),
                  idBoards: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(TrelloIDSchema),
                  ),
                  memberships: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(TrelloIDSchema),
                  ),
                  premiumFeatures: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                }),
              ),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
