import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BlockedKeySchema,
  BoardFieldsSchema,
  BoardSchema,
  BoardBackgroundSchema,
  BoardStarsSchema,
  ChannelSchema,
  CardSchema,
  CustomEmojiSchema,
  CustomStickerSchema,
  TrelloIDSchema,
  MemberFieldsSchema,
  MemberSchema,
  NotificationSchema,
  NotificationChannelSettingsSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
  SavedSearchSchema,
  TokenSchema,
} from '../components'

export const membersHandler = new Hono()
  .get(
    '/members/:id',
    describeRoute({
      tags: [],
      summary: 'Get a Member',
      description: 'Get a member',
      operationId: 'get-members=id',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(z.xor([MemberSchema])) } },
        },
      },
    }),
    validator('param', z.object({ id: z.union([TrelloIDSchema, z.string()]) })),
    validator(
      'query',
      z.object({
        actions: z.string().exactOptional(),
        boards: z.string().exactOptional(),
        boardBackgrounds: z
          .enum(['all', 'custom', 'default', 'none', 'premium'])
          .default('none')
          .exactOptional(),
        boardsInvited: z
          .enum([
            'closed',
            'members',
            'open',
            'organization',
            'pinned',
            'public',
            'starred',
            'unpinned',
          ])
          .exactOptional(),
        boardsInvited_fields: BoardFieldsSchema.default(
          'name,closed,idOrganization,pinned',
        ).exactOptional(),
        boardStars: z.stringbool().default(false).exactOptional(),
        cards: z.string().default('none').exactOptional(),
        customBoardBackgrounds: z.enum(['all', 'none']).default('none').exactOptional(),
        customEmoji: z.enum(['all', 'none']).default('none').exactOptional(),
        customStickers: z.enum(['all', 'none']).default('none').exactOptional(),
        fields: MemberFieldsSchema.default('all').exactOptional(),
        notifications: z.string().exactOptional(),
        organizations: z.enum(['all', 'members', 'none', 'public']).default('none').exactOptional(),
        organization_fields: OrganizationFieldsSchema.default('all').exactOptional(),
        organization_paid_account: z.stringbool().default(false).exactOptional(),
        organizationsInvited: z
          .enum(['all', 'members', 'none', 'public'])
          .default('none')
          .exactOptional(),
        organizationsInvited_fields: OrganizationFieldsSchema.default('all').exactOptional(),
        paid_account: z.stringbool().default(false).exactOptional(),
        savedSearches: z.stringbool().default(false).exactOptional(),
        tokens: z.enum(['all', 'none']).default('none').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id',
    describeRoute({
      tags: [],
      summary: 'Update a Member',
      description: 'Update a Member',
      operationId: 'put-members-id',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(z.xor([MemberSchema])) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        fullName: z.string().exactOptional(),
        initials: z.string().min(1).max(4).exactOptional(),
        username: z.string().exactOptional(),
        bio: z.string().exactOptional(),
        avatarSource: z.enum(['gravatar', 'none', 'upload']).exactOptional(),
        'prefs/colorBlind': z.stringbool().exactOptional(),
        'prefs/locale': z.string().exactOptional(),
        'prefs/minutesBetweenSummaries': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/:field',
    describeRoute({
      tags: [],
      summary: 'Get a field on a Member',
      description: 'Get a particular property of a member',
      operationId: 'get-members-id-field',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(z.xor([MemberSchema])) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema, field: MemberFieldsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/actions',
    describeRoute({
      tags: [],
      summary: "Get a Member's Actions",
      description: 'List the actions for a member',
      operationId: 'get-members-id-actions',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(z.array(z.xor([MemberSchema]))) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ filter: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardBackgrounds',
    describeRoute({
      tags: [],
      summary: "Get Member's custom Board backgrounds",
      description: "Get a member's custom board backgrounds",
      operationId: 'get-members-id-boardbackgrounds',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(z.array(z.xor([BoardBackgroundSchema]))) },
          },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        filter: z
          .enum(['all', 'custom', 'default', 'none', 'premium'])
          .default('all')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/boardBackgrounds',
    describeRoute({
      tags: [],
      summary: 'Upload new boardBackground for Member',
      description: 'Upload a new boardBackground',
      operationId: 'post-members-id-boardbackgrounds-1',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(z.array(z.xor([BoardBackgroundSchema]))) },
          },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ file: z.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardBackgrounds/:idBackground',
    describeRoute({
      tags: [],
      summary: 'Get a boardBackground of a Member',
      description: "Get a member's board background",
      operationId: 'get-members-id-boardbackgrounds-idbackground',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(BoardBackgroundSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema, idBackground: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        fields: z
          .enum(['all', 'brightness', 'fullSizeUrl', 'scaled', 'tile'])
          .default('all')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/boardBackgrounds/:idBackground',
    describeRoute({
      tags: [],
      summary: "Update a Member's custom Board background",
      description: 'Update a board background',
      operationId: 'put-members-id-boardbackgrounds-idbackground',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(BoardBackgroundSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema, idBackground: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        brightness: z.enum(['dark', 'light', 'unknown']).exactOptional(),
        tile: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/boardBackgrounds/:idBackground',
    describeRoute({
      tags: [],
      summary: "Delete a Member's custom Board background",
      description: 'Delete a board background',
      operationId: 'delete-members-id-boardbackgrounds-idbackground',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ id: TrelloIDSchema, idBackground: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardStars',
    describeRoute({
      tags: [],
      summary: "Get a Member's boardStars",
      description: "List a member's board stars",
      operationId: 'get-members-id-boardstars',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/boardStars',
    describeRoute({
      tags: [],
      summary: 'Create Star for Board',
      description: 'Star a new board on behalf of a Member',
      operationId: 'post-members-id-boardstars',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(z.array(BoardStarsSchema)) } },
        },
      },
    }),
    validator('param', z.object({ id: z.union([TrelloIDSchema, z.string()]) })),
    validator(
      'query',
      z.object({
        idBoard: TrelloIDSchema,
        pos: z.union([
          z.enum(['top', 'bottom']),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ examples: [1293.5] }),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardStars/:idStar',
    describeRoute({
      tags: [],
      summary: 'Get a boardStar of Member',
      description: 'Get a specific boardStar',
      operationId: 'get-members-id-boardstars-idstar',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(BoardStarsSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/boardStars/:idStar',
    describeRoute({
      tags: [],
      summary: 'Update the position of a boardStar of Member',
      description: 'Update the position of a starred board',
      operationId: 'put-members-id-boardstars-idstar',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        pos: z
          .union([
            z.enum(['top', 'bottom']),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32(),
              )
              .meta({ examples: [1293.5] }),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/boardStars/:idStar',
    describeRoute({
      tags: [],
      summary: 'Delete Star for Board',
      description: 'Unstar a board',
      operationId: 'delete-members-id-boardstars-idstar',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boards',
    describeRoute({
      tags: [],
      summary: 'Get Boards that Member belongs to',
      description: 'Lists the boards that the user is a member of.',
      operationId: 'get-members-id-boards',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(z.array(BoardSchema)) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        filter: z
          .enum(['all', 'closed', 'members', 'open', 'organization', 'public', 'starred'])
          .default('all')
          .exactOptional(),
        fields: BoardFieldsSchema.default('all').exactOptional(),
        lists: z.enum(['all', 'closed', 'none', 'open']).default('none').exactOptional(),
        organization: z.stringbool().default(false).exactOptional(),
        organization_fields: OrganizationFieldsSchema.default('name,displayName').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/boardsInvited',
    describeRoute({
      tags: [],
      summary: 'Get Boards the Member has been invited to',
      description: 'Get the boards the member has been invited to',
      operationId: 'get-members-id-boardsinvited',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(z.array(BoardSchema)) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ fields: BoardFieldsSchema.default('all').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/cards',
    describeRoute({
      tags: [],
      summary: 'Get Cards the Member is on',
      description: 'Gets the cards a member is on',
      operationId: 'get-members-id-cards',
      security: [{ OAuth2: ['read:board:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(z.array(CardSchema)) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        filter: z
          .enum(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible'])
          .default('visible')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customBoardBackgrounds',
    describeRoute({
      tags: [],
      summary: "Get a Member's custom Board Backgrounds",
      description: "Get a member's custom board backgrounds",
      operationId: 'get-members-id-customboardbackgrounds',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(z.array(BoardBackgroundSchema)) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/customBoardBackgrounds',
    describeRoute({
      tags: [],
      summary: 'Create a new custom Board Background',
      description: 'Upload a new custom board background',
      operationId: 'membersidcustomboardbackgrounds-1',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(BoardBackgroundSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ file: z.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customBoardBackgrounds/:idBackground',
    describeRoute({
      tags: [],
      summary: 'Get custom Board Background of Member',
      description: 'Get a specific custom board background',
      operationId: 'get-members-id-customboardbackgrounds-idbackground',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(BoardBackgroundSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ id: z.union([TrelloIDSchema, z.string()]), idBackground: TrelloIDSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/customBoardBackgrounds/:idBackground',
    describeRoute({
      tags: [],
      summary: 'Update custom Board Background of Member',
      description: 'Update a specific custom board background',
      operationId: 'put-members-id-customboardbackgrounds-idbackground',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(BoardBackgroundSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ id: z.union([TrelloIDSchema, z.string()]), idBackground: TrelloIDSchema }),
    ),
    validator(
      'query',
      z.object({
        brightness: z.enum(['dark', 'light', 'unknown']).exactOptional(),
        tile: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/customBoardBackgrounds/:idBackground',
    describeRoute({
      tags: [],
      summary: 'Delete custom Board Background of Member',
      description: 'Delete a specific custom board background',
      operationId: 'delete-members-id-customboardbackgrounds-idbackground',
      security: [{ OAuth2: [] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'param',
      z.object({ id: z.union([TrelloIDSchema, z.string()]), idBackground: TrelloIDSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customEmoji',
    describeRoute({
      tags: [],
      summary: "Get a Member's customEmojis",
      description: "Get a Member's uploaded custom Emojis",
      operationId: 'get-members-id-customemoji',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(z.array(CustomEmojiSchema)) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/customEmoji',
    describeRoute({
      tags: [],
      summary: 'Create custom Emoji for Member',
      description: 'Create a new custom Emoji',
      operationId: 'post-members-id-customemoji',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CustomEmojiSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ file: z.file(), name: z.string().min(2).max(64) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customEmoji/:idEmoji',
    describeRoute({
      tags: [],
      summary: "Get a Member's custom Emoji",
      description: "Get a Member's custom Emoji",
      operationId: 'membersidcustomemojiidemoji',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CustomEmojiSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema, idEmoji: TrelloIDSchema })),
    validator(
      'query',
      z.object({ fields: z.enum(['name', 'url', 'all']).default('all').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customStickers',
    describeRoute({
      tags: [],
      summary: "Get Member's custom Stickers",
      description: "Get a Member's uploaded stickers",
      operationId: 'get-members-id-customstickers',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(z.array(CustomStickerSchema)) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/customStickers',
    describeRoute({
      tags: [],
      summary: 'Create custom Sticker for Member',
      description: 'Upload a new custom sticker',
      operationId: 'post-members-id-customstickers',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CustomStickerSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ file: z.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/customStickers/:idSticker',
    describeRoute({
      tags: [],
      summary: "Get a Member's custom Sticker",
      description: "Get a Member's custom Sticker",
      operationId: 'get-members-id-customstickers-idsticker',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CustomStickerSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    validator(
      'query',
      z.object({ fields: z.enum(['scaled', 'url', 'all']).default('all').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/customStickers/:idSticker',
    describeRoute({
      tags: [],
      summary: "Delete a Member's custom Sticker",
      description: "Delete a Member's custom Sticker",
      operationId: 'delete-members-id-customstickers-idsticker',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/notifications',
    describeRoute({
      tags: [],
      summary: "Get Member's Notifications",
      description: "Get a member's notifications",
      operationId: 'get-members-id-notifications',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(z.array(NotificationSchema)) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        entities: z.stringbool().default(false).exactOptional(),
        display: z.stringbool().default(false).exactOptional(),
        filter: z.string().default('all').exactOptional(),
        read_filter: z.string().default('all').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        before: z.string().exactOptional(),
        since: z.string().exactOptional(),
        memberCreator: z.stringbool().default(true).exactOptional(),
        memberCreator_fields: z
          .string()
          .default('avatarHash,fullName,initials,username')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/organizations',
    describeRoute({
      tags: [],
      summary: "Get Member's Organizations",
      description: "Get a member's Workspaces",
      operationId: 'get-members-id-organizations',
      security: [{ OAuth2: ['read:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(z.array(OrganizationSchema)) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        filter: z.enum(['all', 'members', 'none', 'public']).default('all').exactOptional(),
        fields: OrganizationFieldsSchema.default('all').exactOptional(),
        paid_account: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/organizationsInvited',
    describeRoute({
      tags: [],
      summary: 'Get Organizations a Member has been invited to',
      description: "Get a member's Workspaces they have been invited to",
      operationId: 'get-members-id-organizationsinvited',
      security: [{ OAuth2: ['read:organization:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(z.array(OrganizationSchema)) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({ fields: OrganizationFieldsSchema.default('all').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/savedSearches',
    describeRoute({
      tags: [],
      summary: "Get Member's saved searched",
      description: 'List the saved searches of a Member',
      operationId: 'get-members-id-savedsearches',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(z.array(SavedSearchSchema)) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/savedSearches',
    describeRoute({
      tags: [],
      summary: 'Create saved Search for Member',
      description: 'Create a saved search',
      operationId: 'post-members-id-savedsearches',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SavedSearchSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator(
      'query',
      z.object({
        name: z.string(),
        query: z.string(),
        pos: z.union([
          z.enum(['top', 'bottom']),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.float32(),
            )
            .meta({ examples: [1293.5] }),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/savedSearches/:idSearch',
    describeRoute({
      tags: [],
      summary: 'Get a saved search',
      description: 'Get a saved search',
      operationId: 'get-members-id-savedsearches-idsearch',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SavedSearchSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string(), idSearch: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/savedSearches/:idSearch',
    describeRoute({
      tags: [],
      summary: 'Update a saved search',
      description: 'Update a saved search',
      operationId: 'put-members-id-savedsearches-idsearch',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(SavedSearchSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string(), idSearch: z.string() })),
    validator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        query: z.string().exactOptional(),
        pos: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:id/savedSearches/:idSearch',
    describeRoute({
      tags: [],
      summary: 'Delete a saved search',
      description: 'Delete a saved search',
      operationId: 'delete-members-id-savedsearches-idsearch',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ id: z.string(), idSearch: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/tokens',
    describeRoute({
      tags: [],
      summary: "Get Member's Tokens",
      description: 'List a members app tokens',
      operationId: 'get-members-id-tokens',
      security: [{ OAuth2: ['read:member:trello', 'write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(z.array(TokenSchema)) } },
        },
      },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ webhooks: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/avatar',
    describeRoute({
      tags: [],
      summary: 'Create Avatar for Member',
      description: 'Create a new avatar for a member',
      operationId: 'membersidavatar',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ file: z.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:id/oneTimeMessagesDismissed',
    describeRoute({
      tags: [],
      summary: 'Dismiss a message for Member',
      description: 'Dismiss a message',
      operationId: 'post-members-id-onetimemessagesdismissed',
      deprecated: false,
      responses: { '200': { description: 'Success' } },
    }),
    validator('param', z.object({ id: TrelloIDSchema })),
    validator('query', z.object({ value: TrelloIDSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/notificationChannelSettings',
    describeRoute({
      tags: [],
      summary: "Get a Member's notification channel settings",
      description: "Get a member's notification channel settings",
      operationId: 'get-members-id-notificationChannelSettings',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(z.array(NotificationChannelSettingsSchema)) },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.union([TrelloIDSchema, z.string()]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/notificationChannelSettings',
    describeRoute({
      tags: [],
      summary: 'Update blocked notification keys of Member on a channel',
      description: 'Update blocked notification keys of Member on a specific channel',
      operationId: 'put-members-id-notificationChannelSettings',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(NotificationChannelSettingsSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.union([TrelloIDSchema, z.string()]) })),
    validator(
      'json',
      z.object({
        channel: ChannelSchema,
        blockedKeys: z
          .xor([BlockedKeySchema, z.array(BlockedKeySchema)])
          .meta({ description: 'Blocked key or array of blocked keys.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:id/notificationChannelSettings/:channel',
    describeRoute({
      tags: [],
      summary: 'Get blocked notification keys of Member on this channel',
      description: 'Get blocked notification keys of Member on a specific channel',
      operationId: 'get-members-id-notificationChannelSettings-channel',
      security: [{ OAuth2: ['read:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(NotificationChannelSettingsSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ id: z.union([TrelloIDSchema, z.string()]), channel: ChannelSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/notificationChannelSettings/:channel',
    describeRoute({
      tags: [],
      summary: 'Update blocked notification keys of Member on a channel',
      description: 'Update blocked notification keys of Member on a specific channel',
      operationId: 'put-members-id-notificationChannelSettings-channel',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(NotificationChannelSettingsSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ id: z.union([TrelloIDSchema, z.string()]), channel: ChannelSchema }),
    ),
    validator(
      'json',
      z.object({
        blockedKeys: z
          .xor([BlockedKeySchema, z.array(BlockedKeySchema)])
          .meta({ description: 'Singular key or array of notification keys' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:id/notificationChannelSettings/:channel/:blockedKeys',
    describeRoute({
      tags: [],
      summary: 'Update blocked notification keys of Member on a channel',
      description: 'Update blocked notification keys of Member on a specific channel',
      operationId: 'put-members-id-notificationChannelSettings-channel-blockedKeys',
      security: [{ OAuth2: ['write:member:trello'] }],
      deprecated: false,
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(NotificationChannelSettingsSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.union([TrelloIDSchema, z.string()]),
        channel: ChannelSchema,
        blockedKeys: BlockedKeySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
