import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TrelloIDSchema, ViewFilterSchema, LabelSchema, MemberFieldsSchema } from '../components'

export const boardsHandler = new Hono()
  .get(
    '/boards/:id/memberships',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        'filter?': "'admins' | 'all' | 'none' | 'normal'",
        'activity?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'orgMemberType?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'member_fields?': MemberFieldsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        'actions?': 'string',
        'boardStars?': 'string',
        'cards?': 'string',
        'card_pluginData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'checklists?': 'string',
        'customFields?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': 'string',
        'labels?': 'string',
        'lists?': 'string',
        'members?': 'string',
        'memberships?': 'string',
        'pluginData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'organization?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'organization_pluginData?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'myPrefs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        'name?': 'string',
        'desc?': 'string',
        'closed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'subscribed?': TrelloIDSchema,
        'idOrganization?': 'string',
        'prefs/permissionLevel?': 'string',
        'prefs/selfJoin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'prefs/cardCovers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'prefs/hideVotes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'prefs/invitations?': 'string',
        'prefs/voting?': 'string',
        'prefs/comments?': 'string',
        'prefs/background?': 'string',
        'prefs/cardAging?': 'string',
        'prefs/calendarFeedEnabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/boards/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/boards/:id/:field',
    sValidator('param', type({ id: 'string', field: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:boardId/actions',
    sValidator('param', type({ boardId: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': type({
          'id?': TrelloIDSchema,
          'idMemberCreator?': TrelloIDSchema,
          'data?': type({
            'text?': 'string',
            'card?': type({
              'id?': TrelloIDSchema,
              'name?': 'string',
              'idShort?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'shortLink?': 'string',
            }),
            'board?': type({ 'id?': TrelloIDSchema, 'name?': 'string', 'shortLink?': 'string' }),
            'list?': type({ 'id?': TrelloIDSchema, 'name?': 'string' }),
          }),
          'type?': 'string',
          'date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'limits?': type({
            'reactions?': type({
              'perAction?': type({
                'status?': 'string',
                'disableAt?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'warnAt?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
              }),
              'uniquePerAction?': type({
                'status?': 'string',
                'disableAt?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
                'warnAt?': type('string').pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                }),
              }),
            }),
          }),
          'display?': type({
            'translationKey?': 'string',
            'entities?': type({
              'contextOn?': type({
                'type?': 'string',
                'translationKey?': 'string',
                'hideIfContext?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'idContext?': TrelloIDSchema,
              }),
              'card?': type({
                'type?': 'string',
                'hideIfContext?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'id?': TrelloIDSchema,
                'shortLink?': 'string',
                'text?': 'string',
              }),
              'comment?': type({ 'type?': 'string', 'text?': 'string' }),
              'memberCreator?': type({
                'type?': 'string',
                'id?': TrelloIDSchema,
                'username?': 'string',
                'text?': 'string',
              }),
            }),
          }),
          'memberCreator?': type({
            'id?': TrelloIDSchema,
            'activityBlocked?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
            'avatarHash?': 'string',
            'avatarUrl?': 'string.url',
            'fullName?': 'string',
            'idMemberReferrer?': type(TrelloIDSchema).or('null'),
            'initials?': 'string',
            'username?': 'string',
          }),
        }),
        'filter?': 'string',
        'format?': 'string',
        'idModels?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'member_fields?': 'string',
        'memberCreator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'memberCreator_fields?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'reactions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'before?': 'string',
        'since?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:boardId/boardStars',
    sValidator('param', type({ boardId: 'string' })),
    sValidator('query', type({ 'filter?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/boards/:id/checklists', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/boards/:id/cards', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/boards/:id/cards/:filter',
    sValidator(
      'param',
      type({
        id: 'string',
        filter: "'all' | 'closed' | 'complete' | 'incomplete' | 'none' | 'open' | 'visible'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/boards/:id/customFields', sValidator('param', type({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/boards/:id/labels',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        'fields?': LabelSchema,
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1000',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:id/labels',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ name: 'string', color: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/lists',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        'cards?': ViewFilterSchema,
        'card_fields?': 'string',
        'filter?': ViewFilterSchema,
        'fields?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:id/lists',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ name: 'string', 'pos?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/lists/:filter',
    sValidator('param', type({ id: TrelloIDSchema, filter: ViewFilterSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/boards/:id/members', sValidator('param', type({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/boards/:id/members',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({ email: 'string.email', 'type?': "'admin' | 'normal' | 'observer'" }),
    ),
    sValidator(
      'json',
      type({
        'fullName?': type('string').describe(
          'The full name of the user to as a member of the board. Must have a length of at least 1 and cannot begin nor end with a space.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/members/:idMember',
    sValidator('param', type({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        type: "'admin' | 'normal' | 'observer'",
        'allowBillableGuest?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:id/members/:idMember',
    sValidator('param', type({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/memberships/:idMembership',
    sValidator('param', type({ id: TrelloIDSchema, idMembership: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        type: "'admin' | 'normal' | 'observer'",
        'member_fields?':
          "'all' | 'avatarHash' | 'bio' | 'bioData' | 'confirmed' | 'fullName' | 'idPremOrgsAdmin' | 'initials' | 'memberType' | 'products' | 'status' | 'url' | 'username'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/myPrefs/emailPosition',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ value: "'bottom' | 'top'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/myPrefs/idEmailList',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ value: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/myPrefs/showSidebar',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        value: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/myPrefs/showSidebarActivity',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        value: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/myPrefs/showSidebarBoardActions',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        value: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/myPrefs/showSidebarMembers',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        value: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/',
    sValidator(
      'query',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          ),
        'defaultLabels?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'defaultLists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'desc?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          ),
        'idOrganization?': TrelloIDSchema,
        'idBoardSource?': TrelloIDSchema,
        'keepFromSource?': "'cards' | 'none'",
        'powerUps?': "'all' | 'calendar' | 'cardAging' | 'recap' | 'voting'",
        'prefs_permissionLevel?': "'org' | 'private' | 'public'",
        'prefs_voting?': "'disabled' | 'members' | 'observers' | 'org' | 'public'",
        'prefs_comments?': "'disabled' | 'members' | 'observers' | 'org' | 'public'",
        'prefs_invitations?': "'members' | 'admins'",
        'prefs_selfJoin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'prefs_cardCovers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'prefs_background?':
          "'blue' | 'orange' | 'green' | 'red' | 'purple' | 'pink' | 'lime' | 'sky' | 'grey'",
        'prefs_cardAging?': "'pirate' | 'regular'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:id/calendarKey/generate',
    sValidator('param', type({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:id/emailKey/generate',
    sValidator('param', type({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:id/idTags',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ value: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/boards/:id/markAsViewed', sValidator('param', type({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get('/boards/:id/boardPlugins', sValidator('param', type({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/boards/:id/boardPlugins',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ 'idPlugin?': TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:id/boardPlugins/:idPlugin',
    sValidator('param', type({ id: TrelloIDSchema, idPlugin: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/plugins',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator('query', type({ 'filter?': "'enabled' | 'available'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:id/exports',
    sValidator('param', type({ id: TrelloIDSchema })),
    sValidator(
      'query',
      type({
        'attachments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'attachment_age?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 3650'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/exports/:idExport',
    sValidator('param', type({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:id/exports/:idExport',
    sValidator('param', type({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/exports/:idExport/download',
    sValidator('param', type({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/exports/mostRecent',
    sValidator('param', type({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
