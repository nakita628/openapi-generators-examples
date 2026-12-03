import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ idMember: 'string' })),
    validator(
      'query',
      type({
        'actions?': 'string',
        'actions_entities?': 'string',
        'actions_display?': 'string',
        'actions_limit?': 'string',
        'action_fields?': 'string',
        'action_since?': 'string',
        'action_before?': 'string',
        'cards?': 'string',
        'card_fields?': 'string',
        'card_members?': 'string',
        'card_member_fields?': 'string',
        'card_attachments?': 'string',
        'card_attachment_fields?': 'string',
        'card_stickers?': 'string',
        'boards?': 'string',
        'board_fields?': 'string',
        'board_actions?': 'string',
        'board_actions_entities?': 'string',
        'board_actions_display?': 'string',
        'board_actions_format?': 'string',
        'board_actions_since?': 'string',
        'board_actions_limit?': 'string',
        'board_action_fields?': 'string',
        'board_lists?': 'string',
        'board_memberships?': 'string',
        'board_organization?': 'string',
        'board_organization_fields?': 'string',
        'boardsInvited?': 'string',
        'boardsInvited_fields?': 'string',
        'boardStars?': 'string',
        'savedSearches?': 'string',
        'organizations?': 'string',
        'organization_fields?': 'string',
        'organization_paid_account?': 'string',
        'organizationsInvited?': 'string',
        'organizationsInvited_fields?': 'string',
        'notifications?': 'string',
        'notifications_entities?': 'string',
        'notifications_display?': 'string',
        'notifications_limit?': 'string',
        'notification_fields?': 'string',
        'notification_memberCreator?': 'string',
        'notification_memberCreator_fields?': 'string',
        'notification_before?': 'string',
        'notification_since?': 'string',
        'tokens?': 'string',
        'paid_account?': 'string',
        'boardBackgrounds?': 'string',
        'customBoardBackgrounds?': 'string',
        'customStickers?': 'string',
        'customEmoji?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator(
      'query',
      type({
        'entities?': 'string',
        'display?': 'string',
        'filter?': 'string',
        'fields?': 'string',
        'limit?': 'string',
        'format?': 'string',
        'since?': 'string',
        'before?': 'string',
        'page?': 'string',
        'idModels?': 'string',
        'member?': 'string',
        'member_fields?': 'string',
        'memberCreator?': 'string',
        'memberCreator_fields?': 'string',
        key: 'string',
        token: 'string',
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ 'filter?': 'string', key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string', idBoardBackground: 'string' })),
    validator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string', idBoardBackground: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string', idBoardBackground: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string', idBoardStar: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string', idBoardStar: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string', idBoardStar: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string', idBoardStar: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string', idBoardStar: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator(
      'query',
      type({
        'filter?': 'string',
        'fields?': 'string',
        'actions?': 'string',
        'actions_entities?': 'string',
        'actions_limit?': 'string',
        'actions_format?': 'string',
        'actions_since?': 'string',
        'action_fields?': 'string',
        'memberships?': 'string',
        'organization?': 'string',
        'organization_fields?': 'string',
        'lists?': 'string',
        key: 'string',
        token: 'string',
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
    validator('param', type({ idMember: 'string', filter: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string', field: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator(
      'query',
      type({
        'actions?': 'string',
        'attachments?': 'string',
        'attachment_fields?': 'string',
        'stickers?': 'string',
        'members?': 'string',
        'member_fields?': 'string',
        'checkItemStates?': 'string',
        'checklists?': 'string',
        'limit?': 'string',
        'since?': 'string',
        'before?': 'string',
        'filter?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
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
    validator('param', type({ idMember: 'string', filter: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ 'filter?': 'string', key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string', idBoardBackground: 'string' })),
    validator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string', idBoardBackground: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string', idBoardBackground: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ 'filter?': 'string', key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string', idCustomEmoji: 'string' })),
    validator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ 'filter?': 'string', key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string', idCustomSticker: 'string' })),
    validator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string', idCustomSticker: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator(
      'query',
      type({ tags: 'string', ixLastUpdate: 'string', key: 'string', token: 'string' }),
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator(
      'query',
      type({
        'entities?': 'string',
        'display?': 'string',
        'filter?': 'string',
        'read_filter?': 'string',
        'fields?': 'string',
        'limit?': 'string',
        'page?': 'string',
        'before?': 'string',
        'since?': 'string',
        'memberCreator?': 'string',
        'memberCreator_fields?': 'string',
        key: 'string',
        token: 'string',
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
    validator('param', type({ idMember: 'string', filter: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator(
      'query',
      type({
        'filter?': 'string',
        'fields?': 'string',
        'paid_account?': 'string',
        key: 'string',
        token: 'string',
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
    validator('param', type({ idMember: 'string', filter: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string', field: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string', idSavedSearch: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string', idSavedSearch: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string', idSavedSearch: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string', idSavedSearch: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string', idSavedSearch: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string', idSavedSearch: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ 'filter?': 'string', key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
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
    validator('param', type({ idMember: 'string', field: 'string' })),
    validator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
