import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BoardsSchema,
  BoardsChecklistsSchema,
  BoardsClosedSchema,
  BoardsDescSchema,
  BoardsIdOrganizationSchema,
  BoardsLabelsSchema,
  BoardsListsSchema,
  BoardsMembersSchema,
  BoardsMembershipsSchema,
  BoardsNameSchema,
  BoardsPowerUpsSchema,
  BoardsSubscribedSchema,
  LabelNamesBlueSchema,
  LabelNamesGreenSchema,
  LabelNamesOrangeSchema,
  LabelNamesPurpleSchema,
  LabelNamesRedSchema,
  LabelNamesYellowSchema,
  MyPrefsEmailPositionSchema,
  MyPrefsIdEmailListSchema,
  MyPrefsShowListGuideSchema,
  MyPrefsShowSidebarSchema,
  MyPrefsShowSidebarActivitySchema,
  MyPrefsShowSidebarBoardActionsSchema,
  MyPrefsShowSidebarMembersSchema,
  PrefsBackgroundSchema,
  PrefsCalendarFeedEnabledSchema,
  PrefsCardAgingSchema,
  PrefsCardCoversSchema,
  PrefsCommentsSchema,
  PrefsInvitationsSchema,
  PrefsPermissionLevelSchema,
  PrefsSelfJoinSchema,
  PrefsVotingSchema,
} from '../components'

export const boardsHandler = new Hono()
  .post(
    '/boards',
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', BoardsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator(
      'query',
      z.object({
        actions: z.string().exactOptional(),
        actions_entities: z.string().exactOptional(),
        actions_display: z.string().exactOptional(),
        actions_format: z.string().default('list').exactOptional(),
        actions_since: z.string().exactOptional(),
        actions_limit: z.string().default('50').exactOptional(),
        action_fields: z.string().default('all').exactOptional(),
        action_member: z.string().exactOptional(),
        action_member_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        action_memberCreator: z.string().exactOptional(),
        action_memberCreator_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        cards: z.string().default('none').exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        card_attachments: z.string().exactOptional(),
        card_attachment_fields: z.string().default('all').exactOptional(),
        card_checklists: z.string().default('none').exactOptional(),
        card_stickers: z.string().exactOptional(),
        boardStars: z.string().default('none').exactOptional(),
        labels: z.string().default('none').exactOptional(),
        label_fields: z.string().default('all').exactOptional(),
        labels_limit: z.string().default('50').exactOptional(),
        lists: z.string().default('none').exactOptional(),
        list_fields: z.string().default('all').exactOptional(),
        memberships: z.string().default('none').exactOptional(),
        memberships_member: z.string().exactOptional(),
        memberships_member_fields: z.string().default('fullName and username').exactOptional(),
        members: z.string().default('none').exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, initials, fullName, username and confirmed')
          .exactOptional(),
        membersInvited: z.string().default('none').exactOptional(),
        membersInvited_fields: z
          .string()
          .default('avatarHash, initials, fullName and username')
          .exactOptional(),
        checklists: z.string().default('none').exactOptional(),
        checklist_fields: z.string().default('all').exactOptional(),
        organization: z.string().exactOptional(),
        organization_fields: z.string().default('name and displayName').exactOptional(),
        organization_memberships: z.string().default('none').exactOptional(),
        myPrefs: z.string().exactOptional(),
        fields: z
          .string()
          .default(
            'name, desc, descData, closed, idOrganization, pinned, url, shortUrl, prefs and labelNames',
          )
          .exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', BoardsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/actions',
    sValidator('param', z.object({ idBoard: z.string() })),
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
  .get(
    '/boards/:idBoard/boardStars',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator(
      'query',
      z.object({
        filter: z.string().default('mine').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/calendarKey/generate',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/cards',
    sValidator('param', z.object({ idBoard: z.string() })),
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
    '/boards/:idBoard/cards/:filter',
    sValidator('param', z.object({ idBoard: z.string(), filter: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/cards/:idCard',
    sValidator('param', z.object({ idBoard: z.string(), idCard: z.string() })),
    sValidator(
      'query',
      z.object({
        attachments: z.string().exactOptional(),
        attachment_fields: z.string().default('all').exactOptional(),
        actions: z.string().exactOptional(),
        actions_entities: z.string().exactOptional(),
        actions_display: z.string().exactOptional(),
        actions_limit: z.string().default('50').exactOptional(),
        action_fields: z.string().default('all').exactOptional(),
        action_memberCreator_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        members: z.string().exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, initials, fullName and username')
          .exactOptional(),
        checkItemStates: z.string().exactOptional(),
        checkItemState_fields: z.string().default('all').exactOptional(),
        labels: z.string().exactOptional(),
        checklists: z.string().default('none').exactOptional(),
        checklist_fields: z.string().default('all').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/checklists',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator(
      'query',
      z.object({
        cards: z.string().default('none').exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        checkItems: z.string().default('all').exactOptional(),
        checkItem_fields: z.string().default('name, nameData, pos and state').exactOptional(),
        filter: z.string().default('all').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/checklists',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', BoardsChecklistsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/closed',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', BoardsClosedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/deltas',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator(
      'query',
      z.object({ tags: z.string(), ixLastUpdate: z.string(), key: z.string(), token: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/desc',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', BoardsDescSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/emailKey/generate',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/idOrganization',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', BoardsIdOrganizationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/labelNames/blue',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', LabelNamesBlueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/labelNames/green',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', LabelNamesGreenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/labelNames/orange',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', LabelNamesOrangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/labelNames/purple',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', LabelNamesPurpleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/labelNames/red',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', LabelNamesRedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/labelNames/yellow',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', LabelNamesYellowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/labels',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().default('all').exactOptional(),
        limit: z.string().default('50').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/labels',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', BoardsLabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/labels/:idLabel',
    sValidator('param', z.object({ idBoard: z.string(), idLabel: z.string() })),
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
    '/boards/:idBoard/lists',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator(
      'query',
      z.object({
        cards: z.string().default('none').exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        filter: z.string().default('open').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/lists',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', BoardsListsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/lists/:filter',
    sValidator('param', z.object({ idBoard: z.string(), filter: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/markAsViewed',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/members',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator(
      'query',
      z.object({
        filter: z.string().default('all').exactOptional(),
        fields: z.string().default('fullName and username').exactOptional(),
        activity: z.string().exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/members',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', BoardsMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/members/:filter',
    sValidator('param', z.object({ idBoard: z.string(), filter: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/members/:idMember',
    sValidator('param', z.object({ idBoard: z.string(), idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', BoardsMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:idBoard/members/:idMember',
    sValidator('param', z.object({ idBoard: z.string(), idMember: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/members/:idMember/cards',
    sValidator('param', z.object({ idBoard: z.string(), idMember: z.string() })),
    sValidator(
      'query',
      z.object({
        actions: z.string().exactOptional(),
        attachments: z.string().exactOptional(),
        attachment_fields: z.string().default('all').exactOptional(),
        members: z.string().exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        checkItemStates: z.string().exactOptional(),
        checklists: z.string().default('none').exactOptional(),
        board: z.string().exactOptional(),
        board_fields: z
          .string()
          .default('name, desc, closed, idOrganization, pinned, url and prefs')
          .exactOptional(),
        list: z.string().exactOptional(),
        list_fields: z.string().default('all').exactOptional(),
        filter: z.string().default('visible').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/membersInvited',
    sValidator('param', z.object({ idBoard: z.string() })),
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
    '/boards/:idBoard/membersInvited/:field',
    sValidator('param', z.object({ idBoard: z.string(), field: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/memberships',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator(
      'query',
      z.object({
        filter: z.string().default('all').exactOptional(),
        member: z.string().exactOptional(),
        member_fields: z.string().default('fullName and username').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/memberships/:idMembership',
    sValidator('param', z.object({ idBoard: z.string(), idMembership: z.string() })),
    sValidator(
      'query',
      z.object({
        member: z.string().exactOptional(),
        member_fields: z.string().default('fullName and username').exactOptional(),
        key: z.string(),
        token: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/memberships/:idMembership',
    sValidator('param', z.object({ idBoard: z.string(), idMembership: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', BoardsMembershipsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/myPrefs',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/emailPosition',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MyPrefsEmailPositionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/idEmailList',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MyPrefsIdEmailListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/showListGuide',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MyPrefsShowListGuideSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/showSidebar',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MyPrefsShowSidebarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/showSidebarActivity',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MyPrefsShowSidebarActivitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/showSidebarBoardActions',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MyPrefsShowSidebarBoardActionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/showSidebarMembers',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', MyPrefsShowSidebarMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/name',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', BoardsNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/organization',
    sValidator('param', z.object({ idBoard: z.string() })),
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
    '/boards/:idBoard/organization/:field',
    sValidator('param', z.object({ idBoard: z.string(), field: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/powerUps',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', BoardsPowerUpsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:idBoard/powerUps/:powerUp',
    sValidator('param', z.object({ idBoard: z.string(), powerUp: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/background',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', PrefsBackgroundSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/calendarFeedEnabled',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', PrefsCalendarFeedEnabledSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/cardAging',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', PrefsCardAgingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/cardCovers',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', PrefsCardCoversSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/comments',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', PrefsCommentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/invitations',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', PrefsInvitationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/permissionLevel',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', PrefsPermissionLevelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/selfJoin',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', PrefsSelfJoinSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/voting',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', PrefsVotingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/subscribed',
    sValidator('param', z.object({ idBoard: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', BoardsSubscribedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/:field',
    sValidator('param', z.object({ idBoard: z.string(), field: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
