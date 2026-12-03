import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        filter: z.enum(['admins', 'all', 'none', 'normal']).default('all').exactOptional(),
        activity: z.stringbool().default(false).exactOptional(),
        orgMemberType: z.stringbool().default(false).exactOptional(),
        member: z.stringbool().default(false).exactOptional(),
        member_fields: MemberFieldsSchema.default('fullname,username').exactOptional(),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        actions: z.string().default('all').exactOptional(),
        boardStars: z.string().default('none').exactOptional(),
        cards: z.string().default('none').exactOptional(),
        card_pluginData: z.stringbool().default(false).exactOptional(),
        checklists: z.string().default('none').exactOptional(),
        customFields: z.stringbool().default(false).exactOptional(),
        fields: z
          .string()
          .default('name,desc,descData,closed,idOrganization,pinned,url,shortUrl,prefs,labelNames')
          .exactOptional(),
        labels: z.string().exactOptional(),
        lists: z.string().default('open').exactOptional(),
        members: z.string().default('none').exactOptional(),
        memberships: z.string().default('none').exactOptional(),
        pluginData: z.stringbool().default(false).exactOptional(),
        organization: z.stringbool().default(false).exactOptional(),
        organization_pluginData: z.stringbool().default(false).exactOptional(),
        myPrefs: z.stringbool().default(false).exactOptional(),
        tags: z.stringbool().default(false).exactOptional(),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        desc: z.string().exactOptional(),
        closed: z.stringbool().exactOptional(),
        subscribed: TrelloIDSchema.exactOptional(),
        idOrganization: z.string().exactOptional(),
        'prefs/permissionLevel': z.string().exactOptional(),
        'prefs/selfJoin': z.stringbool().exactOptional(),
        'prefs/cardCovers': z.stringbool().exactOptional(),
        'prefs/hideVotes': z.stringbool().exactOptional(),
        'prefs/invitations': z.string().exactOptional(),
        'prefs/voting': z.string().exactOptional(),
        'prefs/comments': z.string().exactOptional(),
        'prefs/background': z.string().exactOptional(),
        'prefs/cardAging': z.string().exactOptional(),
        'prefs/calendarFeedEnabled': z.stringbool().exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string(), field: z.string() })),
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
    validator('param', z.object({ boardId: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .object({
            id: TrelloIDSchema.exactOptional(),
            idMemberCreator: TrelloIDSchema.exactOptional(),
            data: z
              .object({
                text: z
                  .string()
                  .meta({ examples: ['Can never go wrong with bowie'] })
                  .exactOptional(),
                card: z
                  .object({
                    id: TrelloIDSchema.exactOptional(),
                    name: z
                      .string()
                      .meta({ examples: ['Bowie'] })
                      .exactOptional(),
                    idShort: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ examples: [7] })
                      .exactOptional(),
                    shortLink: z
                      .string()
                      .meta({ examples: ['3CsPkqOF'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                board: z
                  .object({
                    id: TrelloIDSchema.exactOptional(),
                    name: z
                      .string()
                      .meta({ examples: ['Mullets'] })
                      .exactOptional(),
                    shortLink: z
                      .string()
                      .meta({ examples: ['3CsPkqOF'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                list: z
                  .object({
                    id: TrelloIDSchema.exactOptional(),
                    name: z
                      .string()
                      .meta({ examples: ['Amazing'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            type: z
              .string()
              .meta({ examples: ['commentCard'] })
              .exactOptional(),
            date: z.iso
              .datetime({ offset: true })
              .meta({ examples: ['2020-03-09T19:41:51.396Z'] })
              .exactOptional(),
            limits: z
              .object({
                reactions: z
                  .object({
                    perAction: z
                      .object({
                        status: z
                          .string()
                          .meta({ examples: ['ok'] })
                          .exactOptional(),
                        disableAt: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          )
                          .meta({ examples: [1000] })
                          .exactOptional(),
                        warnAt: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          )
                          .meta({ examples: [900] })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    uniquePerAction: z
                      .object({
                        status: z
                          .string()
                          .meta({ examples: ['ok'] })
                          .exactOptional(),
                        disableAt: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          )
                          .meta({ examples: [1000] })
                          .exactOptional(),
                        warnAt: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number(),
                          )
                          .meta({ examples: [900] })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            display: z
              .object({
                translationKey: z
                  .string()
                  .meta({ examples: ['action_comment_on_card'] })
                  .exactOptional(),
                entities: z
                  .object({
                    contextOn: z
                      .object({
                        type: z
                          .string()
                          .meta({ examples: ['translatable'] })
                          .exactOptional(),
                        translationKey: z
                          .string()
                          .meta({ examples: ['action_on'] })
                          .exactOptional(),
                        hideIfContext: z.stringbool().exactOptional(),
                        idContext: TrelloIDSchema.exactOptional(),
                      })
                      .exactOptional(),
                    card: z
                      .object({
                        type: z
                          .string()
                          .meta({ examples: ['card'] })
                          .exactOptional(),
                        hideIfContext: z.stringbool().exactOptional(),
                        id: TrelloIDSchema.exactOptional(),
                        shortLink: z
                          .string()
                          .meta({ examples: ['3CsPkqOF'] })
                          .exactOptional(),
                        text: z
                          .string()
                          .meta({ examples: ['Bowie'] })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    comment: z
                      .object({
                        type: z
                          .string()
                          .meta({ examples: ['comment'] })
                          .exactOptional(),
                        text: z
                          .string()
                          .meta({ examples: ['Can never go wrong with bowie'] })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    memberCreator: z
                      .object({
                        type: z
                          .string()
                          .meta({ examples: ['member'] })
                          .exactOptional(),
                        id: TrelloIDSchema.exactOptional(),
                        username: z
                          .string()
                          .meta({ examples: ['bobloblaw'] })
                          .exactOptional(),
                        text: z
                          .string()
                          .meta({ examples: ['Bob Loblaw (World)'] })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            memberCreator: z
              .object({
                id: TrelloIDSchema.meta({ examples: ['5b02e7f4e1facdc393169f9d'] }).exactOptional(),
                activityBlocked: z
                  .stringbool()
                  .meta({ examples: [false] })
                  .exactOptional(),
                avatarHash: z
                  .string()
                  .meta({ examples: ['db2adf80c2e6c26b76e1f10400eb4c45'] })
                  .exactOptional(),
                avatarUrl: z
                  .url()
                  .meta({
                    examples: [
                      'https://trello-members.s3.amazonaws.com/5b02e7f4e1facdc393169f9d/db2adf80c2e6c26b76e1f10400eb4c45',
                    ],
                  })
                  .exactOptional(),
                fullName: z
                  .string()
                  .meta({ examples: ['Bob Loblaw (Trello)'] })
                  .exactOptional(),
                idMemberReferrer: TrelloIDSchema.nullable()
                  .meta({ examples: [null] })
                  .exactOptional(),
                initials: z
                  .string()
                  .meta({ examples: ['BL'] })
                  .exactOptional(),
                username: z
                  .string()
                  .meta({ examples: ['bobloblaw'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        filter: z.string().exactOptional(),
        format: z.string().default('list').exactOptional(),
        idModels: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(50)
          .exactOptional(),
        member: z.stringbool().default(true).exactOptional(),
        member_fields: z
          .string()
          .default(
            'activityBlocked,avatarHash,avatarUrl,fullName,idMemberReferrer,initials,nonPublic,nonPublicAvailable,username',
          )
          .exactOptional(),
        memberCreator: z.stringbool().default(true).exactOptional(),
        memberCreator_fields: z
          .string()
          .default(
            'activityBlocked,avatarHash,avatarUrl,fullName,idMemberReferrer,initials,nonPublic,nonPublicAvailable,username',
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        reactions: z.stringbool().exactOptional(),
        before: z.string().exactOptional(),
        since: z.string().exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(z.xor([BoardStarsSchema]))) } },
        },
      },
    }),
    validator('param', z.object({ boardId: z.string() })),
    validator('query', z.object({ filter: z.string().default('mine').exactOptional() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
      z.object({
        id: z.string(),
        filter: z.enum(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible']),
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
          content: { 'application/json': { schema: resolver(z.array(CustomFieldSchema)) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        fields: LabelSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(1000),
          )
          .default(50)
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ name: z.string(), color: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.array(TrelloListSchema)) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        cards: ViewFilterSchema.exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        filter: ViewFilterSchema.exactOptional(),
        fields: z.string().default('all').exactOptional(),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({ name: z.string(), pos: z.string().default('top').exactOptional() }),
    ),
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
    validator('param', z.object({ id: TrelloIDSchema, filter: ViewFilterSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        email: z.email(),
        type: z.enum(['admin', 'normal', 'observer']).default('normal').exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        fullName: z
          .string()
          .meta({
            description:
              'The full name of the user to as a member of the board. Must have a length of at least 1 and cannot begin nor end with a space.',
          })
          .exactOptional(),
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
    validator('param', z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        type: z.enum(['admin', 'normal', 'observer']),
        allowBillableGuest: z.stringbool().default(false).exactOptional(),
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
    validator('param', z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema, idMembership: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        type: z.enum(['admin', 'normal', 'observer']),
        member_fields: z
          .enum([
            'all',
            'avatarHash',
            'bio',
            'bioData',
            'confirmed',
            'fullName',
            'idPremOrgsAdmin',
            'initials',
            'memberType',
            'products',
            'status',
            'url',
            'username',
          ])
          .exactOptional(),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ value: z.enum(['bottom', 'top']) })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ value: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ value: z.stringbool() })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ value: z.stringbool() })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ value: z.stringbool() })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ value: z.stringbool() })),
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
      z.object({
        name: z.string().min(1).max(16384),
        defaultLabels: z.stringbool().default(true).exactOptional(),
        defaultLists: z.stringbool().default(true).exactOptional(),
        desc: z.string().min(0).max(16384).exactOptional(),
        idOrganization: TrelloIDSchema.exactOptional(),
        idBoardSource: TrelloIDSchema.exactOptional(),
        keepFromSource: z.enum(['cards', 'none']).default('none').exactOptional(),
        powerUps: z.enum(['all', 'calendar', 'cardAging', 'recap', 'voting']).exactOptional(),
        prefs_permissionLevel: z
          .enum(['org', 'private', 'public'])
          .default('private')
          .exactOptional(),
        prefs_voting: z
          .enum(['disabled', 'members', 'observers', 'org', 'public'])
          .default('disabled')
          .exactOptional(),
        prefs_comments: z
          .enum(['disabled', 'members', 'observers', 'org', 'public'])
          .default('members')
          .exactOptional(),
        prefs_invitations: z.enum(['members', 'admins']).default('members').exactOptional(),
        prefs_selfJoin: z.stringbool().default(true).exactOptional(),
        prefs_cardCovers: z.stringbool().default(true).exactOptional(),
        prefs_background: z
          .enum(['blue', 'orange', 'green', 'red', 'purple', 'pink', 'lime', 'sky', 'grey'])
          .default('blue')
          .exactOptional(),
        prefs_cardAging: z.enum(['pirate', 'regular']).default('regular').exactOptional(),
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
    validator('param', z.object({ id: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ value: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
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
          content: { 'application/json': { schema: resolver(z.array(PluginSchema)) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ idPlugin: TrelloIDSchema.exactOptional() })),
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
    validator('param', z.object({ id: TrelloIDSchema, idPlugin: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({ filter: z.enum(['enabled', 'available']).default('enabled').exactOptional() }),
    ),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        attachments: z.stringbool().default(false).exactOptional(),
        attachment_age: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(3650),
          )
          .default(0)
          .exactOptional(),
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
    validator('param', z.object({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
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
    validator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
