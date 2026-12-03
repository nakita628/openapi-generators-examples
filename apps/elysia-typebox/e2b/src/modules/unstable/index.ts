import { Elysia, t } from 'elysia'
import {
  AdminDefaultTemplateSchema,
  AdminDefaultTemplateCreateRequestSchema,
  AdminDefaultTemplateUpdateRequestSchema,
  AdminResolvedTemplateSchema,
  AdminResolvedTemplateAliasSchema,
  AdminSandboxBuildSchema,
  AdminSandboxBuildListSchema,
  AdminSandboxBuildRestoreRequestSchema,
  AdminSandboxBuildRestoreResultSchema,
  AdminSandboxBuildStatusGroupSchema,
  AdminSandboxLastPauseSchema,
  AdminSandboxOverviewSchema,
  AdminSandboxOverviewBuildSchema,
  AdminSandboxOverviewTeamSchema,
  AdminSandboxPauseKindSchema,
  AdminTeamSchema,
  AdminTeamBanFailureSchema,
  AdminTeamBanResultSchema,
  AdminTeamListSchema,
  AdminTeamListItemSchema,
  AdminTeamListRequestSchema,
  AdminTeamListSortFieldSchema,
  AdminTeamSchedulingLabelsSchema,
  AdminTeamsBanRequestSchema,
  AdminTeamsBanResultSchema,
  AdminTemplateAliasSchema,
  AdminTemplateAliasCreateRequestSchema,
  AdminTemplateAliasDeletedSchema,
  AdminTemplateAliasResolutionSchema,
  AdminTemplateAliasResolveRequestSchema,
  AdminTemplateAliasResolveResponseSchema,
  AdminTemplateAliasesSchema,
  AdminTemplateLookupSchema,
  AdminTemplateTeamSchema,
  BuildInfoSchema,
  BuildStatusSchema,
  BuildStatusItemSchema,
  BuildsListResponseSchema,
  BuildsStatusesResponseSchema,
  CPUCountSchema,
  ClusterTeamCountSchema,
  ClusterTeamCountListSchema,
  ClusterTeamListItemSchema,
  ClusterTeamListResponseSchema,
  DiskSizeMBSchema,
  EnvdVersionSchema,
  ErrorSchema,
  ListedBuildSchema,
  ManagementClusterProjectsSchema,
  ManagementDecidedAtSchema,
  ManagementProjectSchema,
  ManagementProjectBanRequestSchema,
  ManagementProjectBlockRequestSchema,
  ManagementProjectLimitsSchema,
  ManagementProjectMemberApplyRequestSchema,
  ManagementProjectMemberIdentitySchema,
  ManagementProjectSettingsRequestSchema,
  ManagementProjectUpsertRequestSchema,
  MemoryMBSchema,
  OrderDirectionSchema,
  ProjectSettingsSchema,
  SandboxRecordSchema,
  SandboxSettingsSchema,
  TeamLimitsSchema,
  TeamLimitsResponseSchema,
  TeamStatusResponseSchema,
  TeamUserSchema,
  TelemetryClusterNameSchema,
  TelemetryNamesSchema,
  TelemetryTeamNameSchema,
  TemplateSchema,
  TemplateBuildSchema,
  TemplateBuildStatusSchema,
  TemplateSearchResponseSchema,
} from '../../components/schemas'
import { UnstableModel } from './model'

export const unstable = new Elysia()
  .model({
    AdminDefaultTemplate: AdminDefaultTemplateSchema,
    AdminDefaultTemplateCreateRequest: AdminDefaultTemplateCreateRequestSchema,
    AdminDefaultTemplateUpdateRequest: AdminDefaultTemplateUpdateRequestSchema,
    AdminResolvedTemplate: AdminResolvedTemplateSchema,
    AdminResolvedTemplateAlias: AdminResolvedTemplateAliasSchema,
    AdminSandboxBuild: AdminSandboxBuildSchema,
    AdminSandboxBuildList: AdminSandboxBuildListSchema,
    AdminSandboxBuildRestoreRequest: AdminSandboxBuildRestoreRequestSchema,
    AdminSandboxBuildRestoreResult: AdminSandboxBuildRestoreResultSchema,
    AdminSandboxBuildStatusGroup: AdminSandboxBuildStatusGroupSchema,
    AdminSandboxLastPause: AdminSandboxLastPauseSchema,
    AdminSandboxOverview: AdminSandboxOverviewSchema,
    AdminSandboxOverviewBuild: AdminSandboxOverviewBuildSchema,
    AdminSandboxOverviewTeam: AdminSandboxOverviewTeamSchema,
    AdminSandboxPauseKind: AdminSandboxPauseKindSchema,
    AdminTeam: AdminTeamSchema,
    AdminTeamBanFailure: AdminTeamBanFailureSchema,
    AdminTeamBanResult: AdminTeamBanResultSchema,
    AdminTeamList: AdminTeamListSchema,
    AdminTeamListItem: AdminTeamListItemSchema,
    AdminTeamListRequest: AdminTeamListRequestSchema,
    AdminTeamListSortField: AdminTeamListSortFieldSchema,
    AdminTeamSchedulingLabels: AdminTeamSchedulingLabelsSchema,
    AdminTeamsBanRequest: AdminTeamsBanRequestSchema,
    AdminTeamsBanResult: AdminTeamsBanResultSchema,
    AdminTemplateAlias: AdminTemplateAliasSchema,
    AdminTemplateAliasCreateRequest: AdminTemplateAliasCreateRequestSchema,
    AdminTemplateAliasDeleted: AdminTemplateAliasDeletedSchema,
    AdminTemplateAliasResolution: AdminTemplateAliasResolutionSchema,
    AdminTemplateAliasResolveRequest: AdminTemplateAliasResolveRequestSchema,
    AdminTemplateAliasResolveResponse: AdminTemplateAliasResolveResponseSchema,
    AdminTemplateAliases: AdminTemplateAliasesSchema,
    AdminTemplateLookup: AdminTemplateLookupSchema,
    AdminTemplateTeam: AdminTemplateTeamSchema,
    BuildInfo: BuildInfoSchema,
    BuildStatus: BuildStatusSchema,
    BuildStatusItem: BuildStatusItemSchema,
    BuildsListResponse: BuildsListResponseSchema,
    BuildsStatusesResponse: BuildsStatusesResponseSchema,
    CPUCount: CPUCountSchema,
    ClusterTeamCount: ClusterTeamCountSchema,
    ClusterTeamCountList: ClusterTeamCountListSchema,
    ClusterTeamListItem: ClusterTeamListItemSchema,
    ClusterTeamListResponse: ClusterTeamListResponseSchema,
    DiskSizeMB: DiskSizeMBSchema,
    EnvdVersion: EnvdVersionSchema,
    Error: ErrorSchema,
    ListedBuild: ListedBuildSchema,
    ManagementClusterProjects: ManagementClusterProjectsSchema,
    ManagementDecidedAt: ManagementDecidedAtSchema,
    ManagementProject: ManagementProjectSchema,
    ManagementProjectBanRequest: ManagementProjectBanRequestSchema,
    ManagementProjectBlockRequest: ManagementProjectBlockRequestSchema,
    ManagementProjectLimits: ManagementProjectLimitsSchema,
    ManagementProjectMemberApplyRequest: ManagementProjectMemberApplyRequestSchema,
    ManagementProjectMemberIdentity: ManagementProjectMemberIdentitySchema,
    ManagementProjectSettingsRequest: ManagementProjectSettingsRequestSchema,
    ManagementProjectUpsertRequest: ManagementProjectUpsertRequestSchema,
    MemoryMB: MemoryMBSchema,
    OrderDirection: OrderDirectionSchema,
    ProjectSettings: ProjectSettingsSchema,
    SandboxRecord: SandboxRecordSchema,
    SandboxSettings: SandboxSettingsSchema,
    TeamLimits: TeamLimitsSchema,
    TeamLimitsResponse: TeamLimitsResponseSchema,
    TeamStatusResponse: TeamStatusResponseSchema,
    TeamUser: TeamUserSchema,
    TelemetryClusterName: TelemetryClusterNameSchema,
    TelemetryNames: TelemetryNamesSchema,
    TelemetryTeamName: TelemetryTeamNameSchema,
    Template: TemplateSchema,
    TemplateBuild: TemplateBuildSchema,
    TemplateBuildStatus: TemplateBuildStatusSchema,
    TemplateSearchResponse: TemplateSearchResponseSchema,
  })
  .get('/unstable/teams/:teamID/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.getUnstableTeamsByTeamIDStatusParams,
    response: {
      200: 'TeamStatusResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['auth'],
      summary: 'Team access status',
      description:
        'Returns whether the team is banned or blocked, and why it is blocked. A team-authenticated request may read only its own team.',
      operationId: 'getUnstableTeamsByTeamIDStatus',
      security: [
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [] },
        { AdminJWTAuth: [] },
      ],
    },
  })
  .get('/unstable/teams/:teamID/limits', ({ params }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.getUnstableTeamsByTeamIDLimitsParams,
    response: {
      200: 'TeamLimitsResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['auth'],
      summary: 'Team limits',
      description:
        "Returns the team's effective resource limits. A team-authenticated request may read only its own team.",
      operationId: 'getUnstableTeamsByTeamIDLimits',
      security: [
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [] },
        { AdminJWTAuth: [] },
      ],
    },
  })
  .get('/unstable/sandboxes/:sandboxID/record', ({ params }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.getUnstableSandboxesBySandboxIDRecordParams,
    response: {
      200: 'SandboxRecord',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['sandboxes'],
      summary: 'Sandbox record',
      description:
        "Returns the team's latest recorded run of the sandbox, including runs that have already ended, and whether its monitoring, logs and events data are still retained. Returns 404 when the team has no recorded run of the sandbox.",
      operationId: 'getUnstableSandboxesBySandboxIDRecord',
      security: [{ AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] }],
    },
  })
  .get('/unstable/templates/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: UnstableModel.getUnstableTemplatesSearchQuery,
    response: {
      200: 'TemplateSearchResponse',
      400: 'Error',
      401: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['unstable'],
      summary: 'Search templates',
      description:
        "Lists the team's templates together with the platform's public default templates, which carry `isDefault: true`, with search, a visibility filter and sorts. Default templates are not listed to teams on a dedicated cluster, and those owned by another team carry zero or null usage fields. Results are newest first unless `sort` says otherwise; `nextCursor` continues the listing and is only valid with the same `sort`. For E2B's own clients: it may change or disappear without notice.\n",
      operationId: 'getUnstableTemplatesSearch',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .get('/unstable/builds', ({ query }) => { throw new Error('Not implemented') }, {
    query: UnstableModel.getUnstableBuildsQuery,
    response: {
      200: 'BuildsListResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['unstable'],
      summary: 'List team builds',
      description:
        "Lists the team's builds, newest first, with an optional filter by build ID, template ID or template alias and by status. `nextCursor` continues the listing. For E2B's own clients: it may change or disappear without notice.\n",
      operationId: 'getUnstableBuilds',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .get('/unstable/builds/statuses', ({ query }) => { throw new Error('Not implemented') }, {
    query: UnstableModel.getUnstableBuildsStatusesQuery,
    response: {
      200: 'BuildsStatusesResponse',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['unstable'],
      summary: 'Build statuses',
      description:
        "Returns the statuses of the team's builds with the given IDs; IDs of other teams' builds are left out. For E2B's own clients: it may change or disappear without notice.\n",
      operationId: 'getUnstableBuildsStatuses',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .get('/unstable/builds/:buildID', ({ params }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.getUnstableBuildsByBuildIDParams,
    response: {
      200: 'BuildInfo',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['unstable'],
      summary: 'Build details',
      description:
        "Returns a build of the team with the names of its template. For E2B's own clients: it may change or disappear without notice.\n",
      operationId: 'getUnstableBuildsByBuildID',
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
    },
  })
  .get('/unstable/admin/sandboxes/:sandboxID/overview', ({ params }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.getUnstableAdminSandboxesBySandboxIDOverviewParams,
    response: {
      200: 'AdminSandboxOverview',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'Sandbox overview',
      description:
        "Reads a sandbox's team, snapshot template, most recent pause and newest\ndefault-tag build from the database. The team comes from the\nstopped-sandbox log, or from the snapshot when the sandbox has not\nstopped. Returns 404 when neither knows the sandbox. A sandbox without\na snapshot returns null `snapshotTemplateId`, `lastPause` and\n`latestBuild`.\n",
      operationId: 'getUnstableAdminSandboxesBySandboxIDOverview',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .get('/unstable/admin/sandboxes/:sandboxID/builds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.getUnstableAdminSandboxesBySandboxIDBuildsParams,
    query: UnstableModel.getUnstableAdminSandboxesBySandboxIDBuildsQuery,
    response: {
      200: 'AdminSandboxBuildList',
      400: 'Error',
      401: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: "List the builds of a sandbox's snapshot template",
      description:
        "Lists the build assignments of the template that holds the sandbox's\nsnapshot under one tag. Assignments without a creation time are left\nout. A sandbox without a snapshot returns no items and a null\n`snapshotTemplateID`; this route does not report whether the sandbox\nexists.\n",
      operationId: 'getUnstableAdminSandboxesBySandboxIDBuilds',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .post('/unstable/admin/sandboxes/:sandboxID/builds/restore', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.postUnstableAdminSandboxesBySandboxIDBuildsRestoreParams,
    body: 'AdminSandboxBuildRestoreRequest',
    response: {
      200: 'AdminSandboxBuildRestoreResult',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: "Make a build the current build of a sandbox's snapshot",
      description:
        "Assigns a ready build of the sandbox's snapshot template to the template\nagain under the default tag, so the sandbox resumes from that build.\nThe snapshot takes the restored build's kind, filesystem-only or\nmemory.\nAnswers 404 when the sandbox has no snapshot, its snapshot template is\ndeleted, or the build is not assigned to that template under the\ndefault tag, and 409 when the build is not ready or is already the\ncurrent build.\n",
      operationId: 'postUnstableAdminSandboxesBySandboxIDBuildsRestore',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .get('/unstable/management/telemetry/names', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TelemetryNames', 401: 'Error', 500: 'Error' },
    detail: {
      tags: ['admin'],
      summary: 'Read team and cluster names for telemetry.',
      description:
        'Requires a direct mutual TLS connection from the configured telemetry reader service identity. Bearer tokens and forwarded identity headers are not accepted. Returns regional team and cluster names without connection credentials. Deleted projects and clusters being deleted are omitted.',
      operationId: 'managementTelemetryNames',
    },
  })
  .delete('/unstable/management/clusters/:clusterID', ({ params }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.managementDeleteClusterParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      409: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'Delete a cluster and its environments.',
      description:
        "Deletes a cluster after all team assignments are detached. Deletion protection on the cluster rejects the deletion, and so does a live team assignment, before anything changes. In one transaction, which no team assignment can interleave with, it then soft-deletes every live template, snapshot template and paused sandbox snapshot on the cluster, releases their aliases, and releases all environment references while preserving environment and build history; the cluster service records the deletion and then deletes the cluster. An assignment requested meanwhile waits and is then refused. If the cluster service does not delete the cluster, nothing is soft-deleted and the cluster stays recorded as being deleted. Deleting an absent cluster still releases its templates, and is refused while a live team is assigned to it. The local cluster's nil ID is rejected. Repeating a completed deletion succeeds.",
      operationId: 'managementDeleteCluster',
      security: [{ AdminJWTAuth: [] }],
    },
  })
  .delete('/unstable/management/clusters/:clusterID/registration', ({ params }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.managementRemoveClusterRegistrationParams,
    response: { 204: t.Void(), 409: 'Error', 500: 'Error' },
    detail: {
      tags: ['admin'],
      summary: 'Remove a cluster and leave surviving projects without a runtime.',
      operationId: 'managementRemoveClusterRegistration',
      security: [{ AdminJWTAuth: [] }],
    },
  })
  .get('/unstable/management/clusters/:clusterID/projects', ({ params }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.managementListClusterProjectsParams,
    response: { 200: 'ManagementClusterProjects', 400: 'Error', 401: 'Error', 500: 'Error' },
    detail: {
      tags: ['admin'],
      summary: 'List the projects assigned to a cluster.',
      description:
        'Returns the ID of every project whose team is assigned to the cluster, whichever way it was assigned. A deleted project is never assigned. An absent cluster has no projects.',
      operationId: 'managementListClusterProjects',
      security: [{ AdminJWTAuth: [] }],
    },
  })
  .put('/unstable/management/clusters/:clusterID/deletion', ({ params }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.managementRequestClusterDeletionParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      409: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'Record that a cluster is being deleted.',
      description:
        "Records that the caller is deleting the cluster, for a caller that deletes the cluster's teams before the cluster itself. Refused while the cluster has deletion protection turned on; a protection change in flight commits before or after the check, never between. Once recorded, deletion protection cannot be turned on, so the cluster delete that follows is not refused for protection, and no team can be newly assigned to the cluster. An assignment either commits before this request returns, where the caller's next project listing finds it, or is refused with a conflict. Succeeds when the cluster is absent. Repeating the request succeeds. The local cluster's nil ID is rejected.",
      operationId: 'managementRequestClusterDeletion',
      security: [{ AdminJWTAuth: [] }],
    },
  })
  .get('/unstable/management/clusters/:clusterID/destroy-readiness', ({ params }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.managementClusterDestroyReadinessParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      409: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'Check cluster destroy readiness.',
      description:
        "Checks whether the cluster has deletion protection turned on, or more than one team uses this exact cluster, either as an assigned team or as the owner of active templates or snapshots on it. One team's own templates and snapshots do not block this check, because deleting the cluster soft-deletes them. Soft-deleted history does not count. Returns success if the cluster is absent. This read does not change resources or prevent later assignments or template creation.",
      operationId: 'managementClusterDestroyReadiness',
      security: [{ AdminJWTAuth: [] }],
    },
  })
  .put('/unstable/management/projects/:projectID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.managementUpsertProjectParams,
    body: 'ManagementProjectUpsertRequest',
    response: {
      200: 'ManagementProject',
      201: 'ManagementProject',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'Create or reconcile a project.',
      operationId: 'managementUpsertProject',
      security: [{ AdminJWTAuth: [] }],
    },
  })
  .delete('/unstable/management/projects/:projectID', ({ params }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.managementDeleteProjectParams,
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['admin'],
      summary: 'Soft-delete a project.',
      description:
        "Marks the project deleted and blocked, releases its cluster assignment, scrubs its name and email to DELETED and its slug to deleted-<project ID>, which releases the old slug for reuse, deletes its memberships and API keys, soft-deletes its templates and snapshots, and enqueues the teardown of its running sandboxes, all in one transaction. The project row remains. Afterwards the project answers 404 to other management writes. Repeating the call answers 204 and repeats every step except the deletion time: it re-blocks and re-scrubs the project, clears a cluster assignment written since, deletes any memberships, keys, templates or snapshots created since, and enqueues the teardown again. When webhooks are configured, the deletion transaction also queues retirement of the project's subscriptions.",
      operationId: 'managementDeleteProject',
      security: [{ AdminJWTAuth: [] }],
    },
  })
  .put('/unstable/management/projects/:projectID/members/:userID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.managementApplyProjectMemberParams,
    body: 'ManagementProjectMemberApplyRequest',
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'Apply one versioned project member projection.',
      description:
        'Applies the newest desired presence for one project member. An older or duplicate revision is accepted without changing target state.',
      operationId: 'managementApplyProjectMember',
      security: [{ AdminJWTAuth: [] }],
    },
  })
  .put('/unstable/management/projects/:projectID/limits', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.managementUpsertProjectLimitsParams,
    body: 'ManagementProjectLimits',
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['admin'],
      summary: 'Reconcile effective limits for a project.',
      operationId: 'managementUpsertProjectLimits',
      security: [{ AdminJWTAuth: [] }],
    },
  })
  .put('/unstable/management/projects/:projectID/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.managementSetProjectSettingsParams,
    body: 'ManagementProjectSettingsRequest',
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['admin'],
      summary: "Apply a project's settings revision.",
      description:
        'Replaces the complete project settings document when the revision is newer than the stored revision. Omitted settings are removed. Older and duplicate revisions leave the stored document unchanged. Every successful delivery invalidates the cached team. Answers 404 when the project is missing or deleted.',
      operationId: 'managementSetProjectSettings',
      security: [{ AdminJWTAuth: [] }],
    },
  })
  .put('/unstable/management/projects/:projectID/block', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.managementApplyProjectBlockParams,
    body: 'ManagementProjectBlockRequest',
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['admin'],
      summary: "Apply a project's block state.",
      description:
        'Records whether the project is refused billable work, which the auth path reads before it lets a sandbox start. An older or duplicate revision is accepted without changing target state. Answers 404 when the project is missing or deleted.',
      operationId: 'managementApplyProjectBlock',
      security: [{ AdminJWTAuth: [] }],
    },
  })
  .put('/unstable/management/projects/:projectID/ban', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.managementApplyProjectBanParams,
    body: 'ManagementProjectBanRequest',
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['admin'],
      summary: "Apply a project's ban state.",
      description:
        "Records whether the project is banned. Authentication refuses a banned project's API keys and members. A revision that turns the ban on also kills the project's running sandboxes and cancels its builds in the background, and retries while the project stays banned and any of them remain. The newest revision wins: an older or duplicate revision is accepted without changing target state. Answers 404 when the project is missing or deleted.",
      operationId: 'managementApplyProjectBan',
      security: [{ AdminJWTAuth: [] }],
    },
  })
  .post('/unstable/admin/teams/query', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminTeamListRequest',
    response: { 200: 'AdminTeamList', 400: 'Error', 401: 'Error', 429: 'Error', 500: 'Error' },
    detail: {
      tags: ['admin'],
      summary: 'List teams as admin',
      description:
        "Lists teams matching the filters in the request body, with each team's\nmember count, and its running sandbox count when sorted by running\nsandboxes. A read despite the POST: the body carries a project ID list\ntoo long for a query string.\n",
      operationId: 'postUnstableAdminTeamsQuery',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .post('/unstable/admin/teams/bans', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminTeamsBanRequest',
    response: {
      200: 'AdminTeamsBanResult',
      400: 'Error',
      401: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'Ban teams',
      description:
        "Bans up to 100 teams at once, as\n`PUT /unstable/admin/teams/{teamID}/ban` does, except that every\nteam's ban is stored before any team's sandboxes are killed or builds\ncancelled, and the kills and cancellations of all teams share one time\nbudget. One team's failure does not stop the others; the response sorts\nevery requested team into banned, not found or failed. The work\ncontinues if the caller disconnects.\n",
      operationId: 'adminBanTeams',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .get('/unstable/admin/teams/:teamID', ({ params }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.getUnstableAdminTeamsByTeamIDParams,
    response: {
      200: 'AdminTeam',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'Team as admin',
      description:
        'Returns a team with its sandbox scheduling labels and cluster. It also answers for a banned or blocked team.',
      operationId: 'getUnstableAdminTeamsByTeamID',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .put('/unstable/admin/teams/:teamID/scheduling-labels', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.putUnstableAdminTeamsByTeamIDSchedulingLabelsParams,
    body: 'AdminTeamSchedulingLabels',
    response: {
      200: 'AdminTeamSchedulingLabels',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: "Replace a team's sandbox scheduling labels",
      description:
        "Replaces the labels that place the team's new sandboxes on matching\nnodes. Labels are deduplicated, keeping the first occurrence of each.\n",
      operationId: 'putUnstableAdminTeamsByTeamIDSchedulingLabels',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .put('/unstable/admin/teams/:teamID/ban', ({ params }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.adminBanTeamParams,
    response: {
      200: 'AdminTeamBanResult',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'Ban a team',
      description:
        'Marks the team as banned so its API keys stop authenticating, then\nkills its sandboxes and cancels its builds. The ban is stored first:\na failure to kill or cancel is reported in the result and does not\nundo it. Killing and cancelling stop after a fixed time budget, and a\nstep cut short is reported as failed. Banning an already banned team\nrepeats the kill and cancel. The work continues if the caller\ndisconnects.\n',
      operationId: 'adminBanTeam',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .delete('/unstable/admin/teams/:teamID/ban', ({ params }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.adminUnbanTeamParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'Unban a team',
      description: "Clears the team's ban. Idempotent.",
      operationId: 'adminUnbanTeam',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .get('/unstable/admin/clusters/team-counts', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ClusterTeamCountList', 401: 'Error', 500: 'Error' },
    detail: {
      tags: ['admin'],
      summary: "Count each cluster's teams as admin",
      description:
        'Returns the number of live teams assigned to each remote cluster. A cluster no live team is assigned to is absent. It reads only the teams, so it answers without a cluster service.',
      operationId: 'adminListClusterTeamCounts',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .get('/unstable/admin/clusters/:clusterID/teams', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.adminListClusterTeamsParams,
    query: UnstableModel.adminListClusterTeamsQuery,
    response: {
      200: 'ClusterTeamListResponse',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: "List a cluster's teams as admin",
      description: 'Lists the teams assigned to the cluster.',
      operationId: 'adminListClusterTeams',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .get('/unstable/admin/templates/aliases', ({ query }) => { throw new Error('Not implemented') }, {
    query: UnstableModel.getUnstableAdminTemplatesAliasesQuery,
    response: {
      200: UnstableModel.getUnstableAdminTemplatesAliasesResponse200,
      400: 'Error',
      401: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'Search template aliases as admin',
      description:
        "Finds the templates whose ID equals `search`, or that own an alias equal to `search` in any namespace, with their owning team and all their aliases. Deleted templates are left out. Results are ordered by template ID; the next page's token is returned in `X-Next-Token`.\n",
      operationId: 'getUnstableAdminTemplatesAliases',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .post('/unstable/admin/templates/aliases', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminTemplateAliasCreateRequest',
    response: {
      201: 'AdminTemplateAlias',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'Add a template alias without a namespace as admin',
      description:
        'Adds an alias without a namespace to a template, so the template resolves by that name for every team. The alias follows the rules of template names (lowercase letters, digits, `-` and `_`) and cannot equal a template ID. Returns 404 when the template does not exist and 409 when the alias is taken.\n',
      operationId: 'postUnstableAdminTemplatesAliases',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .post('/unstable/admin/templates/aliases/resolve', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminTemplateAliasResolveRequest',
    response: {
      200: 'AdminTemplateAliasResolveResponse',
      400: 'Error',
      401: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'Resolve template names as admin',
      description:
        'For each name, reports the template that holds it as an alias without a namespace and the template that holds it in `namespace`, each with whether the template is public. A name no template holds in that place answers null there. Each template found also lists every alias it has, in any namespace. Deleted templates are left out. Names are matched exactly and answered in the order given.\n',
      operationId: 'postUnstableAdminTemplatesAliasesResolve',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .delete('/unstable/admin/templates/aliases/:aliasID', ({ params }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.deleteUnstableAdminTemplatesAliasesByAliasIDParams,
    response: {
      200: 'AdminTemplateAliasDeleted',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'Remove a template alias without a namespace as admin',
      description:
        'Removes an alias without a namespace. A namespaced alias is not removed and answers 404.\n',
      operationId: 'deleteUnstableAdminTemplatesAliasesByAliasID',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .post('/unstable/admin/templates/defaults', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminDefaultTemplateCreateRequest',
    response: {
      201: 'AdminDefaultTemplate',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      409: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'Add a default template as admin',
      description:
        "Makes a template one of the platform's default templates. Returns 404 when the template does not exist and 409 when it is already a default template.\n",
      operationId: 'postUnstableAdminTemplatesDefaults',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .delete('/unstable/admin/templates/defaults/:templateID', ({ params }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.deleteUnstableAdminTemplatesDefaultsByTemplateIDParams,
    response: { 204: t.Void(), 401: 'Error', 404: 'Error', 500: 'Error' },
    detail: {
      tags: ['admin'],
      summary: 'Remove a default template as admin',
      description:
        "Stops a template being one of the platform's default templates. The template itself is not changed. Returns 404 when the template is not a default template.\n",
      operationId: 'deleteUnstableAdminTemplatesDefaultsByTemplateID',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .patch('/unstable/admin/templates/defaults/:templateID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UnstableModel.patchUnstableAdminTemplatesDefaultsByTemplateIDParams,
    body: 'AdminDefaultTemplateUpdateRequest',
    response: {
      200: 'AdminDefaultTemplate',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'Update a default template as admin',
      description:
        'Updates the description of a default template. Returns 404 when the template is not a default template.',
      operationId: 'patchUnstableAdminTemplatesDefaultsByTemplateID',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
  .get('/unstable/admin/templates/lookup', ({ query }) => { throw new Error('Not implemented') }, {
    query: UnstableModel.getUnstableAdminTemplatesLookupQuery,
    response: {
      200: 'AdminTemplateLookup',
      400: 'Error',
      401: 'Error',
      404: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['admin'],
      summary: 'Look up a template as admin',
      description:
        "Resolves `query` as, in order: a build ID (a UUID, matched to the template of the build's newest assignment, with no fallback), a template ID, or a template name (`namespace/alias`, or an alias without a namespace). Returns the template with its owning team, its aliases and its newest builds. Deleted templates are not found.\n",
      operationId: 'getUnstableAdminTemplatesLookup',
      security: [{ AdminApiKeyAuth: [] }, { AdminJWTAuth: [] }],
    },
  })
