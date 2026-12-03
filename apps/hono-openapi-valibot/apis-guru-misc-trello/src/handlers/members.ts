import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ idMember: v.string() })),
    validator(
      'query',
      v.object({
        actions: v.optional(v.string()),
        actions_entities: v.optional(v.string()),
        actions_display: v.optional(v.string()),
        actions_limit: v.optional(v.string(), '50'),
        action_fields: v.optional(v.string(), 'all'),
        action_since: v.optional(v.string()),
        action_before: v.optional(v.string()),
        cards: v.optional(v.string(), 'none'),
        card_fields: v.optional(v.string(), 'all'),
        card_members: v.optional(v.string()),
        card_member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        card_attachments: v.optional(v.string()),
        card_attachment_fields: v.optional(v.string(), 'url and previews'),
        card_stickers: v.optional(v.string()),
        boards: v.optional(v.string()),
        board_fields: v.optional(v.string(), 'name, closed, idOrganization and pinned'),
        board_actions: v.optional(v.string()),
        board_actions_entities: v.optional(v.string()),
        board_actions_display: v.optional(v.string()),
        board_actions_format: v.optional(v.string(), 'list'),
        board_actions_since: v.optional(v.string()),
        board_actions_limit: v.optional(v.string(), '50'),
        board_action_fields: v.optional(v.string(), 'all'),
        board_lists: v.optional(v.string(), 'none'),
        board_memberships: v.optional(v.string(), 'none'),
        board_organization: v.optional(v.string()),
        board_organization_fields: v.optional(v.string(), 'name and displayName'),
        boardsInvited: v.optional(v.string()),
        boardsInvited_fields: v.optional(v.string(), 'name, closed, idOrganization and pinned'),
        boardStars: v.optional(v.string()),
        savedSearches: v.optional(v.string()),
        organizations: v.optional(v.string(), 'none'),
        organization_fields: v.optional(v.string(), 'all'),
        organization_paid_account: v.optional(v.string()),
        organizationsInvited: v.optional(v.string(), 'none'),
        organizationsInvited_fields: v.optional(v.string(), 'all'),
        notifications: v.optional(v.string()),
        notifications_entities: v.optional(v.string()),
        notifications_display: v.optional(v.string()),
        notifications_limit: v.optional(v.string(), '50'),
        notification_fields: v.optional(v.string(), 'all'),
        notification_memberCreator: v.optional(v.string()),
        notification_memberCreator_fields: v.optional(
          v.string(),
          'avatarHash, fullName, initials and username',
        ),
        notification_before: v.optional(v.string()),
        notification_since: v.optional(v.string()),
        tokens: v.optional(v.string(), 'none'),
        paid_account: v.optional(v.string()),
        boardBackgrounds: v.optional(v.string(), 'none'),
        customBoardBackgrounds: v.optional(v.string(), 'none'),
        customStickers: v.optional(v.string(), 'none'),
        customEmoji: v.optional(v.string(), 'none'),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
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
    validator('param', v.object({ idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', MembersSchema),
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
    validator('param', v.object({ idMember: v.string() })),
    validator(
      'query',
      v.object({
        entities: v.optional(v.string()),
        display: v.optional(v.string()),
        filter: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'all'),
        limit: v.optional(v.string(), '50'),
        format: v.optional(v.string(), 'list'),
        since: v.optional(v.string()),
        before: v.optional(v.string()),
        page: v.optional(v.string(), '0'),
        idModels: v.optional(v.string()),
        member: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        memberCreator: v.optional(v.string()),
        memberCreator_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        key: v.string(),
        token: v.string(),
      }),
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
    validator('param', v.object({ idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', MembersAvatarSchema),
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
    validator('param', v.object({ idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', MembersAvatarSourceSchema),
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
    validator('param', v.object({ idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', MembersBioSchema),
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
    validator('param', v.object({ idMember: v.string() })),
    validator(
      'query',
      v.object({ filter: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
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
    validator('param', v.object({ idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', MembersBoardBackgroundsSchema),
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
    validator('param', v.object({ idMember: v.string(), idBoardBackground: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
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
    validator('param', v.object({ idMember: v.string(), idBoardBackground: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', MembersBoardBackgroundsSchema),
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
    validator('param', v.object({ idMember: v.string(), idBoardBackground: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', MembersBoardStarsSchema),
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
    validator('param', v.object({ idMember: v.string(), idBoardStar: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idMember: v.string(), idBoardStar: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', MembersBoardStarsSchema),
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
    validator('param', v.object({ idMember: v.string(), idBoardStar: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idMember: v.string(), idBoardStar: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', MembersBoardStarsIdBoardSchema),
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
    validator('param', v.object({ idMember: v.string(), idBoardStar: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', MembersBoardStarsPosSchema),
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
    validator('param', v.object({ idMember: v.string() })),
    validator(
      'query',
      v.object({
        filter: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'all'),
        actions: v.optional(v.string()),
        actions_entities: v.optional(v.string()),
        actions_limit: v.optional(v.string(), '50'),
        actions_format: v.optional(v.string(), 'list'),
        actions_since: v.optional(v.string()),
        action_fields: v.optional(v.string(), 'all'),
        memberships: v.optional(v.string(), 'none'),
        organization: v.optional(v.string()),
        organization_fields: v.optional(v.string(), 'name and displayName'),
        lists: v.optional(v.string(), 'none'),
        key: v.string(),
        token: v.string(),
      }),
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
    validator('param', v.object({ idMember: v.string(), filter: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idMember: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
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
    validator('param', v.object({ idMember: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idMember: v.string() })),
    validator(
      'query',
      v.object({
        actions: v.optional(v.string()),
        attachments: v.optional(v.string()),
        attachment_fields: v.optional(v.string(), 'all'),
        stickers: v.optional(v.string()),
        members: v.optional(v.string()),
        member_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        checkItemStates: v.optional(v.string()),
        checklists: v.optional(v.string(), 'none'),
        limit: v.optional(v.string()),
        since: v.optional(v.string()),
        before: v.optional(v.string()),
        filter: v.optional(v.string(), 'visible'),
        fields: v.optional(v.string(), 'all'),
        key: v.string(),
        token: v.string(),
      }),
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
    validator('param', v.object({ idMember: v.string(), filter: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idMember: v.string() })),
    validator(
      'query',
      v.object({ filter: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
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
    validator('param', v.object({ idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', MembersCustomBoardBackgroundsSchema),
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
    validator('param', v.object({ idMember: v.string(), idBoardBackground: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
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
    validator('param', v.object({ idMember: v.string(), idBoardBackground: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', MembersCustomBoardBackgroundsSchema),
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
    validator('param', v.object({ idMember: v.string(), idBoardBackground: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idMember: v.string() })),
    validator(
      'query',
      v.object({ filter: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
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
    validator('param', v.object({ idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', MembersCustomEmojiSchema),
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
    validator('param', v.object({ idMember: v.string(), idCustomEmoji: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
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
    validator('param', v.object({ idMember: v.string() })),
    validator(
      'query',
      v.object({ filter: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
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
    validator('param', v.object({ idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', MembersCustomStickersSchema),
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
    validator('param', v.object({ idMember: v.string(), idCustomSticker: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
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
    validator('param', v.object({ idMember: v.string(), idCustomSticker: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idMember: v.string() })),
    validator(
      'query',
      v.object({ tags: v.string(), ixLastUpdate: v.string(), key: v.string(), token: v.string() }),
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
    validator('param', v.object({ idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', MembersFullNameSchema),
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
    validator('param', v.object({ idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', MembersInitialsSchema),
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
    validator('param', v.object({ idMember: v.string() })),
    validator(
      'query',
      v.object({
        entities: v.optional(v.string()),
        display: v.optional(v.string()),
        filter: v.optional(v.string(), 'all'),
        read_filter: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'all'),
        limit: v.optional(v.string(), '50'),
        page: v.optional(v.string(), '0'),
        before: v.optional(v.string()),
        since: v.optional(v.string()),
        memberCreator: v.optional(v.string()),
        memberCreator_fields: v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        key: v.string(),
        token: v.string(),
      }),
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
    validator('param', v.object({ idMember: v.string(), filter: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', MembersOneTimeMessagesDismissedSchema),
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
    validator('param', v.object({ idMember: v.string() })),
    validator(
      'query',
      v.object({
        filter: v.optional(v.string(), 'all'),
        fields: v.optional(v.string(), 'all'),
        paid_account: v.optional(v.string()),
        key: v.string(),
        token: v.string(),
      }),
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
    validator('param', v.object({ idMember: v.string(), filter: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idMember: v.string() })),
    validator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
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
    validator('param', v.object({ idMember: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', PrefsColorBlindSchema),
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
    validator('param', v.object({ idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', PrefsLocaleSchema),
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
    validator('param', v.object({ idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', PrefsMinutesBetweenSummariesSchema),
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
    validator('param', v.object({ idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', MembersSavedSearchesSchema),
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
    validator('param', v.object({ idMember: v.string(), idSavedSearch: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idMember: v.string(), idSavedSearch: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', MembersSavedSearchesSchema),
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
    validator('param', v.object({ idMember: v.string(), idSavedSearch: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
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
    validator('param', v.object({ idMember: v.string(), idSavedSearch: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', MembersSavedSearchesNameSchema),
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
    validator('param', v.object({ idMember: v.string(), idSavedSearch: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', MembersSavedSearchesPosSchema),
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
    validator('param', v.object({ idMember: v.string(), idSavedSearch: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', MembersSavedSearchesQuerySchema),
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
    validator('param', v.object({ idMember: v.string() })),
    validator(
      'query',
      v.object({ filter: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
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
    validator('param', v.object({ idMember: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    validator('json', MembersUsernameSchema),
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
    validator('param', v.object({ idMember: v.string(), field: v.string() })),
    validator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
