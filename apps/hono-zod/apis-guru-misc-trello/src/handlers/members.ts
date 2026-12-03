import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/actions',
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MembersAvatarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/avatarSource',
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MembersAvatarSourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/bio',
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MembersBioSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardBackgrounds',
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MembersBoardBackgroundsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardBackgrounds/:idBoardBackground',
    sValidator('param', z.object({ idMember: z.string(), idBoardBackground: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ idMember: z.string(), idBoardBackground: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MembersBoardBackgroundsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:idMember/boardBackgrounds/:idBoardBackground',
    sValidator('param', z.object({ idMember: z.string(), idBoardBackground: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardStars',
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/boardStars',
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MembersBoardStarsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardStars/:idBoardStar',
    sValidator('param', z.object({ idMember: z.string(), idBoardStar: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/boardStars/:idBoardStar',
    sValidator('param', z.object({ idMember: z.string(), idBoardStar: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MembersBoardStarsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:idMember/boardStars/:idBoardStar',
    sValidator('param', z.object({ idMember: z.string(), idBoardStar: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/boardStars/:idBoardStar/idBoard',
    sValidator('param', z.object({ idMember: z.string(), idBoardStar: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MembersBoardStarsIdBoardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/boardStars/:idBoardStar/pos',
    sValidator('param', z.object({ idMember: z.string(), idBoardStar: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MembersBoardStarsPosSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boards',
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ idMember: z.string(), filter: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/boardsInvited',
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ idMember: z.string(), field: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/cards',
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ idMember: z.string(), filter: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customBoardBackgrounds',
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MembersCustomBoardBackgroundsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customBoardBackgrounds/:idBoardBackground',
    sValidator('param', z.object({ idMember: z.string(), idBoardBackground: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ idMember: z.string(), idBoardBackground: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MembersCustomBoardBackgroundsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:idMember/customBoardBackgrounds/:idBoardBackground',
    sValidator('param', z.object({ idMember: z.string(), idBoardBackground: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customEmoji',
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MembersCustomEmojiSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customEmoji/:idCustomEmoji',
    sValidator('param', z.object({ idMember: z.string(), idCustomEmoji: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MembersCustomStickersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/customStickers/:idCustomSticker',
    sValidator('param', z.object({ idMember: z.string(), idCustomSticker: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ idMember: z.string(), idCustomSticker: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/deltas',
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator(
      'query',
      z.object({ tags: z.string(), ixLastUpdate: z.string(), key: z.string(), token: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/fullName',
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MembersFullNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/initials',
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MembersInitialsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/notifications',
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ idMember: z.string(), filter: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/oneTimeMessagesDismissed',
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MembersOneTimeMessagesDismissedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/organizations',
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ idMember: z.string(), filter: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/organizationsInvited',
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ idMember: z.string(), field: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/prefs/colorBlind',
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', PrefsColorBlindSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/prefs/locale',
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', PrefsLocaleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/prefs/minutesBetweenSummaries',
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', PrefsMinutesBetweenSummariesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/savedSearches',
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/members/:idMember/savedSearches',
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MembersSavedSearchesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/savedSearches/:idSavedSearch',
    sValidator('param', z.object({ idMember: z.string(), idSavedSearch: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/savedSearches/:idSavedSearch',
    sValidator('param', z.object({ idMember: z.string(), idSavedSearch: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MembersSavedSearchesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/members/:idMember/savedSearches/:idSavedSearch',
    sValidator('param', z.object({ idMember: z.string(), idSavedSearch: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/savedSearches/:idSavedSearch/name',
    sValidator('param', z.object({ idMember: z.string(), idSavedSearch: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MembersSavedSearchesNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/savedSearches/:idSavedSearch/pos',
    sValidator('param', z.object({ idMember: z.string(), idSavedSearch: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MembersSavedSearchesPosSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/members/:idMember/savedSearches/:idSavedSearch/query',
    sValidator('param', z.object({ idMember: z.string(), idSavedSearch: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MembersSavedSearchesQuerySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/tokens',
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MembersUsernameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/members/:idMember/:field',
    sValidator('param', z.object({ idMember: z.string(), field: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
