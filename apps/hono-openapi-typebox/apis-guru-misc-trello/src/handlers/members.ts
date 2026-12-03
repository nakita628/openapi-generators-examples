import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          actions: Type.Optional(Type.String()),
          actions_entities: Type.Optional(Type.String()),
          actions_display: Type.Optional(Type.String()),
          actions_limit: Type.Optional(Type.String({ default: '50' })),
          action_fields: Type.Optional(Type.String({ default: 'all' })),
          action_since: Type.Optional(Type.String()),
          action_before: Type.Optional(Type.String()),
          cards: Type.Optional(Type.String({ default: 'none' })),
          card_fields: Type.Optional(Type.String({ default: 'all' })),
          card_members: Type.Optional(Type.String()),
          card_member_fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          card_attachments: Type.Optional(Type.String()),
          card_attachment_fields: Type.Optional(Type.String({ default: 'url and previews' })),
          card_stickers: Type.Optional(Type.String()),
          boards: Type.Optional(Type.String()),
          board_fields: Type.Optional(
            Type.String({ default: 'name, closed, idOrganization and pinned' }),
          ),
          board_actions: Type.Optional(Type.String()),
          board_actions_entities: Type.Optional(Type.String()),
          board_actions_display: Type.Optional(Type.String()),
          board_actions_format: Type.Optional(Type.String({ default: 'list' })),
          board_actions_since: Type.Optional(Type.String()),
          board_actions_limit: Type.Optional(Type.String({ default: '50' })),
          board_action_fields: Type.Optional(Type.String({ default: 'all' })),
          board_lists: Type.Optional(Type.String({ default: 'none' })),
          board_memberships: Type.Optional(Type.String({ default: 'none' })),
          board_organization: Type.Optional(Type.String()),
          board_organization_fields: Type.Optional(
            Type.String({ default: 'name and displayName' }),
          ),
          boardsInvited: Type.Optional(Type.String()),
          boardsInvited_fields: Type.Optional(
            Type.String({ default: 'name, closed, idOrganization and pinned' }),
          ),
          boardStars: Type.Optional(Type.String()),
          savedSearches: Type.Optional(Type.String()),
          organizations: Type.Optional(Type.String({ default: 'none' })),
          organization_fields: Type.Optional(Type.String({ default: 'all' })),
          organization_paid_account: Type.Optional(Type.String()),
          organizationsInvited: Type.Optional(Type.String({ default: 'none' })),
          organizationsInvited_fields: Type.Optional(Type.String({ default: 'all' })),
          notifications: Type.Optional(Type.String()),
          notifications_entities: Type.Optional(Type.String()),
          notifications_display: Type.Optional(Type.String()),
          notifications_limit: Type.Optional(Type.String({ default: '50' })),
          notification_fields: Type.Optional(Type.String({ default: 'all' })),
          notification_memberCreator: Type.Optional(Type.String()),
          notification_memberCreator_fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          notification_before: Type.Optional(Type.String()),
          notification_since: Type.Optional(Type.String()),
          tokens: Type.Optional(Type.String({ default: 'none' })),
          paid_account: Type.Optional(Type.String()),
          boardBackgrounds: Type.Optional(Type.String({ default: 'none' })),
          customBoardBackgrounds: Type.Optional(Type.String({ default: 'none' })),
          customStickers: Type.Optional(Type.String({ default: 'none' })),
          customEmoji: Type.Optional(Type.String({ default: 'none' })),
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MembersSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          entities: Type.Optional(Type.String()),
          display: Type.Optional(Type.String()),
          filter: Type.Optional(Type.String({ default: 'all' })),
          fields: Type.Optional(Type.String({ default: 'all' })),
          limit: Type.Optional(Type.String({ default: '50' })),
          format: Type.Optional(Type.String({ default: 'list' })),
          since: Type.Optional(Type.String()),
          before: Type.Optional(Type.String()),
          page: Type.Optional(Type.String({ default: '0' })),
          idModels: Type.Optional(Type.String()),
          member: Type.Optional(Type.String()),
          member_fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          memberCreator: Type.Optional(Type.String()),
          memberCreator_fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MembersAvatarSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MembersAvatarSourceSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MembersBioSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MembersBoardBackgroundsSchema)),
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
      toStandardSchemaV1(
        Type.Object({ idMember: Type.String(), idBoardBackground: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(
        Type.Object({ idMember: Type.String(), idBoardBackground: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MembersBoardBackgroundsSchema)),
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
      toStandardSchemaV1(
        Type.Object({ idMember: Type.String(), idBoardBackground: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MembersBoardStarsSchema)),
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
      toStandardSchemaV1(Type.Object({ idMember: Type.String(), idBoardStar: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ idMember: Type.String(), idBoardStar: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MembersBoardStarsSchema)),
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
      toStandardSchemaV1(Type.Object({ idMember: Type.String(), idBoardStar: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ idMember: Type.String(), idBoardStar: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MembersBoardStarsIdBoardSchema)),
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
      toStandardSchemaV1(Type.Object({ idMember: Type.String(), idBoardStar: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MembersBoardStarsPosSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String({ default: 'all' })),
          fields: Type.Optional(Type.String({ default: 'all' })),
          actions: Type.Optional(Type.String()),
          actions_entities: Type.Optional(Type.String()),
          actions_limit: Type.Optional(Type.String({ default: '50' })),
          actions_format: Type.Optional(Type.String({ default: 'list' })),
          actions_since: Type.Optional(Type.String()),
          action_fields: Type.Optional(Type.String({ default: 'all' })),
          memberships: Type.Optional(Type.String({ default: 'none' })),
          organization: Type.Optional(Type.String()),
          organization_fields: Type.Optional(Type.String({ default: 'name and displayName' })),
          lists: Type.Optional(Type.String({ default: 'none' })),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(Type.Object({ idMember: Type.String(), filter: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(Type.Object({ idMember: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          actions: Type.Optional(Type.String()),
          attachments: Type.Optional(Type.String()),
          attachment_fields: Type.Optional(Type.String({ default: 'all' })),
          stickers: Type.Optional(Type.String()),
          members: Type.Optional(Type.String()),
          member_fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          checkItemStates: Type.Optional(Type.String()),
          checklists: Type.Optional(Type.String({ default: 'none' })),
          limit: Type.Optional(Type.String()),
          since: Type.Optional(Type.String()),
          before: Type.Optional(Type.String()),
          filter: Type.Optional(Type.String({ default: 'visible' })),
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(Type.Object({ idMember: Type.String(), filter: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MembersCustomBoardBackgroundsSchema)),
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
      toStandardSchemaV1(
        Type.Object({ idMember: Type.String(), idBoardBackground: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(
        Type.Object({ idMember: Type.String(), idBoardBackground: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MembersCustomBoardBackgroundsSchema)),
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
      toStandardSchemaV1(
        Type.Object({ idMember: Type.String(), idBoardBackground: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MembersCustomEmojiSchema)),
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
      toStandardSchemaV1(Type.Object({ idMember: Type.String(), idCustomEmoji: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MembersCustomStickersSchema)),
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
      toStandardSchemaV1(Type.Object({ idMember: Type.String(), idCustomSticker: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(Type.Object({ idMember: Type.String(), idCustomSticker: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          tags: Type.String(),
          ixLastUpdate: Type.String(),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MembersFullNameSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MembersInitialsSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          entities: Type.Optional(Type.String()),
          display: Type.Optional(Type.String()),
          filter: Type.Optional(Type.String({ default: 'all' })),
          read_filter: Type.Optional(Type.String({ default: 'all' })),
          fields: Type.Optional(Type.String({ default: 'all' })),
          limit: Type.Optional(Type.String({ default: '50' })),
          page: Type.Optional(Type.String({ default: '0' })),
          before: Type.Optional(Type.String()),
          since: Type.Optional(Type.String()),
          memberCreator: Type.Optional(Type.String()),
          memberCreator_fields: Type.Optional(
            Type.String({ default: 'avatarHash, fullName, initials and username' }),
          ),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(Type.Object({ idMember: Type.String(), filter: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MembersOneTimeMessagesDismissedSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String({ default: 'all' })),
          fields: Type.Optional(Type.String({ default: 'all' })),
          paid_account: Type.Optional(Type.String()),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(Type.Object({ idMember: Type.String(), filter: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
      toStandardSchemaV1(Type.Object({ idMember: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PrefsColorBlindSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PrefsLocaleSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PrefsMinutesBetweenSummariesSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MembersSavedSearchesSchema)),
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
      toStandardSchemaV1(Type.Object({ idMember: Type.String(), idSavedSearch: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ idMember: Type.String(), idSavedSearch: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MembersSavedSearchesSchema)),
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
      toStandardSchemaV1(Type.Object({ idMember: Type.String(), idSavedSearch: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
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
      toStandardSchemaV1(Type.Object({ idMember: Type.String(), idSavedSearch: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MembersSavedSearchesNameSchema)),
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
      toStandardSchemaV1(Type.Object({ idMember: Type.String(), idSavedSearch: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MembersSavedSearchesPosSchema)),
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
      toStandardSchemaV1(Type.Object({ idMember: Type.String(), idSavedSearch: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MembersSavedSearchesQuerySchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String({ default: 'all' })),
          key: Type.String(),
          token: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ idMember: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(MembersUsernameSchema)),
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
      toStandardSchemaV1(Type.Object({ idMember: Type.String(), field: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ key: Type.String(), token: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
