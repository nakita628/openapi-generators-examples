import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', BoardsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        actions: Type.Optional(Type.String()),
        actions_entities: Type.Optional(Type.String()),
        actions_display: Type.Optional(Type.String()),
        actions_format: Type.Optional(Type.String({ default: 'list' })),
        actions_since: Type.Optional(Type.String()),
        actions_limit: Type.Optional(Type.String({ default: '50' })),
        action_fields: Type.Optional(Type.String({ default: 'all' })),
        action_member: Type.Optional(Type.String()),
        action_member_fields: Type.Optional(
          Type.String({ default: 'avatarHash, fullName, initials and username' }),
        ),
        action_memberCreator: Type.Optional(Type.String()),
        action_memberCreator_fields: Type.Optional(
          Type.String({ default: 'avatarHash, fullName, initials and username' }),
        ),
        cards: Type.Optional(Type.String({ default: 'none' })),
        card_fields: Type.Optional(Type.String({ default: 'all' })),
        card_attachments: Type.Optional(Type.String()),
        card_attachment_fields: Type.Optional(Type.String({ default: 'all' })),
        card_checklists: Type.Optional(Type.String({ default: 'none' })),
        card_stickers: Type.Optional(Type.String()),
        boardStars: Type.Optional(Type.String({ default: 'none' })),
        labels: Type.Optional(Type.String({ default: 'none' })),
        label_fields: Type.Optional(Type.String({ default: 'all' })),
        labels_limit: Type.Optional(Type.String({ default: '50' })),
        lists: Type.Optional(Type.String({ default: 'none' })),
        list_fields: Type.Optional(Type.String({ default: 'all' })),
        memberships: Type.Optional(Type.String({ default: 'none' })),
        memberships_member: Type.Optional(Type.String()),
        memberships_member_fields: Type.Optional(Type.String({ default: 'fullName and username' })),
        members: Type.Optional(Type.String({ default: 'none' })),
        member_fields: Type.Optional(
          Type.String({ default: 'avatarHash, initials, fullName, username and confirmed' }),
        ),
        membersInvited: Type.Optional(Type.String({ default: 'none' })),
        membersInvited_fields: Type.Optional(
          Type.String({ default: 'avatarHash, initials, fullName and username' }),
        ),
        checklists: Type.Optional(Type.String({ default: 'none' })),
        checklist_fields: Type.Optional(Type.String({ default: 'all' })),
        organization: Type.Optional(Type.String()),
        organization_fields: Type.Optional(Type.String({ default: 'name and displayName' })),
        organization_memberships: Type.Optional(Type.String({ default: 'none' })),
        myPrefs: Type.Optional(Type.String()),
        fields: Type.Optional(
          Type.String({
            default:
              'name, desc, descData, closed, idOrganization, pinned, url, shortUrl, prefs and labelNames',
          }),
        ),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', BoardsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/actions',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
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
  .get(
    '/boards/:idBoard/boardStars',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ default: 'mine' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/calendarKey/generate',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/cards',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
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
    '/boards/:idBoard/cards/:filter',
    tbValidator('param', Type.Object({ idBoard: Type.String(), filter: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/cards/:idCard',
    tbValidator('param', Type.Object({ idBoard: Type.String(), idCard: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        attachments: Type.Optional(Type.String()),
        attachment_fields: Type.Optional(Type.String({ default: 'all' })),
        actions: Type.Optional(Type.String()),
        actions_entities: Type.Optional(Type.String()),
        actions_display: Type.Optional(Type.String()),
        actions_limit: Type.Optional(Type.String({ default: '50' })),
        action_fields: Type.Optional(Type.String({ default: 'all' })),
        action_memberCreator_fields: Type.Optional(
          Type.String({ default: 'avatarHash, fullName, initials and username' }),
        ),
        members: Type.Optional(Type.String()),
        member_fields: Type.Optional(
          Type.String({ default: 'avatarHash, initials, fullName and username' }),
        ),
        checkItemStates: Type.Optional(Type.String()),
        checkItemState_fields: Type.Optional(Type.String({ default: 'all' })),
        labels: Type.Optional(Type.String()),
        checklists: Type.Optional(Type.String({ default: 'none' })),
        checklist_fields: Type.Optional(Type.String({ default: 'all' })),
        fields: Type.Optional(Type.String({ default: 'all' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/checklists',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cards: Type.Optional(Type.String({ default: 'none' })),
        card_fields: Type.Optional(Type.String({ default: 'all' })),
        checkItems: Type.Optional(Type.String({ default: 'all' })),
        checkItem_fields: Type.Optional(Type.String({ default: 'name, nameData, pos and state' })),
        filter: Type.Optional(Type.String({ default: 'all' })),
        fields: Type.Optional(Type.String({ default: 'all' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/checklists',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', BoardsChecklistsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/closed',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', BoardsClosedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/deltas',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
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
    '/boards/:idBoard/desc',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', BoardsDescSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/emailKey/generate',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/idOrganization',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', BoardsIdOrganizationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/labelNames/blue',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', LabelNamesBlueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/labelNames/green',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', LabelNamesGreenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/labelNames/orange',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', LabelNamesOrangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/labelNames/purple',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', LabelNamesPurpleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/labelNames/red',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', LabelNamesRedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/labelNames/yellow',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', LabelNamesYellowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/labels',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String({ default: 'all' })),
        limit: Type.Optional(Type.String({ default: '50' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/labels',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', BoardsLabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/labels/:idLabel',
    tbValidator('param', Type.Object({ idBoard: Type.String(), idLabel: Type.String() })),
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
    '/boards/:idBoard/lists',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cards: Type.Optional(Type.String({ default: 'none' })),
        card_fields: Type.Optional(Type.String({ default: 'all' })),
        filter: Type.Optional(Type.String({ default: 'open' })),
        fields: Type.Optional(Type.String({ default: 'all' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/lists',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', BoardsListsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/lists/:filter',
    tbValidator('param', Type.Object({ idBoard: Type.String(), filter: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/markAsViewed',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/members',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ default: 'all' })),
        fields: Type.Optional(Type.String({ default: 'fullName and username' })),
        activity: Type.Optional(Type.String()),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/members',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', BoardsMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/members/:filter',
    tbValidator('param', Type.Object({ idBoard: Type.String(), filter: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/members/:idMember',
    tbValidator('param', Type.Object({ idBoard: Type.String(), idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', BoardsMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:idBoard/members/:idMember',
    tbValidator('param', Type.Object({ idBoard: Type.String(), idMember: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/members/:idMember/cards',
    tbValidator('param', Type.Object({ idBoard: Type.String(), idMember: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        actions: Type.Optional(Type.String()),
        attachments: Type.Optional(Type.String()),
        attachment_fields: Type.Optional(Type.String({ default: 'all' })),
        members: Type.Optional(Type.String()),
        member_fields: Type.Optional(
          Type.String({ default: 'avatarHash, fullName, initials and username' }),
        ),
        checkItemStates: Type.Optional(Type.String()),
        checklists: Type.Optional(Type.String({ default: 'none' })),
        board: Type.Optional(Type.String()),
        board_fields: Type.Optional(
          Type.String({ default: 'name, desc, closed, idOrganization, pinned, url and prefs' }),
        ),
        list: Type.Optional(Type.String()),
        list_fields: Type.Optional(Type.String({ default: 'all' })),
        filter: Type.Optional(Type.String({ default: 'visible' })),
        fields: Type.Optional(Type.String({ default: 'all' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/membersInvited',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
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
    '/boards/:idBoard/membersInvited/:field',
    tbValidator('param', Type.Object({ idBoard: Type.String(), field: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/memberships',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(Type.String({ default: 'all' })),
        member: Type.Optional(Type.String()),
        member_fields: Type.Optional(Type.String({ default: 'fullName and username' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/memberships/:idMembership',
    tbValidator('param', Type.Object({ idBoard: Type.String(), idMembership: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        member: Type.Optional(Type.String()),
        member_fields: Type.Optional(Type.String({ default: 'fullName and username' })),
        key: Type.String(),
        token: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/memberships/:idMembership',
    tbValidator('param', Type.Object({ idBoard: Type.String(), idMembership: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', BoardsMembershipsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/myPrefs',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/emailPosition',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MyPrefsEmailPositionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/idEmailList',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MyPrefsIdEmailListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/showListGuide',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MyPrefsShowListGuideSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/showSidebar',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MyPrefsShowSidebarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/showSidebarActivity',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MyPrefsShowSidebarActivitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/showSidebarBoardActions',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MyPrefsShowSidebarBoardActionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/showSidebarMembers',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', MyPrefsShowSidebarMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/name',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', BoardsNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/organization',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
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
    '/boards/:idBoard/organization/:field',
    tbValidator('param', Type.Object({ idBoard: Type.String(), field: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/powerUps',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', BoardsPowerUpsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:idBoard/powerUps/:powerUp',
    tbValidator('param', Type.Object({ idBoard: Type.String(), powerUp: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/background',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', PrefsBackgroundSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/calendarFeedEnabled',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', PrefsCalendarFeedEnabledSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/cardAging',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', PrefsCardAgingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/cardCovers',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', PrefsCardCoversSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/comments',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', PrefsCommentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/invitations',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', PrefsInvitationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/permissionLevel',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', PrefsPermissionLevelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/selfJoin',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', PrefsSelfJoinSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/voting',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', PrefsVotingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/subscribed',
    tbValidator('param', Type.Object({ idBoard: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    tbValidator('json', BoardsSubscribedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/:field',
    tbValidator('param', Type.Object({ idBoard: Type.String(), field: Type.String() })),
    tbValidator('query', Type.Object({ key: Type.String(), token: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
