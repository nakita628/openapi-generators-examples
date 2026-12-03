import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BoardSchema,
  BoardStarsSchema,
  CustomFieldSchema,
  ExportSchema,
  TrelloIDSchema,
  ViewFilterSchema,
  LabelSchema,
  TrelloListSchema,
  MemberFieldsSchema,
  MembershipsSchema,
  PluginSchema,
  ErrorSchema,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const boardsHandler = new Hono()
  .get(
    '/boards/:id/memberships',
    describeRoute({
      tags: [],
      summary: 'Get Memberships of a Board',
      description: 'Get information about the memberships users have to the board.',
      operationId: 'get-boards-id-memberships',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(MembershipsSchema) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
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
    describeRoute({
      tags: [],
      summary: 'Get a Board',
      description: 'Request a single board.',
      operationId: 'get-boards-id',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(BoardSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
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
    describeRoute({
      tags: [],
      summary: 'Update a Board',
      description: 'Update an existing board by id',
      operationId: 'put-boards-id',
      security: [{ OAuth2: ['read:board:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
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
  .delete(
    '/boards/:id',
    describeRoute({
      tags: [],
      summary: 'Delete a Board',
      description: 'Delete a board.',
      operationId: 'delete-boards-id',
      security: [{ OAuth2: ['read:organization:trello', 'write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/:field',
    describeRoute({
      tags: [],
      summary: 'Get a field on a Board',
      description: 'Get a single, specific field on a board',
      operationId: 'get-boards-id-field',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: 'string', field: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:boardId/actions',
    describeRoute({
      tags: [],
      summary: 'Get Actions of a Board',
      description:
        'Get all of the actions of a Board. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.',
      operationId: 'get-boards-id-actions',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ boardId: 'string' })),
    validator(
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
    describeRoute({
      tags: [],
      summary: 'Get boardStars on a Board',
      description: '',
      operationId: 'get-boards-id-boardstars',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(type(BoardStarsSchema).array()) } },
        },
      },
    }),
    validator('param', type({ boardId: 'string' })),
    validator('query', type({ 'filter?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/checklists',
    describeRoute({
      tags: [],
      summary: 'Get Checklists on a Board',
      description: 'Get all of the checklists on a Board.',
      operationId: 'boards-id-checklists',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/cards',
    describeRoute({
      tags: [],
      summary: 'Get Cards on a Board',
      description:
        'Get all of the open Cards on a Board. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.',
      operationId: 'get-boards-id-cards',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/cards/:filter',
    describeRoute({
      tags: [],
      summary: 'Get filtered Cards on a Board',
      description:
        'Get the Cards on a Board that match a given filter. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.',
      operationId: 'get-boards-id-cards-filter',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      type({
        id: 'string',
        filter: "'all' | 'closed' | 'complete' | 'incomplete' | 'none' | 'open' | 'visible'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/customFields',
    describeRoute({
      tags: [],
      summary: 'Get Custom Fields for Board',
      description: 'Get the Custom Field Definitions that exist on a board.',
      operationId: 'get-boards-id-customfields',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(type(CustomFieldSchema).array()) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/labels',
    describeRoute({
      tags: [],
      summary: 'Get Labels on a Board',
      description: 'Get all of the Labels on a Board.',
      operationId: 'get-boards-id-labels',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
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
    describeRoute({
      tags: [],
      summary: 'Create a Label on a Board',
      description: 'Create a new Label on a Board.',
      operationId: 'post-boards-id-labels',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ name: 'string', color: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/lists',
    describeRoute({
      tags: [],
      summary: 'Get Lists on a Board',
      description: 'Get the Lists on a Board',
      operationId: 'get-boards-id-lists',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(type(TrelloListSchema).array()) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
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
    describeRoute({
      tags: [],
      summary: 'Create a List on a Board',
      description: 'Create a new List on a Board.',
      operationId: 'post-boards-id-lists',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(TrelloListSchema) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ name: 'string', 'pos?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/lists/:filter',
    describeRoute({
      tags: [],
      summary: 'Get filtered Lists on a Board',
      description: '',
      operationId: 'get-boards-id-lists-filter',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema, filter: ViewFilterSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/members',
    describeRoute({
      tags: [],
      summary: 'Get the Members of a Board',
      description: 'Get the Members for a board',
      operationId: 'get-boards-id-members',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/members',
    describeRoute({
      tags: [],
      summary: 'Invite Member to Board via email',
      description: 'Invite a Member to a Board via their email address.',
      operationId: 'put-boards-id-members',
      security: [{ OAuth2: ['write:board:membership:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ email: 'string.email', 'type?': "'admin' | 'normal' | 'observer'" })),
    validator(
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
    describeRoute({
      tags: [],
      summary: 'Add a Member to a Board',
      description: 'Add a member to the board.',
      operationId: 'put-boards-id-members-idmember',
      security: [{ OAuth2: ['write:board:membership:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    validator(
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
    describeRoute({
      tags: [],
      summary: 'Remove Member from Board',
      description: '',
      operationId: 'boardsidmembersidmember',
      security: [{ OAuth2: ['write:board:membership:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/memberships/:idMembership',
    describeRoute({
      tags: [],
      summary: 'Update Membership of Member on a Board',
      description: 'Update an existing board by id',
      operationId: 'put-boards-id-memberships-idmembership',
      security: [{ OAuth2: ['write:board:membership:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema, idMembership: TrelloIDSchema })),
    validator(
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
    describeRoute({
      tags: [],
      summary: 'Update emailPosition Pref on a Board',
      description: 'Update emailPosition Pref on a Board',
      operationId: 'put-boards-id-myprefs-emailposition',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ value: "'bottom' | 'top'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/myPrefs/idEmailList',
    describeRoute({
      tags: [],
      summary: 'Update idEmailList Pref on a Board',
      description: 'Change the default list that email-to-board cards are created in.',
      operationId: 'put-boards-id-myprefs-idemaillist',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ value: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/myPrefs/showSidebar',
    describeRoute({
      tags: [],
      summary: 'Update showSidebar Pref on a Board',
      operationId: 'put-boards-id-myPrefs-showsidebar',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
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
    describeRoute({
      tags: [],
      summary: 'Update showSidebarActivity Pref on a Board',
      operationId: 'put-boards-id-myPrefs-showsidebaractivity',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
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
    describeRoute({
      tags: [],
      summary: 'Update showSidebarBoardActions Pref on a Board',
      operationId: 'put-boards-id-myPrefs-showsidebarboardactions',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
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
    describeRoute({
      tags: [],
      summary: 'Update showSidebarMembers Pref on a Board',
      operationId: 'put-boards-id-myPrefs-showsidebarmembers',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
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
    describeRoute({
      tags: [],
      summary: 'Create a Board',
      description: 'Create a new board.',
      operationId: 'post-boards',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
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
    describeRoute({
      tags: [],
      summary: 'Create a calendarKey for a Board',
      description: 'Create a new board.',
      operationId: 'post-boards-id-calendarkey-generate',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:id/emailKey/generate',
    describeRoute({
      tags: [],
      summary: 'Create a emailKey for a Board',
      description: '',
      operationId: 'post-boards-id-emailkey-generate',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:id/idTags',
    describeRoute({
      tags: [],
      summary: 'Create a Tag for a Board',
      operationId: 'post-boards-id-idtags',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ value: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:id/markAsViewed',
    describeRoute({
      tags: [],
      summary: 'Mark Board as viewed',
      description: '',
      operationId: 'post-boards-id-markedasviewed',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/boardPlugins',
    describeRoute({
      tags: [],
      summary: 'Get Enabled Power-Ups on Board',
      description: 'Get the enabled Power-Ups on a board',
      operationId: 'get-boards-id-boardplugins',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(type(PluginSchema).array()) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:id/boardPlugins',
    describeRoute({
      tags: [],
      summary: 'Enable a Power-Up on a Board',
      description: 'Enable a Power-Up on a Board',
      operationId: 'post-boards-id-boardplugins',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: true,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ 'idPlugin?': TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:id/boardPlugins/:idPlugin',
    describeRoute({
      tags: [],
      summary: 'Disable a Power-Up on a Board',
      description: 'Disable a Power-Up on a board',
      operationId: 'delete-boards-id-boardplugins',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: true,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema, idPlugin: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/plugins',
    describeRoute({
      tags: [],
      summary: 'Get Power-Ups on a Board',
      description: 'List the Power-Ups on a board',
      operationId: 'get-board-id-plugins',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PluginSchema) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator('query', type({ 'filter?': "'enabled' | 'available'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:id/exports',
    describeRoute({
      tags: [],
      summary: 'Create an Export for a Board',
      description:
        'Kick off an export of a board. Only one export may be in progress for a board at a time.',
      operationId: 'post-boards-id-exports',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ExportSchema) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    validator(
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
    describeRoute({
      tags: [],
      summary: 'Get an Export for a Board',
      description: 'Get the status of a board export',
      operationId: 'get-boards-id-exports-idexport',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ExportSchema) } },
        },
      },
    }),
    validator('param', type({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:id/exports/:idExport',
    describeRoute({
      tags: [],
      summary: 'Delete an Export for a Board',
      description: 'Soft-delete a board export',
      operationId: 'delete-boards-id-exports-idexport',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', type({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/exports/:idExport/download',
    describeRoute({
      tags: [],
      summary: 'Download an Export for a Board',
      description:
        'Download the exported file. Redirects to the file location if the export is ready, or errors if it is not.',
      operationId: 'get-boards-id-exports-idexport-download',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: {
        '302': { description: "Redirects to the export file's download location" },
        '400': { description: 'Export is not ready for download' },
      },
    }),
    validator('param', type({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/exports/mostRecent',
    describeRoute({
      tags: [],
      summary: "Get a Board's Most Recent Export",
      description: 'Get the most recent successful export for a board',
      operationId: 'get-boards-id-exports-mostrecent',
      security: [{ OAuth2: ['write:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ExportSchema) } },
        },
        '404': { description: 'Board has no export, or is not in a Workspace' },
      },
    }),
    validator('param', type({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
