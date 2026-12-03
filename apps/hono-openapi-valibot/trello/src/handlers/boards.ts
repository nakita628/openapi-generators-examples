import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        filter: v.optional(v.picklist(['admins', 'all', 'none', 'normal']), 'all'),
        activity: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        orgMemberType: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        member: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        member_fields: v.optional(MemberFieldsSchema, 'fullname,username'),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        actions: v.optional(v.string(), 'all'),
        boardStars: v.optional(v.string(), 'none'),
        cards: v.optional(v.string(), 'none'),
        card_pluginData: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        checklists: v.optional(v.string(), 'none'),
        customFields: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        fields: v.optional(
          v.string(),
          'name,desc,descData,closed,idOrganization,pinned,url,shortUrl,prefs,labelNames',
        ),
        labels: v.optional(v.string()),
        lists: v.optional(v.string(), 'open'),
        members: v.optional(v.string(), 'none'),
        memberships: v.optional(v.string(), 'none'),
        pluginData: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        organization: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        organization_pluginData: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        myPrefs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        tags: v.optional(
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          desc: v.string(),
          closed: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          subscribed: TrelloIDSchema,
          idOrganization: v.string(),
          'prefs/permissionLevel': v.string(),
          'prefs/selfJoin': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'prefs/cardCovers': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'prefs/hideVotes': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'prefs/invitations': v.string(),
          'prefs/voting': v.string(),
          'prefs/comments': v.string(),
          'prefs/background': v.string(),
          'prefs/cardAging': v.string(),
          'prefs/calendarFeedEnabled': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string(), field: v.string() })),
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
    validator('param', v.object({ boardId: v.string() })),
    validator(
      'query',
      v.object({
        fields: v.optional(
          v.partial(
            v.object({
              id: TrelloIDSchema,
              idMemberCreator: TrelloIDSchema,
              data: v.partial(
                v.object({
                  text: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Can never go wrong with bowie'] }),
                  ),
                  card: v.partial(
                    v.object({
                      id: TrelloIDSchema,
                      name: v.pipe(v.string(), v.metadata({ examples: ['Bowie'] })),
                      idShort: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.metadata({ examples: [7] }),
                      ),
                      shortLink: v.pipe(v.string(), v.metadata({ examples: ['3CsPkqOF'] })),
                    }),
                  ),
                  board: v.partial(
                    v.object({
                      id: TrelloIDSchema,
                      name: v.pipe(v.string(), v.metadata({ examples: ['Mullets'] })),
                      shortLink: v.pipe(v.string(), v.metadata({ examples: ['3CsPkqOF'] })),
                    }),
                  ),
                  list: v.partial(
                    v.object({
                      id: TrelloIDSchema,
                      name: v.pipe(v.string(), v.metadata({ examples: ['Amazing'] })),
                    }),
                  ),
                }),
              ),
              type: v.pipe(v.string(), v.metadata({ examples: ['commentCard'] })),
              date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.metadata({ examples: ['2020-03-09T19:41:51.396Z'] }),
              ),
              limits: v.partial(
                v.object({
                  reactions: v.partial(
                    v.object({
                      perAction: v.partial(
                        v.object({
                          status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
                          disableAt: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                            v.metadata({ examples: [1000] }),
                          ),
                          warnAt: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                            v.metadata({ examples: [900] }),
                          ),
                        }),
                      ),
                      uniquePerAction: v.partial(
                        v.object({
                          status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
                          disableAt: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                            v.metadata({ examples: [1000] }),
                          ),
                          warnAt: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                            v.metadata({ examples: [900] }),
                          ),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              display: v.partial(
                v.object({
                  translationKey: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['action_comment_on_card'] }),
                  ),
                  entities: v.partial(
                    v.object({
                      contextOn: v.partial(
                        v.object({
                          type: v.pipe(v.string(), v.metadata({ examples: ['translatable'] })),
                          translationKey: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['action_on'] }),
                          ),
                          hideIfContext: v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          idContext: TrelloIDSchema,
                        }),
                      ),
                      card: v.partial(
                        v.object({
                          type: v.pipe(v.string(), v.metadata({ examples: ['card'] })),
                          hideIfContext: v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          id: TrelloIDSchema,
                          shortLink: v.pipe(v.string(), v.metadata({ examples: ['3CsPkqOF'] })),
                          text: v.pipe(v.string(), v.metadata({ examples: ['Bowie'] })),
                        }),
                      ),
                      comment: v.partial(
                        v.object({
                          type: v.pipe(v.string(), v.metadata({ examples: ['comment'] })),
                          text: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['Can never go wrong with bowie'] }),
                          ),
                        }),
                      ),
                      memberCreator: v.partial(
                        v.object({
                          type: v.pipe(v.string(), v.metadata({ examples: ['member'] })),
                          id: TrelloIDSchema,
                          username: v.pipe(v.string(), v.metadata({ examples: ['bobloblaw'] })),
                          text: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['Bob Loblaw (World)'] }),
                          ),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              memberCreator: v.partial(
                v.object({
                  id: v.pipe(
                    TrelloIDSchema,
                    v.metadata({ examples: ['5b02e7f4e1facdc393169f9d'] }),
                  ),
                  activityBlocked: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                  avatarHash: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['db2adf80c2e6c26b76e1f10400eb4c45'] }),
                  ),
                  avatarUrl: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.metadata({
                      examples: [
                        'https://trello-members.s3.amazonaws.com/5b02e7f4e1facdc393169f9d/db2adf80c2e6c26b76e1f10400eb4c45',
                      ],
                    }),
                  ),
                  fullName: v.pipe(v.string(), v.metadata({ examples: ['Bob Loblaw (Trello)'] })),
                  idMemberReferrer: v.pipe(
                    v.nullable(TrelloIDSchema),
                    v.metadata({ examples: [null] }),
                  ),
                  initials: v.pipe(v.string(), v.metadata({ examples: ['BL'] })),
                  username: v.pipe(v.string(), v.metadata({ examples: ['bobloblaw'] })),
                }),
              ),
            }),
          ),
        ),
        filter: v.optional(v.string()),
        format: v.optional(v.string(), 'list'),
        idModels: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        member: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        member_fields: v.optional(
          v.string(),
          'activityBlocked,avatarHash,avatarUrl,fullName,idMemberReferrer,initials,nonPublic,nonPublicAvailable,username',
        ),
        memberCreator: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        memberCreator_fields: v.optional(
          v.string(),
          'activityBlocked,avatarHash,avatarUrl,fullName,idMemberReferrer,initials,nonPublic,nonPublicAvailable,username',
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        reactions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        before: v.optional(v.string()),
        since: v.optional(v.string()),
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
          content: {
            'application/json': { schema: resolver(v.array(v.union([BoardStarsSchema]))) },
          },
        },
      },
    }),
    validator('param', v.object({ boardId: v.string() })),
    validator('query', v.object({ filter: v.optional(v.string(), 'mine') })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
      v.object({
        id: v.string(),
        filter: v.picklist(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible']),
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
          content: { 'application/json': { schema: resolver(v.array(CustomFieldSchema)) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        fields: v.optional(LabelSchema),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
              v.maxValue(1000),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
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
    validator('param', v.object({ id: v.string() })),
    validator('query', v.object({ name: v.string(), color: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.array(TrelloListSchema)) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        cards: v.optional(ViewFilterSchema),
        card_fields: v.optional(v.string(), 'all'),
        filter: v.optional(ViewFilterSchema),
        fields: v.optional(v.string(), 'all'),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ name: v.string(), pos: v.optional(v.string(), 'top') })),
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
    validator('param', v.object({ id: TrelloIDSchema, filter: ViewFilterSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        email: v.pipe(v.string(), v.email()),
        type: v.optional(v.picklist(['admin', 'normal', 'observer']), 'normal'),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          fullName: v.pipe(
            v.string(),
            v.description(
              'The full name of the user to as a member of the board. Must have a length of at least 1 and cannot begin nor end with a space.',
            ),
          ),
        }),
      ),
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
    validator('param', v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        type: v.picklist(['admin', 'normal', 'observer']),
        allowBillableGuest: v.optional(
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
    validator('param', v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema, idMembership: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        type: v.picklist(['admin', 'normal', 'observer']),
        member_fields: v.optional(
          v.picklist([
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
          ]),
        ),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ value: v.picklist(['bottom', 'top']) })),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ value: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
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
    '/boards/:id/myPrefs/showSidebarActivity',
    describeRoute({
      tags: [],
      summary: 'Update showSidebarActivity Pref on a Board',
      operationId: 'put-boards-id-myPrefs-showsidebaractivity',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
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
    '/boards/:id/myPrefs/showSidebarBoardActions',
    describeRoute({
      tags: [],
      summary: 'Update showSidebarBoardActions Pref on a Board',
      operationId: 'put-boards-id-myPrefs-showsidebarboardactions',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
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
    '/boards/:id/myPrefs/showSidebarMembers',
    describeRoute({
      tags: [],
      summary: 'Update showSidebarMembers Pref on a Board',
      operationId: 'put-boards-id-myPrefs-showsidebarmembers',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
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
      v.object({
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384)),
        defaultLabels: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        defaultLists: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        desc: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(16384))),
        idOrganization: v.optional(TrelloIDSchema),
        idBoardSource: v.optional(TrelloIDSchema),
        keepFromSource: v.optional(v.picklist(['cards', 'none']), 'none'),
        powerUps: v.optional(v.picklist(['all', 'calendar', 'cardAging', 'recap', 'voting'])),
        prefs_permissionLevel: v.optional(v.picklist(['org', 'private', 'public']), 'private'),
        prefs_voting: v.optional(
          v.picklist(['disabled', 'members', 'observers', 'org', 'public']),
          'disabled',
        ),
        prefs_comments: v.optional(
          v.picklist(['disabled', 'members', 'observers', 'org', 'public']),
          'members',
        ),
        prefs_invitations: v.optional(v.picklist(['members', 'admins']), 'members'),
        prefs_selfJoin: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        prefs_cardCovers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        prefs_background: v.optional(
          v.picklist(['blue', 'orange', 'green', 'red', 'purple', 'pink', 'lime', 'sky', 'grey']),
          'blue',
        ),
        prefs_cardAging: v.optional(v.picklist(['pirate', 'regular']), 'regular'),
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
    validator('param', v.object({ id: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ value: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema })),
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
          content: { 'application/json': { schema: resolver(v.array(PluginSchema)) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.partial(v.object({ idPlugin: TrelloIDSchema }))),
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
    validator('param', v.object({ id: TrelloIDSchema, idPlugin: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({ filter: v.optional(v.picklist(['enabled', 'available']), 'enabled') }),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        attachments: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        attachment_age: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0, maximum: 3650 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
              v.maxValue(3650),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
    validator('param', v.object({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
