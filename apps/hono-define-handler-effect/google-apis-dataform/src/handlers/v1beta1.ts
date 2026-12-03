import { Hono } from 'hono'
import {
  getV1beta1NameHandler,
  deleteV1beta1NameHandler,
  patchV1beta1NameHandler,
  getV1beta1NameLocationsHandler,
  postV1beta1NameCancelHandler,
  postV1beta1NameCommitHandler,
  getV1beta1NameFetchFileGitStatusesHandler,
  getV1beta1NameFetchGitAheadBehindHandler,
  getV1beta1NameFetchRemoteBranchesHandler,
  postV1beta1NamePullHandler,
  postV1beta1NamePushHandler,
  getV1beta1NameQueryHandler,
  postV1beta1NameResetHandler,
  getV1beta1ParentCompilationResultsHandler,
  postV1beta1ParentCompilationResultsHandler,
  getV1beta1ParentReleaseConfigsHandler,
  postV1beta1ParentReleaseConfigsHandler,
  getV1beta1ParentRepositoriesHandler,
  postV1beta1ParentRepositoriesHandler,
  getV1beta1ParentWorkflowConfigsHandler,
  postV1beta1ParentWorkflowConfigsHandler,
  getV1beta1ParentWorkflowInvocationsHandler,
  postV1beta1ParentWorkflowInvocationsHandler,
  getV1beta1ParentWorkspacesHandler,
  postV1beta1ParentWorkspacesHandler,
  getV1beta1ResourceGetIamPolicyHandler,
  postV1beta1ResourceSetIamPolicyHandler,
  postV1beta1ResourceTestIamPermissionsHandler,
  getV1beta1WorkspaceFetchFileDiffHandler,
  postV1beta1WorkspaceInstallNpmPackagesHandler,
  postV1beta1WorkspaceMakeDirectoryHandler,
  postV1beta1WorkspaceMoveDirectoryHandler,
  postV1beta1WorkspaceMoveFileHandler,
  getV1beta1WorkspaceQueryDirectoryContentsHandler,
  getV1beta1WorkspaceReadFileHandler,
  postV1beta1WorkspaceRemoveDirectoryHandler,
  postV1beta1WorkspaceRemoveFileHandler,
  postV1beta1WorkspaceWriteFileHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/:name',
    getV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta1/:name',
    deleteV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta1/:name',
    patchV1beta1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name/locations',
    getV1beta1NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:cancel',
    postV1beta1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:commit',
    postV1beta1NameCommitHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name:fetchFileGitStatuses',
    getV1beta1NameFetchFileGitStatusesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name:fetchGitAheadBehind',
    getV1beta1NameFetchGitAheadBehindHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name:fetchRemoteBranches',
    getV1beta1NameFetchRemoteBranchesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:pull',
    postV1beta1NamePullHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:push',
    postV1beta1NamePushHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name:query',
    getV1beta1NameQueryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:name:reset',
    postV1beta1NameResetHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/compilationResults',
    getV1beta1ParentCompilationResultsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/compilationResults',
    postV1beta1ParentCompilationResultsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/releaseConfigs',
    getV1beta1ParentReleaseConfigsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/releaseConfigs',
    postV1beta1ParentReleaseConfigsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/repositories',
    getV1beta1ParentRepositoriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/repositories',
    postV1beta1ParentRepositoriesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/workflowConfigs',
    getV1beta1ParentWorkflowConfigsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/workflowConfigs',
    postV1beta1ParentWorkflowConfigsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/workflowInvocations',
    getV1beta1ParentWorkflowInvocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/workflowInvocations',
    postV1beta1ParentWorkflowInvocationsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/workspaces',
    getV1beta1ParentWorkspacesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:parent/workspaces',
    postV1beta1ParentWorkspacesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:resource:getIamPolicy',
    getV1beta1ResourceGetIamPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:resource:setIamPolicy',
    postV1beta1ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:resource:testIamPermissions',
    postV1beta1ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:workspace:fetchFileDiff',
    getV1beta1WorkspaceFetchFileDiffHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:workspace:installNpmPackages',
    postV1beta1WorkspaceInstallNpmPackagesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:workspace:makeDirectory',
    postV1beta1WorkspaceMakeDirectoryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:workspace:moveDirectory',
    postV1beta1WorkspaceMoveDirectoryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:workspace:moveFile',
    postV1beta1WorkspaceMoveFileHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:workspace:queryDirectoryContents',
    getV1beta1WorkspaceQueryDirectoryContentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:workspace:readFile',
    getV1beta1WorkspaceReadFileHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:workspace:removeDirectory',
    postV1beta1WorkspaceRemoveDirectoryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:workspace:removeFile',
    postV1beta1WorkspaceRemoveFileHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/:workspace:writeFile',
    postV1beta1WorkspaceWriteFileHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
