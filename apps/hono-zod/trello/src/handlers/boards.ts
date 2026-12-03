import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TrelloIDSchema, ViewFilterSchema, LabelSchema, MemberFieldsSchema } from '../components'

export const boardsHandler = new Hono()
  .get(
    '/boards/:id/memberships',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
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
  .delete('/boards/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/boards/:id/:field',
    sValidator('param', z.object({ id: z.string(), field: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:boardId/actions',
    sValidator('param', z.object({ boardId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ boardId: z.string() })),
    sValidator('query', z.object({ filter: z.string().default('mine').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/boards/:id/checklists', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/boards/:id/cards', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/boards/:id/cards/:filter',
    sValidator(
      'param',
      z.object({
        id: z.string(),
        filter: z.enum(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/boards/:id/customFields', sValidator('param', z.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/boards/:id/labels',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ name: z.string(), color: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/lists',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({ name: z.string(), pos: z.string().default('top').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/lists/:filter',
    sValidator('param', z.object({ id: TrelloIDSchema, filter: ViewFilterSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/boards/:id/members', sValidator('param', z.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/boards/:id/members',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({
        email: z.email(),
        type: z.enum(['admin', 'normal', 'observer']).default('normal').exactOptional(),
      }),
    ),
    sValidator(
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
    sValidator('param', z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/memberships/:idMembership',
    sValidator('param', z.object({ id: TrelloIDSchema, idMembership: TrelloIDSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ value: z.enum(['bottom', 'top']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/myPrefs/idEmailList',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ value: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/myPrefs/showSidebar',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ value: z.stringbool() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/myPrefs/showSidebarActivity',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ value: z.stringbool() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/myPrefs/showSidebarBoardActions',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ value: z.stringbool() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:id/myPrefs/showSidebarMembers',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ value: z.stringbool() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/',
    sValidator(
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
    sValidator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:id/emailKey/generate',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:id/idTags',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ value: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:id/markAsViewed',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/boards/:id/boardPlugins', sValidator('param', z.object({ id: TrelloIDSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/boards/:id/boardPlugins',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator('query', z.object({ idPlugin: TrelloIDSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:id/boardPlugins/:idPlugin',
    sValidator('param', z.object({ id: TrelloIDSchema, idPlugin: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/plugins',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
      'query',
      z.object({ filter: z.enum(['enabled', 'available']).default('enabled').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:id/exports',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    sValidator(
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
    sValidator('param', z.object({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:id/exports/:idExport',
    sValidator('param', z.object({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/exports/:idExport/download',
    sValidator('param', z.object({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:id/exports/mostRecent',
    sValidator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
