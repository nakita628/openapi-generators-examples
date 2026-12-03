import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ idMember: z.string() })),
    validator(
      'query',
      z.object({
        actions: z.string().exactOptional(),
        actions_entities: z.string().exactOptional(),
        actions_display: z.string().exactOptional(),
        actions_limit: z.string().default('50').exactOptional(),
        action_fields: z.string().default('all').exactOptional(),
        action_since: z.string().exactOptional(),
        action_before: z.string().exactOptional(),
        cards: z.string().default('none').exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        card_members: z.string().exactOptional(),
        card_member_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        card_attachments: z.string().exactOptional(),
        card_attachment_fields: z.string().default('url and previews').exactOptional(),
        card_stickers: z.string().exactOptional(),
        boards: z.string().exactOptional(),
        board_fields: z.string().default('name, closed, idOrganization and pinned').exactOptional(),
        board_actions: z.string().exactOptional(),
        board_actions_entities: z.string().exactOptional(),
        board_actions_display: z.string().exactOptional(),
        board_actions_format: z.string().default('list').exactOptional(),
        board_actions_since: z.string().exactOptional(),
        board_actions_limit: z.string().default('50').exactOptional(),
        board_action_fields: z.string().default('all').exactOptional(),
        board_lists: z.string().default('none').exactOptional(),
        board_memberships: z.string().default('none').exactOptional(),
        board_organization: z.string().exactOptional(),
        board_organization_fields: z.string().default('name and displayName').exactOptional(),
        boardsInvited: z.string().exactOptional(),
        boardsInvited_fields: z
          .string()
          .default('name, closed, idOrganization and pinned')
          .exactOptional(),
        boardStars: z.string().exactOptional(),
        savedSearches: z.string().exactOptional(),
        organizations: z.string().default('none').exactOptional(),
        organization_fields: z.string().default('all').exactOptional(),
        organization_paid_account: z.string().exactOptional(),
        organizationsInvited: z.string().default('none').exactOptional(),
        organizationsInvited_fields: z.string().default('all').exactOptional(),
        notifications: z.string().exactOptional(),
        notifications_entities: z.string().exactOptional(),
        notifications_display: z.string().exactOptional(),
        notifications_limit: z.string().default('50').exactOptional(),
        notification_fields: z.string().default('all').exactOptional(),
        notification_memberCreator: z.string().exactOptional(),
        notification_memberCreator_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        notification_before: z.string().exactOptional(),
        notification_since: z.string().exactOptional(),
        tokens: z.string().default('none').exactOptional(),
        paid_account: z.string().exactOptional(),
        boardBackgrounds: z.string().default('none').exactOptional(),
        customBoardBackgrounds: z.string().default('none').exactOptional(),
        customStickers: z.string().default('none').exactOptional(),
        customEmoji: z.string().default('none').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
    validator('param', z.object({ idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string() })),
    validator(
      'query',
      z.object({
        entities: z.string().exactOptional(),
        display: z.string().exactOptional(),
        filter: z.string().default('all').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        limit: z.string().default('50').exactOptional(),
        format: z.string().default('list').exactOptional(),
        since: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page: z.string().default('0').exactOptional(),
        idModels: z.string().exactOptional(),
        member: z.string().exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        memberCreator: z.string().exactOptional(),
        memberCreator_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        key: z.string(),
        token: z.string(),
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
    validator('param', z.object({ idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string() })),
    validator(
      'query',
      z.object({
        filter: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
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
    validator('param', z.object({ idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string(), idBoardBackground: z.string() })),
    validator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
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
    validator('param', z.object({ idMember: z.string(), idBoardBackground: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string(), idBoardBackground: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string(), idBoardStar: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string(), idBoardStar: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string(), idBoardStar: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string(), idBoardStar: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string(), idBoardStar: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string() })),
    validator(
      'query',
      z.object({
        filter: z.string().default('all').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        actions: z.string().exactOptional(),
        actions_entities: z.string().exactOptional(),
        actions_limit: z.string().default('50').exactOptional(),
        actions_format: z.string().default('list').exactOptional(),
        actions_since: z.string().exactOptional(),
        action_fields: z.string().default('all').exactOptional(),
        memberships: z.string().default('none').exactOptional(),
        organization: z.string().exactOptional(),
        organization_fields: z.string().default('name and displayName').exactOptional(),
        lists: z.string().default('none').exactOptional(),
        key: z.string(),
        token: z.string(),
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
    validator('param', z.object({ idMember: z.string(), filter: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string() })),
    validator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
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
    validator('param', z.object({ idMember: z.string(), field: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string() })),
    validator(
      'query',
      z.object({
        actions: z.string().exactOptional(),
        attachments: z.string().exactOptional(),
        attachment_fields: z.string().default('all').exactOptional(),
        stickers: z.string().exactOptional(),
        members: z.string().exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        checkItemStates: z.string().exactOptional(),
        checklists: z.string().default('none').exactOptional(),
        limit: z.string().exactOptional(),
        since: z.string().exactOptional(),
        before: z.string().exactOptional(),
        filter: z.string().default('visible').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
    validator('param', z.object({ idMember: z.string(), filter: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string() })),
    validator(
      'query',
      z.object({
        filter: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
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
    validator('param', z.object({ idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string(), idBoardBackground: z.string() })),
    validator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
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
    validator('param', z.object({ idMember: z.string(), idBoardBackground: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string(), idBoardBackground: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string() })),
    validator(
      'query',
      z.object({
        filter: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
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
    validator('param', z.object({ idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string(), idCustomEmoji: z.string() })),
    validator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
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
    validator('param', z.object({ idMember: z.string() })),
    validator(
      'query',
      z.object({
        filter: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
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
    validator('param', z.object({ idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string(), idCustomSticker: z.string() })),
    validator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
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
    validator('param', z.object({ idMember: z.string(), idCustomSticker: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string() })),
    validator(
      'query',
      z.object({ tags: z.string(), ixLastUpdate: z.string(), key: z.string(), token: z.string() }),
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
    validator('param', z.object({ idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string() })),
    validator(
      'query',
      z.object({
        entities: z.string().exactOptional(),
        display: z.string().exactOptional(),
        filter: z.string().default('all').exactOptional(),
        read_filter: z.string().default('all').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        limit: z.string().default('50').exactOptional(),
        page: z.string().default('0').exactOptional(),
        before: z.string().exactOptional(),
        since: z.string().exactOptional(),
        memberCreator: z.string().exactOptional(),
        memberCreator_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        key: z.string(),
        token: z.string(),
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
    validator('param', z.object({ idMember: z.string(), filter: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string() })),
    validator(
      'query',
      z.object({
        filter: z.string().default('all').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        paid_account: z.string().exactOptional(),
        key: z.string(),
        token: z.string(),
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
    validator('param', z.object({ idMember: z.string(), filter: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string() })),
    validator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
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
    validator('param', z.object({ idMember: z.string(), field: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string(), idSavedSearch: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string(), idSavedSearch: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string(), idSavedSearch: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string(), idSavedSearch: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string(), idSavedSearch: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string(), idSavedSearch: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string() })),
    validator(
      'query',
      z.object({
        filter: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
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
    validator('param', z.object({ idMember: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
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
    validator('param', z.object({ idMember: z.string(), field: z.string() })),
    validator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
