import { Hono } from 'hono'
import {
  getRepositoriesHandler,
  postRepositoriesHandler,
  getRepositoriesRepositoryHandler,
  deleteRepositoriesRepositoryHandler,
  getRepositoriesRepositoryMetadataHandler,
  postRepositoriesRepositoryMetadataHandler,
  deleteRepositoriesRepositoryMetadataHandler,
  getRepositoriesRepositorySettingsGcRulesHandler,
  putRepositoriesRepositorySettingsGcRulesHandler,
  deleteRepositoriesRepositorySettingsGcRulesHandler,
  getRepositoriesRepositorySettingsBranchProtectionHandler,
  putRepositoriesRepositorySettingsBranchProtectionHandler,
  putRepositoriesRepositoryRefsDumpHandler,
  putRepositoriesRepositoryRefsRestoreHandler,
  getRepositoriesRepositoryDumpHandler,
  postRepositoriesRepositoryDumpHandler,
  getRepositoriesRepositoryRestoreHandler,
  postRepositoriesRepositoryRestoreHandler,
  getRepositoriesRepositoryTagsHandler,
  postRepositoriesRepositoryTagsHandler,
  getRepositoriesRepositoryTagsTagHandler,
  deleteRepositoriesRepositoryTagsTagHandler,
  getRepositoriesRepositoryBranchesHandler,
  postRepositoriesRepositoryBranchesHandler,
  getRepositoriesRepositoryRefsRefCommitsHandler,
  postRepositoriesRepositoryBranchesBranchCommitsHandler,
  postRepositoriesRepositoryCommitsHandler,
  getRepositoriesRepositoryBranchesBranchHandler,
  putRepositoriesRepositoryBranchesBranchHandler,
  deleteRepositoriesRepositoryBranchesBranchHandler,
  putRepositoriesRepositoryBranchesBranchHardResetHandler,
  postRepositoriesRepositoryBranchesBranchRevertHandler,
  postRepositoriesRepositoryBranchesBranchCherryPickHandler,
  getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchHandler,
  postRepositoriesRepositoryRefsSourceRefMergeDestinationBranchHandler,
  getRepositoriesRepositoryBranchesBranchDiffHandler,
  getRepositoriesRepositoryRefsLeftRefDiffRightRefHandler,
  getRepositoriesRepositoryCommitsCommitIdHandler,
  getRepositoriesRepositoryRefsRefObjectsHandler,
  headRepositoriesRepositoryRefsRefObjectsHandler,
  postRepositoriesRepositoryBranchesBranchStagingPmpuHandler,
  putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdHandler,
  deleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdHandler,
  putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberHandler,
  putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopyHandler,
  getRepositoriesRepositoryBranchesBranchStagingBackingHandler,
  putRepositoriesRepositoryBranchesBranchStagingBackingHandler,
  getRepositoriesRepositoryBranchesBranchImportHandler,
  postRepositoriesRepositoryBranchesBranchImportHandler,
  deleteRepositoriesRepositoryBranchesBranchImportHandler,
  getRepositoriesRepositoryBranchesBranchObjectsStageAllowedHandler,
  putRepositoriesRepositoryBranchesBranchObjectsHandler,
  postRepositoriesRepositoryBranchesBranchObjectsHandler,
  deleteRepositoriesRepositoryBranchesBranchObjectsHandler,
  postRepositoriesRepositoryBranchesBranchObjectsDeleteHandler,
  postRepositoriesRepositoryBranchesBranchObjectsCopyHandler,
  getRepositoriesRepositoryRefsRefObjectsStatHandler,
  putRepositoriesRepositoryBranchesBranchObjectsStatUserMetadataHandler,
  getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesHandler,
  getRepositoriesRepositoryRefsRefObjectsLsHandler,
  postRepositoriesRepositoryRefsBranchSymlinkHandler,
  getRepositoriesRepositoryActionsRunsHandler,
  getRepositoriesRepositoryActionsRunsRunIdHandler,
  getRepositoriesRepositoryActionsRunsRunIdHooksHandler,
  getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputHandler,
  getRepositoriesRepositoryMetadataObjectTypeObjectIdHandler,
  getRepositoriesRepositoryMetadataMetaRangeMetaRangeHandler,
  getRepositoriesRepositoryMetadataRangeRangeHandler,
  getRepositoriesRepositoryGcRulesSetAllowedHandler,
  getRepositoriesRepositoryGcRulesHandler,
  postRepositoriesRepositoryGcRulesHandler,
  deleteRepositoriesRepositoryGcRulesHandler,
  postRepositoriesRepositoryGcPrepareCommitsHandler,
  postRepositoriesRepositoryGcPrepareCommitsAsyncHandler,
  getRepositoriesRepositoryGcPrepareCommitsStatusHandler,
  postRepositoriesRepositoryGcPrepareUncommitedHandler,
  getRepositoriesRepositoryBranchProtectionSetAllowedHandler,
  getRepositoriesRepositoryBranchProtectionHandler,
  postRepositoriesRepositoryBranchProtectionHandler,
  deleteRepositoriesRepositoryBranchProtectionHandler,
  getRepositoriesRepositoryPullsHandler,
  postRepositoriesRepositoryPullsHandler,
  getRepositoriesRepositoryPullsPullRequestHandler,
  patchRepositoriesRepositoryPullsPullRequestHandler,
  putRepositoriesRepositoryPullsPullRequestMergeHandler,
} from '../routes'

export const repositoriesHandler = new Hono()
  .get(
    '/repositories',
    getRepositoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories',
    postRepositoriesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository',
    getRepositoriesRepositoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repositories/:repository',
    deleteRepositoriesRepositoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/metadata',
    getRepositoriesRepositoryMetadataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:repository/metadata',
    postRepositoriesRepositoryMetadataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repositories/:repository/metadata',
    deleteRepositoriesRepositoryMetadataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/settings/gc_rules',
    getRepositoriesRepositorySettingsGcRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repositories/:repository/settings/gc_rules',
    putRepositoriesRepositorySettingsGcRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repositories/:repository/settings/gc_rules',
    deleteRepositoriesRepositorySettingsGcRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/settings/branch_protection',
    getRepositoriesRepositorySettingsBranchProtectionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repositories/:repository/settings/branch_protection',
    putRepositoriesRepositorySettingsBranchProtectionHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/repositories/:repository/refs/dump',
    putRepositoriesRepositoryRefsDumpHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repositories/:repository/refs/restore',
    putRepositoriesRepositoryRefsRestoreHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/dump',
    getRepositoriesRepositoryDumpHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:repository/dump',
    postRepositoriesRepositoryDumpHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/restore',
    getRepositoriesRepositoryRestoreHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:repository/restore',
    postRepositoriesRepositoryRestoreHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/tags',
    getRepositoriesRepositoryTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:repository/tags',
    postRepositoriesRepositoryTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/tags/:tag',
    getRepositoriesRepositoryTagsTagHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repositories/:repository/tags/:tag',
    deleteRepositoriesRepositoryTagsTagHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/branches',
    getRepositoriesRepositoryBranchesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:repository/branches',
    postRepositoriesRepositoryBranchesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/refs/:ref/commits',
    getRepositoriesRepositoryRefsRefCommitsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:repository/branches/:branch/commits',
    postRepositoriesRepositoryBranchesBranchCommitsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:repository/commits',
    postRepositoriesRepositoryCommitsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/branches/:branch',
    getRepositoriesRepositoryBranchesBranchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repositories/:repository/branches/:branch',
    putRepositoriesRepositoryBranchesBranchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repositories/:repository/branches/:branch',
    deleteRepositoriesRepositoryBranchesBranchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repositories/:repository/branches/:branch/hard_reset',
    putRepositoriesRepositoryBranchesBranchHardResetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:repository/branches/:branch/revert',
    postRepositoriesRepositoryBranchesBranchRevertHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:repository/branches/:branch/cherry-pick',
    postRepositoriesRepositoryBranchesBranchCherryPickHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/refs/:sourceRef/merge/:destinationBranch',
    getRepositoriesRepositoryRefsSourceRefMergeDestinationBranchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:repository/refs/:sourceRef/merge/:destinationBranch',
    postRepositoriesRepositoryRefsSourceRefMergeDestinationBranchHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:repository/branches/:branch/diff',
    getRepositoriesRepositoryBranchesBranchDiffHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/refs/:leftRef/diff/:rightRef',
    getRepositoriesRepositoryRefsLeftRefDiffRightRefHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/commits/:commitId',
    getRepositoriesRepositoryCommitsCommitIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/refs/:ref/objects',
    getRepositoriesRepositoryRefsRefObjectsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/repositories/:repository/refs/:ref/objects',
    headRepositoriesRepositoryRefsRefObjectsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:repository/branches/:branch/staging/pmpu',
    postRepositoriesRepositoryBranchesBranchStagingPmpuHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId',
    putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId',
    deleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId/parts/:partNumber',
    putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/repositories/:repository/branches/:branch/staging/pmpu/:uploadId/parts/:partNumber/copy',
    putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopyHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:repository/branches/:branch/staging/backing',
    getRepositoriesRepositoryBranchesBranchStagingBackingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repositories/:repository/branches/:branch/staging/backing',
    putRepositoriesRepositoryBranchesBranchStagingBackingHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:repository/branches/:branch/import',
    getRepositoriesRepositoryBranchesBranchImportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:repository/branches/:branch/import',
    postRepositoriesRepositoryBranchesBranchImportHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repositories/:repository/branches/:branch/import',
    deleteRepositoriesRepositoryBranchesBranchImportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/branches/:branch/objects/stage_allowed',
    getRepositoriesRepositoryBranchesBranchObjectsStageAllowedHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/repositories/:repository/branches/:branch/objects',
    putRepositoriesRepositoryBranchesBranchObjectsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:repository/branches/:branch/objects',
    postRepositoriesRepositoryBranchesBranchObjectsHandler(
      async (c, { param, query, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/repositories/:repository/branches/:branch/objects',
    deleteRepositoriesRepositoryBranchesBranchObjectsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:repository/branches/:branch/objects/delete',
    postRepositoriesRepositoryBranchesBranchObjectsDeleteHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/repositories/:repository/branches/:branch/objects/copy',
    postRepositoriesRepositoryBranchesBranchObjectsCopyHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:repository/refs/:ref/objects/stat',
    getRepositoriesRepositoryRefsRefObjectsStatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repositories/:repository/branches/:branch/objects/stat/user_metadata',
    putRepositoriesRepositoryBranchesBranchObjectsStatUserMetadataHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:repository/refs/:ref/objects/underlyingProperties',
    getRepositoriesRepositoryRefsRefObjectsUnderlyingPropertiesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:repository/refs/:ref/objects/ls',
    getRepositoriesRepositoryRefsRefObjectsLsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:repository/refs/:branch/symlink',
    postRepositoriesRepositoryRefsBranchSymlinkHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/actions/runs',
    getRepositoriesRepositoryActionsRunsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/actions/runs/:run_id',
    getRepositoriesRepositoryActionsRunsRunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/actions/runs/:run_id/hooks',
    getRepositoriesRepositoryActionsRunsRunIdHooksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/actions/runs/:run_id/hooks/:hook_run_id/output',
    getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutputHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/repositories/:repository/metadata/object/:type/:object_id',
    getRepositoriesRepositoryMetadataObjectTypeObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/metadata/meta_range/:meta_range',
    getRepositoriesRepositoryMetadataMetaRangeMetaRangeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/metadata/range/:range',
    getRepositoriesRepositoryMetadataRangeRangeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/gc/rules/set_allowed',
    getRepositoriesRepositoryGcRulesSetAllowedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/gc/rules',
    getRepositoriesRepositoryGcRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:repository/gc/rules',
    postRepositoriesRepositoryGcRulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repositories/:repository/gc/rules',
    deleteRepositoriesRepositoryGcRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:repository/gc/prepare_commits',
    postRepositoriesRepositoryGcPrepareCommitsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:repository/gc/prepare_commits/async',
    postRepositoriesRepositoryGcPrepareCommitsAsyncHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/gc/prepare_commits/status',
    getRepositoriesRepositoryGcPrepareCommitsStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:repository/gc/prepare_uncommited',
    postRepositoriesRepositoryGcPrepareUncommitedHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/branch_protection/set_allowed',
    getRepositoriesRepositoryBranchProtectionSetAllowedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/branch_protection',
    getRepositoriesRepositoryBranchProtectionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:repository/branch_protection',
    postRepositoriesRepositoryBranchProtectionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/repositories/:repository/branch_protection',
    deleteRepositoriesRepositoryBranchProtectionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/pulls',
    getRepositoriesRepositoryPullsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/repositories/:repository/pulls',
    postRepositoriesRepositoryPullsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/repositories/:repository/pulls/:pull_request',
    getRepositoriesRepositoryPullsPullRequestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/repositories/:repository/pulls/:pull_request',
    patchRepositoriesRepositoryPullsPullRequestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/repositories/:repository/pulls/:pull_request/merge',
    putRepositoriesRepositoryPullsPullRequestMergeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
