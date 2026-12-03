import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdminDefaultTemplateCreateRequestSchema,
  AdminDefaultTemplateSchema,
  AdminSandboxBuildListSchema,
  AdminSandboxBuildRestoreResultSchema,
  AdminSandboxBuildStatusGroupSchema,
  AdminSandboxOverviewSchema,
  AdminTeamBanResultSchema,
  AdminTeamListRequestSchema,
  AdminTeamListSchema,
  AdminTeamSchedulingLabelsSchema,
  AdminTeamSchema,
  AdminTeamsBanRequestSchema,
  AdminTeamsBanResultSchema,
  AdminTemplateAliasCreateRequestSchema,
  AdminTemplateAliasDeletedSchema,
  AdminTemplateAliasResolveRequestSchema,
  AdminTemplateAliasResolveResponseSchema,
  AdminTemplateAliasSchema,
  AdminTemplateAliasesSchema,
  AdminTemplateLookupSchema,
  BuildInfoSchema,
  BuildStatusSchema,
  BuildsListResponseSchema,
  BuildsStatusesResponseSchema,
  ClusterTeamCountListSchema,
  ClusterTeamListResponseSchema,
  ManagementClusterProjectsSchema,
  ManagementDecidedAtSchema,
  ManagementProjectMemberIdentitySchema,
  ManagementProjectSchema,
  OrderDirectionSchema,
  ProjectSettingsSchema,
  SandboxRecordSchema,
  TeamLimitsResponseSchema,
  TeamStatusResponseSchema,
  TelemetryNamesSchema,
  TemplateSearchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const unstableRouter = t.router({
  getUnstableTeamsTeamIDStatus: t.procedure
    .input(type({ teamID: 'string' }))
    .output(TeamStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableTeamsTeamIDLimits: t.procedure
    .input(type({ teamID: 'string' }))
    .output(TeamLimitsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableSandboxesSandboxIDRecord: t.procedure
    .input(type({ sandboxID: 'string' }))
    .output(SandboxRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableTemplatesSearch: t.procedure
    .input(
      type({
        'search?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        'sort?': "'created_at_desc' | 'created_at_asc' | 'updated_at_desc' | 'updated_at_asc'",
        'public?': 'boolean',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'cursor?': 'string',
      }),
    )
    .output(TemplateSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableBuilds: t.procedure
    .input(
      type({
        'build_id_or_template?': 'string',
        'statuses?': type(BuildStatusSchema).array(),
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'cursor?': 'string',
      }),
    )
    .output(BuildsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableBuildsStatuses: t.procedure
    .input(type({ build_ids: type('string.uuid[]').and(type('unknown[] <= 100')) }))
    .output(BuildsStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableBuildsBuildID: t.procedure
    .input(type({ buildID: 'string' }))
    .output(BuildInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableAdminSandboxesSandboxIDOverview: t.procedure
    .input(type({ sandboxID: 'string' }))
    .output(AdminSandboxOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableAdminSandboxesSandboxIDBuilds: t.procedure
    .input(
      type({
        sandboxID: 'string',
        'statusGroup?': type(AdminSandboxBuildStatusGroupSchema).array(),
        'tag?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'order?': OrderDirectionSchema,
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .output(AdminSandboxBuildListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnstableAdminSandboxesSandboxIDBuildsRestore: t.procedure
    .input(
      type({
        sandboxID: 'string',
        buildID: type('string.uuid').describe(
          "Build to make current. It must be ready and already assigned to the\nsandbox's snapshot template under the default tag.\n",
        ),
      }),
    )
    .output(AdminSandboxBuildRestoreResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableManagementTelemetryNames: t.procedure.output(TelemetryNamesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUnstableManagementClustersClusterID: t.procedure
    .input(type({ clusterID: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUnstableManagementClustersClusterIDRegistration: t.procedure
    .input(type({ clusterID: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableManagementClustersClusterIDProjects: t.procedure
    .input(type({ clusterID: 'string.uuid' }))
    .output(ManagementClusterProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableManagementClustersClusterIDDeletion: t.procedure
    .input(type({ clusterID: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableManagementClustersClusterIDDestroyReadiness: t.procedure
    .input(type({ clusterID: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableManagementProjectsProjectID: t.procedure
    .input(
      type({
        projectID: 'string.uuid',
        'cluster_id?': type('string.uuid').describe(
          "Remote cluster fixed at creation. Omit to create a local project or to preserve an existing project's cluster. A different cluster returns 409. The response reports the stored cluster; local projects omit it.",
        ),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        slug: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe(
            'Changing it renames the project, and its template names follow: each name held under an earlier slug is also given under the new one, and the old names keep working. A name the new slug already holds is left as it is. A slug already held on this control plane is a 409, on a rename as much as on a create.',
          ),
        email: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Contact address recorded on the project.'),
      }),
    )
    .output(ManagementProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUnstableManagementProjectsProjectID: t.procedure
    .input(type({ projectID: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableManagementProjectsProjectIDMembersUserID: t.procedure
    .input(
      type({
        projectID: 'string.uuid',
        userID: 'string.uuid',
        revision: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        present: 'boolean',
        'is_default?': type('boolean').describe(
          "Whether this membership is the user's default team. Omitted requests from older sources remain non-default.",
        ),
        'role?': type("'owner' | 'member' | 'viewer'").describe(
          "The member's effective role on the project. A viewer may only read. An omitted role keeps the stored one, and a new member without one is stored as member.",
        ),
        'identities?': type(type(ManagementProjectMemberIdentitySchema).array()).and(
          type('unknown[] <= 16'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableManagementProjectsProjectIDLimits: t.procedure
    .input(
      type({
        projectID: 'string.uuid',
        revision: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            "The caller's version of this answer, raised whenever the limits it resolved for the project change. Delivery is over a network, so two pushes can be in flight at once and arrive in either order: this side stores the revision it accepted and drops a delivery at or below it, which is what keeps a delayed retry from putting the project back on limits it has already left.\n\nComparable only against earlier revisions for the same project.",
          ),
        concurrent_sandboxes:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        max_sandbox_length_hours:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        max_vcpu:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        max_ram_mb: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        disk_mb: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        concurrent_template_builds:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        events_ttl_days:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        default_free_disk_size_mb: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe(
            'The default free-space growth target when a template build request omits one. May sit anywhere at or below the maximum free-space growth target, and usually sits well below it; a delivery whose default exceeds the maximum is rejected.',
          ),
        'max_free_disk_size_mb?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('The most a template build may request as its free-space growth target.'),
        'max_disk_size_mb?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'The same ceiling as max_free_disk_size_mb, under the name it was first published with. Kept until every deployed sender and receiver speaks the other name.',
          ),
        api_team_rps_list: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe(
            'Requests per second a project may make to each list endpoint. Zero disables the limit.',
          ),
        api_team_rps_delete: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe(
            'Requests per second a project may make to each delete endpoint. Zero disables the limit.',
          ),
        max_secrets: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        ).describe('Live secrets the project may hold.'),
        'decided_at?': ManagementDecidedAtSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableManagementProjectsProjectIDSettings: t.procedure
    .input(
      type({
        projectID: 'string.uuid',
        revision: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
          ),
        settings: ProjectSettingsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableManagementProjectsProjectIDBlock: t.procedure
    .input(
      type({
        projectID: 'string.uuid',
        revision: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
          ),
        blocked: type('boolean').describe('Whether the project is refused billable work.'),
        'reason?': type('string').describe(
          'Reason included in blocked-request errors. Cleared when blocked is false.',
        ),
        'decided_at?': ManagementDecidedAtSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableManagementProjectsProjectIDBan: t.procedure
    .input(
      type({
        projectID: 'string.uuid',
        revision: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe(
            'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
          ),
        banned: type('boolean').describe('Whether the project is refused at authentication.'),
        'decided_at?': ManagementDecidedAtSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnstableAdminTeamsQuery: t.procedure
    .input(AdminTeamListRequestSchema)
    .output(AdminTeamListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnstableAdminTeamsBans: t.procedure
    .input(AdminTeamsBanRequestSchema)
    .output(AdminTeamsBanResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableAdminTeamsTeamID: t.procedure
    .input(type({ teamID: 'string.uuid' }))
    .output(AdminTeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableAdminTeamsTeamIDSchedulingLabels: t.procedure
    .input(
      type({
        teamID: 'string.uuid',
        labels: type(
          type(
            type('string')
              .and(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
          ).array(),
        )
          .and(type('unknown[] <= 20'))
          .describe("The team's full set of labels. A request's labels replace the current ones."),
      }),
    )
    .output(AdminTeamSchedulingLabelsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableAdminTeamsTeamIDBan: t.procedure
    .input(type({ teamID: 'string.uuid' }))
    .output(AdminTeamBanResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUnstableAdminTeamsTeamIDBan: t.procedure
    .input(type({ teamID: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableAdminClustersTeamCounts: t.procedure.output(ClusterTeamCountListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUnstableAdminClustersClusterIDTeams: t.procedure
    .input(
      type({
        clusterID: 'string.uuid',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'offset?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'sortBy?': "'createdAt' | 'name'",
        'sortOrder?': "'asc' | 'desc'",
      }),
    )
    .output(ClusterTeamListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableAdminTemplatesAliases: t.procedure
    .input(
      type({
        search: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'nextToken?': 'string',
        'limit?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(type(AdminTemplateAliasesSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnstableAdminTemplatesAliases: t.procedure
    .input(AdminTemplateAliasCreateRequestSchema)
    .output(AdminTemplateAliasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnstableAdminTemplatesAliasesResolve: t.procedure
    .input(AdminTemplateAliasResolveRequestSchema)
    .output(AdminTemplateAliasResolveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUnstableAdminTemplatesAliasesAliasID: t.procedure
    .input(type({ aliasID: 'string.uuid' }))
    .output(AdminTemplateAliasDeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnstableAdminTemplatesDefaults: t.procedure
    .input(AdminDefaultTemplateCreateRequestSchema)
    .output(AdminDefaultTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUnstableAdminTemplatesDefaultsTemplateID: t.procedure
    .input(type({ templateID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUnstableAdminTemplatesDefaultsTemplateID: t.procedure
    .input(
      type({
        templateID: 'string',
        description: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('New description of the default template; null or blank clears it'),
      }),
    )
    .output(AdminDefaultTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableAdminTemplatesLookup: t.procedure
    .input(
      type({
        query: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(AdminTemplateLookupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
