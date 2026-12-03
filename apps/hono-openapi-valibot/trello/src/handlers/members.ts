import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.union([MemberSchema])) } },
        },
      },
    }),
    validator('param', v.object({ id: v.union([TrelloIDSchema, v.string()]) })),
    validator(
      'query',
      v.object({
        actions: v.optional(v.string()),
        boards: v.optional(v.string()),
        boardBackgrounds: v.optional(
          v.picklist(['all', 'custom', 'default', 'none', 'premium']),
          'none',
        ),
        boardsInvited: v.optional(
          v.picklist([
            'closed',
            'members',
            'open',
            'organization',
            'pinned',
            'public',
            'starred',
            'unpinned',
          ]),
        ),
        boardsInvited_fields: v.optional(BoardFieldsSchema, 'name,closed,idOrganization,pinned'),
        boardStars: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        cards: v.optional(v.string(), 'none'),
        customBoardBackgrounds: v.optional(v.picklist(['all', 'none']), 'none'),
        customEmoji: v.optional(v.picklist(['all', 'none']), 'none'),
        customStickers: v.optional(v.picklist(['all', 'none']), 'none'),
        fields: v.optional(MemberFieldsSchema, 'all'),
        notifications: v.optional(v.string()),
        organizations: v.optional(v.picklist(['all', 'members', 'none', 'public']), 'none'),
        organization_fields: v.optional(OrganizationFieldsSchema, 'all'),
        organization_paid_account: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        organizationsInvited: v.optional(v.picklist(['all', 'members', 'none', 'public']), 'none'),
        organizationsInvited_fields: v.optional(OrganizationFieldsSchema, 'all'),
        paid_account: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        savedSearches: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        tokens: v.optional(v.picklist(['all', 'none']), 'none'),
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
          content: { 'application/json': { schema: resolver(v.union([MemberSchema])) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.partial(
        v.object({
          fullName: v.string(),
          initials: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
          username: v.string(),
          bio: v.string(),
          avatarSource: v.picklist(['gravatar', 'none', 'upload']),
          'prefs/colorBlind': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'prefs/locale': v.string(),
          'prefs/minutesBetweenSummaries': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(v.union([MemberSchema])) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema, field: MemberFieldsSchema })),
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
          content: { 'application/json': { schema: resolver(v.array(v.union([MemberSchema]))) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.partial(v.object({ filter: v.string() }))),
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
            'application/json': { schema: resolver(v.array(v.union([BoardBackgroundSchema]))) },
          },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        filter: v.optional(v.picklist(['all', 'custom', 'default', 'none', 'premium']), 'all'),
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
            'application/json': { schema: resolver(v.array(v.union([BoardBackgroundSchema]))) },
          },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ file: v.file() })),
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
    validator('param', v.object({ id: TrelloIDSchema, idBackground: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        fields: v.optional(
          v.picklist(['all', 'brightness', 'fullSizeUrl', 'scaled', 'tile']),
          'all',
        ),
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
    validator('param', v.object({ id: TrelloIDSchema, idBackground: TrelloIDSchema })),
    validator(
      'query',
      v.partial(
        v.object({
          brightness: v.picklist(['dark', 'light', 'unknown']),
          tile: v.pipe(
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
    validator('param', v.object({ id: TrelloIDSchema, idBackground: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema })),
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
          content: { 'application/json': { schema: resolver(v.array(BoardStarsSchema)) } },
        },
      },
    }),
    validator('param', v.object({ id: v.union([TrelloIDSchema, v.string()]) })),
    validator(
      'query',
      v.object({
        idBoard: TrelloIDSchema,
        pos: v.union([
          v.picklist(['top', 'bottom']),
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1293.5] }),
          ),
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
    validator('param', v.object({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
    validator(
      'query',
      v.partial(
        v.object({
          pos: v.union([
            v.picklist(['top', 'bottom']),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({
                  type: 'number',
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1293.5] }),
            ),
          ]),
        }),
      ),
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
    validator('param', v.object({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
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
          content: { 'application/json': { schema: resolver(v.array(BoardSchema)) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        filter: v.optional(
          v.picklist(['all', 'closed', 'members', 'open', 'organization', 'public', 'starred']),
          'all',
        ),
        fields: v.optional(BoardFieldsSchema, 'all'),
        lists: v.optional(v.picklist(['all', 'closed', 'none', 'open']), 'none'),
        organization: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        organization_fields: v.optional(OrganizationFieldsSchema, 'name,displayName'),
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
          content: { 'application/json': { schema: resolver(v.array(BoardSchema)) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ fields: v.optional(BoardFieldsSchema, 'all') })),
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
          content: { 'application/json': { schema: resolver(v.array(CardSchema)) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        filter: v.optional(
          v.picklist(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible']),
          'visible',
        ),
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
          content: { 'application/json': { schema: resolver(v.array(BoardBackgroundSchema)) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ file: v.file() })),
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
      v.object({ id: v.union([TrelloIDSchema, v.string()]), idBackground: TrelloIDSchema }),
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
      v.object({ id: v.union([TrelloIDSchema, v.string()]), idBackground: TrelloIDSchema }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          brightness: v.picklist(['dark', 'light', 'unknown']),
          tile: v.pipe(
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
      v.object({ id: v.union([TrelloIDSchema, v.string()]), idBackground: TrelloIDSchema }),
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
          content: { 'application/json': { schema: resolver(v.array(CustomEmojiSchema)) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        file: v.file(),
        name: v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
      }),
    ),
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
    validator('param', v.object({ id: TrelloIDSchema, idEmoji: TrelloIDSchema })),
    validator('query', v.object({ fields: v.optional(v.picklist(['name', 'url', 'all']), 'all') })),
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
          content: { 'application/json': { schema: resolver(v.array(CustomStickerSchema)) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ file: v.file() })),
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
    validator('param', v.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
    validator(
      'query',
      v.object({ fields: v.optional(v.picklist(['scaled', 'url', 'all']), 'all') }),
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
    validator('param', v.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema })),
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
          content: { 'application/json': { schema: resolver(v.array(NotificationSchema)) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        entities: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        display: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        filter: v.optional(v.string(), 'all'),
        read_filter: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'all'),
        limit: v.pipe(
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
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        page: v.pipe(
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
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        before: v.optional(v.string()),
        since: v.optional(v.string()),
        memberCreator: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        memberCreator_fields: v.optional(v.string(), 'avatarHash,fullName,initials,username'),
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
          content: { 'application/json': { schema: resolver(v.array(OrganizationSchema)) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        filter: v.optional(v.picklist(['all', 'members', 'none', 'public']), 'all'),
        fields: v.optional(OrganizationFieldsSchema, 'all'),
        paid_account: v.optional(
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
          content: { 'application/json': { schema: resolver(v.array(OrganizationSchema)) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ fields: v.optional(OrganizationFieldsSchema, 'all') })),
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
          content: { 'application/json': { schema: resolver(v.array(SavedSearchSchema)) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        name: v.string(),
        query: v.string(),
        pos: v.union([
          v.picklist(['top', 'bottom']),
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1293.5] }),
          ),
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
    validator('param', v.object({ id: v.string(), idSearch: v.string() })),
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
    validator('param', v.object({ id: v.string(), idSearch: v.string() })),
    validator(
      'query',
      v.partial(v.object({ name: v.string(), query: v.string(), pos: v.string() })),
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
    validator('param', v.object({ id: v.string(), idSearch: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.array(TokenSchema)) } },
        },
      },
    }),
    validator('param', v.object({ id: TrelloIDSchema })),
    validator(
      'query',
      v.object({
        webhooks: v.optional(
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
    validator('param', v.object({ id: v.string() })),
    validator('query', v.object({ file: v.file() })),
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
    validator('param', v.object({ id: TrelloIDSchema })),
    validator('query', v.object({ value: TrelloIDSchema })),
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
            'application/json': { schema: resolver(v.array(NotificationChannelSettingsSchema)) },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.union([TrelloIDSchema, v.string()]) })),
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
    validator('param', v.object({ id: v.union([TrelloIDSchema, v.string()]) })),
    validator(
      'json',
      v.object({
        channel: ChannelSchema,
        blockedKeys: v.pipe(
          v.union([BlockedKeySchema, v.array(BlockedKeySchema)]),
          v.description('Blocked key or array of blocked keys.'),
        ),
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
      v.object({ id: v.union([TrelloIDSchema, v.string()]), channel: ChannelSchema }),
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
      v.object({ id: v.union([TrelloIDSchema, v.string()]), channel: ChannelSchema }),
    ),
    validator(
      'json',
      v.object({
        blockedKeys: v.pipe(
          v.union([BlockedKeySchema, v.array(BlockedKeySchema)]),
          v.description('Singular key or array of notification keys'),
        ),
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
      v.object({
        id: v.union([TrelloIDSchema, v.string()]),
        channel: ChannelSchema,
        blockedKeys: BlockedKeySchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
