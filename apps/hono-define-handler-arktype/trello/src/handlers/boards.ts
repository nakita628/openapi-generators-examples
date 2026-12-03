import { Hono } from 'hono'
import {
  getBoardsIdMembershipsHandler,
  getBoardsIdHandler,
  putBoardsIdHandler,
  deleteBoardsIdHandler,
  getBoardsIdFieldHandler,
  getBoardsBoardIdActionsHandler,
  getBoardsBoardIdBoardStarsHandler,
  getBoardsIdChecklistsHandler,
  getBoardsIdCardsHandler,
  getBoardsIdCardsFilterHandler,
  getBoardsIdCustomFieldsHandler,
  getBoardsIdLabelsHandler,
  postBoardsIdLabelsHandler,
  getBoardsIdListsHandler,
  postBoardsIdListsHandler,
  getBoardsIdListsFilterHandler,
  getBoardsIdMembersHandler,
  putBoardsIdMembersHandler,
  putBoardsIdMembersIdMemberHandler,
  deleteBoardsIdMembersIdMemberHandler,
  putBoardsIdMembershipsIdMembershipHandler,
  putBoardsIdMyPrefsEmailPositionHandler,
  putBoardsIdMyPrefsIdEmailListHandler,
  putBoardsIdMyPrefsShowSidebarHandler,
  putBoardsIdMyPrefsShowSidebarActivityHandler,
  putBoardsIdMyPrefsShowSidebarBoardActionsHandler,
  putBoardsIdMyPrefsShowSidebarMembersHandler,
  postBoardsIndexHandler,
  postBoardsIdCalendarKeyGenerateHandler,
  postBoardsIdEmailKeyGenerateHandler,
  postBoardsIdIdTagsHandler,
  postBoardsIdMarkAsViewedHandler,
  getBoardsIdBoardPluginsHandler,
  postBoardsIdBoardPluginsHandler,
  deleteBoardsIdBoardPluginsIdPluginHandler,
  getBoardsIdPluginsHandler,
  postBoardsIdExportsHandler,
  getBoardsIdExportsIdExportHandler,
  deleteBoardsIdExportsIdExportHandler,
  getBoardsIdExportsIdExportDownloadHandler,
  getBoardsIdExportsMostRecentHandler,
} from '../routes'

export const boardsHandler = new Hono()
  .get(
    '/boards/:id/memberships',
    getBoardsIdMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:id',
    getBoardsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:id',
    putBoardsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/boards/:id',
    deleteBoardsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:id/:field',
    getBoardsIdFieldHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:boardId/actions',
    getBoardsBoardIdActionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:boardId/boardStars',
    getBoardsBoardIdBoardStarsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:id/checklists',
    getBoardsIdChecklistsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:id/cards',
    getBoardsIdCardsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:id/cards/:filter',
    getBoardsIdCardsFilterHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:id/customFields',
    getBoardsIdCustomFieldsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:id/labels',
    getBoardsIdLabelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/boards/:id/labels',
    postBoardsIdLabelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:id/lists',
    getBoardsIdListsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/boards/:id/lists',
    postBoardsIdListsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:id/lists/:filter',
    getBoardsIdListsFilterHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:id/members',
    getBoardsIdMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:id/members',
    putBoardsIdMembersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:id/members/:idMember',
    putBoardsIdMembersIdMemberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/boards/:id/members/:idMember',
    deleteBoardsIdMembersIdMemberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:id/memberships/:idMembership',
    putBoardsIdMembershipsIdMembershipHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:id/myPrefs/emailPosition',
    putBoardsIdMyPrefsEmailPositionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:id/myPrefs/idEmailList',
    putBoardsIdMyPrefsIdEmailListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:id/myPrefs/showSidebar',
    putBoardsIdMyPrefsShowSidebarHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:id/myPrefs/showSidebarActivity',
    putBoardsIdMyPrefsShowSidebarActivityHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:id/myPrefs/showSidebarBoardActions',
    putBoardsIdMyPrefsShowSidebarBoardActionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/boards/:id/myPrefs/showSidebarMembers',
    putBoardsIdMyPrefsShowSidebarMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/boards/',
    postBoardsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/boards/:id/calendarKey/generate',
    postBoardsIdCalendarKeyGenerateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/boards/:id/emailKey/generate',
    postBoardsIdEmailKeyGenerateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/boards/:id/idTags',
    postBoardsIdIdTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/boards/:id/markAsViewed',
    postBoardsIdMarkAsViewedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:id/boardPlugins',
    getBoardsIdBoardPluginsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/boards/:id/boardPlugins',
    postBoardsIdBoardPluginsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/boards/:id/boardPlugins/:idPlugin',
    deleteBoardsIdBoardPluginsIdPluginHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:id/plugins',
    getBoardsIdPluginsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/boards/:id/exports',
    postBoardsIdExportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:id/exports/:idExport',
    getBoardsIdExportsIdExportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/boards/:id/exports/:idExport',
    deleteBoardsIdExportsIdExportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:id/exports/:idExport/download',
    getBoardsIdExportsIdExportDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/boards/:id/exports/mostRecent',
    getBoardsIdExportsMostRecentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
