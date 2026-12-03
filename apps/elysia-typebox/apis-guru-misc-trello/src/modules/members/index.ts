import { Elysia, t } from 'elysia'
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
} from '../../components/schemas'
import { MembersModel } from './model'

export const members = new Elysia()
  .model({
    Members: MembersSchema,
    MembersAvatar: MembersAvatarSchema,
    MembersAvatarSource: MembersAvatarSourceSchema,
    MembersBio: MembersBioSchema,
    MembersBoardBackgrounds: MembersBoardBackgroundsSchema,
    MembersBoardStars: MembersBoardStarsSchema,
    MembersBoardStarsIdBoard: MembersBoardStarsIdBoardSchema,
    MembersBoardStarsPos: MembersBoardStarsPosSchema,
    MembersCustomBoardBackgrounds: MembersCustomBoardBackgroundsSchema,
    MembersCustomEmoji: MembersCustomEmojiSchema,
    MembersCustomStickers: MembersCustomStickersSchema,
    MembersFullName: MembersFullNameSchema,
    MembersInitials: MembersInitialsSchema,
    MembersOneTimeMessagesDismissed: MembersOneTimeMessagesDismissedSchema,
    MembersSavedSearches: MembersSavedSearchesSchema,
    MembersSavedSearchesName: MembersSavedSearchesNameSchema,
    MembersSavedSearchesPos: MembersSavedSearchesPosSchema,
    MembersSavedSearchesQuery: MembersSavedSearchesQuerySchema,
    MembersUsername: MembersUsernameSchema,
    PrefsColorBlind: PrefsColorBlindSchema,
    PrefsLocale: PrefsLocaleSchema,
    PrefsMinutesBetweenSummaries: PrefsMinutesBetweenSummariesSchema,
  })
  .get('/members/:idMember', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersByIdMemberParams,
    query: MembersModel.getMembersByIdMemberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersByIdMember()',
      description:
        "If you specify 'me' as the username, this call will respond as if you had supplied the username associated with the supplied token",
      operationId: 'getMembersByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/members/:idMember', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.updateMembersByIdMemberParams,
    query: MembersModel.updateMembersByIdMemberQuery,
    body: 'Members',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'updateMembersByIdMember()',
      operationId: 'updateMembersByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/members/:idMember/actions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersActionsByIdMemberParams,
    query: MembersModel.getMembersActionsByIdMemberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersActionsByIdMember()',
      operationId: 'getMembersActionsByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/members/:idMember/avatar', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.addMembersAvatarByIdMemberParams,
    query: MembersModel.addMembersAvatarByIdMemberQuery,
    body: 'MembersAvatar',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'addMembersAvatarByIdMember()',
      operationId: 'addMembersAvatarByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/members/:idMember/avatarSource', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.updateMembersAvatarSourceByIdMemberParams,
    query: MembersModel.updateMembersAvatarSourceByIdMemberQuery,
    body: 'MembersAvatarSource',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'updateMembersAvatarSourceByIdMember()',
      operationId: 'updateMembersAvatarSourceByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/members/:idMember/bio', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.updateMembersBioByIdMemberParams,
    query: MembersModel.updateMembersBioByIdMemberQuery,
    body: 'MembersBio',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'updateMembersBioByIdMember()',
      operationId: 'updateMembersBioByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/members/:idMember/boardBackgrounds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersBoardBackgroundsByIdMemberParams,
    query: MembersModel.getMembersBoardBackgroundsByIdMemberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersBoardBackgroundsByIdMember()',
      operationId: 'getMembersBoardBackgroundsByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/members/:idMember/boardBackgrounds', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.addMembersBoardBackgroundsByIdMemberParams,
    query: MembersModel.addMembersBoardBackgroundsByIdMemberQuery,
    body: 'MembersBoardBackgrounds',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'addMembersBoardBackgroundsByIdMember()',
      operationId: 'addMembersBoardBackgroundsByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/members/:idMember/boardBackgrounds/:idBoardBackground', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersBoardBackgroundsByIdMemberByIdBoardBackgroundParams,
    query: MembersModel.getMembersBoardBackgroundsByIdMemberByIdBoardBackgroundQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersBoardBackgroundsByIdMemberByIdBoardBackground()',
      operationId: 'getMembersBoardBackgroundsByIdMemberByIdBoardBackground',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/members/:idMember/boardBackgrounds/:idBoardBackground', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.updateMembersBoardBackgroundsByIdMemberByIdBoardBackgroundParams,
    query: MembersModel.updateMembersBoardBackgroundsByIdMemberByIdBoardBackgroundQuery,
    body: 'MembersBoardBackgrounds',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'updateMembersBoardBackgroundsByIdMemberByIdBoardBackground()',
      operationId: 'updateMembersBoardBackgroundsByIdMemberByIdBoardBackground',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/members/:idMember/boardBackgrounds/:idBoardBackground', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.deleteMembersBoardBackgroundsByIdMemberByIdBoardBackgroundParams,
    query: MembersModel.deleteMembersBoardBackgroundsByIdMemberByIdBoardBackgroundQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'deleteMembersBoardBackgroundsByIdMemberByIdBoardBackground()',
      operationId: 'deleteMembersBoardBackgroundsByIdMemberByIdBoardBackground',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/members/:idMember/boardStars', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersBoardStarsByIdMemberParams,
    query: MembersModel.getMembersBoardStarsByIdMemberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersBoardStarsByIdMember()',
      operationId: 'getMembersBoardStarsByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/members/:idMember/boardStars', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.addMembersBoardStarsByIdMemberParams,
    query: MembersModel.addMembersBoardStarsByIdMemberQuery,
    body: 'MembersBoardStars',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'addMembersBoardStarsByIdMember()',
      operationId: 'addMembersBoardStarsByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/members/:idMember/boardStars/:idBoardStar', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersBoardStarsByIdMemberByIdBoardStarParams,
    query: MembersModel.getMembersBoardStarsByIdMemberByIdBoardStarQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersBoardStarsByIdMemberByIdBoardStar()',
      operationId: 'getMembersBoardStarsByIdMemberByIdBoardStar',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/members/:idMember/boardStars/:idBoardStar', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.updateMembersBoardStarsByIdMemberByIdBoardStarParams,
    query: MembersModel.updateMembersBoardStarsByIdMemberByIdBoardStarQuery,
    body: 'MembersBoardStars',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'updateMembersBoardStarsByIdMemberByIdBoardStar()',
      operationId: 'updateMembersBoardStarsByIdMemberByIdBoardStar',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/members/:idMember/boardStars/:idBoardStar', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.deleteMembersBoardStarsByIdMemberByIdBoardStarParams,
    query: MembersModel.deleteMembersBoardStarsByIdMemberByIdBoardStarQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'deleteMembersBoardStarsByIdMemberByIdBoardStar()',
      operationId: 'deleteMembersBoardStarsByIdMemberByIdBoardStar',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/members/:idMember/boardStars/:idBoardStar/idBoard', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.updateMembersBoardStarsIdBoardByIdMemberByIdBoardStarParams,
    query: MembersModel.updateMembersBoardStarsIdBoardByIdMemberByIdBoardStarQuery,
    body: 'MembersBoardStarsIdBoard',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'updateMembersBoardStarsIdBoardByIdMemberByIdBoardStar()',
      operationId: 'updateMembersBoardStarsIdBoardByIdMemberByIdBoardStar',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/members/:idMember/boardStars/:idBoardStar/pos', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.updateMembersBoardStarsPosByIdMemberByIdBoardStarParams,
    query: MembersModel.updateMembersBoardStarsPosByIdMemberByIdBoardStarQuery,
    body: 'MembersBoardStarsPos',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'updateMembersBoardStarsPosByIdMemberByIdBoardStar()',
      operationId: 'updateMembersBoardStarsPosByIdMemberByIdBoardStar',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/members/:idMember/boards', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersBoardsByIdMemberParams,
    query: MembersModel.getMembersBoardsByIdMemberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersBoardsByIdMember()',
      operationId: 'getMembersBoardsByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/members/:idMember/boards/:filter', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersBoardsByIdMemberByFilterParams,
    query: MembersModel.getMembersBoardsByIdMemberByFilterQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersBoardsByIdMemberByFilter()',
      operationId: 'getMembersBoardsByIdMemberByFilter',
    },
  })
  .get('/members/:idMember/boardsInvited', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersBoardsInvitedByIdMemberParams,
    query: MembersModel.getMembersBoardsInvitedByIdMemberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersBoardsInvitedByIdMember()',
      operationId: 'getMembersBoardsInvitedByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/members/:idMember/boardsInvited/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersBoardsInvitedByIdMemberByFieldParams,
    query: MembersModel.getMembersBoardsInvitedByIdMemberByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersBoardsInvitedByIdMemberByField()',
      operationId: 'getMembersBoardsInvitedByIdMemberByField',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/members/:idMember/cards', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersCardsByIdMemberParams,
    query: MembersModel.getMembersCardsByIdMemberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersCardsByIdMember()',
      operationId: 'getMembersCardsByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/members/:idMember/cards/:filter', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersCardsByIdMemberByFilterParams,
    query: MembersModel.getMembersCardsByIdMemberByFilterQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersCardsByIdMemberByFilter()',
      operationId: 'getMembersCardsByIdMemberByFilter',
    },
  })
  .get('/members/:idMember/customBoardBackgrounds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersCustomBoardBackgroundsByIdMemberParams,
    query: MembersModel.getMembersCustomBoardBackgroundsByIdMemberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersCustomBoardBackgroundsByIdMember()',
      operationId: 'getMembersCustomBoardBackgroundsByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/members/:idMember/customBoardBackgrounds', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.addMembersCustomBoardBackgroundsByIdMemberParams,
    query: MembersModel.addMembersCustomBoardBackgroundsByIdMemberQuery,
    body: 'MembersCustomBoardBackgrounds',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'addMembersCustomBoardBackgroundsByIdMember()',
      operationId: 'addMembersCustomBoardBackgroundsByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/members/:idMember/customBoardBackgrounds/:idBoardBackground', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersCustomBoardBackgroundsByIdMemberByIdBoardBackgroundParams,
    query: MembersModel.getMembersCustomBoardBackgroundsByIdMemberByIdBoardBackgroundQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersCustomBoardBackgroundsByIdMemberByIdBoardBackground()',
      operationId: 'getMembersCustomBoardBackgroundsByIdMemberByIdBoardBackground',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put(
    '/members/:idMember/customBoardBackgrounds/:idBoardBackground',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: MembersModel.updateMembersCustomBoardBackgroundsByIdMemberByIdBoardBackgroundParams,
      query: MembersModel.updateMembersCustomBoardBackgroundsByIdMemberByIdBoardBackgroundQuery,
      body: 'MembersCustomBoardBackgrounds',
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['member'],
        summary: 'updateMembersCustomBoardBackgroundsByIdMemberByIdBoardBackground()',
        operationId: 'updateMembersCustomBoardBackgroundsByIdMemberByIdBoardBackground',
        security: [{ api_key: [] }, { api_token: [] }],
      },
    },
  )
  .delete(
    '/members/:idMember/customBoardBackgrounds/:idBoardBackground',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: MembersModel.deleteMembersCustomBoardBackgroundsByIdMemberByIdBoardBackgroundParams,
      query: MembersModel.deleteMembersCustomBoardBackgroundsByIdMemberByIdBoardBackgroundQuery,
      response: { 200: t.Void(), 400: t.Void() },
      detail: {
        tags: ['member'],
        summary: 'deleteMembersCustomBoardBackgroundsByIdMemberByIdBoardBackground()',
        operationId: 'deleteMembersCustomBoardBackgroundsByIdMemberByIdBoardBackground',
        security: [{ api_key: [] }, { api_token: [] }],
      },
    },
  )
  .get('/members/:idMember/customEmoji', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersCustomEmojiByIdMemberParams,
    query: MembersModel.getMembersCustomEmojiByIdMemberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersCustomEmojiByIdMember()',
      description: 'This gets the list of all of the user’s uploaded emoji',
      operationId: 'getMembersCustomEmojiByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/members/:idMember/customEmoji', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.addMembersCustomEmojiByIdMemberParams,
    query: MembersModel.addMembersCustomEmojiByIdMemberQuery,
    body: 'MembersCustomEmoji',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'addMembersCustomEmojiByIdMember()',
      operationId: 'addMembersCustomEmojiByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/members/:idMember/customEmoji/:idCustomEmoji', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersCustomEmojiByIdMemberByIdCustomEmojiParams,
    query: MembersModel.getMembersCustomEmojiByIdMemberByIdCustomEmojiQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersCustomEmojiByIdMemberByIdCustomEmoji()',
      operationId: 'getMembersCustomEmojiByIdMemberByIdCustomEmoji',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/members/:idMember/customStickers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersCustomStickersByIdMemberParams,
    query: MembersModel.getMembersCustomStickersByIdMemberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersCustomStickersByIdMember()',
      description: 'This gets a list of all of the user’s uploaded stickers',
      operationId: 'getMembersCustomStickersByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/members/:idMember/customStickers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.addMembersCustomStickersByIdMemberParams,
    query: MembersModel.addMembersCustomStickersByIdMemberQuery,
    body: 'MembersCustomStickers',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'addMembersCustomStickersByIdMember()',
      operationId: 'addMembersCustomStickersByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/members/:idMember/customStickers/:idCustomSticker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersCustomStickersByIdMemberByIdCustomStickerParams,
    query: MembersModel.getMembersCustomStickersByIdMemberByIdCustomStickerQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersCustomStickersByIdMemberByIdCustomSticker()',
      operationId: 'getMembersCustomStickersByIdMemberByIdCustomSticker',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/members/:idMember/customStickers/:idCustomSticker', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.deleteMembersCustomStickersByIdMemberByIdCustomStickerParams,
    query: MembersModel.deleteMembersCustomStickersByIdMemberByIdCustomStickerQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'deleteMembersCustomStickersByIdMemberByIdCustomSticker()',
      operationId: 'deleteMembersCustomStickersByIdMemberByIdCustomSticker',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/members/:idMember/deltas', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersDeltasByIdMemberParams,
    query: MembersModel.getMembersDeltasByIdMemberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersDeltasByIdMember()',
      operationId: 'getMembersDeltasByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/members/:idMember/fullName', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.updateMembersFullNameByIdMemberParams,
    query: MembersModel.updateMembersFullNameByIdMemberQuery,
    body: 'MembersFullName',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'updateMembersFullNameByIdMember()',
      operationId: 'updateMembersFullNameByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/members/:idMember/initials', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.updateMembersInitialsByIdMemberParams,
    query: MembersModel.updateMembersInitialsByIdMemberQuery,
    body: 'MembersInitials',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'updateMembersInitialsByIdMember()',
      operationId: 'updateMembersInitialsByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/members/:idMember/notifications', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersNotificationsByIdMemberParams,
    query: MembersModel.getMembersNotificationsByIdMemberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersNotificationsByIdMember()',
      description:
        'You can only read the notifications for the member associated with the supplied token',
      operationId: 'getMembersNotificationsByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/members/:idMember/notifications/:filter', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersNotificationsByIdMemberByFilterParams,
    query: MembersModel.getMembersNotificationsByIdMemberByFilterQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersNotificationsByIdMemberByFilter()',
      operationId: 'getMembersNotificationsByIdMemberByFilter',
    },
  })
  .post('/members/:idMember/oneTimeMessagesDismissed', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.addMembersOneTimeMessagesDismissedByIdMemberParams,
    query: MembersModel.addMembersOneTimeMessagesDismissedByIdMemberQuery,
    body: 'MembersOneTimeMessagesDismissed',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'addMembersOneTimeMessagesDismissedByIdMember()',
      operationId: 'addMembersOneTimeMessagesDismissedByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/members/:idMember/organizations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersOrganizationsByIdMemberParams,
    query: MembersModel.getMembersOrganizationsByIdMemberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersOrganizationsByIdMember()',
      operationId: 'getMembersOrganizationsByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/members/:idMember/organizations/:filter', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersOrganizationsByIdMemberByFilterParams,
    query: MembersModel.getMembersOrganizationsByIdMemberByFilterQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersOrganizationsByIdMemberByFilter()',
      operationId: 'getMembersOrganizationsByIdMemberByFilter',
    },
  })
  .get('/members/:idMember/organizationsInvited', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersOrganizationsInvitedByIdMemberParams,
    query: MembersModel.getMembersOrganizationsInvitedByIdMemberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersOrganizationsInvitedByIdMember()',
      operationId: 'getMembersOrganizationsInvitedByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/members/:idMember/organizationsInvited/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersOrganizationsInvitedByIdMemberByFieldParams,
    query: MembersModel.getMembersOrganizationsInvitedByIdMemberByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersOrganizationsInvitedByIdMemberByField()',
      operationId: 'getMembersOrganizationsInvitedByIdMemberByField',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/members/:idMember/prefs/colorBlind', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.updateMembersPrefsColorBlindByIdMemberParams,
    query: MembersModel.updateMembersPrefsColorBlindByIdMemberQuery,
    body: 'PrefsColorBlind',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'updateMembersPrefsColorBlindByIdMember()',
      operationId: 'updateMembersPrefsColorBlindByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/members/:idMember/prefs/locale', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.updateMembersPrefsLocaleByIdMemberParams,
    query: MembersModel.updateMembersPrefsLocaleByIdMemberQuery,
    body: 'PrefsLocale',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'updateMembersPrefsLocaleByIdMember()',
      operationId: 'updateMembersPrefsLocaleByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/members/:idMember/prefs/minutesBetweenSummaries', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.updateMembersPrefsMinutesBetweenSummariesByIdMemberParams,
    query: MembersModel.updateMembersPrefsMinutesBetweenSummariesByIdMemberQuery,
    body: 'PrefsMinutesBetweenSummaries',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'updateMembersPrefsMinutesBetweenSummariesByIdMember()',
      operationId: 'updateMembersPrefsMinutesBetweenSummariesByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/members/:idMember/savedSearches', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersSavedSearchesByIdMemberParams,
    query: MembersModel.getMembersSavedSearchesByIdMemberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersSavedSearchesByIdMember()',
      operationId: 'getMembersSavedSearchesByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .post('/members/:idMember/savedSearches', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.addMembersSavedSearchesByIdMemberParams,
    query: MembersModel.addMembersSavedSearchesByIdMemberQuery,
    body: 'MembersSavedSearches',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'addMembersSavedSearchesByIdMember()',
      operationId: 'addMembersSavedSearchesByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/members/:idMember/savedSearches/:idSavedSearch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersSavedSearchesByIdMemberByIdSavedSearchParams,
    query: MembersModel.getMembersSavedSearchesByIdMemberByIdSavedSearchQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersSavedSearchesByIdMemberByIdSavedSearch()',
      operationId: 'getMembersSavedSearchesByIdMemberByIdSavedSearch',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/members/:idMember/savedSearches/:idSavedSearch', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.updateMembersSavedSearchesByIdMemberByIdSavedSearchParams,
    query: MembersModel.updateMembersSavedSearchesByIdMemberByIdSavedSearchQuery,
    body: 'MembersSavedSearches',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'updateMembersSavedSearchesByIdMemberByIdSavedSearch()',
      operationId: 'updateMembersSavedSearchesByIdMemberByIdSavedSearch',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/members/:idMember/savedSearches/:idSavedSearch', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.deleteMembersSavedSearchesByIdMemberByIdSavedSearchParams,
    query: MembersModel.deleteMembersSavedSearchesByIdMemberByIdSavedSearchQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'deleteMembersSavedSearchesByIdMemberByIdSavedSearch()',
      operationId: 'deleteMembersSavedSearchesByIdMemberByIdSavedSearch',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/members/:idMember/savedSearches/:idSavedSearch/name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.updateMembersSavedSearchesNameByIdMemberByIdSavedSearchParams,
    query: MembersModel.updateMembersSavedSearchesNameByIdMemberByIdSavedSearchQuery,
    body: 'MembersSavedSearchesName',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'updateMembersSavedSearchesNameByIdMemberByIdSavedSearch()',
      operationId: 'updateMembersSavedSearchesNameByIdMemberByIdSavedSearch',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/members/:idMember/savedSearches/:idSavedSearch/pos', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.updateMembersSavedSearchesPosByIdMemberByIdSavedSearchParams,
    query: MembersModel.updateMembersSavedSearchesPosByIdMemberByIdSavedSearchQuery,
    body: 'MembersSavedSearchesPos',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'updateMembersSavedSearchesPosByIdMemberByIdSavedSearch()',
      operationId: 'updateMembersSavedSearchesPosByIdMemberByIdSavedSearch',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/members/:idMember/savedSearches/:idSavedSearch/query', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.updateMembersSavedSearchesQueryByIdMemberByIdSavedSearchParams,
    query: MembersModel.updateMembersSavedSearchesQueryByIdMemberByIdSavedSearchQuery,
    body: 'MembersSavedSearchesQuery',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'updateMembersSavedSearchesQueryByIdMemberByIdSavedSearch()',
      operationId: 'updateMembersSavedSearchesQueryByIdMemberByIdSavedSearch',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/members/:idMember/tokens', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersTokensByIdMemberParams,
    query: MembersModel.getMembersTokensByIdMemberQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersTokensByIdMember()',
      operationId: 'getMembersTokensByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/members/:idMember/username', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.updateMembersUsernameByIdMemberParams,
    query: MembersModel.updateMembersUsernameByIdMemberQuery,
    body: 'MembersUsername',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'updateMembersUsernameByIdMember()',
      operationId: 'updateMembersUsernameByIdMember',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/members/:idMember/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getMembersByIdMemberByFieldParams,
    query: MembersModel.getMembersByIdMemberByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['member'],
      summary: 'getMembersByIdMemberByField()',
      operationId: 'getMembersByIdMemberByField',
    },
  })
