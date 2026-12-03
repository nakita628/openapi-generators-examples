import { Hono } from 'hono'
import {
  getV1FilesFileKeyHandler,
  getV1FilesFileKeyNodesHandler,
  getV1ImagesFileKeyHandler,
  getV1FilesFileKeyImagesHandler,
  getV1FilesFileKeyMetaHandler,
  postV1FilesFileKeyDuplicateHandler,
  postV1TeamsHandler,
  getV1TeamsTeamIdHandler,
  postV1TeamsTeamIdInvitesHandler,
  getV1TeamsTeamIdProjectsHandler,
  getV1ProjectsProjectIdMetaHandler,
  getV1ProjectsProjectIdFilesHandler,
  postV1TeamsTeamIdFoldersHandler,
  getV1FilesFileKeyVersionsHandler,
  getV1FilesFileKeyCommentsHandler,
  postV1FilesFileKeyCommentsHandler,
  deleteV1FilesFileKeyCommentsCommentIdHandler,
  getV1FilesFileKeyCommentsCommentIdReactionsHandler,
  postV1FilesFileKeyCommentsCommentIdReactionsHandler,
  deleteV1FilesFileKeyCommentsCommentIdReactionsHandler,
  getV1MeHandler,
  getV1TeamsTeamIdComponentsHandler,
  getV1FilesFileKeyComponentsHandler,
  getV1ComponentsKeyHandler,
  getV1TeamsTeamIdComponentSetsHandler,
  getV1FilesFileKeyComponentSetsHandler,
  getV1ComponentSetsKeyHandler,
  getV1TeamsTeamIdStylesHandler,
  getV1FilesFileKeyStylesHandler,
  getV1StylesKeyHandler,
  getV1ActivityLogsHandler,
  postV1DeveloperLogsHandler,
  getV1AiUsageDailyHandler,
  getV1PaymentsHandler,
  getV1FilesFileKeyVariablesLocalHandler,
  getV1FilesFileKeyVariablesPublishedHandler,
  postV1FilesFileKeyVariablesHandler,
  getV1FilesFileKeyDevResourcesHandler,
  putV1DevResourcesHandler,
  postV1DevResourcesHandler,
  deleteV1FilesFileKeyDevResourcesDevResourceIdHandler,
  getV1AnalyticsLibrariesFileKeyComponentActionsHandler,
  getV1AnalyticsLibrariesFileKeyComponentUsagesHandler,
  getV1AnalyticsLibrariesFileKeyStyleActionsHandler,
  getV1AnalyticsLibrariesFileKeyStyleUsagesHandler,
  getV1AnalyticsLibrariesFileKeyVariableActionsHandler,
  getV1AnalyticsLibrariesFileKeyVariableUsagesHandler,
  getV1OembedHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/files/:file_key',
    getV1FilesFileKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/files/:file_key/nodes',
    getV1FilesFileKeyNodesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/images/:file_key',
    getV1ImagesFileKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/files/:file_key/images',
    getV1FilesFileKeyImagesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/files/:file_key/meta',
    getV1FilesFileKeyMetaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/files/:file_key/duplicate',
    postV1FilesFileKeyDuplicateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/teams',
    postV1TeamsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/teams/:team_id',
    getV1TeamsTeamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/teams/:team_id/invites',
    postV1TeamsTeamIdInvitesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/teams/:team_id/projects',
    getV1TeamsTeamIdProjectsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id/meta',
    getV1ProjectsProjectIdMetaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:project_id/files',
    getV1ProjectsProjectIdFilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/teams/:team_id/folders',
    postV1TeamsTeamIdFoldersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/files/:file_key/versions',
    getV1FilesFileKeyVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/files/:file_key/comments',
    getV1FilesFileKeyCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/files/:file_key/comments',
    postV1FilesFileKeyCommentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/files/:file_key/comments/:comment_id',
    deleteV1FilesFileKeyCommentsCommentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/files/:file_key/comments/:comment_id/reactions',
    getV1FilesFileKeyCommentsCommentIdReactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/files/:file_key/comments/:comment_id/reactions',
    postV1FilesFileKeyCommentsCommentIdReactionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/files/:file_key/comments/:comment_id/reactions',
    deleteV1FilesFileKeyCommentsCommentIdReactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/me',
    getV1MeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/teams/:team_id/components',
    getV1TeamsTeamIdComponentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/files/:file_key/components',
    getV1FilesFileKeyComponentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/components/:key',
    getV1ComponentsKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/teams/:team_id/component_sets',
    getV1TeamsTeamIdComponentSetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/files/:file_key/component_sets',
    getV1FilesFileKeyComponentSetsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/component_sets/:key',
    getV1ComponentSetsKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/teams/:team_id/styles',
    getV1TeamsTeamIdStylesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/files/:file_key/styles',
    getV1FilesFileKeyStylesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/styles/:key',
    getV1StylesKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/activity_logs',
    getV1ActivityLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/developer_logs',
    postV1DeveloperLogsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ai_usage/daily',
    getV1AiUsageDailyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payments',
    getV1PaymentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/files/:file_key/variables/local',
    getV1FilesFileKeyVariablesLocalHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/files/:file_key/variables/published',
    getV1FilesFileKeyVariablesPublishedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/files/:file_key/variables',
    postV1FilesFileKeyVariablesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/files/:file_key/dev_resources',
    getV1FilesFileKeyDevResourcesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/dev_resources',
    putV1DevResourcesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/dev_resources',
    postV1DevResourcesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/files/:file_key/dev_resources/:dev_resource_id',
    deleteV1FilesFileKeyDevResourcesDevResourceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/analytics/libraries/:file_key/component/actions',
    getV1AnalyticsLibrariesFileKeyComponentActionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/analytics/libraries/:file_key/component/usages',
    getV1AnalyticsLibrariesFileKeyComponentUsagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/analytics/libraries/:file_key/style/actions',
    getV1AnalyticsLibrariesFileKeyStyleActionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/analytics/libraries/:file_key/style/usages',
    getV1AnalyticsLibrariesFileKeyStyleUsagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/analytics/libraries/:file_key/variable/actions',
    getV1AnalyticsLibrariesFileKeyVariableActionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/analytics/libraries/:file_key/variable/usages',
    getV1AnalyticsLibrariesFileKeyVariableUsagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/oembed',
    getV1OembedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
