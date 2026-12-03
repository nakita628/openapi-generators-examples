import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  MembersSchema,
  MembersAvatarSchema,
  MembersAvatarSourceSchema,
  MembersBioSchema,
  MembersBoardBackgroundsSchema,
  MembersBoardStarsSchema,
  MembersBoardStarsIdBoardSchema,
  MembersBoardStarsPosSchema,
  MembersCustomBoardBackgroundsSchema,
  MembersCustomEmojiSchema,
  MembersCustomStickersSchema,
  MembersFullNameSchema,
  MembersInitialsSchema,
  MembersOneTimeMessagesDismissedSchema,
  MembersSavedSearchesSchema,
  MembersSavedSearchesNameSchema,
  MembersSavedSearchesPosSchema,
  MembersSavedSearchesQuerySchema,
  MembersUsernameSchema,
  PrefsColorBlindSchema,
  PrefsLocaleSchema,
  PrefsMinutesBetweenSummariesSchema,
} from '../components'

export const membersHandler = new Hono()
  .get(
    '/members/:idMember',
    describeRoute({
      description:
        "If you specify 'me' as the username, this call will respond as if you had supplied the username associated with the supplied token",
      operationId: 'getMembersByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getMembersByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actions: Schema.optionalKey(Schema.String),
          actions_entities: Schema.optionalKey(Schema.String),
          actions_display: Schema.optionalKey(Schema.String),
          actions_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
          action_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          action_since: Schema.optionalKey(Schema.String),
          action_before: Schema.optionalKey(Schema.String),
          cards: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          card_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          card_members: Schema.optionalKey(Schema.String),
          card_member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          card_attachments: Schema.optionalKey(Schema.String),
          card_attachment_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('url and previews')),
          ),
          card_stickers: Schema.optionalKey(Schema.String),
          boards: Schema.optionalKey(Schema.String),
          board_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('name, closed, idOrganization and pinned'),
            ),
          ),
          board_actions: Schema.optionalKey(Schema.String),
          board_actions_entities: Schema.optionalKey(Schema.String),
          board_actions_display: Schema.optionalKey(Schema.String),
          board_actions_format: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('list')),
          ),
          board_actions_since: Schema.optionalKey(Schema.String),
          board_actions_limit: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('50')),
          ),
          board_action_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          board_lists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          board_memberships: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
          ),
          board_organization: Schema.optionalKey(Schema.String),
          board_organization_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('name and displayName')),
          ),
          boardsInvited: Schema.optionalKey(Schema.String),
          boardsInvited_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('name, closed, idOrganization and pinned'),
            ),
          ),
          boardStars: Schema.optionalKey(Schema.String),
          savedSearches: Schema.optionalKey(Schema.String),
          organizations: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          organization_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          organization_paid_account: Schema.optionalKey(Schema.String),
          organizationsInvited: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
          ),
          organizationsInvited_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          notifications: Schema.optionalKey(Schema.String),
          notifications_entities: Schema.optionalKey(Schema.String),
          notifications_display: Schema.optionalKey(Schema.String),
          notifications_limit: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('50')),
          ),
          notification_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          notification_memberCreator: Schema.optionalKey(Schema.String),
          notification_memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          notification_before: Schema.optionalKey(Schema.String),
          notification_since: Schema.optionalKey(Schema.String),
          tokens: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          paid_account: Schema.optionalKey(Schema.String),
          boardBackgrounds: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
          ),
          customBoardBackgrounds: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
          ),
          customStickers: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
          ),
          customEmoji: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember',
    describeRoute({
      operationId: 'updateMembersByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateMembersByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MembersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/actions',
    describeRoute({
      operationId: 'getMembersActionsByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getMembersActionsByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entities: Schema.optionalKey(Schema.String),
          display: Schema.optionalKey(Schema.String),
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
          format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('list'))),
          since: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          idModels: Schema.optionalKey(Schema.String),
          member: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          memberCreator: Schema.optionalKey(Schema.String),
          memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/avatar',
    describeRoute({
      operationId: 'addMembersAvatarByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addMembersAvatarByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MembersAvatarSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/avatarSource',
    describeRoute({
      operationId: 'updateMembersAvatarSourceByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateMembersAvatarSourceByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MembersAvatarSourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/bio',
    describeRoute({
      operationId: 'updateMembersBioByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateMembersBioByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MembersBioSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardBackgrounds',
    describeRoute({
      operationId: 'getMembersBoardBackgroundsByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getMembersBoardBackgroundsByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/boardBackgrounds',
    describeRoute({
      operationId: 'addMembersBoardBackgroundsByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addMembersBoardBackgroundsByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MembersBoardBackgroundsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardBackgrounds/:idBoardBackground',
    describeRoute({
      operationId: 'getMembersBoardBackgroundsByIdMemberByIdBoardBackground',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getMembersBoardBackgroundsByIdMemberByIdBoardBackground()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idMember: Schema.String, idBoardBackground: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/boardBackgrounds/:idBoardBackground',
    describeRoute({
      operationId: 'updateMembersBoardBackgroundsByIdMemberByIdBoardBackground',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateMembersBoardBackgroundsByIdMemberByIdBoardBackground()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idMember: Schema.String, idBoardBackground: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MembersBoardBackgroundsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:idMember/boardBackgrounds/:idBoardBackground',
    describeRoute({
      operationId: 'deleteMembersBoardBackgroundsByIdMemberByIdBoardBackground',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteMembersBoardBackgroundsByIdMemberByIdBoardBackground()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idMember: Schema.String, idBoardBackground: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardStars',
    describeRoute({
      operationId: 'getMembersBoardStarsByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getMembersBoardStarsByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/boardStars',
    describeRoute({
      operationId: 'addMembersBoardStarsByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addMembersBoardStarsByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MembersBoardStarsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardStars/:idBoardStar',
    describeRoute({
      operationId: 'getMembersBoardStarsByIdMemberByIdBoardStar',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getMembersBoardStarsByIdMemberByIdBoardStar()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idMember: Schema.String, idBoardStar: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/boardStars/:idBoardStar',
    describeRoute({
      operationId: 'updateMembersBoardStarsByIdMemberByIdBoardStar',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateMembersBoardStarsByIdMemberByIdBoardStar()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idMember: Schema.String, idBoardStar: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MembersBoardStarsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:idMember/boardStars/:idBoardStar',
    describeRoute({
      operationId: 'deleteMembersBoardStarsByIdMemberByIdBoardStar',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteMembersBoardStarsByIdMemberByIdBoardStar()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idMember: Schema.String, idBoardStar: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/boardStars/:idBoardStar/idBoard',
    describeRoute({
      operationId: 'updateMembersBoardStarsIdBoardByIdMemberByIdBoardStar',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateMembersBoardStarsIdBoardByIdMemberByIdBoardStar()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idMember: Schema.String, idBoardStar: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MembersBoardStarsIdBoardSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/boardStars/:idBoardStar/pos',
    describeRoute({
      operationId: 'updateMembersBoardStarsPosByIdMemberByIdBoardStar',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateMembersBoardStarsPosByIdMemberByIdBoardStar()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idMember: Schema.String, idBoardStar: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MembersBoardStarsPosSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boards',
    describeRoute({
      operationId: 'getMembersBoardsByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getMembersBoardsByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          actions: Schema.optionalKey(Schema.String),
          actions_entities: Schema.optionalKey(Schema.String),
          actions_limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
          actions_format: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('list')),
          ),
          actions_since: Schema.optionalKey(Schema.String),
          action_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          memberships: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          organization: Schema.optionalKey(Schema.String),
          organization_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('name and displayName')),
          ),
          lists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boards/:filter',
    describeRoute({
      operationId: 'getMembersBoardsByIdMemberByFilter',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getMembersBoardsByIdMemberByFilter()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String, filter: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardsInvited',
    describeRoute({
      operationId: 'getMembersBoardsInvitedByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getMembersBoardsInvitedByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardsInvited/:field',
    describeRoute({
      operationId: 'getMembersBoardsInvitedByIdMemberByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getMembersBoardsInvitedByIdMemberByField()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String, field: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/cards',
    describeRoute({
      operationId: 'getMembersCardsByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getMembersCardsByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actions: Schema.optionalKey(Schema.String),
          attachments: Schema.optionalKey(Schema.String),
          attachment_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          stickers: Schema.optionalKey(Schema.String),
          members: Schema.optionalKey(Schema.String),
          member_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          checkItemStates: Schema.optionalKey(Schema.String),
          checklists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
          limit: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('visible'))),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/cards/:filter',
    describeRoute({
      operationId: 'getMembersCardsByIdMemberByFilter',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getMembersCardsByIdMemberByFilter()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String, filter: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customBoardBackgrounds',
    describeRoute({
      operationId: 'getMembersCustomBoardBackgroundsByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getMembersCustomBoardBackgroundsByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/customBoardBackgrounds',
    describeRoute({
      operationId: 'addMembersCustomBoardBackgroundsByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addMembersCustomBoardBackgroundsByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MembersCustomBoardBackgroundsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customBoardBackgrounds/:idBoardBackground',
    describeRoute({
      operationId: 'getMembersCustomBoardBackgroundsByIdMemberByIdBoardBackground',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getMembersCustomBoardBackgroundsByIdMemberByIdBoardBackground()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idMember: Schema.String, idBoardBackground: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/customBoardBackgrounds/:idBoardBackground',
    describeRoute({
      operationId: 'updateMembersCustomBoardBackgroundsByIdMemberByIdBoardBackground',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateMembersCustomBoardBackgroundsByIdMemberByIdBoardBackground()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idMember: Schema.String, idBoardBackground: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MembersCustomBoardBackgroundsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:idMember/customBoardBackgrounds/:idBoardBackground',
    describeRoute({
      operationId: 'deleteMembersCustomBoardBackgroundsByIdMemberByIdBoardBackground',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteMembersCustomBoardBackgroundsByIdMemberByIdBoardBackground()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idMember: Schema.String, idBoardBackground: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customEmoji',
    describeRoute({
      description: 'This gets the list of all of the user’s uploaded emoji',
      operationId: 'getMembersCustomEmojiByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getMembersCustomEmojiByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/customEmoji',
    describeRoute({
      operationId: 'addMembersCustomEmojiByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addMembersCustomEmojiByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MembersCustomEmojiSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customEmoji/:idCustomEmoji',
    describeRoute({
      operationId: 'getMembersCustomEmojiByIdMemberByIdCustomEmoji',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getMembersCustomEmojiByIdMemberByIdCustomEmoji()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idMember: Schema.String, idCustomEmoji: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customStickers',
    describeRoute({
      description: 'This gets a list of all of the user’s uploaded stickers',
      operationId: 'getMembersCustomStickersByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getMembersCustomStickersByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/customStickers',
    describeRoute({
      operationId: 'addMembersCustomStickersByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addMembersCustomStickersByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MembersCustomStickersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customStickers/:idCustomSticker',
    describeRoute({
      operationId: 'getMembersCustomStickersByIdMemberByIdCustomSticker',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getMembersCustomStickersByIdMemberByIdCustomSticker()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idMember: Schema.String, idCustomSticker: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:idMember/customStickers/:idCustomSticker',
    describeRoute({
      operationId: 'deleteMembersCustomStickersByIdMemberByIdCustomSticker',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteMembersCustomStickersByIdMemberByIdCustomSticker()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idMember: Schema.String, idCustomSticker: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/deltas',
    describeRoute({
      operationId: 'getMembersDeltasByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getMembersDeltasByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.String,
          ixLastUpdate: Schema.String,
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/fullName',
    describeRoute({
      operationId: 'updateMembersFullNameByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateMembersFullNameByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MembersFullNameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/initials',
    describeRoute({
      operationId: 'updateMembersInitialsByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateMembersInitialsByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MembersInitialsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/notifications',
    describeRoute({
      description:
        'You can only read the notifications for the member associated with the supplied token',
      operationId: 'getMembersNotificationsByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getMembersNotificationsByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entities: Schema.optionalKey(Schema.String),
          display: Schema.optionalKey(Schema.String),
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          read_filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))),
          page: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
          before: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.String),
          memberCreator: Schema.optionalKey(Schema.String),
          memberCreator_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('avatarHash, fullName, initials and username'),
            ),
          ),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/notifications/:filter',
    describeRoute({
      operationId: 'getMembersNotificationsByIdMemberByFilter',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getMembersNotificationsByIdMemberByFilter()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String, filter: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/oneTimeMessagesDismissed',
    describeRoute({
      operationId: 'addMembersOneTimeMessagesDismissedByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addMembersOneTimeMessagesDismissedByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MembersOneTimeMessagesDismissedSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/organizations',
    describeRoute({
      operationId: 'getMembersOrganizationsByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getMembersOrganizationsByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          paid_account: Schema.optionalKey(Schema.String),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/organizations/:filter',
    describeRoute({
      operationId: 'getMembersOrganizationsByIdMemberByFilter',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getMembersOrganizationsByIdMemberByFilter()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String, filter: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/organizationsInvited',
    describeRoute({
      operationId: 'getMembersOrganizationsInvitedByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getMembersOrganizationsInvitedByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/organizationsInvited/:field',
    describeRoute({
      operationId: 'getMembersOrganizationsInvitedByIdMemberByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getMembersOrganizationsInvitedByIdMemberByField()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String, field: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/prefs/colorBlind',
    describeRoute({
      operationId: 'updateMembersPrefsColorBlindByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateMembersPrefsColorBlindByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PrefsColorBlindSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/prefs/locale',
    describeRoute({
      operationId: 'updateMembersPrefsLocaleByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateMembersPrefsLocaleByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PrefsLocaleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/prefs/minutesBetweenSummaries',
    describeRoute({
      operationId: 'updateMembersPrefsMinutesBetweenSummariesByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateMembersPrefsMinutesBetweenSummariesByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(PrefsMinutesBetweenSummariesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/savedSearches',
    describeRoute({
      operationId: 'getMembersSavedSearchesByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getMembersSavedSearchesByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/savedSearches',
    describeRoute({
      operationId: 'addMembersSavedSearchesByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'addMembersSavedSearchesByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MembersSavedSearchesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/savedSearches/:idSavedSearch',
    describeRoute({
      operationId: 'getMembersSavedSearchesByIdMemberByIdSavedSearch',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getMembersSavedSearchesByIdMemberByIdSavedSearch()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idMember: Schema.String, idSavedSearch: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/savedSearches/:idSavedSearch',
    describeRoute({
      operationId: 'updateMembersSavedSearchesByIdMemberByIdSavedSearch',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateMembersSavedSearchesByIdMemberByIdSavedSearch()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idMember: Schema.String, idSavedSearch: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MembersSavedSearchesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:idMember/savedSearches/:idSavedSearch',
    describeRoute({
      operationId: 'deleteMembersSavedSearchesByIdMemberByIdSavedSearch',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'deleteMembersSavedSearchesByIdMemberByIdSavedSearch()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idMember: Schema.String, idSavedSearch: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/savedSearches/:idSavedSearch/name',
    describeRoute({
      operationId: 'updateMembersSavedSearchesNameByIdMemberByIdSavedSearch',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateMembersSavedSearchesNameByIdMemberByIdSavedSearch()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idMember: Schema.String, idSavedSearch: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MembersSavedSearchesNameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/savedSearches/:idSavedSearch/pos',
    describeRoute({
      operationId: 'updateMembersSavedSearchesPosByIdMemberByIdSavedSearch',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateMembersSavedSearchesPosByIdMemberByIdSavedSearch()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idMember: Schema.String, idSavedSearch: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MembersSavedSearchesPosSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/savedSearches/:idSavedSearch/query',
    describeRoute({
      operationId: 'updateMembersSavedSearchesQueryByIdMemberByIdSavedSearch',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateMembersSavedSearchesQueryByIdMemberByIdSavedSearch()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ idMember: Schema.String, idSavedSearch: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MembersSavedSearchesQuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/tokens',
    describeRoute({
      operationId: 'getMembersTokensByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'getMembersTokensByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
          key: Schema.String,
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/username',
    describeRoute({
      operationId: 'updateMembersUsernameByIdMember',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      security: [{ api_key: [] }, { api_token: [] }],
      summary: 'updateMembersUsernameByIdMember()',
      tags: ['member'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(MembersUsernameSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/:field',
    describeRoute({
      operationId: 'getMembersByIdMemberByField',
      responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
      summary: 'getMembersByIdMemberByField()',
      tags: ['member'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ idMember: Schema.String, field: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
