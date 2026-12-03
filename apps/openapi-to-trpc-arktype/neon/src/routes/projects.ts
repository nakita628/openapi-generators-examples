import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnnotationCreateValueRequestSchema,
  AnnotationResponseSchema,
  AnnotationsMapResponseSchema,
  BranchCreateRequestSchema,
  BranchOperationsSchema,
  BranchResponseSchema,
  BranchSchemaCompareResponseSchema,
  BranchSchemaResponseSchema,
  BranchesCountResponseSchema,
  BranchesResponseSchema,
  ComputeUnitSchema,
  ConnectionURIResponseSchema,
  ConnectionURIsOptionalResponseSchema,
  ConnectionURIsResponseSchema,
  CursorPaginationResponseSchema,
  DatabaseOperationsSchema,
  DatabaseResponseSchema,
  DatabasesResponseSchema,
  DefaultEndpointSettingsSchema,
  EndpointOperationsSchema,
  EndpointPoolerModeSchema,
  EndpointResponseSchema,
  EndpointSettingsDataSchema,
  EndpointTypeSchema,
  EndpointsResponseSchema,
  JWKSCreationOperationSchema,
  JWKSSchema,
  OperationResponseSchema,
  OperationsResponseSchema,
  PaginationResponseSchema,
  ProjectCreateRequestSchema,
  ProjectJWKSResponseSchema,
  ProjectPermissionSchema,
  ProjectPermissionsSchema,
  ProjectResponseSchema,
  ProjectSettingsDataSchema,
  ProjectsApplicationsMapResponseSchema,
  ProjectsIntegrationsMapResponseSchema,
  ProjectsResponseSchema,
  ProvisionerSchema,
  RoleOperationsSchema,
  RolePasswordResponseSchema,
  RoleResponseSchema,
  RolesResponseSchema,
  SuspendTimeoutSecondsSchema,
  VPCEndpointsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjectsProjectIdOperationsOperationId: t.procedure
    .input(
      type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/), operation_id: 'string.uuid' }),
    )
    .output(OperationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjects: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 400',
        'search?': 'string',
        'org_id?': type('string').and(/^[a-z0-9-]{1,60}$/),
        'timeout?': 'number.integer',
      }),
    )
    .output(
      type(
        type(type(ProjectsResponseSchema).and(PaginationResponseSchema)).and(
          ProjectsApplicationsMapResponseSchema,
        ),
      ).and(ProjectsIntegrationsMapResponseSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjects: t.procedure
    .input(ProjectCreateRequestSchema)
    .output(
      type(
        type(
          type(
            type(
              type(type(ProjectResponseSchema).and(ConnectionURIsResponseSchema)).and(
                RolesResponseSchema,
              ),
            ).and(DatabasesResponseSchema),
          ).and(OperationsResponseSchema),
        ).and(BranchResponseSchema),
      ).and(EndpointsResponseSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsShared: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 400',
        'search?': 'string',
      }),
    )
    .output(type(ProjectsResponseSchema).and(PaginationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectId: t.procedure
    .input(type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/) }))
    .output(ProjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectId: t.procedure
    .input(type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/) }))
    .output(ProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectId: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        project: type({
          'settings?': ProjectSettingsDataSchema,
          'name?': type('string').describe('The project name'),
          'default_endpoint_settings?': DefaultEndpointSettingsSchema,
          'history_retention_seconds?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2592000',
          ).describe(
            'The number of seconds to retain the shared history for all branches in this project.\nThe default is 1 day (604800 seconds).\n',
          ),
        }),
      }),
    )
    .output(type(ProjectResponseSchema).and(OperationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdOperations: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(type(OperationsResponseSchema).and(PaginationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdPermissions: t.procedure
    .input(type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/) }))
    .output(ProjectPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdPermissions: t.procedure
    .input(type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/), email: 'string' }))
    .output(ProjectPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdPermissionsPermissionId: t.procedure
    .input(type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/), permission_id: 'string' }))
    .output(ProjectPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdJwks: t.procedure
    .input(type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/) }))
    .output(ProjectJWKSResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdJwks: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        jwks_url: type('string').describe('The URL that lists the JWKS'),
        provider_name: type('string').describe(
          'The name of the authentication provider (e.g., Clerk, Stytch, Auth0)',
        ),
        'branch_id?': type('string')
          .and(/^[a-z0-9-]{1,60}$/)
          .describe('Branch ID'),
        'jwt_audience?': type('string').describe(
          'The name of the required JWT Audience to be used',
        ),
        role_names: type('string[]')
          .and(type('1 <= unknown[] <= 10'))
          .describe('The roles the JWKS should be mapped to'),
      }),
    )
    .output(JWKSCreationOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdJwksJwksId: t.procedure
    .input(type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/), jwks_id: 'string' }))
    .output(JWKSSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdConnectionUri: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        'branch_id?': type('string').and(/^[a-z0-9-]{1,60}$/),
        'endpoint_id?': type('string').and(/^[a-z0-9-]{1,60}$/),
        database_name: 'string',
        role_name: 'string',
        'pooled?': 'boolean',
      }),
    )
    .output(ConnectionURIResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranches: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        'search?': 'string',
        'sort_by?': "'name' | 'created_at' | 'updated_at'",
        'cursor?': 'string',
        'sort_order?': "'asc' | 'desc'",
        'limit?': 'number.integer >= 1 & number.integer <= 10000',
      }),
    )
    .output(
      type(type(BranchesResponseSchema).and(AnnotationsMapResponseSchema)).and(
        CursorPaginationResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdBranches: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        body: type(BranchCreateRequestSchema).and(AnnotationCreateValueRequestSchema),
      }),
    )
    .output(
      type(
        type(
          type(
            type(type(BranchResponseSchema).and(EndpointsResponseSchema)).and(
              OperationsResponseSchema,
            ),
          ).and(RolesResponseSchema),
        ).and(DatabasesResponseSchema),
      ).and(ConnectionURIsOptionalResponseSchema),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesCount: t.procedure
    .input(type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/), 'search?': 'string' }))
    .output(BranchesCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchId: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(type(BranchResponseSchema).and(AnnotationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdBranchesBranchId: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(BranchOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectIdBranchesBranchId: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch: type({ 'name?': 'string', 'protected?': 'boolean' }),
      }),
    )
    .output(BranchOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdBranchesBranchIdRestore: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        source_branch_id: type('string')
          .and(/^[a-z0-9-]{1,60}$/)
          .describe(
            "The `branch_id` of the restore source branch.\nIf `source_timestamp` and `source_lsn` are omitted, the branch will be restored to head.\nIf `source_branch_id` is equal to the branch's id, `source_timestamp` or `source_lsn` is required.\n",
          ),
        'source_lsn?': type('string').describe(
          'A Log Sequence Number (LSN) on the source branch. The branch will be restored with data from this LSN.\n',
        ),
        'source_timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'A timestamp identifying a point in time on the source branch. The branch will be restored with data starting from this point in time.\nThe timestamp must be provided in ISO 8601 format; for example: `2024-02-26T12:00:00Z`.\n',
        ),
        'preserve_under_name?': type('string').describe(
          'If not empty, the previous state of the branch will be saved to a branch with this name.\nIf the branch has children or the `source_branch_id` is equal to the branch id, this field is required. All existing child branches will be moved to the newly created branch under the name `preserve_under_name`.\n',
        ),
      }),
    )
    .output(BranchOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdSchema: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        db_name: 'string',
        'lsn?': 'string',
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(BranchSchemaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdCompareSchema: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        'base_branch_id?': type('string').and(/^[a-z0-9-]{1,60}$/),
        db_name: 'string',
        'lsn?': 'string',
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'base_lsn?': 'string',
        'base_timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(BranchSchemaCompareResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdBranchesBranchIdSetAsDefault: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(BranchOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdEndpoints: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(EndpointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdDatabases: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(DatabasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdBranchesBranchIdDatabases: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        database: type({
          name: type('string').describe('The name of the datbase\n'),
          owner_name: type('string').describe('The name of the role that owns the database\n'),
        }),
      }),
    )
    .output(DatabaseOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdDatabasesDatabaseName: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        database_name: 'string',
      }),
    )
    .output(DatabaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdBranchesBranchIdDatabasesDatabaseName: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        database_name: 'string',
      }),
    )
    .output(DatabaseOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectIdBranchesBranchIdDatabasesDatabaseName: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        database_name: 'string',
        database: type({
          'name?': type('string').describe('The name of the database\n'),
          'owner_name?': type('string').describe('The name of the role that owns the database\n'),
        }),
      }),
    )
    .output(DatabaseOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdRoles: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(RolesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdBranchesBranchIdRoles: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        role: type({
          name: type('string').describe('The role name. Cannot exceed 63 bytes in length.\n'),
        }),
      }),
    )
    .output(RoleOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdRolesRoleName: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        role_name: 'string',
      }),
    )
    .output(RoleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdBranchesBranchIdRolesRoleName: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        role_name: 'string',
      }),
    )
    .output(RoleOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdRolesRoleNameRevealPassword: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        role_name: 'string',
      }),
    )
    .output(RolePasswordResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdBranchesBranchIdRolesRoleNameResetPassword: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        branch_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        role_name: 'string',
      }),
    )
    .output(RoleOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdVpcEndpoints: t.procedure
    .input(type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/) }))
    .output(VPCEndpointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdVpcEndpointsVpcEndpointId: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        vpc_endpoint_id: 'string',
        label: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdVpcEndpointsVpcEndpointId: t.procedure
    .input(type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/), vpc_endpoint_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdEndpoints: t.procedure
    .input(type({ project_id: type('string').and(/^[a-z0-9-]{1,60}$/) }))
    .output(EndpointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdEndpoints: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        endpoint: type({
          branch_id: type('string')
            .and(/^[a-z0-9-]{1,60}$/)
            .describe('The ID of the branch the compute endpoint will be associated with\n'),
          'region_id?': type('string').describe(
            "The region where the compute endpoint will be created. Only the project's `region_id` is permitted.\n",
          ),
          type: EndpointTypeSchema,
          'settings?': EndpointSettingsDataSchema,
          'autoscaling_limit_min_cu?': ComputeUnitSchema.describe(
            'The minimum number of Compute Units. The minimum value is `0.25`.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
          ),
          'autoscaling_limit_max_cu?': ComputeUnitSchema.describe(
            'The maximum number of Compute Units.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
          ),
          'provisioner?': ProvisionerSchema,
          'pooler_enabled?': type('boolean').describe(
            'Whether to enable connection pooling for the compute endpoint\n',
          ),
          'pooler_mode?': EndpointPoolerModeSchema,
          'disabled?': type('boolean').describe(
            'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
          ),
          'passwordless_access?': type('boolean').describe(
            'NOT YET IMPLEMENTED. Whether to permit passwordless access to the compute endpoint.\n',
          ),
          'suspend_timeout_seconds?': SuspendTimeoutSecondsSchema,
        }),
      }),
    )
    .output(EndpointOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdEndpointsEndpointId: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        endpoint_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(EndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdEndpointsEndpointId: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        endpoint_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(EndpointOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectIdEndpointsEndpointId: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        endpoint_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        endpoint: type({
          'branch_id?': type('string')
            .and(/^[a-z0-9-]{1,60}$/)
            .describe(
              'DEPRECATED: This field will be removed in a future release.\nThe destination branch ID. The destination branch must not have an exsiting read-write endpoint.\n',
            ),
          'autoscaling_limit_min_cu?': ComputeUnitSchema.describe(
            'The minimum number of Compute Units. The minimum value is `0.25`.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
          ),
          'autoscaling_limit_max_cu?': ComputeUnitSchema.describe(
            'The maximum number of Compute Units.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
          ),
          'provisioner?': ProvisionerSchema,
          'settings?': EndpointSettingsDataSchema,
          'pooler_enabled?': type('boolean').describe(
            'Whether to enable connection pooling for the compute endpoint\n',
          ),
          'pooler_mode?': EndpointPoolerModeSchema,
          'disabled?': type('boolean').describe(
            'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
          ),
          'passwordless_access?': type('boolean').describe(
            'NOT YET IMPLEMENTED. Whether to permit passwordless access to the compute endpoint.\n',
          ),
          'suspend_timeout_seconds?': SuspendTimeoutSecondsSchema,
        }),
      }),
    )
    .output(EndpointOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdEndpointsEndpointIdStart: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        endpoint_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(EndpointOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdEndpointsEndpointIdSuspend: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        endpoint_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(EndpointOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdEndpointsEndpointIdRestart: t.procedure
    .input(
      type({
        project_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        endpoint_id: type('string').and(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(EndpointOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
