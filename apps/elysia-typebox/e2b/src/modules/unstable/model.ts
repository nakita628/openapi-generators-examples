import { t, type UnwrapSchema } from 'elysia'
import { AdminTemplateAliasesSchema } from '../../components/schemas'

export const UnstableModel = {
  getUnstableTeamsByTeamIDStatusParams: t.Object({ teamID: t.String() }),
  getUnstableTeamsByTeamIDLimitsParams: t.Object({ teamID: t.String() }),
  getUnstableSandboxesBySandboxIDRecordParams: t.Object({ sandboxID: t.String() }),
  getUnstableTemplatesSearchQuery: t.Object({
    search: t.Optional(t.String({ maxLength: 256 })),
    sort: t.Optional(
      t.UnionEnum(['created_at_desc', 'created_at_asc', 'updated_at_desc', 'updated_at_asc'], {
        default: 'created_at_desc',
      }),
    ),
    public: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 50 })),
    cursor: t.Optional(t.String()),
  }),
  getUnstableBuildsQuery: t.Object({
    build_id_or_template: t.Optional(t.String()),
    statuses: t.Optional(
      t.Array(
        t.UnionEnum(['building', 'failed', 'success'], {
          description: 'Build status as the builds list reports it.',
          default: undefined,
        }),
      ),
    ),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 50 })),
    cursor: t.Optional(t.String()),
  }),
  getUnstableBuildsStatusesQuery: t.Object({
    build_ids: t.Array(t.String({ format: 'uuid' }), { maxItems: 100 }),
  }),
  getUnstableBuildsByBuildIDParams: t.Object({ buildID: t.String() }),
  getUnstableAdminSandboxesBySandboxIDOverviewParams: t.Object({ sandboxID: t.String() }),
  getUnstableAdminSandboxesBySandboxIDBuildsParams: t.Object({ sandboxID: t.String() }),
  getUnstableAdminSandboxesBySandboxIDBuildsQuery: t.Object({
    statusGroup: t.Optional(
      t.Array(
        t.UnionEnum(['pending', 'in_progress', 'ready', 'failed'], {
          description:
            'Coarse build state derived from the build status: pending (pending,\nwaiting), in_progress (in_progress, building, snapshotting), ready\n(ready, uploaded, success) or failed (any other status)\n',
          default: undefined,
        }),
      ),
    ),
    tag: t.Optional(t.String({ minLength: 1, default: 'default' })),
    order: t.Optional(
      t.UnionEnum(['asc', 'desc'], { description: 'Sort direction', default: 'desc' }),
    ),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 50 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
  }),
  postUnstableAdminSandboxesBySandboxIDBuildsRestoreParams: t.Object({ sandboxID: t.String() }),
  managementDeleteClusterParams: t.Object({ clusterID: t.String({ format: 'uuid' }) }),
  managementRemoveClusterRegistrationParams: t.Object({ clusterID: t.String({ format: 'uuid' }) }),
  managementListClusterProjectsParams: t.Object({ clusterID: t.String({ format: 'uuid' }) }),
  managementRequestClusterDeletionParams: t.Object({ clusterID: t.String({ format: 'uuid' }) }),
  managementClusterDestroyReadinessParams: t.Object({ clusterID: t.String({ format: 'uuid' }) }),
  managementUpsertProjectParams: t.Object({ projectID: t.String({ format: 'uuid' }) }),
  managementDeleteProjectParams: t.Object({ projectID: t.String({ format: 'uuid' }) }),
  managementApplyProjectMemberParams: t.Object({
    projectID: t.String({ format: 'uuid' }),
    userID: t.String({ format: 'uuid' }),
  }),
  managementUpsertProjectLimitsParams: t.Object({ projectID: t.String({ format: 'uuid' }) }),
  managementSetProjectSettingsParams: t.Object({ projectID: t.String({ format: 'uuid' }) }),
  managementApplyProjectBlockParams: t.Object({ projectID: t.String({ format: 'uuid' }) }),
  managementApplyProjectBanParams: t.Object({ projectID: t.String({ format: 'uuid' }) }),
  getUnstableAdminTeamsByTeamIDParams: t.Object({ teamID: t.String({ format: 'uuid' }) }),
  putUnstableAdminTeamsByTeamIDSchedulingLabelsParams: t.Object({
    teamID: t.String({ format: 'uuid' }),
  }),
  adminBanTeamParams: t.Object({ teamID: t.String({ format: 'uuid' }) }),
  adminUnbanTeamParams: t.Object({ teamID: t.String({ format: 'uuid' }) }),
  adminListClusterTeamsParams: t.Object({ clusterID: t.String({ format: 'uuid' }) }),
  adminListClusterTeamsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 50 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647, default: 0 })),
    sortBy: t.Optional(t.UnionEnum(['createdAt', 'name'], { default: 'createdAt' })),
    sortOrder: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
  getUnstableAdminTemplatesAliasesQuery: t.Object({
    search: t.String({ minLength: 1 }),
    nextToken: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 100 })),
  }),
  getUnstableAdminTemplatesAliasesResponse200: t.Array(AdminTemplateAliasesSchema),
  deleteUnstableAdminTemplatesAliasesByAliasIDParams: t.Object({
    aliasID: t.String({ format: 'uuid' }),
  }),
  deleteUnstableAdminTemplatesDefaultsByTemplateIDParams: t.Object({ templateID: t.String() }),
  patchUnstableAdminTemplatesDefaultsByTemplateIDParams: t.Object({ templateID: t.String() }),
  getUnstableAdminTemplatesLookupQuery: t.Object({ query: t.String({ minLength: 1 }) }),
} as const

export type UnstableModel = {
  [k in keyof typeof UnstableModel]: UnwrapSchema<(typeof UnstableModel)[k]>
}
