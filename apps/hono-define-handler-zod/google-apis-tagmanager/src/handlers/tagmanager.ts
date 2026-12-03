import { Hono } from 'hono'
import {
  getTagmanagerV2AccountsHandler,
  getTagmanagerV2AccountsContainersLookupHandler,
  getTagmanagerV2ParentBuiltInVariablesHandler,
  postTagmanagerV2ParentBuiltInVariablesHandler,
  getTagmanagerV2ParentClientsHandler,
  postTagmanagerV2ParentClientsHandler,
  getTagmanagerV2ParentContainersHandler,
  postTagmanagerV2ParentContainersHandler,
  getTagmanagerV2ParentDestinationsHandler,
  postTagmanagerV2ParentDestinationsLinkHandler,
  getTagmanagerV2ParentEnvironmentsHandler,
  postTagmanagerV2ParentEnvironmentsHandler,
  getTagmanagerV2ParentFoldersHandler,
  postTagmanagerV2ParentFoldersHandler,
  getTagmanagerV2ParentGtagConfigHandler,
  postTagmanagerV2ParentGtagConfigHandler,
  getTagmanagerV2ParentTagsHandler,
  postTagmanagerV2ParentTagsHandler,
  getTagmanagerV2ParentTemplatesHandler,
  postTagmanagerV2ParentTemplatesHandler,
  getTagmanagerV2ParentTriggersHandler,
  postTagmanagerV2ParentTriggersHandler,
  getTagmanagerV2ParentUserPermissionsHandler,
  postTagmanagerV2ParentUserPermissionsHandler,
  getTagmanagerV2ParentVariablesHandler,
  postTagmanagerV2ParentVariablesHandler,
  getTagmanagerV2ParentVersionHeadersHandler,
  getTagmanagerV2ParentVersionHeadersLatestHandler,
  getTagmanagerV2ParentVersionsLiveHandler,
  getTagmanagerV2ParentWorkspacesHandler,
  postTagmanagerV2ParentWorkspacesHandler,
  getTagmanagerV2ParentZonesHandler,
  postTagmanagerV2ParentZonesHandler,
  getTagmanagerV2PathHandler,
  putTagmanagerV2PathHandler,
  deleteTagmanagerV2PathHandler,
  postTagmanagerV2PathBuiltInVariablesRevertHandler,
  getTagmanagerV2PathStatusHandler,
  postTagmanagerV2PathCombineHandler,
  postTagmanagerV2PathCreateVersionHandler,
  postTagmanagerV2PathEntitiesHandler,
  postTagmanagerV2PathMoveEntitiesToFolderHandler,
  postTagmanagerV2PathMoveTagIdHandler,
  postTagmanagerV2PathPublishHandler,
  postTagmanagerV2PathQuickPreviewHandler,
  postTagmanagerV2PathReauthorizeHandler,
  postTagmanagerV2PathResolveConflictHandler,
  postTagmanagerV2PathRevertHandler,
  postTagmanagerV2PathSetLatestHandler,
  getTagmanagerV2PathSnippetHandler,
  postTagmanagerV2PathSyncHandler,
  postTagmanagerV2PathUndeleteHandler,
} from '../routes'

export const tagmanagerHandler = new Hono()
  .get(
    '/tagmanager/v2/accounts',
    getTagmanagerV2AccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tagmanager/v2/accounts/containers:lookup',
    getTagmanagerV2AccountsContainersLookupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tagmanager/v2/:parent/built_in_variables',
    getTagmanagerV2ParentBuiltInVariablesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:parent/built_in_variables',
    postTagmanagerV2ParentBuiltInVariablesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tagmanager/v2/:parent/clients',
    getTagmanagerV2ParentClientsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:parent/clients',
    postTagmanagerV2ParentClientsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tagmanager/v2/:parent/containers',
    getTagmanagerV2ParentContainersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:parent/containers',
    postTagmanagerV2ParentContainersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tagmanager/v2/:parent/destinations',
    getTagmanagerV2ParentDestinationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:parent/destinations:link',
    postTagmanagerV2ParentDestinationsLinkHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tagmanager/v2/:parent/environments',
    getTagmanagerV2ParentEnvironmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:parent/environments',
    postTagmanagerV2ParentEnvironmentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tagmanager/v2/:parent/folders',
    getTagmanagerV2ParentFoldersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:parent/folders',
    postTagmanagerV2ParentFoldersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tagmanager/v2/:parent/gtag_config',
    getTagmanagerV2ParentGtagConfigHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:parent/gtag_config',
    postTagmanagerV2ParentGtagConfigHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tagmanager/v2/:parent/tags',
    getTagmanagerV2ParentTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:parent/tags',
    postTagmanagerV2ParentTagsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tagmanager/v2/:parent/templates',
    getTagmanagerV2ParentTemplatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:parent/templates',
    postTagmanagerV2ParentTemplatesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tagmanager/v2/:parent/triggers',
    getTagmanagerV2ParentTriggersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:parent/triggers',
    postTagmanagerV2ParentTriggersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tagmanager/v2/:parent/user_permissions',
    getTagmanagerV2ParentUserPermissionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:parent/user_permissions',
    postTagmanagerV2ParentUserPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tagmanager/v2/:parent/variables',
    getTagmanagerV2ParentVariablesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:parent/variables',
    postTagmanagerV2ParentVariablesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tagmanager/v2/:parent/version_headers',
    getTagmanagerV2ParentVersionHeadersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tagmanager/v2/:parent/version_headers:latest',
    getTagmanagerV2ParentVersionHeadersLatestHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tagmanager/v2/:parent/versions:live',
    getTagmanagerV2ParentVersionsLiveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tagmanager/v2/:parent/workspaces',
    getTagmanagerV2ParentWorkspacesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:parent/workspaces',
    postTagmanagerV2ParentWorkspacesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tagmanager/v2/:parent/zones',
    getTagmanagerV2ParentZonesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:parent/zones',
    postTagmanagerV2ParentZonesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tagmanager/v2/:path',
    getTagmanagerV2PathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tagmanager/v2/:path',
    putTagmanagerV2PathHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tagmanager/v2/:path',
    deleteTagmanagerV2PathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:path/built_in_variables:revert',
    postTagmanagerV2PathBuiltInVariablesRevertHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tagmanager/v2/:path/status',
    getTagmanagerV2PathStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:path:combine',
    postTagmanagerV2PathCombineHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:path:create_version',
    postTagmanagerV2PathCreateVersionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:path:entities',
    postTagmanagerV2PathEntitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:path:move_entities_to_folder',
    postTagmanagerV2PathMoveEntitiesToFolderHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:path:move_tag_id',
    postTagmanagerV2PathMoveTagIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:path:publish',
    postTagmanagerV2PathPublishHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:path:quick_preview',
    postTagmanagerV2PathQuickPreviewHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:path:reauthorize',
    postTagmanagerV2PathReauthorizeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:path:resolve_conflict',
    postTagmanagerV2PathResolveConflictHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:path:revert',
    postTagmanagerV2PathRevertHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:path:set_latest',
    postTagmanagerV2PathSetLatestHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tagmanager/v2/:path:snippet',
    getTagmanagerV2PathSnippetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:path:sync',
    postTagmanagerV2PathSyncHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tagmanager/v2/:path:undelete',
    postTagmanagerV2PathUndeleteHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
