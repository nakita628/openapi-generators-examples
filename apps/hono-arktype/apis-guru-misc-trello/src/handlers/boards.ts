import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', BoardsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator(
      'query',
      type({
        'actions?': 'string',
        'actions_entities?': 'string',
        'actions_display?': 'string',
        'actions_format?': 'string',
        'actions_since?': 'string',
        'actions_limit?': 'string',
        'action_fields?': 'string',
        'action_member?': 'string',
        'action_member_fields?': 'string',
        'action_memberCreator?': 'string',
        'action_memberCreator_fields?': 'string',
        'cards?': 'string',
        'card_fields?': 'string',
        'card_attachments?': 'string',
        'card_attachment_fields?': 'string',
        'card_checklists?': 'string',
        'card_stickers?': 'string',
        'boardStars?': 'string',
        'labels?': 'string',
        'label_fields?': 'string',
        'labels_limit?': 'string',
        'lists?': 'string',
        'list_fields?': 'string',
        'memberships?': 'string',
        'memberships_member?': 'string',
        'memberships_member_fields?': 'string',
        'members?': 'string',
        'member_fields?': 'string',
        'membersInvited?': 'string',
        'membersInvited_fields?': 'string',
        'checklists?': 'string',
        'checklist_fields?': 'string',
        'organization?': 'string',
        'organization_fields?': 'string',
        'organization_memberships?': 'string',
        'myPrefs?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', BoardsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/actions',
    sValidator('param', type({ idBoard: 'string' })),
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
  .get(
    '/boards/:idBoard/boardStars',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ 'filter?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/calendarKey/generate',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/cards',
    sValidator('param', type({ idBoard: 'string' })),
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
    '/boards/:idBoard/cards/:filter',
    sValidator('param', type({ idBoard: 'string', filter: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/cards/:idCard',
    sValidator('param', type({ idBoard: 'string', idCard: 'string' })),
    sValidator(
      'query',
      type({
        'attachments?': 'string',
        'attachment_fields?': 'string',
        'actions?': 'string',
        'actions_entities?': 'string',
        'actions_display?': 'string',
        'actions_limit?': 'string',
        'action_fields?': 'string',
        'action_memberCreator_fields?': 'string',
        'members?': 'string',
        'member_fields?': 'string',
        'checkItemStates?': 'string',
        'checkItemState_fields?': 'string',
        'labels?': 'string',
        'checklists?': 'string',
        'checklist_fields?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/checklists',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator(
      'query',
      type({
        'cards?': 'string',
        'card_fields?': 'string',
        'checkItems?': 'string',
        'checkItem_fields?': 'string',
        'filter?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/checklists',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', BoardsChecklistsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/closed',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', BoardsClosedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/deltas',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator(
      'query',
      type({ tags: 'string', ixLastUpdate: 'string', key: 'string', token: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/desc',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', BoardsDescSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/emailKey/generate',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/idOrganization',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', BoardsIdOrganizationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/labelNames/blue',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', LabelNamesBlueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/labelNames/green',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', LabelNamesGreenSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/labelNames/orange',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', LabelNamesOrangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/labelNames/purple',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', LabelNamesPurpleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/labelNames/red',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', LabelNamesRedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/labelNames/yellow',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', LabelNamesYellowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/labels',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator(
      'query',
      type({ 'fields?': 'string', 'limit?': 'string', key: 'string', token: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/labels',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', BoardsLabelsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/labels/:idLabel',
    sValidator('param', type({ idBoard: 'string', idLabel: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/lists',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator(
      'query',
      type({
        'cards?': 'string',
        'card_fields?': 'string',
        'filter?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/lists',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', BoardsListsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/lists/:filter',
    sValidator('param', type({ idBoard: 'string', filter: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/markAsViewed',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/members',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'fields?': 'string',
        'activity?': 'string',
        key: 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/members',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', BoardsMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/members/:filter',
    sValidator('param', type({ idBoard: 'string', filter: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/members/:idMember',
    sValidator('param', type({ idBoard: 'string', idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', BoardsMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:idBoard/members/:idMember',
    sValidator('param', type({ idBoard: 'string', idMember: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/members/:idMember/cards',
    sValidator('param', type({ idBoard: 'string', idMember: 'string' })),
    sValidator(
      'query',
      type({
        'actions?': 'string',
        'attachments?': 'string',
        'attachment_fields?': 'string',
        'members?': 'string',
        'member_fields?': 'string',
        'checkItemStates?': 'string',
        'checklists?': 'string',
        'board?': 'string',
        'board_fields?': 'string',
        'list?': 'string',
        'list_fields?': 'string',
        'filter?': 'string',
        'fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/membersInvited',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/membersInvited/:field',
    sValidator('param', type({ idBoard: 'string', field: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/memberships',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator(
      'query',
      type({
        'filter?': 'string',
        'member?': 'string',
        'member_fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/memberships/:idMembership',
    sValidator('param', type({ idBoard: 'string', idMembership: 'string' })),
    sValidator(
      'query',
      type({ 'member?': 'string', 'member_fields?': 'string', key: 'string', token: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/memberships/:idMembership',
    sValidator('param', type({ idBoard: 'string', idMembership: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', BoardsMembershipsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/myPrefs',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/emailPosition',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MyPrefsEmailPositionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/idEmailList',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MyPrefsIdEmailListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/showListGuide',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MyPrefsShowListGuideSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/showSidebar',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MyPrefsShowSidebarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/showSidebarActivity',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MyPrefsShowSidebarActivitySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/showSidebarBoardActions',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MyPrefsShowSidebarBoardActionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/myPrefs/showSidebarMembers',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', MyPrefsShowSidebarMembersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/name',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', BoardsNameSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/organization',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/organization/:field',
    sValidator('param', type({ idBoard: 'string', field: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/boards/:idBoard/powerUps',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', BoardsPowerUpsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/boards/:idBoard/powerUps/:powerUp',
    sValidator('param', type({ idBoard: 'string', powerUp: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/background',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', PrefsBackgroundSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/calendarFeedEnabled',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', PrefsCalendarFeedEnabledSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/cardAging',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', PrefsCardAgingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/cardCovers',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', PrefsCardCoversSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/comments',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', PrefsCommentsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/invitations',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', PrefsInvitationsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/permissionLevel',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', PrefsPermissionLevelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/selfJoin',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', PrefsSelfJoinSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/prefs/voting',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', PrefsVotingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/boards/:idBoard/subscribed',
    sValidator('param', type({ idBoard: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', BoardsSubscribedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/boards/:idBoard/:field',
    sValidator('param', type({ idBoard: 'string', field: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
