import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActionRunResponseOutputSchema,
  ActivateVanitySubdomainResponseOutputSchema,
  AnalyticsResponseOutputSchema,
  ApiKeyResponseOutputSchema,
  AuthConfigResponseOutputSchema,
  BranchDeleteResponseOutputSchema,
  BranchDetailResponseOutputSchema,
  BranchResponseOutputSchema,
  BranchRestoreResponseOutputSchema,
  BranchUpdateResponseOutputSchema,
  BulkUpdateFunctionBodySchema,
  BulkUpdateFunctionResponseOutputSchema,
  CreateOrganizationV1Schema,
  CreateProjectClaimTokenResponseOutputSchema,
  CreateProviderResponseOutputSchema,
  CreateRoleResponseOutputSchema,
  CreateSecretBodySchema,
  DatabaseUpgradeStatusResponseOutputSchema,
  DeleteProviderResponseOutputSchema,
  DeleteRolesResponseOutputSchema,
  DeleteSecretsBodySchema,
  DeployFunctionResponseOutputSchema,
  DiskAutoscaleConfigOutputSchema,
  DiskResponseOutputSchema,
  DiskUtilMetricsResponseOutputSchema,
  FunctionResponseOutputSchema,
  FunctionSlugResponseOutputSchema,
  GetProjectAvailableRestoreVersionsResponseOutputSchema,
  GetProjectDbMetadataResponseOutputSchema,
  GetProviderResponseOutputSchema,
  InviteExternalUserJitResponseOutputSchema,
  JitAccessResponseOutputSchema,
  JitAuthorizeAccessResponseOutputSchema,
  JitListAccessResponseOutputSchema,
  LegacyApiKeysResponseOutputSchema,
  ListActionRunResponseOutputSchema,
  ListProjectAddonsResponseOutputSchema,
  ListProvidersResponseOutputSchema,
  NetworkBanResponseEnrichedOutputSchema,
  NetworkBanResponseOutputSchema,
  NetworkRestrictionsResponseOutputSchema,
  NetworkRestrictionsV2ResponseOutputSchema,
  OAuthRevokeTokenBodySchema,
  OAuthTokenResponseOutputSchema,
  OrganizationProjectClaimResponseOutputSchema,
  OrganizationProjectsResponseOutputSchema,
  OrganizationResponseV1OutputSchema,
  PgsodiumConfigResponseOutputSchema,
  PostgresConfigResponseOutputSchema,
  PostgrestConfigWithJWTSecretResponseOutputSchema,
  ProjectClaimTokenResponseOutputSchema,
  ProjectUpgradeEligibilityResponseOutputSchema,
  ProjectUpgradeInitiateResponseOutputSchema,
  ReadOnlyStatusResponseOutputSchema,
  RealtimeConfigResponseOutputSchema,
  RegionsInfoV1OutputSchema,
  SecretResponseOutputSchema,
  SigningKeyResponseOutputSchema,
  SigningKeysResponseOutputSchema,
  SnippetListOutputSchema,
  SnippetResponseOutputSchema,
  SslEnforcementResponseOutputSchema,
  StorageConfigResponseOutputSchema,
  StreamableFileSchema,
  SubdomainAvailabilityResponseOutputSchema,
  SupavisorConfigResponseOutputSchema,
  ThirdPartyAuthOutputSchema,
  TypescriptResponseOutputSchema,
  UpdateCustomHostnameResponseOutputSchema,
  UpdateProviderResponseOutputSchema,
  UpdateRunStatusResponseOutputSchema,
  UpdateSupavisorConfigResponseOutputSchema,
  V1BackupScheduleResponseOutputSchema,
  V1BackupsResponseOutputSchema,
  V1CreateProjectBodySchema,
  V1GetMigrationResponseOutputSchema,
  V1GetUsageApiCountResponseOutputSchema,
  V1GetUsageApiRequestsCountResponseOutputSchema,
  V1ListEntitlementsResponseOutputSchema,
  V1ListMigrationsResponseOutputSchema,
  V1OrganizationMemberResponseOutputSchema,
  V1OrganizationSlugResponseOutputSchema,
  V1PgbouncerConfigResponseOutputSchema,
  V1PostgrestConfigResponseOutputSchema,
  V1ProfileResponseOutputSchema,
  V1ProjectAdvisorsResponseOutputSchema,
  V1ProjectRefResponseOutputSchema,
  V1ProjectResponseOutputSchema,
  V1ProjectWithDatabaseResponseOutputSchema,
  V1RestorePointResponseSchema,
  V1ServiceHealthResponseOutputSchema,
  V1StorageBucketResponseOutputSchema,
  V1UpdatePasswordResponseOutputSchema,
  VanitySubdomainConfigResponseOutputSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1BranchesBranchIdOrRef: t.procedure
    .input(
      type({
        branch_id_or_ref: type(
          type('string')
            .and(/^[a-z]+$/)
            .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
            .describe('Project ref'),
        ).or(
          type('string.uuid').and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(BranchDetailResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BranchesBranchIdOrRef: t.procedure
    .input(
      type({
        branch_id_or_ref: type(
          type('string')
            .and(/^[a-z]+$/)
            .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
            .describe('Project ref'),
        ).or(
          type('string.uuid').and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'force?': 'string',
      }),
    )
    .output(BranchDeleteResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1BranchesBranchIdOrRef: t.procedure
    .input(
      type({
        branch_id_or_ref: type(
          type('string')
            .and(/^[a-z]+$/)
            .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
            .describe('Project ref'),
        ).or(
          type('string.uuid').and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'branch_name?': 'string',
        'git_branch?': 'string',
        'reset_on_push?': type('boolean').describe(
          'This field is deprecated and will be ignored. Use v1-reset-a-branch endpoint directly instead.',
        ),
        'persistent?': 'boolean',
        'status?':
          "'CREATING_PROJECT' | 'RUNNING_MIGRATIONS' | 'MIGRATIONS_PASSED' | 'MIGRATIONS_FAILED' | 'FUNCTIONS_DEPLOYED' | 'FUNCTIONS_FAILED'",
        'request_review?': 'boolean',
        'notify_url?': type('string.url').describe(
          'HTTP endpoint to receive branch status updates.',
        ),
      }),
    )
    .output(BranchResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BranchesBranchIdOrRefPush: t.procedure
    .input(
      type({
        branch_id_or_ref: type(
          type('string')
            .and(/^[a-z]+$/)
            .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
            .describe('Project ref'),
        ).or(
          type('string.uuid').and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'migration_version?': 'string',
      }),
    )
    .output(BranchUpdateResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BranchesBranchIdOrRefMerge: t.procedure
    .input(
      type({
        branch_id_or_ref: type(
          type('string')
            .and(/^[a-z]+$/)
            .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
            .describe('Project ref'),
        ).or(
          type('string.uuid').and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'migration_version?': 'string',
      }),
    )
    .output(BranchUpdateResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BranchesBranchIdOrRefReset: t.procedure
    .input(
      type({
        branch_id_or_ref: type(
          type('string')
            .and(/^[a-z]+$/)
            .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
            .describe('Project ref'),
        ).or(
          type('string.uuid').and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'migration_version?': 'string',
      }),
    )
    .output(BranchUpdateResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BranchesBranchIdOrRefRestore: t.procedure
    .input(
      type({
        branch_id_or_ref: type(
          type('string')
            .and(/^[a-z]+$/)
            .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
            .describe('Project ref'),
        ).or(
          type('string.uuid').and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(BranchRestoreResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BranchesBranchIdOrRefDiff: t.procedure
    .input(
      type({
        branch_id_or_ref: type(
          type('string')
            .and(/^[a-z]+$/)
            .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
            .describe('Project ref'),
        ).or(
          type('string.uuid').and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'included_schemas?': 'string',
        'pgdelta?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Projects: t.procedure
    .output(type(V1ProjectWithDatabaseResponseOutputSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Projects: t.procedure
    .input(V1CreateProjectBodySchema)
    .output(V1ProjectResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsAvailableRegions: t.procedure
    .input(
      type({
        organization_slug: 'string',
        'continent?': "'NA' | 'SA' | 'EU' | 'AF' | 'AS' | 'OC' | 'AN'",
        'desired_instance_size?': type.enumerated(
          'nano',
          'micro',
          'small',
          'medium',
          'large',
          'xlarge',
          '2xlarge',
          '4xlarge',
          '8xlarge',
          '12xlarge',
          '16xlarge',
          '24xlarge',
          '24xlarge_optimized_memory',
          '24xlarge_optimized_cpu',
          '24xlarge_high_memory',
          '48xlarge',
          '48xlarge_optimized_memory',
          '48xlarge_optimized_cpu',
          '48xlarge_high_memory',
        ),
      }),
    )
    .output(RegionsInfoV1OutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Organizations: t.procedure
    .output(type(OrganizationResponseV1OutputSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Organizations: t.procedure
    .input(CreateOrganizationV1Schema)
    .output(OrganizationResponseV1OutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OauthAuthorize: t.procedure
    .input(
      type({
        client_id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        response_type: "'code' | 'token' | 'id_token token'",
        redirect_uri: 'string',
        'scope?': 'string',
        'state?': 'string',
        'response_mode?': 'string',
        'code_challenge?': 'string',
        'code_challenge_method?': "'plain' | 'sha256' | 'S256'",
        'organization_slug?': type('string').and(/^[\w-]+$/),
        'project_ref?': type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'target_flow?': 'string',
        'resource?': 'string.url',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OauthToken: t.procedure.output(OAuthTokenResponseOutputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1OauthRevoke: t.procedure.input(OAuthRevokeTokenBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1OauthAuthorizeProjectClaim: t.procedure
    .input(
      type({
        project_ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        client_id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        response_type: "'code' | 'token' | 'id_token token'",
        redirect_uri: 'string',
        'state?': 'string',
        'response_mode?': 'string',
        'code_challenge?': 'string',
        'code_challenge_method?': "'plain' | 'sha256' | 'S256'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Snippets: t.procedure
    .input(
      type({
        'project_ref?': type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'cursor?': 'string',
        'limit?': 'string',
        'sort_by?': "'name' | 'inserted_at'",
        'sort_order?': "'asc' | 'desc'",
      }),
    )
    .output(SnippetListOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SnippetsId: t.procedure
    .input(
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      }),
    )
    .output(SnippetResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Profile: t.procedure.output(V1ProfileResponseOutputSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ProjectsRefActions: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'offset?': 'number >= 0',
        'limit?': 'number >= 10',
      }),
    )
    .output(ListActionRunResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headV1ProjectsRefActions: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefActionsRunId: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        run_id: 'string',
      }),
    )
    .output(ActionRunResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefActionsRunIdStatus: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        run_id: 'string',
        'clone?':
          "'CREATED' | 'DEAD' | 'EXITED' | 'PAUSED' | 'REMOVING' | 'RESTARTING' | 'RUNNING'",
        'pull?': "'CREATED' | 'DEAD' | 'EXITED' | 'PAUSED' | 'REMOVING' | 'RESTARTING' | 'RUNNING'",
        'health?':
          "'CREATED' | 'DEAD' | 'EXITED' | 'PAUSED' | 'REMOVING' | 'RESTARTING' | 'RUNNING'",
        'configure?':
          "'CREATED' | 'DEAD' | 'EXITED' | 'PAUSED' | 'REMOVING' | 'RESTARTING' | 'RUNNING'",
        'migrate?':
          "'CREATED' | 'DEAD' | 'EXITED' | 'PAUSED' | 'REMOVING' | 'RESTARTING' | 'RUNNING'",
        'seed?': "'CREATED' | 'DEAD' | 'EXITED' | 'PAUSED' | 'REMOVING' | 'RESTARTING' | 'RUNNING'",
        'deploy?':
          "'CREATED' | 'DEAD' | 'EXITED' | 'PAUSED' | 'REMOVING' | 'RESTARTING' | 'RUNNING'",
        'api_errors?': type(
          type(
            type({
              step: "'clone' | 'pull' | 'health' | 'configure' | 'migrate' | 'seed' | 'deploy'",
              method: type('string').narrow(
                (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
              ),
              path: type('string').narrow(
                (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
              ),
              status_code: type('number.integer >= 0 & number.integer <= 599').describe(
                'HTTP status code of the response, or 0 if the request timed out',
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 200'))
          .describe(
            'Management API errors of the run so far. For each step whose status is in the request, these replace its stored errors, or clear them if none are listed. Errors of a step without a status in the request are ignored.',
          ),
      }),
    )
    .output(UpdateRunStatusResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefActionsRunIdLogs: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        run_id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefApiKeys: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'reveal?': 'string',
      }),
    )
    .output(type(ApiKeyResponseOutputSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefApiKeys: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'reveal?': 'string',
        type: "'publishable' | 'secret'",
        name: type('string')
          .and(/^[a-z_][a-z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'description?': 'string | null',
        'secret_jwt_template?': type(type({ '[string]': 'unknown' })).or('null'),
      }),
    )
    .output(ApiKeyResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefApiKeysLegacy: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(LegacyApiKeysResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefApiKeysLegacy: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        enabled: 'string',
      }),
    )
    .output(LegacyApiKeysResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefApiKeysId: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        'reveal?': 'string',
      }),
    )
    .output(ApiKeyResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefApiKeysId: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        'reveal?': 'string',
        'was_compromised?': 'string',
        'reason?': 'string',
      }),
    )
    .output(ApiKeyResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefApiKeysId: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        'reveal?': 'string',
        'name?': type('string')
          .and(/^[a-z_][a-z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'description?': 'string | null',
        'secret_jwt_template?': type(type({ '[string]': 'unknown' })).or('null'),
      }),
    )
    .output(ApiKeyResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefBranches: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(type(BranchResponseOutputSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefBranches: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        branch_name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'git_branch?': 'string',
        'is_default?': 'boolean',
        'persistent?': 'boolean',
        'region?': 'string',
        'desired_instance_size?': type.enumerated(
          'pico',
          'nano',
          'micro',
          'small',
          'medium',
          'large',
          'xlarge',
          '2xlarge',
          '4xlarge',
          '8xlarge',
          '12xlarge',
          '16xlarge',
          '24xlarge',
          '24xlarge_optimized_memory',
          '24xlarge_optimized_cpu',
          '24xlarge_high_memory',
          '48xlarge',
          '48xlarge_optimized_memory',
          '48xlarge_optimized_cpu',
          '48xlarge_high_memory',
        ),
        'release_channel?': type(
          "'internal' | 'alpha' | 'beta' | 'ga' | 'withdrawn' | 'preview'",
        ).describe('Release channel. If not provided, GA will be used.'),
        'postgres_engine?': type("'15' | '17' | '17-oriole'").describe(
          'Postgres engine version. If not provided, the latest version will be used.',
        ),
        'secrets?': type({ '[string]': 'string' }),
        'with_data?': 'boolean',
        'notify_url?': type('string.url').describe(
          'HTTP endpoint to receive branch status updates.',
        ),
      }),
    )
    .output(BranchResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefBranches: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefBranchesName: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        name: 'string',
      }),
    )
    .output(BranchResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefCustomHostname: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(UpdateCustomHostnameResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefCustomHostname: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'remove_addon?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefCustomHostnameInitialize: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        custom_hostname: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters')),
      }),
    )
    .output(UpdateCustomHostnameResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefCustomHostnameReverify: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(UpdateCustomHostnameResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefCustomHostnameActivate: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(UpdateCustomHostnameResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefJitAccess: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(
      type(type({ state: "'enabled' | 'disabled'", 'appliedSuccessfully?': 'boolean' })).or(
        type({
          state: "'unavailable'",
          unavailableReason:
            "'platform_unsupported' | 'postgres_upgrade_required' | 'ssl_enforcement_required' | 'temporarily_unavailable'",
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefJitAccess: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        state: "'enabled' | 'disabled'",
      }),
    )
    .output(
      type(type({ state: "'enabled' | 'disabled'", 'appliedSuccessfully?': 'boolean' })).or(
        type({
          state: "'unavailable'",
          unavailableReason:
            "'platform_unsupported' | 'postgres_upgrade_required' | 'ssl_enforcement_required' | 'temporarily_unavailable'",
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefNetworkBansRetrieve: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(NetworkBanResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefNetworkBansRetrieveEnriched: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(NetworkBanResponseEnrichedOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefNetworkBans: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        ipv4_addresses: type('string[]').describe('List of IP addresses to unban.'),
        'requester_ip?': type('boolean').describe(
          "Include requester's public IP in the list of addresses to unban.",
        ),
        'identifier?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefNetworkRestrictions: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(NetworkRestrictionsResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefNetworkRestrictions: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'add?': type({ 'dbAllowedCidrs?': 'string[]', 'dbAllowedCidrsV6?': 'string[]' }),
        'remove?': type({ 'dbAllowedCidrs?': 'string[]', 'dbAllowedCidrsV6?': 'string[]' }),
      }),
    )
    .output(NetworkRestrictionsV2ResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefNetworkRestrictionsApply: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'dbAllowedCidrs?': 'string[]',
        'dbAllowedCidrsV6?': 'string[]',
      }),
    )
    .output(NetworkRestrictionsResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefNetworkRestrictionsReview: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        action: type("'apply' | 'reject'").describe(
          '`apply` replaces the enforced list with the pending one and applies it. `reject` discards the pending one and keeps the enforced list.',
        ),
        requested_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
          .and(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          )
          .describe(
            'The `pending_requested_at` of the change being reviewed. Only that change is resolved: if another one has replaced it, the request gets a 409.',
          ),
      }),
    )
    .output(NetworkRestrictionsResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefPgsodium: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(PgsodiumConfigResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefPgsodium: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        root_key: type('string').describe(
          'The pgsodium root key: 32 bytes, hex-encoded (64 characters).',
        ),
      }),
    )
    .output(PgsodiumConfigResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefPostgrest: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(PostgrestConfigWithJWTSecretResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefPostgrest: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'db_extra_search_path?': 'string',
        'db_schema?': 'string',
        'max_rows?': 'number.integer >= 0 & number.integer <= 1000000',
        'db_pool?': 'number.integer >= 0 & number.integer <= 1000',
        'db_pool_acquisition_timeout?': 'number.integer >= 0 & number.integer <= 60',
        'db_pool_max_lifetime?': 'number.integer >= 0 & number.integer <= 3600',
        'db_pool_max_idletime?': 'number.integer >= 0 & number.integer <= 60',
      }),
    )
    .output(V1PostgrestConfigResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRef: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(V1ProjectWithDatabaseResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRef: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(V1ProjectRefResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRef: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(V1ProjectRefResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefSecrets: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(type(SecretResponseOutputSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefSecrets: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        body: CreateSecretBodySchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefSecrets: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        body: DeleteSecretsBodySchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefSslEnforcement: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(SslEnforcementResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefSslEnforcement: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        requestedConfig: type({ database: 'boolean' }),
      }),
    )
    .output(SslEnforcementResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefTypesTypescript: t.procedure
    .input(
      type({
        'included_schemas?': 'string',
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(TypescriptResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefVanitySubdomain: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(VanitySubdomainConfigResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefVanitySubdomain: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefVanitySubdomainCheckAvailability: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        vanity_subdomain: type('string').narrow(
          (data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'),
        ),
      }),
    )
    .output(SubdomainAvailabilityResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefVanitySubdomainActivate: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        vanity_subdomain: type('string').narrow(
          (data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'),
        ),
      }),
    )
    .output(ActivateVanitySubdomainResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefUpgrade: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        target_version: 'string',
        'release_channel?': "'internal' | 'alpha' | 'beta' | 'ga' | 'withdrawn' | 'preview'",
      }),
    )
    .output(ProjectUpgradeInitiateResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefUpgradeEligibility: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(ProjectUpgradeEligibilityResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefUpgradeStatus: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'tracking_id?': 'string',
      }),
    )
    .output(DatabaseUpgradeStatusResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefReadonly: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(ReadOnlyStatusResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefReadonlyTemporaryDisable: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefReadReplicasSetup: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        read_replica_region: type
          .enumerated(
            'us-east-1',
            'us-east-2',
            'us-west-1',
            'us-west-2',
            'ap-east-1',
            'ap-southeast-1',
            'ap-northeast-1',
            'ap-northeast-2',
            'ap-southeast-2',
            'eu-west-1',
            'eu-west-2',
            'eu-west-3',
            'eu-north-1',
            'eu-central-1',
            'eu-central-2',
            'ca-central-1',
            'ap-south-1',
            'sa-east-1',
          )
          .describe('Region you want your read replica to reside in'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefReadReplicasRemove: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        database_identifier: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefHealth: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        services: type(
          type('string').describe(
            'Comma-separated list of enums:\n\n- `auth`\n- `db`\n- `db_postgres_user`\n- `pooler`\n- `realtime`\n- `rest`\n- `storage`\n- `pg_bouncer`',
          ),
        ).or(
          type(
            "'auth' | 'db' | 'db_postgres_user' | 'pooler' | 'realtime' | 'rest' | 'storage' | 'pg_bouncer'",
          )
            .array()
            .describe('Array of enums.'),
        ),
        'timeout_ms?': 'number.integer >= 0 & number.integer <= 10000',
      }),
    )
    .output(type(V1ServiceHealthResponseOutputSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigAuthSigningKeysLegacy: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(SigningKeyResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefConfigAuthSigningKeysLegacy: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(SigningKeyResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigAuthSigningKeys: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(SigningKeysResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefConfigAuthSigningKeys: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        algorithm: "'EdDSA' | 'ES256' | 'RS256' | 'HS256'",
        'status?': "'in_use' | 'standby'",
        'private_jwk?': type(
          type(
            type(
              type({
                'kid?': type('string.uuid').and(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                'use?': "'sig'",
                'key_ops?': type(type("'sign' | 'verify'").array()).and(type('unknown[] == 2')),
                'ext?': 'true',
                kty: "'RSA'",
                'alg?': "'RS256'",
                n: 'string',
                e: "'AQAB'",
                d: 'string',
                p: 'string',
                q: 'string',
                dp: 'string',
                dq: 'string',
                qi: 'string',
                '+': 'reject',
              }),
            ).or(
              type({
                'kid?': type('string.uuid').and(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                'use?': "'sig'",
                'key_ops?': type(type("'sign' | 'verify'").array()).and(type('unknown[] == 2')),
                'ext?': 'true',
                kty: "'EC'",
                'alg?': "'ES256'",
                crv: "'P-256'",
                x: 'string',
                y: 'string',
                d: 'string',
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              'kid?': type('string.uuid').and(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              'use?': "'sig'",
              'key_ops?': type(type("'sign' | 'verify'").array()).and(type('unknown[] == 2')),
              'ext?': 'true',
              kty: "'OKP'",
              'alg?': "'EdDSA'",
              crv: "'Ed25519'",
              x: 'string',
              d: 'string',
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            'kid?': type('string.uuid').and(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            'use?': "'sig'",
            'key_ops?': type(type("'sign' | 'verify'").array()).and(type('unknown[] == 2')),
            'ext?': 'true',
            kty: "'oct'",
            'alg?': "'HS256'",
            k: type('string').narrow(
              (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
            ),
            '+': 'reject',
          }),
        ),
      }),
    )
    .output(SigningKeyResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigAuthSigningKeysId: t.procedure
    .input(
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(SigningKeyResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefConfigAuthSigningKeysId: t.procedure
    .input(
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(SigningKeyResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefConfigAuthSigningKeysId: t.procedure
    .input(
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        status: "'in_use' | 'previously_used' | 'revoked' | 'standby'",
      }),
    )
    .output(SigningKeyResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigAuth: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(AuthConfigResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefConfigAuth: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'site_url?': type(type('string').and(/^[^,]+$/)).or('null'),
        'disable_signup?': 'boolean | null',
        'jwt_exp?': 'number.integer >= 0 & number.integer <= 604800 | null',
        'smtp_admin_email?': type(
          type('string.email').and(
            /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
          ),
        ).or('null'),
        'smtp_host?': 'string | null',
        'smtp_port?': 'string | null',
        'smtp_user?': 'string | null',
        'smtp_pass?': 'string | null',
        'smtp_max_frequency?': 'number.integer >= 0 & number.integer <= 32767 | null',
        'smtp_sender_name?': 'string | null',
        'mailer_allow_unverified_email_sign_ins?': 'boolean | null',
        'mailer_autoconfirm?': 'boolean | null',
        'mailer_subjects_invite?': 'string | null',
        'mailer_subjects_confirmation?': 'string | null',
        'mailer_subjects_recovery?': 'string | null',
        'mailer_subjects_email_change?': 'string | null',
        'mailer_subjects_magic_link?': 'string | null',
        'mailer_subjects_reauthentication?': 'string | null',
        'mailer_subjects_password_changed_notification?': 'string | null',
        'mailer_subjects_email_changed_notification?': 'string | null',
        'mailer_subjects_phone_changed_notification?': 'string | null',
        'mailer_subjects_mfa_factor_enrolled_notification?': 'string | null',
        'mailer_subjects_mfa_factor_unenrolled_notification?': 'string | null',
        'mailer_subjects_identity_linked_notification?': 'string | null',
        'mailer_subjects_identity_unlinked_notification?': 'string | null',
        'mailer_templates_invite_content?': 'string | null',
        'mailer_templates_confirmation_content?': 'string | null',
        'mailer_templates_recovery_content?': 'string | null',
        'mailer_templates_email_change_content?': 'string | null',
        'mailer_templates_magic_link_content?': 'string | null',
        'mailer_templates_reauthentication_content?': 'string | null',
        'mailer_templates_password_changed_notification_content?': 'string | null',
        'mailer_templates_email_changed_notification_content?': 'string | null',
        'mailer_templates_phone_changed_notification_content?': 'string | null',
        'mailer_templates_mfa_factor_enrolled_notification_content?': 'string | null',
        'mailer_templates_mfa_factor_unenrolled_notification_content?': 'string | null',
        'mailer_templates_identity_linked_notification_content?': 'string | null',
        'mailer_templates_identity_unlinked_notification_content?': 'string | null',
        'mailer_notifications_password_changed_enabled?': 'boolean | null',
        'mailer_notifications_email_changed_enabled?': 'boolean | null',
        'mailer_notifications_phone_changed_enabled?': 'boolean | null',
        'mailer_notifications_mfa_factor_enrolled_enabled?': 'boolean | null',
        'mailer_notifications_mfa_factor_unenrolled_enabled?': 'boolean | null',
        'mailer_notifications_identity_linked_enabled?': 'boolean | null',
        'mailer_notifications_identity_unlinked_enabled?': 'boolean | null',
        'mfa_max_enrolled_factors?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
        'uri_allow_list?': 'string | null',
        'external_anonymous_users_enabled?': 'boolean | null',
        'external_email_enabled?': 'boolean | null',
        'external_phone_enabled?': 'boolean | null',
        'saml_enabled?': 'boolean | null',
        'saml_external_url?': type(type('string').and(/^[^,]+$/)).or('null'),
        'security_sb_forwarded_for_enabled?': 'boolean | null',
        'external_email_magic_link_disabled?': 'boolean',
        'security_captcha_enabled?': 'boolean | null',
        'security_captcha_provider?': "'turnstile' | 'hcaptcha' | null",
        'security_captcha_secret?': 'string | null',
        'sessions_timebox?': type('number >= 0 | null').describe(
          'Session timebox in hours. Maximum 8760 hours (1 year).',
        ),
        'sessions_inactivity_timeout?': type('number >= 0 | null').describe(
          'Session inactivity timeout in hours. Maximum 8760 hours (1 year).',
        ),
        'sessions_single_per_user?': 'boolean | null',
        'sessions_tags?': type(type('string').and(/^\s*([a-zA-Z0-9_-]+(\s*,+\s*)?)*\s*$/)).or(
          'null',
        ),
        'rate_limit_anonymous_users?': 'number.integer >= 1 & number.integer <= 2147483647 | null',
        'rate_limit_email_sent?': 'number.integer >= 1 & number.integer <= 2147483647 | null',
        'rate_limit_sms_sent?': 'number.integer >= 1 & number.integer <= 2147483647 | null',
        'rate_limit_verify?': 'number.integer >= 1 & number.integer <= 2147483647 | null',
        'rate_limit_token_refresh?': 'number.integer >= 1 & number.integer <= 2147483647 | null',
        'rate_limit_otp?': 'number.integer >= 1 & number.integer <= 2147483647 | null',
        'rate_limit_web3?': 'number.integer >= 1 & number.integer <= 2147483647 | null',
        'mailer_secure_email_change_enabled?': 'boolean | null',
        'refresh_token_rotation_enabled?': 'boolean | null',
        'password_hibp_enabled?': 'boolean | null',
        'password_min_length?': 'number.integer >= 6 & number.integer <= 32767 | null',
        'password_required_characters?': type(
          type.enumerated(
            'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789',
            'abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789',
            'abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789:!@#$%^&*()_+-=[]{};\'\\\\:"|<>?,./`~',
            '',
          ),
        ).or('null'),
        'security_manual_linking_enabled?': 'boolean | null',
        'security_update_password_require_reauthentication?': 'boolean | null',
        'security_update_password_require_current_password?': type('boolean | null').describe(
          "Require the user's current password when updating their password.",
        ),
        'security_refresh_token_reuse_interval?': type(
          'number.integer >= 0 & number.integer <= 2147483647 | null',
        ).describe('Refresh token reuse interval in seconds. Maximum 300 seconds (5 minutes).'),
        'mailer_otp_exp?': 'number.integer >= 0 & number.integer <= 2147483647',
        'mailer_otp_length?': 'number.integer >= 6 & number.integer <= 10 | null',
        'sms_autoconfirm?': 'boolean | null',
        'sms_max_frequency?': 'number.integer >= 0 & number.integer <= 32767 | null',
        'sms_otp_exp?': 'number.integer >= 0 & number.integer <= 2147483647 | null',
        'sms_otp_length?': 'number.integer >= 0 & number.integer <= 32767',
        'sms_provider?':
          "'messagebird' | 'textlocal' | 'twilio' | 'twilio_verify' | 'vonage' | null",
        'sms_messagebird_access_key?': 'string | null',
        'sms_messagebird_originator?': 'string | null',
        'sms_test_otp?': type(type('string').and(/^([0-9]{1,15}=[0-9]+,?)*$/)).or('null'),
        'sms_test_otp_valid_until?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).and(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'sms_textlocal_api_key?': 'string | null',
        'sms_textlocal_sender?': 'string | null',
        'sms_twilio_account_sid?': 'string | null',
        'sms_twilio_auth_token?': 'string | null',
        'sms_twilio_content_sid?': 'string | null',
        'sms_twilio_message_service_sid?': 'string | null',
        'sms_twilio_verify_account_sid?': 'string | null',
        'sms_twilio_verify_auth_token?': 'string | null',
        'sms_twilio_verify_message_service_sid?': 'string | null',
        'sms_vonage_api_key?': 'string | null',
        'sms_vonage_api_secret?': 'string | null',
        'sms_vonage_from?': 'string | null',
        'sms_template?': 'string | null',
        'hook_mfa_verification_attempt_enabled?': 'boolean | null',
        'hook_mfa_verification_attempt_uri?': 'string | null',
        'hook_mfa_verification_attempt_secrets?': 'string | null',
        'hook_password_verification_attempt_enabled?': 'boolean | null',
        'hook_password_verification_attempt_uri?': 'string | null',
        'hook_password_verification_attempt_secrets?': 'string | null',
        'hook_custom_access_token_enabled?': 'boolean | null',
        'hook_custom_access_token_uri?': 'string | null',
        'hook_custom_access_token_secrets?': 'string | null',
        'hook_send_sms_enabled?': 'boolean | null',
        'hook_send_sms_uri?': 'string | null',
        'hook_send_sms_secrets?': 'string | null',
        'hook_send_email_enabled?': 'boolean | null',
        'hook_send_email_uri?': 'string | null',
        'hook_send_email_secrets?': 'string | null',
        'hook_before_user_created_enabled?': 'boolean | null',
        'hook_before_user_created_uri?': 'string | null',
        'hook_before_user_created_secrets?': 'string | null',
        'hook_after_user_created_enabled?': 'boolean | null',
        'hook_after_user_created_uri?': 'string | null',
        'hook_after_user_created_secrets?': 'string | null',
        'external_apple_enabled?': 'boolean | null',
        'external_apple_client_id?': 'string | null',
        'external_apple_email_optional?': 'boolean | null',
        'external_apple_secret?': 'string | null',
        'external_apple_additional_client_ids?': 'string | null',
        'external_azure_enabled?': 'boolean | null',
        'external_azure_client_id?': 'string | null',
        'external_azure_email_optional?': 'boolean | null',
        'external_azure_secret?': 'string | null',
        'external_azure_url?': 'string | null',
        'external_bitbucket_enabled?': 'boolean | null',
        'external_bitbucket_client_id?': 'string | null',
        'external_bitbucket_email_optional?': 'boolean | null',
        'external_bitbucket_secret?': 'string | null',
        'external_discord_enabled?': 'boolean | null',
        'external_discord_client_id?': 'string | null',
        'external_discord_email_optional?': 'boolean | null',
        'external_discord_secret?': 'string | null',
        'external_facebook_enabled?': 'boolean | null',
        'external_facebook_client_id?': 'string | null',
        'external_facebook_email_optional?': 'boolean | null',
        'external_facebook_secret?': 'string | null',
        'external_figma_enabled?': 'boolean | null',
        'external_figma_client_id?': 'string | null',
        'external_figma_email_optional?': 'boolean | null',
        'external_figma_secret?': 'string | null',
        'external_github_enabled?': 'boolean | null',
        'external_github_client_id?': 'string | null',
        'external_github_email_optional?': 'boolean | null',
        'external_github_secret?': 'string | null',
        'external_gitlab_enabled?': 'boolean | null',
        'external_gitlab_client_id?': 'string | null',
        'external_gitlab_email_optional?': 'boolean | null',
        'external_gitlab_secret?': 'string | null',
        'external_gitlab_url?': 'string | null',
        'external_google_enabled?': 'boolean | null',
        'external_google_client_id?': 'string | null',
        'external_google_email_optional?': 'boolean | null',
        'external_google_secret?': 'string | null',
        'external_google_additional_client_ids?': 'string | null',
        'external_google_skip_nonce_check?': 'boolean | null',
        'external_kakao_enabled?': 'boolean | null',
        'external_kakao_client_id?': 'string | null',
        'external_kakao_email_optional?': 'boolean | null',
        'external_kakao_secret?': 'string | null',
        'external_keycloak_enabled?': 'boolean | null',
        'external_keycloak_client_id?': 'string | null',
        'external_keycloak_email_optional?': 'boolean | null',
        'external_keycloak_secret?': 'string | null',
        'external_keycloak_url?': 'string | null',
        'external_linkedin_oidc_enabled?': 'boolean | null',
        'external_linkedin_oidc_client_id?': 'string | null',
        'external_linkedin_oidc_email_optional?': 'boolean | null',
        'external_linkedin_oidc_secret?': 'string | null',
        'external_slack_oidc_enabled?': 'boolean | null',
        'external_slack_oidc_client_id?': 'string | null',
        'external_slack_oidc_email_optional?': 'boolean | null',
        'external_slack_oidc_secret?': 'string | null',
        'external_notion_enabled?': 'boolean | null',
        'external_notion_client_id?': 'string | null',
        'external_notion_email_optional?': 'boolean | null',
        'external_notion_secret?': 'string | null',
        'external_slack_enabled?': 'boolean | null',
        'external_slack_client_id?': 'string | null',
        'external_slack_email_optional?': 'boolean | null',
        'external_slack_secret?': 'string | null',
        'external_spotify_enabled?': 'boolean | null',
        'external_spotify_client_id?': 'string | null',
        'external_spotify_email_optional?': 'boolean | null',
        'external_spotify_secret?': 'string | null',
        'external_twitch_enabled?': 'boolean | null',
        'external_twitch_client_id?': 'string | null',
        'external_twitch_email_optional?': 'boolean | null',
        'external_twitch_secret?': 'string | null',
        'external_twitter_enabled?': 'boolean | null',
        'external_twitter_client_id?': 'string | null',
        'external_twitter_email_optional?': 'boolean | null',
        'external_twitter_secret?': 'string | null',
        'external_x_enabled?': 'boolean | null',
        'external_x_client_id?': 'string | null',
        'external_x_email_optional?': 'boolean | null',
        'external_x_secret?': 'string | null',
        'external_workos_enabled?': 'boolean | null',
        'external_workos_client_id?': 'string | null',
        'external_workos_secret?': 'string | null',
        'external_workos_url?': 'string | null',
        'external_web3_solana_enabled?': 'boolean | null',
        'external_web3_ethereum_enabled?': 'boolean | null',
        'external_zoom_enabled?': 'boolean | null',
        'external_zoom_client_id?': 'string | null',
        'external_zoom_email_optional?': 'boolean | null',
        'external_zoom_secret?': 'string | null',
        'db_max_pool_size?':
          'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
        'db_max_pool_size_unit?': "'connections' | 'percent' | null",
        'api_max_request_duration?':
          'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
        'mfa_totp_enroll_enabled?': 'boolean | null',
        'mfa_totp_verify_enabled?': 'boolean | null',
        'mfa_web_authn_enroll_enabled?': 'boolean | null',
        'mfa_web_authn_verify_enabled?': 'boolean | null',
        'passkey_enabled?': 'boolean',
        'webauthn_rp_display_name?': 'string | null',
        'webauthn_rp_id?': 'string | null',
        'webauthn_rp_origins?': 'string | null',
        'mfa_phone_enroll_enabled?': 'boolean | null',
        'mfa_phone_verify_enabled?': 'boolean | null',
        'mfa_phone_max_frequency?': 'number.integer >= 0 & number.integer <= 32767 | null',
        'mfa_phone_otp_length?': 'number.integer >= 0 & number.integer <= 32767 | null',
        'mfa_phone_template?': 'string | null',
        'nimbus_oauth_client_id?': 'string | null',
        'nimbus_oauth_client_secret?': 'string | null',
        'oauth_server_enabled?': 'boolean | null',
        'oauth_server_allow_dynamic_registration?': 'boolean | null',
        'oauth_server_authorization_path?': 'string | null',
        'custom_oauth_enabled?': 'boolean',
      }),
    )
    .output(AuthConfigResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigAuthThirdPartyAuth: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(type(ThirdPartyAuthOutputSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefConfigAuthThirdPartyAuth: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'oidc_issuer_url?': 'string',
        'jwks_url?': 'string',
        'custom_jwks?': 'unknown',
      }),
    )
    .output(ThirdPartyAuthOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigAuthThirdPartyAuthTpaId: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        tpa_id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      }),
    )
    .output(ThirdPartyAuthOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefConfigAuthThirdPartyAuthTpaId: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        tpa_id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      }),
    )
    .output(ThirdPartyAuthOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefPause: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefRestart: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefRestore: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(GetProjectAvailableRestoreVersionsResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefRestore: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefRestoreCancel: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefBillingAddons: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(ListProjectAddonsResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefBillingAddons: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        addon_variant: type(
          type(
            type(
              type.enumerated(
                'ci_micro',
                'ci_small',
                'ci_medium',
                'ci_large',
                'ci_xlarge',
                'ci_2xlarge',
                'ci_4xlarge',
                'ci_8xlarge',
                'ci_12xlarge',
                'ci_16xlarge',
                'ci_24xlarge',
                'ci_24xlarge_optimized_cpu',
                'ci_24xlarge_optimized_memory',
                'ci_24xlarge_high_memory',
                'ci_48xlarge',
                'ci_48xlarge_optimized_cpu',
                'ci_48xlarge_optimized_memory',
                'ci_48xlarge_high_memory',
              ),
            ).or("'cd_default'"),
          ).or("'pitr_7' | 'pitr_14' | 'pitr_28'"),
        ).or("'ipv4_default'"),
        addon_type:
          "'custom_domain' | 'compute_instance' | 'pitr' | 'ipv4' | 'auth_mfa_phone' | 'auth_mfa_web_authn' | 'log_drain' | 'etl_pipeline'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefBillingAddonsAddonVariant: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        addon_variant: type(
          type(
            type(
              type.enumerated(
                'ci_micro',
                'ci_small',
                'ci_medium',
                'ci_large',
                'ci_xlarge',
                'ci_2xlarge',
                'ci_4xlarge',
                'ci_8xlarge',
                'ci_12xlarge',
                'ci_16xlarge',
                'ci_24xlarge',
                'ci_24xlarge_optimized_cpu',
                'ci_24xlarge_optimized_memory',
                'ci_24xlarge_high_memory',
                'ci_48xlarge',
                'ci_48xlarge_optimized_cpu',
                'ci_48xlarge_optimized_memory',
                'ci_48xlarge_high_memory',
              ),
            ).or("'cd_default'"),
          ).or("'pitr_7' | 'pitr_14' | 'pitr_28'"),
        ).or("'ipv4_default'"),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefClaimToken: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(ProjectClaimTokenResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefClaimToken: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(CreateProjectClaimTokenResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefClaimToken: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefAdvisorsPerformance: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(V1ProjectAdvisorsResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefAdvisorsSecurity: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'lint_type?': "'sql'",
      }),
    )
    .output(V1ProjectAdvisorsResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefAnalyticsEndpointsLogsAll: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefAnalyticsEndpointsLogs: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'sql?': 'string',
        'lql?': 'string',
        'iso_timestamp_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        ),
        'iso_timestamp_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        ),
      }),
    )
    .output(AnalyticsResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefAnalyticsEndpointsLogs: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'sql?': type('string').describe(
          'Custom SQL query to execute on the logs. See [querying logs](https://supabase.com/docs/guides/monitoring-and-debugging/logs#querying-with-the-logs-explorer) for more details.',
        ),
        'lql?': type('string').describe(
          'Custom LQL query to execute on the logs. See [querying logs](https://supabase.com/docs/guides/monitoring-and-debugging/logs#querying-with-the-logs-explorer) for more details.',
        ),
        'iso_timestamp_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        ),
        'iso_timestamp_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
        ),
      }),
    )
    .output(AnalyticsResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefAnalyticsEndpointsUsageApiCounts: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'interval?': "'15min' | '30min' | '1hr' | '3hr' | '1day' | '3day' | '7day'",
      }),
    )
    .output(V1GetUsageApiCountResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefAnalyticsEndpointsUsageApiRequestsCount: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(V1GetUsageApiRequestsCountResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefAnalyticsEndpointsFunctionsCombinedStats: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        interval: "'15min' | '1hr' | '3hr' | '1day'",
        function_id: 'string',
      }),
    )
    .output(AnalyticsResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefAnalyticsEndpointsMetrics: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefCliLoginRole: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        read_only: 'boolean',
      }),
    )
    .output(CreateRoleResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefCliLoginRole: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(DeleteRolesResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseMigrations: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(V1ListMigrationsResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefDatabaseMigrations: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        query: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'name?': 'string',
        'rollback?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseMigrations: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        query: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'name?': 'string',
        'rollback?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefDatabaseMigrations: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        gte: type('string').and(/^\d+$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseMigrationsVersion: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        version: type('string').and(/^\d+$/),
      }),
    )
    .output(V1GetMigrationResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefDatabaseMigrationsVersion: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        version: type('string').and(/^\d+$/),
        'name?': 'string',
        'rollback?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseQuery: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        query: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'parameters?': 'unknown[]',
        'read_only?': 'boolean',
        'disable_statement_timeout?': type('boolean').describe(
          'Disable statement timeout for the query. Role-based or global timeout \n        still apply https://supabase.com/docs/guides/database/postgres/timeouts',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseQueryReadOnly: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        query: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'parameters?': 'unknown[]',
        'disable_statement_timeout?': type('boolean').describe(
          'Disable statement timeout for the query. Role-based or global timeout \n        still apply https://supabase.com/docs/guides/database/postgres/timeouts',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseWebhooksEnable: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseContext: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(GetProjectDbMetadataResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefDatabasePassword: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        password: type('string').narrow(
          (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
        ),
      }),
    )
    .output(V1UpdatePasswordResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseJit: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(JitAccessResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefDatabaseJit: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        user_id: type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        roles: type(
          type({
            role: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'expires_at?': 'number',
            'allowed_networks?': type({
              'allowed_cidrs?': type(
                type({
                  cidr: type(
                    /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                  ).and(
                    /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                  ),
                }),
              ).array(),
              'allowed_cidrs_v6?': type(
                type({
                  cidr: type(
                    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                  ).and(
                    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                  ),
                }),
              ).array(),
            }),
            'branches_only?': 'boolean',
          }),
        ).array(),
      }),
    )
    .output(JitAccessResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseJit: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        role: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        rhost: type(
          type('string.ip.v4').and(
            /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
          ),
        ).or(
          type('string.ip.v6').and(
            /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
          ),
        ),
      }),
    )
    .output(JitAuthorizeAccessResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseJitList: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(JitListAccessResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseJitInvite: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        email: type('string.email')
          .and(
            /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        roles: type(
          type({
            role: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            'expires_at?': 'number',
            'allowed_networks?': type({
              'allowed_cidrs?': type(
                type({
                  cidr: type(
                    /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                  ).and(
                    /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                  ),
                }),
              ).array(),
              'allowed_cidrs_v6?': type(
                type({
                  cidr: type(
                    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                  ).and(
                    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                  ),
                }),
              ).array(),
            }),
            'branches_only?': 'boolean',
          }),
        ).array(),
      }),
    )
    .output(InviteExternalUserJitResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseJitInviteAccept: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        email: type('string.email')
          .and(
            /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        token: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(JitAccessResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefDatabaseJitInviteInviteId: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        invite_id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefDatabaseJitUserId: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        user_id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseOpenapi: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'schema?': 'string',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefFunctions: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(type(FunctionResponseOutputSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefFunctions: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        body: BulkUpdateFunctionBodySchema,
      }),
    )
    .output(BulkUpdateFunctionResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefFunctions: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'slug?': type('string').and(/^[A-Za-z0-9_-]+$/),
        'name?': 'string',
        'verify_jwt?': 'string',
        'import_map?': 'string',
        'entrypoint_path?': 'string',
        'import_map_path?': 'string',
        'ezbr_sha256?': 'string',
        body: 'string',
      }),
    )
    .output(FunctionResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefFunctions: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefFunctionsDeploy: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'slug?': type('string').and(/^[A-Za-z][A-Za-z0-9_-]*$/),
        'bundleOnly?': 'string',
      }),
    )
    .output(DeployFunctionResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefFunctionsFunctionSlug: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        function_slug: type('string').and(/^[A-Za-z0-9_-]+$/),
      }),
    )
    .output(FunctionSlugResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefFunctionsFunctionSlug: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        function_slug: type('string').and(/^[A-Za-z0-9_-]+$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefFunctionsFunctionSlug: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        function_slug: type('string').and(/^[A-Za-z0-9_-]+$/),
        'slug?': type('string').and(/^[A-Za-z0-9_-]+$/),
        'name?': 'string',
        'verify_jwt?': 'string',
        'import_map?': 'string',
        'entrypoint_path?': 'string',
        'import_map_path?': 'string',
        'ezbr_sha256?': 'string',
        'body?': 'string',
      }),
    )
    .output(FunctionSlugResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefFunctionsFunctionSlugBody: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        function_slug: type('string').and(/^[A-Za-z0-9_-]+$/),
      }),
    )
    .output(StreamableFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefStorageBuckets: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(type(V1StorageBucketResponseOutputSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigDisk: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(DiskResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefConfigDisk: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        attributes: type(
          type({
            iops: 'number.integer > 0 & number.integer <= 9007199254740991',
            size_gb: 'number.integer > 0 & number.integer <= 9007199254740991',
            'throughput_mibps?': 'number.integer > 0 & number.integer <= 9007199254740991',
            type: "'gp3'",
          }),
        ).or(
          type({
            iops: 'number.integer > 0 & number.integer <= 9007199254740991',
            size_gb: 'number.integer > 0 & number.integer <= 9007199254740991',
            type: "'io2'",
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigDiskUtil: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(DiskUtilMetricsResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigDiskAutoscale: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(DiskAutoscaleConfigOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigStorage: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(StorageConfigResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefConfigStorage: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'fileSizeLimit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 536870912000n || ctx.mustBe('at most 536870912000')),
        'features?': type({
          'imageTransformation?': type({ enabled: 'boolean' }),
          's3Protocol?': type({ enabled: 'boolean' }),
          'purgeCache?': type({ enabled: 'boolean' }),
          'icebergCatalog?': type({
            enabled: 'boolean',
            maxNamespaces: 'number.integer >= 0 & number.integer <= 9007199254740991',
            maxTables: 'number.integer >= 0 & number.integer <= 9007199254740991',
            maxCatalogs: 'number.integer >= 0 & number.integer <= 9007199254740991',
          }),
          'vectorBuckets?': type({
            enabled: 'boolean',
            maxBuckets: 'number.integer >= 0 & number.integer <= 9007199254740991',
            maxIndexes: 'number.integer >= 0 & number.integer <= 9007199254740991',
          }),
        }),
        'external?': type({ upstreamTarget: "'main' | 'canary'" }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigDatabasePgbouncer: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(V1PgbouncerConfigResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigDatabasePooler: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(type(SupavisorConfigResponseOutputSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefConfigDatabasePooler: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'default_pool_size?': 'number.integer >= 0 & number.integer <= 3000 | null',
        'pool_mode?': type("'transaction' | 'session'").describe(
          'Dedicated pooler mode for the project',
        ),
      }),
    )
    .output(UpdateSupavisorConfigResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigDatabasePostgres: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(PostgresConfigResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefConfigDatabasePostgres: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'effective_cache_size?': 'string',
        'logical_decoding_work_mem?': 'string',
        'pg_stat_statements.max?': 'number.integer >= 100 & number.integer <= 45000',
        'pg_net.batch_size?': 'number.integer >= 0 & number.integer <= 32767',
        'autovacuum_max_workers?': 'number.integer >= 1 & number.integer <= 262143',
        'autovacuum_work_mem?': 'string',
        'cron.log_statement?': 'boolean',
        'log_autovacuum_min_duration?': type('string')
          .and(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
          .describe('Default unit: ms'),
        'log_checkpoints?': 'boolean',
        'log_connections?': 'boolean',
        'log_disconnections?': 'boolean',
        'log_duration?': 'boolean',
        'log_lock_waits?': 'boolean',
        'log_recovery_conflict_waits?': 'boolean',
        'log_replication_commands?': 'boolean',
        'log_startup_progress_interval?': type('string')
          .and(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
          .describe('Default unit: ms'),
        'log_temp_files?': 'string',
        'maintenance_work_mem?': 'string',
        'track_activity_query_size?': 'string',
        'max_connections?': 'number.integer >= 1 & number.integer <= 262143',
        'max_locks_per_transaction?': 'number.integer >= 10 & number.integer <= 2147483640',
        'max_logical_replication_workers?': 'number.integer >= 0 & number.integer <= 262143',
        'max_parallel_maintenance_workers?': 'number.integer >= 0 & number.integer <= 1024',
        'max_parallel_workers?': 'number.integer >= 0 & number.integer <= 1024',
        'max_parallel_workers_per_gather?': 'number.integer >= 0 & number.integer <= 1024',
        'max_replication_slots?':
          'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
        'max_slot_wal_keep_size?': 'string',
        'max_standby_archive_delay?': 'string',
        'max_standby_streaming_delay?': 'string',
        'max_sync_workers_per_subscription?': 'number.integer >= 0 & number.integer <= 262143',
        'max_wal_size?': 'string',
        'max_wal_senders?':
          'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
        'max_worker_processes?': 'number.integer >= 0 & number.integer <= 262143',
        'session_replication_role?': "'origin' | 'replica' | 'local'",
        'shared_buffers?': 'string',
        'statement_timeout?': type('string')
          .and(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
          .describe('Default unit: ms'),
        'track_commit_timestamp?': 'boolean',
        'wal_keep_size?': 'string',
        'wal_sender_timeout?': type('string')
          .and(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
          .describe('Default unit: ms'),
        'work_mem?': 'string',
        'checkpoint_timeout?': type('string')
          .and(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
          .describe('Default unit: s'),
        'hot_standby_feedback?': 'boolean',
        'restart_database?': 'boolean',
      }),
    )
    .output(PostgresConfigResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefConfigDatabasePostgres: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'effective_cache_size?': 'string',
        'logical_decoding_work_mem?': 'string',
        'pg_stat_statements.max?': 'number.integer >= 100 & number.integer <= 45000',
        'pg_net.batch_size?': 'number.integer >= 0 & number.integer <= 32767',
        'autovacuum_max_workers?': 'number.integer >= 1 & number.integer <= 262143',
        'autovacuum_work_mem?': 'string',
        'cron.log_statement?': 'boolean',
        'log_autovacuum_min_duration?': type('string')
          .and(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
          .describe('Default unit: ms'),
        'log_checkpoints?': 'boolean',
        'log_connections?': 'boolean',
        'log_disconnections?': 'boolean',
        'log_duration?': 'boolean',
        'log_lock_waits?': 'boolean',
        'log_recovery_conflict_waits?': 'boolean',
        'log_replication_commands?': 'boolean',
        'log_startup_progress_interval?': type('string')
          .and(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
          .describe('Default unit: ms'),
        'log_temp_files?': 'string',
        'maintenance_work_mem?': 'string',
        'track_activity_query_size?': 'string',
        'max_connections?': 'number.integer >= 1 & number.integer <= 262143',
        'max_locks_per_transaction?': 'number.integer >= 10 & number.integer <= 2147483640',
        'max_logical_replication_workers?': 'number.integer >= 0 & number.integer <= 262143',
        'max_parallel_maintenance_workers?': 'number.integer >= 0 & number.integer <= 1024',
        'max_parallel_workers?': 'number.integer >= 0 & number.integer <= 1024',
        'max_parallel_workers_per_gather?': 'number.integer >= 0 & number.integer <= 1024',
        'max_replication_slots?':
          'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
        'max_slot_wal_keep_size?': 'string',
        'max_standby_archive_delay?': 'string',
        'max_standby_streaming_delay?': 'string',
        'max_sync_workers_per_subscription?': 'number.integer >= 0 & number.integer <= 262143',
        'max_wal_size?': 'string',
        'max_wal_senders?':
          'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
        'max_worker_processes?': 'number.integer >= 0 & number.integer <= 262143',
        'session_replication_role?': "'origin' | 'replica' | 'local'",
        'shared_buffers?': 'string',
        'statement_timeout?': type('string')
          .and(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
          .describe('Default unit: ms'),
        'track_commit_timestamp?': 'boolean',
        'wal_keep_size?': 'string',
        'wal_sender_timeout?': type('string')
          .and(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
          .describe('Default unit: ms'),
        'work_mem?': 'string',
        'checkpoint_timeout?': type('string')
          .and(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
          .describe('Default unit: s'),
        'hot_standby_feedback?': 'boolean',
        'restart_database?': 'boolean',
      }),
    )
    .output(PostgresConfigResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigRealtime: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(RealtimeConfigResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefConfigRealtime: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'private_only?': type('boolean').describe('Whether to only allow private channels'),
        'connection_pool?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Sets connection pool size for Realtime Authorization',
        ),
        'postgres_changes_pool?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Sets connection pool size used to create Postgres Changes subscriptions',
        ),
        'max_concurrent_users?': type('number.integer >= 1 & number.integer <= 300000').describe(
          'Sets maximum number of concurrent users rate limit',
        ),
        'max_events_per_second?': type('number.integer >= 1 & number.integer <= 50000').describe(
          'Sets maximum number of events per second rate per channel limit',
        ),
        'max_bytes_per_second?': type('number.integer >= 1 & number.integer <= 10000000').describe(
          'Sets maximum number of bytes per second rate per channel limit',
        ),
        'max_channels_per_client?': type('number.integer >= 1 & number.integer <= 10000').describe(
          'Sets maximum number of channels per client rate limit',
        ),
        'max_joins_per_second?': type('number.integer >= 1 & number.integer <= 5000').describe(
          'Sets maximum number of joins per second rate limit',
        ),
        'max_presence_events_per_second?': type(
          'number.integer >= 1 & number.integer <= 5000',
        ).describe('Sets maximum number of presence events per second rate limit'),
        'max_payload_size_in_kb?': type('number.integer >= 1 & number.integer <= 10000').describe(
          'Sets maximum number of payload size in KB rate limit',
        ),
        'suspend?': type('boolean').describe(
          'Disables the Realtime service for this project when true. Set to false to re-enable it.',
        ),
        'presence_enabled?': type('boolean').describe('Whether to enable presence'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefConfigRealtimeShutdown: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigAuthSsoProviders: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(ListProvidersResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefConfigAuthSsoProviders: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        type: type("'saml'").describe('What type of provider will be created'),
        'metadata_xml?': 'string',
        'metadata_url?': 'string',
        'domains?': 'string[]',
        'attribute_mapping?': type({
          keys: type({
            '[string]': type({
              'name?': 'string',
              'names?': 'string[]',
              'array?': 'boolean',
              'default?': type(type(type(type({})).or('number')).or('string')).or('boolean'),
            }),
          }),
        }),
        'name_id_format?':
          "'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified' | 'urn:oasis:names:tc:SAML:2.0:nameid-format:transient' | 'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress' | 'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent'",
        'dedicated_scope?': type('boolean').describe(
          "When `true`, the provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in the project. The same signing key is still used. This cannot be changed once the provider is created.",
        ),
      }),
    )
    .output(CreateProviderResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefConfigAuthSsoProvidersProviderId: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        provider_id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      }),
    )
    .output(GetProviderResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ProjectsRefConfigAuthSsoProvidersProviderId: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        provider_id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        'metadata_xml?': 'string',
        'metadata_url?': 'string',
        'domains?': 'string[]',
        'attribute_mapping?': type({
          keys: type({
            '[string]': type({
              'name?': 'string',
              'names?': 'string[]',
              'array?': 'boolean',
              'default?': type(type(type(type({})).or('number')).or('string')).or('boolean'),
            }),
          }),
        }),
        'name_id_format?':
          "'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified' | 'urn:oasis:names:tc:SAML:2.0:nameid-format:transient' | 'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress' | 'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent'",
      }),
    )
    .output(UpdateProviderResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsRefConfigAuthSsoProvidersProviderId: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        provider_id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      }),
    )
    .output(DeleteProviderResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseBackups: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(V1BackupsResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseBackupsRestorePitr: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        recovery_time_target_unix: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow(
            (data, ctx) => data <= 9007199254740991n || ctx.mustBe('at most 9007199254740991'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseBackupsRestorePoint: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
      }),
    )
    .output(V1RestorePointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseBackupsRestorePoint: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
      }),
    )
    .output(V1RestorePointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseBackupsRestore: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        id: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsRefDatabaseBackupsSchedule: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
      }),
    )
    .output(V1BackupScheduleResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsRefDatabaseBackupsSchedule: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        schedule_for: type('string')
          .and(/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?$/)
          .describe('Time of day to schedule daily backups, in UTC. Format: HH:MM:SS.'),
      }),
    )
    .output(V1BackupScheduleResponseOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsRefDatabaseBackupsUndo: t.procedure
    .input(
      type({
        ref: type('string')
          .and(/^[a-z]+$/)
          .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters')),
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsSlugEntitlements: t.procedure
    .input(type({ slug: type('string').and(/^[\w-]+$/) }))
    .output(V1ListEntitlementsResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsSlugMembers: t.procedure
    .input(type({ slug: type('string').and(/^[\w-]+$/) }))
    .output(type(V1OrganizationMemberResponseOutputSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsSlug: t.procedure
    .input(type({ slug: type('string').and(/^[\w-]+$/) }))
    .output(V1OrganizationSlugResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsSlugProjectClaimToken: t.procedure
    .input(type({ slug: type('string').and(/^[\w-]+$/), token: 'string' }))
    .output(OrganizationProjectClaimResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrganizationsSlugProjectClaimToken: t.procedure
    .input(type({ slug: type('string').and(/^[\w-]+$/), token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrganizationsSlugProjects: t.procedure
    .input(
      type({
        slug: type('string').and(/^[\w-]+$/),
        'offset?': 'number.integer >= 0 & number.integer <= 9007199254740991',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'search?': 'string',
        'sort?': "'name_asc' | 'name_desc' | 'created_asc' | 'created_desc'",
        'statuses?': 'string',
      }),
    )
    .output(OrganizationProjectsResponseOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
