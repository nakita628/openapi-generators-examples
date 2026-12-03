import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator(
      'query',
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
        board_organization_fields: Type.Optional(Type.String({ default: 'name and displayName' })),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/actions',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/avatar',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MembersAvatarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/avatarSource',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MembersAvatarSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/bio',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MembersBioSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardBackgrounds',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ default: 'all' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/boardBackgrounds',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MembersBoardBackgroundsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardBackgrounds/:idBoardBackground',
    tbValidator(
      'param',
      Type.Object({ idMember: Type.String(), idBoardBackground: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String({ default: 'all' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/boardBackgrounds/:idBoardBackground',
    tbValidator(
      'param',
      Type.Object({ idMember: Type.String(), idBoardBackground: Type.String() }),
    ),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MembersBoardBackgroundsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:idMember/boardBackgrounds/:idBoardBackground',
    tbValidator(
      'param',
      Type.Object({ idMember: Type.String(), idBoardBackground: Type.String() }),
    ),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardStars',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/boardStars',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MembersBoardStarsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardStars/:idBoardStar',
    tbValidator('param', Type.Object({ idMember: Type.String(), idBoardStar: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/boardStars/:idBoardStar',
    tbValidator('param', Type.Object({ idMember: Type.String(), idBoardStar: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MembersBoardStarsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:idMember/boardStars/:idBoardStar',
    tbValidator('param', Type.Object({ idMember: Type.String(), idBoardStar: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/boardStars/:idBoardStar/idBoard',
    tbValidator('param', Type.Object({ idMember: Type.String(), idBoardStar: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MembersBoardStarsIdBoardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/boardStars/:idBoardStar/pos',
    tbValidator('param', Type.Object({ idMember: Type.String(), idBoardStar: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MembersBoardStarsPosSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boards',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boards/:filter',
    tbValidator('param', Type.Object({ idMember: Type.String(), filter: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardsInvited',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String({ default: 'all' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardsInvited/:field',
    tbValidator('param', Type.Object({ idMember: Type.String(), field: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/cards',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/cards/:filter',
    tbValidator('param', Type.Object({ idMember: Type.String(), filter: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customBoardBackgrounds',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ default: 'all' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/customBoardBackgrounds',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MembersCustomBoardBackgroundsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customBoardBackgrounds/:idBoardBackground',
    tbValidator(
      'param',
      Type.Object({ idMember: Type.String(), idBoardBackground: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String({ default: 'all' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/customBoardBackgrounds/:idBoardBackground',
    tbValidator(
      'param',
      Type.Object({ idMember: Type.String(), idBoardBackground: Type.String() }),
    ),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MembersCustomBoardBackgroundsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:idMember/customBoardBackgrounds/:idBoardBackground',
    tbValidator(
      'param',
      Type.Object({ idMember: Type.String(), idBoardBackground: Type.String() }),
    ),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customEmoji',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ default: 'all' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/customEmoji',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MembersCustomEmojiSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customEmoji/:idCustomEmoji',
    tbValidator('param', Type.Object({ idMember: Type.String(), idCustomEmoji: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String({ default: 'all' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customStickers',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ default: 'all' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/customStickers',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MembersCustomStickersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customStickers/:idCustomSticker',
    tbValidator('param', Type.Object({ idMember: Type.String(), idCustomSticker: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String({ default: 'all' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:idMember/customStickers/:idCustomSticker',
    tbValidator('param', Type.Object({ idMember: Type.String(), idCustomSticker: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/deltas',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        tags: Type.String(),
        ixLastUpdate: Type.String(),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/fullName',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MembersFullNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/initials',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MembersInitialsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/notifications',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/notifications/:filter',
    tbValidator('param', Type.Object({ idMember: Type.String(), filter: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/oneTimeMessagesDismissed',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MembersOneTimeMessagesDismissedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/organizations',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ default: 'all' })),
        fields: Type.Optional(Type.String({ default: 'all' })),
        paid_account: Type.Optional(Type.String()),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/organizations/:filter',
    tbValidator('param', Type.Object({ idMember: Type.String(), filter: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/organizationsInvited',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String({ default: 'all' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/organizationsInvited/:field',
    tbValidator('param', Type.Object({ idMember: Type.String(), field: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/prefs/colorBlind',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', PrefsColorBlindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/prefs/locale',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', PrefsLocaleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/prefs/minutesBetweenSummaries',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', PrefsMinutesBetweenSummariesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/savedSearches',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/savedSearches',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MembersSavedSearchesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/savedSearches/:idSavedSearch',
    tbValidator('param', Type.Object({ idMember: Type.String(), idSavedSearch: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/savedSearches/:idSavedSearch',
    tbValidator('param', Type.Object({ idMember: Type.String(), idSavedSearch: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MembersSavedSearchesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:idMember/savedSearches/:idSavedSearch',
    tbValidator('param', Type.Object({ idMember: Type.String(), idSavedSearch: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/savedSearches/:idSavedSearch/name',
    tbValidator('param', Type.Object({ idMember: Type.String(), idSavedSearch: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MembersSavedSearchesNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/savedSearches/:idSavedSearch/pos',
    tbValidator('param', Type.Object({ idMember: Type.String(), idSavedSearch: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MembersSavedSearchesPosSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/savedSearches/:idSavedSearch/query',
    tbValidator('param', Type.Object({ idMember: Type.String(), idSavedSearch: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MembersSavedSearchesQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/tokens',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ default: 'all' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/username',
    tbValidator('param', Type.Object({ idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MembersUsernameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/:field',
    tbValidator('param', Type.Object({ idMember: Type.String(), field: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
