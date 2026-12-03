import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', MembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/actions',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', MembersAvatarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/avatarSource',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', MembersAvatarSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/bio',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', MembersBioSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardBackgrounds',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator(
      'query',
      v.object({ filter: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/boardBackgrounds',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', MembersBoardBackgroundsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardBackgrounds/:idBoardBackground',
    sValidator('param', v.object({ idMember: v.string(), idBoardBackground: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/boardBackgrounds/:idBoardBackground',
    sValidator('param', v.object({ idMember: v.string(), idBoardBackground: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', MembersBoardBackgroundsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:idMember/boardBackgrounds/:idBoardBackground',
    sValidator('param', v.object({ idMember: v.string(), idBoardBackground: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardStars',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/boardStars',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', MembersBoardStarsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardStars/:idBoardStar',
    sValidator('param', v.object({ idMember: v.string(), idBoardStar: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/boardStars/:idBoardStar',
    sValidator('param', v.object({ idMember: v.string(), idBoardStar: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', MembersBoardStarsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:idMember/boardStars/:idBoardStar',
    sValidator('param', v.object({ idMember: v.string(), idBoardStar: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/boardStars/:idBoardStar/idBoard',
    sValidator('param', v.object({ idMember: v.string(), idBoardStar: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', MembersBoardStarsIdBoardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/boardStars/:idBoardStar/pos',
    sValidator('param', v.object({ idMember: v.string(), idBoardStar: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', MembersBoardStarsPosSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boards',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ idMember: v.string(), filter: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardsInvited',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardsInvited/:field',
    sValidator('param', v.object({ idMember: v.string(), field: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/cards',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ idMember: v.string(), filter: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customBoardBackgrounds',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator(
      'query',
      v.object({ filter: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/customBoardBackgrounds',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', MembersCustomBoardBackgroundsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customBoardBackgrounds/:idBoardBackground',
    sValidator('param', v.object({ idMember: v.string(), idBoardBackground: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/customBoardBackgrounds/:idBoardBackground',
    sValidator('param', v.object({ idMember: v.string(), idBoardBackground: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', MembersCustomBoardBackgroundsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:idMember/customBoardBackgrounds/:idBoardBackground',
    sValidator('param', v.object({ idMember: v.string(), idBoardBackground: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customEmoji',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator(
      'query',
      v.object({ filter: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/customEmoji',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', MembersCustomEmojiSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customEmoji/:idCustomEmoji',
    sValidator('param', v.object({ idMember: v.string(), idCustomEmoji: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customStickers',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator(
      'query',
      v.object({ filter: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/customStickers',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', MembersCustomStickersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customStickers/:idCustomSticker',
    sValidator('param', v.object({ idMember: v.string(), idCustomSticker: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:idMember/customStickers/:idCustomSticker',
    sValidator('param', v.object({ idMember: v.string(), idCustomSticker: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/deltas',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator(
      'query',
      v.object({ tags: v.string(), ixLastUpdate: v.string(), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/fullName',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', MembersFullNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/initials',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', MembersInitialsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/notifications',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ idMember: v.string(), filter: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/oneTimeMessagesDismissed',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', MembersOneTimeMessagesDismissedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/organizations',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ idMember: v.string(), filter: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/organizationsInvited',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator(
      'query',
      v.object({ fields: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/organizationsInvited/:field',
    sValidator('param', v.object({ idMember: v.string(), field: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/prefs/colorBlind',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', PrefsColorBlindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/prefs/locale',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', PrefsLocaleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/prefs/minutesBetweenSummaries',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', PrefsMinutesBetweenSummariesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/savedSearches',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/savedSearches',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', MembersSavedSearchesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/savedSearches/:idSavedSearch',
    sValidator('param', v.object({ idMember: v.string(), idSavedSearch: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/savedSearches/:idSavedSearch',
    sValidator('param', v.object({ idMember: v.string(), idSavedSearch: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', MembersSavedSearchesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:idMember/savedSearches/:idSavedSearch',
    sValidator('param', v.object({ idMember: v.string(), idSavedSearch: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/savedSearches/:idSavedSearch/name',
    sValidator('param', v.object({ idMember: v.string(), idSavedSearch: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', MembersSavedSearchesNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/savedSearches/:idSavedSearch/pos',
    sValidator('param', v.object({ idMember: v.string(), idSavedSearch: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', MembersSavedSearchesPosSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/savedSearches/:idSavedSearch/query',
    sValidator('param', v.object({ idMember: v.string(), idSavedSearch: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', MembersSavedSearchesQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/tokens',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator(
      'query',
      v.object({ filter: v.optional(v.string(), 'all'), key: v.string(), token: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/username',
    sValidator('param', v.object({ idMember: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', MembersUsernameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/:field',
    sValidator('param', v.object({ idMember: v.string(), field: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
