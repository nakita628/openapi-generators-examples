import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
    sValidator('param', type({ idMember: 'string' })),
    sValidator(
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
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/actions',
    sValidator('param', type({ idMember: 'string' })),
    sValidator(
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
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MembersAvatarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/avatarSource',
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MembersAvatarSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/bio',
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MembersBioSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardBackgrounds',
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ 'filter?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/boardBackgrounds',
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MembersBoardBackgroundsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardBackgrounds/:idBoardBackground',
    sValidator('param', type({ idMember: 'string', idBoardBackground: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/boardBackgrounds/:idBoardBackground',
    sValidator('param', type({ idMember: 'string', idBoardBackground: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MembersBoardBackgroundsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:idMember/boardBackgrounds/:idBoardBackground',
    sValidator('param', type({ idMember: 'string', idBoardBackground: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardStars',
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/boardStars',
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MembersBoardStarsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardStars/:idBoardStar',
    sValidator('param', type({ idMember: 'string', idBoardStar: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/boardStars/:idBoardStar',
    sValidator('param', type({ idMember: 'string', idBoardStar: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MembersBoardStarsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:idMember/boardStars/:idBoardStar',
    sValidator('param', type({ idMember: 'string', idBoardStar: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/boardStars/:idBoardStar/idBoard',
    sValidator('param', type({ idMember: 'string', idBoardStar: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MembersBoardStarsIdBoardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/boardStars/:idBoardStar/pos',
    sValidator('param', type({ idMember: 'string', idBoardStar: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MembersBoardStarsPosSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boards',
    sValidator('param', type({ idMember: 'string' })),
    sValidator(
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
    sValidator('param', type({ idMember: 'string', filter: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardsInvited',
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardsInvited/:field',
    sValidator('param', type({ idMember: 'string', field: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/cards',
    sValidator('param', type({ idMember: 'string' })),
    sValidator(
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
    sValidator('param', type({ idMember: 'string', filter: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customBoardBackgrounds',
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ 'filter?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/customBoardBackgrounds',
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MembersCustomBoardBackgroundsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customBoardBackgrounds/:idBoardBackground',
    sValidator('param', type({ idMember: 'string', idBoardBackground: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/customBoardBackgrounds/:idBoardBackground',
    sValidator('param', type({ idMember: 'string', idBoardBackground: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MembersCustomBoardBackgroundsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:idMember/customBoardBackgrounds/:idBoardBackground',
    sValidator('param', type({ idMember: 'string', idBoardBackground: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customEmoji',
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ 'filter?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/customEmoji',
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MembersCustomEmojiSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customEmoji/:idCustomEmoji',
    sValidator('param', type({ idMember: 'string', idCustomEmoji: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customStickers',
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ 'filter?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/customStickers',
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MembersCustomStickersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customStickers/:idCustomSticker',
    sValidator('param', type({ idMember: 'string', idCustomSticker: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:idMember/customStickers/:idCustomSticker',
    sValidator('param', type({ idMember: 'string', idCustomSticker: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/deltas',
    sValidator('param', type({ idMember: 'string' })),
    sValidator(
      'query',
      type({ tags: 'string', ixLastUpdate: 'string', key: 'string', token: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/fullName',
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MembersFullNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/initials',
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MembersInitialsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/notifications',
    sValidator('param', type({ idMember: 'string' })),
    sValidator(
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
    sValidator('param', type({ idMember: 'string', filter: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/oneTimeMessagesDismissed',
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MembersOneTimeMessagesDismissedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/organizations',
    sValidator('param', type({ idMember: 'string' })),
    sValidator(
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
    sValidator('param', type({ idMember: 'string', filter: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/organizationsInvited',
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/organizationsInvited/:field',
    sValidator('param', type({ idMember: 'string', field: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/prefs/colorBlind',
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', PrefsColorBlindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/prefs/locale',
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', PrefsLocaleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/prefs/minutesBetweenSummaries',
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', PrefsMinutesBetweenSummariesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/savedSearches',
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/savedSearches',
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MembersSavedSearchesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/savedSearches/:idSavedSearch',
    sValidator('param', type({ idMember: 'string', idSavedSearch: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/savedSearches/:idSavedSearch',
    sValidator('param', type({ idMember: 'string', idSavedSearch: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MembersSavedSearchesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:idMember/savedSearches/:idSavedSearch',
    sValidator('param', type({ idMember: 'string', idSavedSearch: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/savedSearches/:idSavedSearch/name',
    sValidator('param', type({ idMember: 'string', idSavedSearch: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MembersSavedSearchesNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/savedSearches/:idSavedSearch/pos',
    sValidator('param', type({ idMember: 'string', idSavedSearch: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MembersSavedSearchesPosSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/savedSearches/:idSavedSearch/query',
    sValidator('param', type({ idMember: 'string', idSavedSearch: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MembersSavedSearchesQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/tokens',
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ 'filter?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/username',
    sValidator('param', type({ idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MembersUsernameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/:field',
    sValidator('param', type({ idMember: 'string', field: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
