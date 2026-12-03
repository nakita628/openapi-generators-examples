import { Hono } from 'hono'
import {
  getProjectsOrganizationIdOrSlugProjectIdOrSlugIndexHandler,
  putProjectsOrganizationIdOrSlugProjectIdOrSlugIndexHandler,
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeMappingPrefixesStackIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersIndexHandler,
  postProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersIdIndexHandler,
  putProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersIdIndexHandler,
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersIdIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersIndexHandler,
  postProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterIdIndexHandler,
  putProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterIdIndexHandler,
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterIdIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsIndexHandler,
  putProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsEnvironmentIndexHandler,
  putProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsEnvironmentIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachmentsIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachmentsAttachmentIdIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdSourceMapDebugIndexHandler,
  postProjectsOrganizationIdOrSlugProjectIdOrSlugFilesDifsAssembleIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugFilesDsymsIndexHandler,
  postProjectsOrganizationIdOrSlugProjectIdOrSlugFilesPreprodartifactsAssembleIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugFiltersIndexHandler,
  putProjectsOrganizationIdOrSlugProjectIdOrSlugFiltersFilterIdIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugKeysIndexHandler,
  postProjectsOrganizationIdOrSlugProjectIdOrSlugKeysIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyIdIndexHandler,
  putProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyIdIndexHandler,
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyIdIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugMembersIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugIndexHandler,
  putProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugIndexHandler,
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugCheckinsIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugOwnershipIndexHandler,
  putProjectsOrganizationIdOrSlugProjectIdOrSlugOwnershipIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSizeAnalysisStatusCheckRulesIndexHandler,
  postProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSizeAnalysisStatusChecksSkipIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSnapshotsStatusCheckRulesIndexHandler,
  postProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSnapshotsStatusChecksSkipIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodartifactsBuildDistributionLatestIndexHandler,
  postProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodartifactsSnapshotsIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugProfilingProfilesProfileIdIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionCommitsIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesIndexHandler,
  postProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileIdIndexHandler,
  putProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileIdIndexHandler,
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileIdIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesCompletionIndexHandler,
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdClicksIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegmentsIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegmentsSegmentIdIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdViewedByIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteIndexHandler,
  postProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteJobIdIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugRepoIndexHandler,
  postProjectsOrganizationIdOrSlugProjectIdOrSlugRepoIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugSeerReposIndexHandler,
  putProjectsOrganizationIdOrSlugProjectIdOrSlugSeerReposIndexHandler,
  postProjectsOrganizationIdOrSlugProjectIdOrSlugSeerReposIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugStacktraceLinkIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugStatsIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexHandler,
  putProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexHandler,
  postProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexHandler,
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsIndexHandler,
  postProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsTeamIdOrSlugIndexHandler,
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsTeamIdOrSlugIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugTraceItemsItemIdIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugUserFeedbackIndexHandler,
  postProjectsOrganizationIdOrSlugProjectIdOrSlugUserFeedbackIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugUsersIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugTagsKeyValuesIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugHooksIndexHandler,
  postProjectsOrganizationIdOrSlugProjectIdOrSlugHooksIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookIdIndexHandler,
  putProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookIdIndexHandler,
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookIdIndexHandler,
  getProjectsOrganizationIdOrSlugProjectIdOrSlugIssuesIndexHandler,
  putProjectsOrganizationIdOrSlugProjectIdOrSlugIssuesIndexHandler,
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugIssuesIndexHandler,
} from '../routes'

export const projectsHandler = new Hono()
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/',
    putProjectsOrganizationIdOrSlugProjectIdOrSlugIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/',
    deleteProjectsOrganizationIdOrSlugProjectIdOrSlugIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/code-mapping-prefixes/stack/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeMappingPrefixesStackIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/',
    postProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/:codeowners_id/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/:codeowners_id/',
    putProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersIdIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/codeowners/:codeowners_id/',
    deleteProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/',
    postProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/:filter_id/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/:filter_id/',
    putProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterIdIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/custom-inbound-filters/:filter_id/',
    deleteProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/environments/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/environments/',
    putProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/environments/:environment/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsEnvironmentIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/environments/:environment/',
    putProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsEnvironmentIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/:event_id/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/:event_id/attachments/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachmentsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/:event_id/attachments/:attachment_id/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachmentsAttachmentIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/events/:event_id/source-map-debug/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdSourceMapDebugIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/files/difs/assemble/',
    postProjectsOrganizationIdOrSlugProjectIdOrSlugFilesDifsAssembleIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/files/dsyms/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugFilesDsymsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/files/preprodartifacts/assemble/',
    postProjectsOrganizationIdOrSlugProjectIdOrSlugFilesPreprodartifactsAssembleIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/filters/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugFiltersIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/filters/:filter_id/',
    putProjectsOrganizationIdOrSlugProjectIdOrSlugFiltersFilterIdIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugKeysIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/',
    postProjectsOrganizationIdOrSlugProjectIdOrSlugKeysIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/:key_id/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/:key_id/',
    putProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyIdIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/keys/:key_id/',
    deleteProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/members/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugMembersIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/monitors/:monitor_id_or_slug/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/monitors/:monitor_id_or_slug/',
    putProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/monitors/:monitor_id_or_slug/',
    deleteProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/monitors/:monitor_id_or_slug/checkins/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugCheckinsIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/ownership/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugOwnershipIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/ownership/',
    putProjectsOrganizationIdOrSlugProjectIdOrSlugOwnershipIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprod/size-analysis/status-check-rules/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSizeAnalysisStatusCheckRulesIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprod/size-analysis/status-checks/skip/',
    postProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSizeAnalysisStatusChecksSkipIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprod/snapshots/status-check-rules/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSnapshotsStatusCheckRulesIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprod/snapshots/status-checks/skip/',
    postProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSnapshotsStatusChecksSkipIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprodartifacts/build-distribution/latest/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodartifactsBuildDistributionLatestIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/preprodartifacts/snapshots/',
    postProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodartifactsSnapshotsIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/profiling/profiles/:profile_id/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugProfilingProfilesProfileIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/commits/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionCommitsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/',
    postProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesIndexHandler(
      async (c, { param, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/:file_id/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/:file_id/',
    putProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileIdIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/:version/files/:file_id/',
    deleteProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/releases/completion/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesCompletionIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/',
    deleteProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/clicks/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdClicksIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/recording-segments/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegmentsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/recording-segments/:segment_id/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegmentsSegmentIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/:replay_id/viewed-by/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdViewedByIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/jobs/delete/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/jobs/delete/',
    postProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/replays/jobs/delete/:job_id/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteJobIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/repo/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugRepoIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/repo/',
    postProjectsOrganizationIdOrSlugProjectIdOrSlugRepoIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/seer/repos/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugSeerReposIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/seer/repos/',
    putProjectsOrganizationIdOrSlugProjectIdOrSlugSeerReposIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/seer/repos/',
    postProjectsOrganizationIdOrSlugProjectIdOrSlugSeerReposIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/stacktrace-link/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugStacktraceLinkIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/stats/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugStatsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/symbol-sources/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/symbol-sources/',
    putProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/symbol-sources/',
    postProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/symbol-sources/',
    deleteProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSourcesIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/teams/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/teams/:team_id_or_slug/',
    postProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsTeamIdOrSlugIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/teams/:team_id_or_slug/',
    deleteProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsTeamIdOrSlugIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/trace-items/:item_id/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugTraceItemsItemIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/user-feedback/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugUserFeedbackIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/user-feedback/',
    postProjectsOrganizationIdOrSlugProjectIdOrSlugUserFeedbackIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/users/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugUsersIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/tags/:key/values/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugTagsKeyValuesIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugHooksIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/',
    postProjectsOrganizationIdOrSlugProjectIdOrSlugHooksIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/:hook_id/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/:hook_id/',
    putProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookIdIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/hooks/:hook_id/',
    deleteProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookIdIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/projects/:organization_id_or_slug/:project_id_or_slug/issues/',
    getProjectsOrganizationIdOrSlugProjectIdOrSlugIssuesIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/projects/:organization_id_or_slug/:project_id_or_slug/issues/',
    putProjectsOrganizationIdOrSlugProjectIdOrSlugIssuesIndexHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/projects/:organization_id_or_slug/:project_id_or_slug/issues/',
    deleteProjectsOrganizationIdOrSlugProjectIdOrSlugIssuesIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
