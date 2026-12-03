import { Hono } from 'hono'
import {
  postBoardsHandler,
  getBoardsIdBoardHandler,
  putBoardsIdBoardHandler,
  getBoardsIdBoardActionsHandler,
  getBoardsIdBoardBoardStarsHandler,
  postBoardsIdBoardCalendarKeyGenerateHandler,
  getBoardsIdBoardCardsHandler,
  getBoardsIdBoardCardsFilterHandler,
  getBoardsIdBoardCardsIdCardHandler,
  getBoardsIdBoardChecklistsHandler,
  postBoardsIdBoardChecklistsHandler,
  putBoardsIdBoardClosedHandler,
  getBoardsIdBoardDeltasHandler,
  putBoardsIdBoardDescHandler,
  postBoardsIdBoardEmailKeyGenerateHandler,
  putBoardsIdBoardIdOrganizationHandler,
  putBoardsIdBoardLabelNamesBlueHandler,
  putBoardsIdBoardLabelNamesGreenHandler,
  putBoardsIdBoardLabelNamesOrangeHandler,
  putBoardsIdBoardLabelNamesPurpleHandler,
  putBoardsIdBoardLabelNamesRedHandler,
  putBoardsIdBoardLabelNamesYellowHandler,
  getBoardsIdBoardLabelsHandler,
  postBoardsIdBoardLabelsHandler,
  getBoardsIdBoardLabelsIdLabelHandler,
  getBoardsIdBoardListsHandler,
  postBoardsIdBoardListsHandler,
  getBoardsIdBoardListsFilterHandler,
  postBoardsIdBoardMarkAsViewedHandler,
  getBoardsIdBoardMembersHandler,
  putBoardsIdBoardMembersHandler,
  getBoardsIdBoardMembersFilterHandler,
  putBoardsIdBoardMembersIdMemberHandler,
  deleteBoardsIdBoardMembersIdMemberHandler,
  getBoardsIdBoardMembersIdMemberCardsHandler,
  getBoardsIdBoardMembersInvitedHandler,
  getBoardsIdBoardMembersInvitedFieldHandler,
  getBoardsIdBoardMembershipsHandler,
  getBoardsIdBoardMembershipsIdMembershipHandler,
  putBoardsIdBoardMembershipsIdMembershipHandler,
  getBoardsIdBoardMyPrefsHandler,
  putBoardsIdBoardMyPrefsEmailPositionHandler,
  putBoardsIdBoardMyPrefsIdEmailListHandler,
  putBoardsIdBoardMyPrefsShowListGuideHandler,
  putBoardsIdBoardMyPrefsShowSidebarHandler,
  putBoardsIdBoardMyPrefsShowSidebarActivityHandler,
  putBoardsIdBoardMyPrefsShowSidebarBoardActionsHandler,
  putBoardsIdBoardMyPrefsShowSidebarMembersHandler,
  putBoardsIdBoardNameHandler,
  getBoardsIdBoardOrganizationHandler,
  getBoardsIdBoardOrganizationFieldHandler,
  postBoardsIdBoardPowerUpsHandler,
  deleteBoardsIdBoardPowerUpsPowerUpHandler,
  putBoardsIdBoardPrefsBackgroundHandler,
  putBoardsIdBoardPrefsCalendarFeedEnabledHandler,
  putBoardsIdBoardPrefsCardAgingHandler,
  putBoardsIdBoardPrefsCardCoversHandler,
  putBoardsIdBoardPrefsCommentsHandler,
  putBoardsIdBoardPrefsInvitationsHandler,
  putBoardsIdBoardPrefsPermissionLevelHandler,
  putBoardsIdBoardPrefsSelfJoinHandler,
  putBoardsIdBoardPrefsVotingHandler,
  putBoardsIdBoardSubscribedHandler,
  getBoardsIdBoardFieldHandler,
} from '../routes'

export const boardsHandler = new Hono()
  .post(
    '/boards',
    postBoardsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:idBoard',
    getBoardsIdBoardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard',
    putBoardsIdBoardHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:idBoard/actions',
    getBoardsIdBoardActionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:idBoard/boardStars',
    getBoardsIdBoardBoardStarsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/boards/:idBoard/calendarKey/generate',
    postBoardsIdBoardCalendarKeyGenerateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:idBoard/cards',
    getBoardsIdBoardCardsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:idBoard/cards/:filter',
    getBoardsIdBoardCardsFilterHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:idBoard/cards/:idCard',
    getBoardsIdBoardCardsIdCardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:idBoard/checklists',
    getBoardsIdBoardChecklistsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/boards/:idBoard/checklists',
    postBoardsIdBoardChecklistsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/closed',
    putBoardsIdBoardClosedHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:idBoard/deltas',
    getBoardsIdBoardDeltasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/desc',
    putBoardsIdBoardDescHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/boards/:idBoard/emailKey/generate',
    postBoardsIdBoardEmailKeyGenerateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/idOrganization',
    putBoardsIdBoardIdOrganizationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/labelNames/blue',
    putBoardsIdBoardLabelNamesBlueHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/labelNames/green',
    putBoardsIdBoardLabelNamesGreenHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/labelNames/orange',
    putBoardsIdBoardLabelNamesOrangeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/labelNames/purple',
    putBoardsIdBoardLabelNamesPurpleHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/labelNames/red',
    putBoardsIdBoardLabelNamesRedHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/labelNames/yellow',
    putBoardsIdBoardLabelNamesYellowHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:idBoard/labels',
    getBoardsIdBoardLabelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/boards/:idBoard/labels',
    postBoardsIdBoardLabelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:idBoard/labels/:idLabel',
    getBoardsIdBoardLabelsIdLabelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:idBoard/lists',
    getBoardsIdBoardListsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/boards/:idBoard/lists',
    postBoardsIdBoardListsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:idBoard/lists/:filter',
    getBoardsIdBoardListsFilterHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/boards/:idBoard/markAsViewed',
    postBoardsIdBoardMarkAsViewedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:idBoard/members',
    getBoardsIdBoardMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/members',
    putBoardsIdBoardMembersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:idBoard/members/:filter',
    getBoardsIdBoardMembersFilterHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/members/:idMember',
    putBoardsIdBoardMembersIdMemberHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/boards/:idBoard/members/:idMember',
    deleteBoardsIdBoardMembersIdMemberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:idBoard/members/:idMember/cards',
    getBoardsIdBoardMembersIdMemberCardsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:idBoard/membersInvited',
    getBoardsIdBoardMembersInvitedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:idBoard/membersInvited/:field',
    getBoardsIdBoardMembersInvitedFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:idBoard/memberships',
    getBoardsIdBoardMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:idBoard/memberships/:idMembership',
    getBoardsIdBoardMembershipsIdMembershipHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/memberships/:idMembership',
    putBoardsIdBoardMembershipsIdMembershipHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:idBoard/myPrefs',
    getBoardsIdBoardMyPrefsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/myPrefs/emailPosition',
    putBoardsIdBoardMyPrefsEmailPositionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/myPrefs/idEmailList',
    putBoardsIdBoardMyPrefsIdEmailListHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/myPrefs/showListGuide',
    putBoardsIdBoardMyPrefsShowListGuideHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/myPrefs/showSidebar',
    putBoardsIdBoardMyPrefsShowSidebarHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/myPrefs/showSidebarActivity',
    putBoardsIdBoardMyPrefsShowSidebarActivityHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/myPrefs/showSidebarBoardActions',
    putBoardsIdBoardMyPrefsShowSidebarBoardActionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/myPrefs/showSidebarMembers',
    putBoardsIdBoardMyPrefsShowSidebarMembersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/name',
    putBoardsIdBoardNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:idBoard/organization',
    getBoardsIdBoardOrganizationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:idBoard/organization/:field',
    getBoardsIdBoardOrganizationFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/boards/:idBoard/powerUps',
    postBoardsIdBoardPowerUpsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/boards/:idBoard/powerUps/:powerUp',
    deleteBoardsIdBoardPowerUpsPowerUpHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/prefs/background',
    putBoardsIdBoardPrefsBackgroundHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/prefs/calendarFeedEnabled',
    putBoardsIdBoardPrefsCalendarFeedEnabledHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/prefs/cardAging',
    putBoardsIdBoardPrefsCardAgingHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/prefs/cardCovers',
    putBoardsIdBoardPrefsCardCoversHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/prefs/comments',
    putBoardsIdBoardPrefsCommentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/prefs/invitations',
    putBoardsIdBoardPrefsInvitationsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/prefs/permissionLevel',
    putBoardsIdBoardPrefsPermissionLevelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/prefs/selfJoin',
    putBoardsIdBoardPrefsSelfJoinHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/prefs/voting',
    putBoardsIdBoardPrefsVotingHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:idBoard/subscribed',
    putBoardsIdBoardSubscribedHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:idBoard/:field',
    getBoardsIdBoardFieldHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
