import { Hono } from 'hono'
import {
  getUnstableTeamsTeamIDStatusHandler,
  getUnstableTeamsTeamIDLimitsHandler,
  getUnstableSandboxesSandboxIDRecordHandler,
  getUnstableTemplatesSearchHandler,
  getUnstableBuildsHandler,
  getUnstableBuildsStatusesHandler,
  getUnstableBuildsBuildIDHandler,
  getUnstableAdminSandboxesSandboxIDOverviewHandler,
  getUnstableAdminSandboxesSandboxIDBuildsHandler,
  postUnstableAdminSandboxesSandboxIDBuildsRestoreHandler,
  getUnstableManagementTelemetryNamesHandler,
  deleteUnstableManagementClustersClusterIDHandler,
  deleteUnstableManagementClustersClusterIDRegistrationHandler,
  getUnstableManagementClustersClusterIDProjectsHandler,
  putUnstableManagementClustersClusterIDDeletionHandler,
  getUnstableManagementClustersClusterIDDestroyReadinessHandler,
  putUnstableManagementProjectsProjectIDHandler,
  deleteUnstableManagementProjectsProjectIDHandler,
  putUnstableManagementProjectsProjectIDMembersUserIDHandler,
  putUnstableManagementProjectsProjectIDLimitsHandler,
  putUnstableManagementProjectsProjectIDSettingsHandler,
  putUnstableManagementProjectsProjectIDBlockHandler,
  putUnstableManagementProjectsProjectIDBanHandler,
  postUnstableAdminTeamsQueryHandler,
  postUnstableAdminTeamsBansHandler,
  getUnstableAdminTeamsTeamIDHandler,
  putUnstableAdminTeamsTeamIDSchedulingLabelsHandler,
  putUnstableAdminTeamsTeamIDBanHandler,
  deleteUnstableAdminTeamsTeamIDBanHandler,
  getUnstableAdminClustersTeamCountsHandler,
  getUnstableAdminClustersClusterIDTeamsHandler,
  getUnstableAdminTemplatesAliasesHandler,
  postUnstableAdminTemplatesAliasesHandler,
  postUnstableAdminTemplatesAliasesResolveHandler,
  deleteUnstableAdminTemplatesAliasesAliasIDHandler,
  postUnstableAdminTemplatesDefaultsHandler,
  deleteUnstableAdminTemplatesDefaultsTemplateIDHandler,
  patchUnstableAdminTemplatesDefaultsTemplateIDHandler,
  getUnstableAdminTemplatesLookupHandler,
} from '../routes'

export const unstableHandler = new Hono()
  .get(
    '/unstable/teams/:teamID/status',
    getUnstableTeamsTeamIDStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/unstable/teams/:teamID/limits',
    getUnstableTeamsTeamIDLimitsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/unstable/sandboxes/:sandboxID/record',
    getUnstableSandboxesSandboxIDRecordHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/unstable/templates/search',
    getUnstableTemplatesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/unstable/builds',
    getUnstableBuildsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/unstable/builds/statuses',
    getUnstableBuildsStatusesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/unstable/builds/:buildID',
    getUnstableBuildsBuildIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/unstable/admin/sandboxes/:sandboxID/overview',
    getUnstableAdminSandboxesSandboxIDOverviewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/unstable/admin/sandboxes/:sandboxID/builds',
    getUnstableAdminSandboxesSandboxIDBuildsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/unstable/admin/sandboxes/:sandboxID/builds/restore',
    postUnstableAdminSandboxesSandboxIDBuildsRestoreHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/unstable/management/telemetry/names',
    getUnstableManagementTelemetryNamesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/unstable/management/clusters/:clusterID',
    deleteUnstableManagementClustersClusterIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/unstable/management/clusters/:clusterID/registration',
    deleteUnstableManagementClustersClusterIDRegistrationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/unstable/management/clusters/:clusterID/projects',
    getUnstableManagementClustersClusterIDProjectsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/unstable/management/clusters/:clusterID/deletion',
    putUnstableManagementClustersClusterIDDeletionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/unstable/management/clusters/:clusterID/destroy-readiness',
    getUnstableManagementClustersClusterIDDestroyReadinessHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/unstable/management/projects/:projectID',
    putUnstableManagementProjectsProjectIDHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/unstable/management/projects/:projectID',
    deleteUnstableManagementProjectsProjectIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/unstable/management/projects/:projectID/members/:userID',
    putUnstableManagementProjectsProjectIDMembersUserIDHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/unstable/management/projects/:projectID/limits',
    putUnstableManagementProjectsProjectIDLimitsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/unstable/management/projects/:projectID/settings',
    putUnstableManagementProjectsProjectIDSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/unstable/management/projects/:projectID/block',
    putUnstableManagementProjectsProjectIDBlockHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/unstable/management/projects/:projectID/ban',
    putUnstableManagementProjectsProjectIDBanHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/unstable/admin/teams/query',
    postUnstableAdminTeamsQueryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/unstable/admin/teams/bans',
    postUnstableAdminTeamsBansHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/unstable/admin/teams/:teamID',
    getUnstableAdminTeamsTeamIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/unstable/admin/teams/:teamID/scheduling-labels',
    putUnstableAdminTeamsTeamIDSchedulingLabelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/unstable/admin/teams/:teamID/ban',
    putUnstableAdminTeamsTeamIDBanHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/unstable/admin/teams/:teamID/ban',
    deleteUnstableAdminTeamsTeamIDBanHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/unstable/admin/clusters/team-counts',
    getUnstableAdminClustersTeamCountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/unstable/admin/clusters/:clusterID/teams',
    getUnstableAdminClustersClusterIDTeamsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/unstable/admin/templates/aliases',
    getUnstableAdminTemplatesAliasesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/unstable/admin/templates/aliases',
    postUnstableAdminTemplatesAliasesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/unstable/admin/templates/aliases/resolve',
    postUnstableAdminTemplatesAliasesResolveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/unstable/admin/templates/aliases/:aliasID',
    deleteUnstableAdminTemplatesAliasesAliasIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/unstable/admin/templates/defaults',
    postUnstableAdminTemplatesDefaultsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/unstable/admin/templates/defaults/:templateID',
    deleteUnstableAdminTemplatesDefaultsTemplateIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/unstable/admin/templates/defaults/:templateID',
    patchUnstableAdminTemplatesDefaultsTemplateIDHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/unstable/admin/templates/lookup',
    getUnstableAdminTemplatesLookupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
