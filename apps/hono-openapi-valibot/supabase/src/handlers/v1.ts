import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BranchDetailResponseOutputSchema,
  UpdateBranchBodySchema,
  BranchResponseOutputSchema,
  PlanGateErrorBodySchema,
  BranchDeleteResponseOutputSchema,
  BranchActionBodySchema,
  BranchUpdateResponseOutputSchema,
  BranchRestoreResponseOutputSchema,
  V1ProjectWithDatabaseResponseOutputSchema,
  V1CreateProjectBodySchema,
  V1ProjectResponseOutputSchema,
  RegionsInfoV1OutputSchema,
  OrganizationResponseV1OutputSchema,
  CreateOrganizationV1Schema,
  OAuthTokenBodySchema,
  OAuthTokenResponseOutputSchema,
  OAuthRevokeTokenBodySchema,
  SnippetListOutputSchema,
  SnippetResponseOutputSchema,
  V1ProfileResponseOutputSchema,
  ListActionRunResponseOutputSchema,
  ActionRunResponseOutputSchema,
  UpdateRunStatusBodySchema,
  UpdateRunStatusResponseOutputSchema,
  ApiKeyResponseOutputSchema,
  LegacyApiKeysResponseOutputSchema,
  CreateApiKeyBodySchema,
  UpdateApiKeyBodySchema,
  CreateBranchBodySchema,
  UpdateCustomHostnameResponseOutputSchema,
  UpdateCustomHostnameBodySchema,
  JitAccessRequestRequestSchema,
  NetworkBanResponseOutputSchema,
  NetworkBanResponseEnrichedOutputSchema,
  RemoveNetworkBanRequestSchema,
  NetworkRestrictionsResponseOutputSchema,
  NetworkRestrictionsRequestSchema,
  NetworkRestrictionsPatchRequestSchema,
  NetworkRestrictionsV2ResponseOutputSchema,
  NetworkRestrictionsReviewRequestSchema,
  PgsodiumConfigResponseOutputSchema,
  UpdatePgsodiumConfigBodySchema,
  PostgrestConfigWithJWTSecretResponseOutputSchema,
  V1UpdatePostgrestConfigBodySchema,
  V1PostgrestConfigResponseOutputSchema,
  V1ProjectRefResponseOutputSchema,
  V1UpdateProjectBodySchema,
  SecretResponseOutputSchema,
  CreateSecretBodySchema,
  DeleteSecretsBodySchema,
  SslEnforcementResponseOutputSchema,
  SslEnforcementRequestSchema,
  TypescriptResponseOutputSchema,
  VanitySubdomainConfigResponseOutputSchema,
  VanitySubdomainBodySchema,
  SubdomainAvailabilityResponseOutputSchema,
  ActivateVanitySubdomainResponseOutputSchema,
  UpgradeDatabaseBodySchema,
  ProjectUpgradeInitiateResponseOutputSchema,
  ProjectUpgradeEligibilityResponseOutputSchema,
  DatabaseUpgradeStatusResponseOutputSchema,
  ReadOnlyStatusResponseOutputSchema,
  SetUpReadReplicaBodySchema,
  RemoveReadReplicaBodySchema,
  V1ServiceHealthResponseOutputSchema,
  SigningKeyResponseOutputSchema,
  CreateSigningKeyBodySchema,
  SigningKeysResponseOutputSchema,
  UpdateSigningKeyBodySchema,
  AuthConfigResponseOutputSchema,
  UpdateAuthConfigBodySchema,
  CreateThirdPartyAuthBodySchema,
  ThirdPartyAuthOutputSchema,
  GetProjectAvailableRestoreVersionsResponseOutputSchema,
  ListProjectAddonsResponseOutputSchema,
  ApplyProjectAddonBodySchema,
  ProjectClaimTokenResponseOutputSchema,
  CreateProjectClaimTokenResponseOutputSchema,
  V1ProjectAdvisorsResponseOutputSchema,
  AnalyticsResponseOutputSchema,
  V1PostProjectLogsBodySchema,
  V1GetUsageApiCountResponseOutputSchema,
  V1GetUsageApiRequestsCountResponseOutputSchema,
  CreateRoleBodySchema,
  CreateRoleResponseOutputSchema,
  DeleteRolesResponseOutputSchema,
  V1ListMigrationsResponseOutputSchema,
  V1CreateMigrationBodySchema,
  V1UpsertMigrationBodySchema,
  V1GetMigrationResponseOutputSchema,
  V1PatchMigrationBodySchema,
  V1RunQueryBodySchema,
  V1ReadOnlyQueryBodySchema,
  GetProjectDbMetadataResponseOutputSchema,
  V1UpdatePasswordBodySchema,
  V1UpdatePasswordResponseOutputSchema,
  JitAccessResponseOutputSchema,
  AuthorizeJitAccessBodySchema,
  JitAuthorizeAccessResponseOutputSchema,
  JitListAccessResponseOutputSchema,
  UpdateJitAccessBodySchema,
  InviteExternalUserJitAccessBodySchema,
  InviteExternalUserJitResponseOutputSchema,
  AcceptInviteExternalUserJitAccessBodySchema,
  FunctionResponseOutputSchema,
  V1CreateFunctionBodySchema,
  BulkUpdateFunctionBodySchema,
  BulkUpdateFunctionResponseOutputSchema,
  DeployFunctionResponseOutputSchema,
  FunctionSlugResponseOutputSchema,
  StreamableFileSchema,
  V1UpdateFunctionBodyJsonSchema,
  V1StorageBucketResponseOutputSchema,
  DiskResponseOutputSchema,
  DiskRequestBodySchema,
  DiskUtilMetricsResponseOutputSchema,
  DiskAutoscaleConfigOutputSchema,
  StorageConfigResponseOutputSchema,
  UpdateStorageConfigBodySchema,
  V1PgbouncerConfigResponseOutputSchema,
  SupavisorConfigResponseOutputSchema,
  UpdateSupavisorConfigBodySchema,
  UpdateSupavisorConfigResponseOutputSchema,
  PostgresConfigResponseOutputSchema,
  UpdatePostgresConfigBodySchema,
  RealtimeConfigResponseOutputSchema,
  UpdateRealtimeConfigBodySchema,
  CreateProviderBodySchema,
  CreateProviderResponseOutputSchema,
  ListProvidersResponseOutputSchema,
  GetProviderResponseOutputSchema,
  UpdateProviderBodySchema,
  UpdateProviderResponseOutputSchema,
  DeleteProviderResponseOutputSchema,
  V1BackupsResponseOutputSchema,
  V1RestorePitrBodySchema,
  V1RestorePointPostBodySchema,
  V1RestorePointResponseSchema,
  V1RestoreBackupBodySchema,
  V1BackupScheduleResponseOutputSchema,
  V1UpdateBackupScheduleBodySchema,
  V1UndoBodySchema,
  V1ListEntitlementsResponseOutputSchema,
  V1OrganizationMemberResponseOutputSchema,
  V1OrganizationSlugResponseOutputSchema,
  OrganizationProjectClaimResponseOutputSchema,
  OrganizationProjectsResponseOutputSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/branches/:branch_id_or_ref',
    describeRoute({
      description: 'Fetches configurations of the specified database branch',
      operationId: 'v1-get-a-branch-config',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(BranchDetailResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to retrieve database branch' },
      },
      security: [{ bearer: [] }],
      summary: 'Get database branch config',
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        branch_id_or_ref: v.pipe(
          v.union([
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
              v.description('Project ref'),
              v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.metadata({ deprecated: true }),
            ),
          ]),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/branches/:branch_id_or_ref',
    describeRoute({
      description:
        'Deletes the specified database branch. By default, deletes immediately. Use force=false to schedule deletion with 1-hour grace period (only when soft deletion is enabled).',
      operationId: 'v1-delete-a-branch',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(BranchDeleteResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to delete database branch' },
      },
      security: [{ bearer: [] }],
      summary: 'Delete a database branch',
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        branch_id_or_ref: v.pipe(
          v.union([
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
              v.description('Project ref'),
              v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.metadata({ deprecated: true }),
            ),
          ]),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(v.object({ force: v.pipe(v.string(), v.metadata({ examples: [false] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/branches/:branch_id_or_ref',
    describeRoute({
      description: 'Updates the configuration of the specified database branch',
      operationId: 'v1-update-a-branch-config',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(BranchResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '402': {
          description: 'Persistent branches are not available on the organization plan',
          content: { 'application/json': { schema: resolver(PlanGateErrorBodySchema) } },
        },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to update database branch' },
      },
      security: [{ bearer: [] }],
      summary: 'Update database branch config',
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        branch_id_or_ref: v.pipe(
          v.union([
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
              v.description('Project ref'),
              v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.metadata({ deprecated: true }),
            ),
          ]),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', UpdateBranchBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/branches/:branch_id_or_ref/push',
    describeRoute({
      description: 'Pushes the specified database branch',
      operationId: 'v1-push-a-branch',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(BranchUpdateResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to push database branch' },
      },
      security: [{ bearer: [] }],
      summary: 'Pushes a database branch',
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        branch_id_or_ref: v.pipe(
          v.union([
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
              v.description('Project ref'),
              v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.metadata({ deprecated: true }),
            ),
          ]),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', BranchActionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/branches/:branch_id_or_ref/merge',
    describeRoute({
      description: 'Merges the specified database branch',
      operationId: 'v1-merge-a-branch',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(BranchUpdateResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to merge database branch' },
      },
      security: [{ bearer: [] }],
      summary: 'Merges a database branch',
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        branch_id_or_ref: v.pipe(
          v.union([
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
              v.description('Project ref'),
              v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.metadata({ deprecated: true }),
            ),
          ]),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', BranchActionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/branches/:branch_id_or_ref/reset',
    describeRoute({
      description: 'Resets the specified database branch',
      operationId: 'v1-reset-a-branch',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(BranchUpdateResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to reset database branch' },
      },
      security: [{ bearer: [] }],
      summary: 'Resets a database branch',
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        branch_id_or_ref: v.pipe(
          v.union([
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
              v.description('Project ref'),
              v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.metadata({ deprecated: true }),
            ),
          ]),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', BranchActionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/branches/:branch_id_or_ref/restore',
    describeRoute({
      description: 'Cancels scheduled deletion and restores the branch to active state',
      operationId: 'v1-restore-a-branch',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(BranchRestoreResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to restore database branch' },
      },
      security: [{ bearer: [] }],
      summary: 'Restore a scheduled branch deletion',
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        branch_id_or_ref: v.pipe(
          v.union([
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
              v.description('Project ref'),
              v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.metadata({ deprecated: true }),
            ),
          ]),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/branches/:branch_id_or_ref/diff',
    describeRoute({
      description:
        'Diffs the specified database branch\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-diff-a-branch',
      responses: {
        '200': { content: { 'text/plain': { schema: resolver(v.string()) } }, description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to diff database branch' },
      },
      security: [{ bearer: [] }],
      summary: 'Diffs a database branch',
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        branch_id_or_ref: v.pipe(
          v.union([
            v.pipe(
              v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
              v.description('Project ref'),
              v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
            ),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.metadata({ deprecated: true }),
            ),
          ]),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          included_schemas: v.pipe(v.string(), v.metadata({ examples: ['public,auth'] })),
          pgdelta: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects',
    describeRoute({
      description: "Returns a list of all projects you've previously created.",
      operationId: 'v1-list-all-projects',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(v.array(V1ProjectWithDatabaseResponseOutputSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'List all projects',
      tags: ['Projects'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects',
    describeRoute({
      operationId: 'v1-create-a-project',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(V1ProjectResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '402': {
          description:
            'The instance size is not available on the organization plan, or the organization has overdue invoices',
          content: { 'application/json': { schema: resolver(PlanGateErrorBodySchema) } },
        },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Create a project',
      tags: ['Projects'],
    }),
    validator('json', V1CreateProjectBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/available-regions',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-get-available-regions',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(RegionsInfoV1OutputSchema) } },
        },
      },
      security: [{ bearer: [] }],
      summary: 'Gets the list of available regions that can be used for a new project',
      tags: ['Projects'],
    }),
    validator(
      'query',
      v.object({
        organization_slug: v.pipe(v.string(), v.metadata({ examples: ['tsrqponmlkjihgfedcba'] })),
        continent: v.optional(
          v.pipe(
            v.picklist(['NA', 'SA', 'EU', 'AF', 'AS', 'OC', 'AN']),
            v.metadata({ examples: ['NA'] }),
          ),
        ),
        desired_instance_size: v.optional(
          v.picklist([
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
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations',
    describeRoute({
      description: 'Returns a list of organizations that you currently belong to.',
      operationId: 'v1-list-all-organizations',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(v.array(OrganizationResponseV1OutputSchema)) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Unexpected error listing organizations' },
      },
      security: [{ bearer: [] }],
      summary: 'List all organizations',
      tags: ['Organizations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations',
    describeRoute({
      operationId: 'v1-create-an-organization',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(OrganizationResponseV1OutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '404': { description: 'User not found' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Unexpected error creating an organization' },
      },
      security: [{ bearer: [] }],
      summary: 'Create an organization',
      tags: ['Organizations'],
    }),
    validator('json', CreateOrganizationV1Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/oauth/authorize',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-authorize-user',
      responses: {
        '204': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      summary: 'Authorize user through oauth',
      tags: ['OAuth'],
    }),
    validator(
      'query',
      v.object({
        client_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['66666666-6666-4666-8666-666666666666'] }),
        ),
        response_type: v.pipe(
          v.picklist(['code', 'token', 'id_token token']),
          v.metadata({ examples: ['code'] }),
        ),
        redirect_uri: v.pipe(
          v.string(),
          v.metadata({ examples: ['https://app.acme.com/auth/callback'] }),
        ),
        scope: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['projects:read projects:write'] })),
        ),
        state: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['st_9f4d3a206b2e4a7e8c91'] })),
        ),
        response_mode: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
        code_challenge: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['Z_P4EKbGwIkA01e3Y5fp4tMCvn_Ae5nUw7qY7XwkTrQ'] }),
          ),
        ),
        code_challenge_method: v.optional(
          v.pipe(v.picklist(['plain', 'sha256', 'S256']), v.metadata({ examples: ['S256'] })),
        ),
        organization_slug: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\w-]+$/)),
            v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
          ),
        ),
        project_ref: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
            v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
          ),
        ),
        target_flow: v.optional(v.string()),
        resource: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({ examples: ['https://mcp.supabase.com/projects'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/oauth/token',
    describeRoute({
      description:
        'Supports `authorization_code`, `refresh_token`, and `urn:ietf:params:oauth:grant-type:jwt-bearer` grant types. The `jwt-bearer` grant type (IDJAG — identity-directed JWT assertion) is in beta and available on Team and Enterprise plans only.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-exchange-oauth-token',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(OAuthTokenResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      summary: "Exchange auth code for user's access and refresh token",
      tags: ['OAuth'],
    }),
    validator('form', OAuthTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/oauth/revoke',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-revoke-token',
      responses: {
        '204': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      summary: "Revoke oauth app authorization and it's corresponding tokens",
      tags: ['OAuth'],
    }),
    validator('json', OAuthRevokeTokenBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/oauth/authorize/project-claim',
    describeRoute({
      description:
        'Initiates the OAuth authorization flow for the specified provider. After successful authentication, the user can claim ownership of the specified project.',
      operationId: 'v1-oauth-authorize-project-claim',
      responses: {
        '204': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Authorize user through oauth and claim a project',
      tags: ['OAuth'],
    }),
    validator(
      'query',
      v.object({
        project_ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        client_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['66666666-6666-4666-8666-666666666666'] }),
        ),
        response_type: v.pipe(
          v.picklist(['code', 'token', 'id_token token']),
          v.metadata({ examples: ['code'] }),
        ),
        redirect_uri: v.pipe(
          v.string(),
          v.metadata({ examples: ['https://app.acme.com/auth/callback'] }),
        ),
        state: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['st_9f4d3a206b2e4a7e8c91'] })),
        ),
        response_mode: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
        code_challenge: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['Z_P4EKbGwIkA01e3Y5fp4tMCvn_Ae5nUw7qY7XwkTrQ'] }),
          ),
        ),
        code_challenge_method: v.optional(
          v.pipe(v.picklist(['plain', 'sha256', 'S256']), v.metadata({ examples: ['S256'] })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/snippets',
    describeRoute({
      operationId: 'v1-list-all-snippets',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(SnippetListOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to list user's SQL snippets" },
      },
      security: [{ bearer: [] }],
      summary: 'Lists SQL snippets for the logged in user',
      tags: ['Database'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          project_ref: v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
            v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
          ),
          cursor: v.string(),
          limit: v.string(),
          sort_by: v.picklist(['name', 'inserted_at']),
          sort_order: v.picklist(['asc', 'desc']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/snippets/:id',
    describeRoute({
      operationId: 'v1-get-a-snippet',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(SnippetResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to retrieve SQL snippet' },
      },
      security: [{ bearer: [] }],
      summary: 'Gets a specific SQL snippet',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['44444444-4444-4444-8444-444444444444'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/profile',
    describeRoute({
      operationId: 'v1-get-profile',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(V1ProfileResponseOutputSchema) } },
        },
      },
      security: [{ bearer: [] }],
      summary: "Gets the user's profile",
      tags: ['Profile'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/actions',
    describeRoute({
      description: 'Returns a paginated list of action runs of the specified project.',
      operationId: 'v1-list-action-runs',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ListActionRunResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to list action runs' },
      },
      security: [{ bearer: [] }],
      summary: 'List all action runs',
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(0),
            ),
            v.metadata({ examples: [0] }),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 10 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(10),
            ),
            v.metadata({ examples: [20] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/v1/projects/:ref/actions',
    describeRoute({
      description: 'Returns the total number of action runs of the specified project.',
      operationId: 'v1-count-action-runs',
      responses: {
        '200': {
          headers: {
            'X-Total-Count': {
              schema: { type: 'integer', format: 'int64', minimum: 0 },
              description: 'total count value',
            },
          },
          description: '',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to count action runs' },
      },
      security: [{ bearer: [] }],
      summary: 'Count the number of action runs',
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/actions/:run_id',
    describeRoute({
      description: 'Returns the current status of the specified action run.',
      operationId: 'v1-get-action-run',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ActionRunResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to get action run status' },
      },
      security: [{ bearer: [] }],
      summary: 'Get the status of an action run',
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        run_id: v.pipe(v.string(), v.metadata({ examples: ['run_01hq3q9m7y5q7e4a7x2c8m1p4n'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/actions/:run_id/status',
    describeRoute({
      description: 'Updates the status of an ongoing action run.',
      operationId: 'v1-update-action-run-status',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(UpdateRunStatusResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to update action run status' },
      },
      security: [{ bearer: [] }],
      summary: 'Update the status of an action run',
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        run_id: v.pipe(v.string(), v.metadata({ examples: ['run_01hq3q9m7y5q7e4a7x2c8m1p4n'] })),
      }),
    ),
    validator('json', UpdateRunStatusBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/actions/:run_id/logs',
    describeRoute({
      description: 'Returns the logs from the specified action run.',
      operationId: 'v1-get-action-run-logs',
      responses: {
        '200': { content: { 'text/plain': { schema: resolver(v.string()) } }, description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to get action run logs' },
      },
      security: [{ bearer: [] }],
      summary: 'Get the logs of an action run',
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        run_id: v.pipe(v.string(), v.metadata({ examples: ['run_01hq3q9m7y5q7e4a7x2c8m1p4n'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/api-keys',
    describeRoute({
      operationId: 'v1-get-project-api-keys',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(v.array(ApiKeyResponseOutputSchema)) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Get project api keys',
      tags: ['Secrets'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(v.object({ reveal: v.pipe(v.string(), v.metadata({ examples: ['true'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/api-keys',
    describeRoute({
      operationId: 'v1-create-project-api-key',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(ApiKeyResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '402': {
          description:
            'Custom JWT templates for secret API keys are not available on the organization plan',
          content: { 'application/json': { schema: resolver(PlanGateErrorBodySchema) } },
        },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Creates a new API key for the project',
      tags: ['Secrets'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(v.object({ reveal: v.pipe(v.string(), v.metadata({ examples: ['true'] })) })),
    ),
    validator('json', CreateApiKeyBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/api-keys/legacy',
    describeRoute({
      operationId: 'v1-get-project-legacy-api-keys',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(LegacyApiKeysResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary:
        'Check whether JWT based legacy (anon, service_role) API keys are enabled. This API endpoint will be removed in the future, check for HTTP 404 Not Found.',
      tags: ['Secrets'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/api-keys/legacy',
    describeRoute({
      operationId: 'v1-update-project-legacy-api-keys',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(LegacyApiKeysResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary:
        'Disable or re-enable JWT based legacy (anon, service_role) API keys. This API endpoint will be removed in the future, check for HTTP 404 Not Found.',
      tags: ['Secrets'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({ enabled: v.pipe(v.string(), v.metadata({ examples: ['true'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/api-keys/:id',
    describeRoute({
      operationId: 'v1-get-project-api-key',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ApiKeyResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '404': { description: 'API key not found for project' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Get API key',
      tags: ['Secrets'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['22222222-2222-4222-8222-222222222222'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(v.object({ reveal: v.pipe(v.string(), v.metadata({ examples: ['true'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/api-keys/:id',
    describeRoute({
      operationId: 'v1-delete-project-api-key',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ApiKeyResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '404': { description: 'API key not found for project' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Deletes an API key for the project',
      tags: ['Secrets'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['22222222-2222-4222-8222-222222222222'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          reveal: v.pipe(v.string(), v.metadata({ examples: [true] })),
          was_compromised: v.pipe(v.string(), v.metadata({ examples: [false] })),
          reason: v.pipe(v.string(), v.metadata({ examples: ['rotating_key'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/api-keys/:id',
    describeRoute({
      operationId: 'v1-update-project-api-key',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ApiKeyResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '402': {
          description:
            'Custom JWT templates for secret API keys are not available on the organization plan',
          content: { 'application/json': { schema: resolver(PlanGateErrorBodySchema) } },
        },
        '403': { description: 'Forbidden action' },
        '404': { description: 'API key not found for project' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Updates an API key for the project',
      tags: ['Secrets'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['22222222-2222-4222-8222-222222222222'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(v.object({ reveal: v.pipe(v.string(), v.metadata({ examples: ['true'] })) })),
    ),
    validator('json', UpdateApiKeyBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/branches',
    describeRoute({
      description: 'Returns all database branches of the specified project.',
      operationId: 'v1-list-all-branches',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(v.array(BranchResponseOutputSchema)) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to retrieve database branches' },
      },
      security: [{ bearer: [] }],
      summary: 'List all database branches',
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/branches',
    describeRoute({
      description: 'Creates a database branch from the specified project.',
      operationId: 'v1-create-a-branch',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(BranchResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '402': {
          description:
            'Branching or persistent branches are not available on the organization plan',
          content: { 'application/json': { schema: resolver(PlanGateErrorBodySchema) } },
        },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to create database branch' },
      },
      security: [{ bearer: [] }],
      summary: 'Create a database branch',
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', CreateBranchBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/branches',
    describeRoute({
      description: 'Disables preview branching for the specified project',
      operationId: 'v1-disable-preview-branching',
      responses: {
        '200': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to disable preview branching' },
      },
      security: [{ bearer: [] }],
      summary: 'Disables preview branching',
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/branches/:name',
    describeRoute({
      description: 'Fetches the specified database branch by its name.',
      operationId: 'v1-get-a-branch',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(BranchResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to fetch database branch' },
      },
      security: [{ bearer: [] }],
      summary: 'Get a database branch',
      tags: ['Environments'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        name: v.pipe(v.string(), v.metadata({ examples: ['preview-login-page'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/custom-hostname',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-get-hostname-config',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(UpdateCustomHostnameResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to retrieve project's custom hostname config" },
      },
      security: [{ bearer: [] }],
      summary: "Gets project's custom hostname config",
      tags: ['Domains'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/custom-hostname',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-Delete hostname config',
      responses: {
        '200': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to delete project custom hostname configuration' },
      },
      security: [{ bearer: [] }],
      summary: "Deletes a project's custom hostname configuration",
      tags: ['Domains'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ remove_addon: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/custom-hostname/initialize',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-update-hostname-config',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(UpdateCustomHostnameResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to update project custom hostname configuration' },
      },
      security: [{ bearer: [] }],
      summary: "Updates project's custom hostname configuration",
      tags: ['Domains'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', UpdateCustomHostnameBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/custom-hostname/reverify',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-verify-dns-config',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(UpdateCustomHostnameResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to verify project custom hostname configuration' },
      },
      security: [{ bearer: [] }],
      summary:
        "Attempts to verify the DNS configuration for project's custom hostname configuration",
      tags: ['Domains'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/custom-hostname/activate',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-activate-custom-hostname',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(UpdateCustomHostnameResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to activate project custom hostname configuration' },
      },
      security: [{ bearer: [] }],
      summary: 'Activates a custom hostname for a project.',
      tags: ['Domains'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/jit-access',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-get-jit-access-config',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    state: v.picklist(['enabled', 'disabled']),
                    appliedSuccessfully: v.optional(v.boolean()),
                  }),
                  v.object({
                    state: v.literal('unavailable'),
                    unavailableReason: v.picklist([
                      'platform_unsupported',
                      'postgres_upgrade_required',
                      'ssl_enforcement_required',
                      'temporarily_unavailable',
                    ]),
                  }),
                ]),
              ),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to retrieve project's temporary access configuration." },
      },
      security: [{ bearer: [] }],
      summary: "Get project's temporary access configuration.",
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/jit-access',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-update-jit-access-config',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.object({
                    state: v.picklist(['enabled', 'disabled']),
                    appliedSuccessfully: v.optional(v.boolean()),
                  }),
                  v.object({
                    state: v.literal('unavailable'),
                    unavailableReason: v.picklist([
                      'platform_unsupported',
                      'postgres_upgrade_required',
                      'ssl_enforcement_required',
                      'temporarily_unavailable',
                    ]),
                  }),
                ]),
              ),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to update project's temporary access configuration." },
      },
      security: [{ bearer: [] }],
      summary: "Update project's temporary access configuration.",
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', JitAccessRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/network-bans/retrieve',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-list-all-network-bans',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(NetworkBanResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to retrieve project's network bans" },
      },
      security: [{ bearer: [] }],
      summary: "Gets project's network bans",
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/network-bans/retrieve/enriched',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-list-all-network-bans-enriched',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(NetworkBanResponseEnrichedOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to retrieve project's enriched network bans" },
      },
      security: [{ bearer: [] }],
      summary:
        "Gets project's network bans with additional information about which databases they affect",
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/network-bans',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-delete-network-bans',
      responses: {
        '200': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to remove network bans.' },
      },
      security: [{ bearer: [] }],
      summary: 'Remove network bans.',
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', RemoveNetworkBanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/network-restrictions',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-get-network-restrictions',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(NetworkRestrictionsResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to retrieve project's network restrictions" },
      },
      security: [{ bearer: [] }],
      summary: "Gets project's network restrictions",
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/network-restrictions',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Alpha** stage.',
      operationId: 'v1-patch-network-restrictions',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(NetworkRestrictionsV2ResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to update project network restrictions' },
      },
      security: [{ bearer: [] }],
      summary: "Updates project's network restrictions by adding or removing CIDRs",
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', NetworkRestrictionsPatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/network-restrictions/apply',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-update-network-restrictions',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(NetworkRestrictionsResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to update project network restrictions' },
      },
      security: [{ bearer: [] }],
      summary: "Updates project's network restrictions",
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', NetworkRestrictionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/network-restrictions/review',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Alpha** stage.',
      operationId: 'v1-review-network-restrictions',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(NetworkRestrictionsResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to resolve the network restrictions review' },
      },
      security: [{ bearer: [] }],
      summary: "Applies or rejects the change in review in a project's network restrictions",
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', NetworkRestrictionsReviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/pgsodium',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-get-pgsodium-config',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(PgsodiumConfigResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to retrieve project's pgsodium config" },
      },
      security: [{ bearer: [] }],
      summary: "Gets project's pgsodium config",
      tags: ['Secrets'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/pgsodium',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-update-pgsodium-config',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(PgsodiumConfigResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to update project's pgsodium config" },
      },
      security: [{ bearer: [] }],
      summary:
        "Updates project's pgsodium config. Updating the root_key can cause all data encrypted with the older key to become inaccessible.",
      tags: ['Secrets'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', UpdatePgsodiumConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/postgrest',
    describeRoute({
      operationId: 'v1-get-postgrest-service-config',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(PostgrestConfigWithJWTSecretResponseOutputSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to retrieve project's postgrest config" },
      },
      security: [{ bearer: [] }],
      summary: "Gets project's postgrest config",
      tags: ['Rest'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/postgrest',
    describeRoute({
      operationId: 'v1-update-postgrest-service-config',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(V1PostgrestConfigResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to update project's postgrest config" },
      },
      security: [{ bearer: [] }],
      summary: "Updates project's postgrest config",
      tags: ['Rest'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', V1UpdatePostgrestConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref',
    describeRoute({
      operationId: 'v1-get-project',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(V1ProjectWithDatabaseResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to retrieve project' },
      },
      security: [{ bearer: [] }],
      summary: 'Gets a specific project that belongs to the authenticated user',
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref',
    describeRoute({
      operationId: 'v1-delete-a-project',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(V1ProjectRefResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Deletes the given project',
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref',
    describeRoute({
      operationId: 'v1-update-a-project',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(V1ProjectRefResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to update project' },
      },
      security: [{ bearer: [] }],
      summary: 'Updates the given project',
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', V1UpdateProjectBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/secrets',
    describeRoute({
      description: "Returns all secrets you've previously added to the specified project.",
      operationId: 'v1-list-all-secrets',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(v.array(SecretResponseOutputSchema)) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to retrieve project's secrets" },
      },
      security: [{ bearer: [] }],
      summary: 'List all secrets',
      tags: ['Secrets'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/secrets',
    describeRoute({
      description: 'Creates multiple secrets and adds them to the specified project.',
      operationId: 'v1-bulk-create-secrets',
      responses: {
        '201': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to create project's secrets" },
      },
      security: [{ bearer: [] }],
      summary: 'Bulk create secrets',
      tags: ['Secrets'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', CreateSecretBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/secrets',
    describeRoute({
      description: 'Deletes all secrets with the given names from the specified project',
      operationId: 'v1-bulk-delete-secrets',
      responses: {
        '200': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to delete secrets with given names' },
      },
      security: [{ bearer: [] }],
      summary: 'Bulk delete secrets',
      tags: ['Secrets'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', DeleteSecretsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/ssl-enforcement',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-get-ssl-enforcement-config',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(SslEnforcementResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to retrieve project's SSL enforcement config" },
      },
      security: [{ bearer: [] }],
      summary: "Get project's SSL enforcement configuration.",
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/ssl-enforcement',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-update-ssl-enforcement-config',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(SslEnforcementResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to update project's SSL enforcement configuration." },
      },
      security: [{ bearer: [] }],
      summary: "Update project's SSL enforcement configuration.",
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', SslEnforcementRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/types/typescript',
    describeRoute({
      description: 'Returns the TypeScript types of your schema for use with supabase-js.',
      operationId: 'v1-generate-typescript-types',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(TypescriptResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to generate TypeScript types' },
      },
      security: [{ bearer: [] }],
      summary: 'Generate TypeScript types',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        included_schemas: v.pipe(
          v.optional(v.string(), 'public'),
          v.metadata({ examples: ['public,auth'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/vanity-subdomain',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-get-vanity-subdomain-config',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(VanitySubdomainConfigResponseOutputSchema) },
          },
        },
        '400': {
          description: 'This feature requires the Pro, Team, or Enterprise organization plan.',
          content: { 'application/json': { schema: resolver(PlanGateErrorBodySchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to get project vanity subdomain configuration' },
      },
      security: [{ bearer: [] }],
      summary: 'Gets current vanity subdomain config',
      tags: ['Domains'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/vanity-subdomain',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-deactivate-vanity-subdomain-config',
      responses: {
        '200': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to delete project vanity subdomain configuration' },
      },
      security: [{ bearer: [] }],
      summary: "Deletes a project's vanity subdomain configuration",
      tags: ['Domains'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/vanity-subdomain/check-availability',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-check-vanity-subdomain-availability',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(SubdomainAvailabilityResponseOutputSchema) },
          },
        },
        '400': {
          description: 'This feature requires the Pro, Team, or Enterprise organization plan.',
          content: { 'application/json': { schema: resolver(PlanGateErrorBodySchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to check project vanity subdomain configuration' },
      },
      security: [{ bearer: [] }],
      summary: 'Checks vanity subdomain availability',
      tags: ['Domains'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', VanitySubdomainBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/vanity-subdomain/activate',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-activate-vanity-subdomain-config',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(ActivateVanitySubdomainResponseOutputSchema) },
          },
        },
        '400': {
          description: 'This feature requires the Pro, Team, or Enterprise organization plan.',
          content: { 'application/json': { schema: resolver(PlanGateErrorBodySchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to activate project vanity subdomain configuration' },
      },
      security: [{ bearer: [] }],
      summary: 'Activates a vanity subdomain for a project.',
      tags: ['Domains'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', VanitySubdomainBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/upgrade',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-upgrade-postgres-version',
      responses: {
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(ProjectUpgradeInitiateResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to initiate project upgrade' },
      },
      security: [{ bearer: [] }],
      summary: "Upgrades the project's Postgres version",
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', UpgradeDatabaseBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/upgrade/eligibility',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-get-postgres-upgrade-eligibility',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(ProjectUpgradeEligibilityResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to determine project upgrade eligibility' },
      },
      security: [{ bearer: [] }],
      summary: "Returns the project's eligibility for upgrades",
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/upgrade/status',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-get-postgres-upgrade-status',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(DatabaseUpgradeStatusResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to retrieve project upgrade status' },
      },
      security: [{ bearer: [] }],
      summary: "Gets the latest status of the project's upgrade",
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          tracking_id: v.pipe(
            v.string(),
            v.metadata({ examples: ['9f4d3a20-6b2e-4a7e-8c91-1d5f3e7a2b4c'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/readonly',
    describeRoute({
      operationId: 'v1-get-readonly-mode-status',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ReadOnlyStatusResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to get project readonly mode status' },
      },
      security: [{ bearer: [] }],
      summary: "Returns project's readonly mode status",
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/readonly/temporary-disable',
    describeRoute({
      operationId: 'v1-disable-readonly-mode-temporarily',
      responses: {
        '201': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to disable project's readonly mode" },
      },
      security: [{ bearer: [] }],
      summary: "Disables project's readonly mode for the next 15 minutes",
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/read-replicas/setup',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-setup-a-read-replica',
      responses: {
        '204': { description: '' },
        '401': { description: 'Unauthorized' },
        '402': {
          description: 'This feature requires the Pro, Team, or Enterprise organization plan.',
          content: { 'application/json': { schema: resolver(PlanGateErrorBodySchema) } },
        },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to set up read replica' },
      },
      security: [{ bearer: [] }],
      summary: 'Set up a read replica',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', SetUpReadReplicaBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/read-replicas/remove',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-remove-a-read-replica',
      responses: {
        '204': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to remove read replica' },
      },
      security: [{ bearer: [] }],
      summary: 'Remove a read replica',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', RemoveReadReplicaBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/health',
    describeRoute({
      operationId: 'v1-get-services-health',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(v.array(V1ServiceHealthResponseOutputSchema)) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to retrieve project's service health status" },
      },
      security: [{ bearer: [] }],
      summary: "Gets project's service health status",
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        services: v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.description(
                'Comma-separated list of enums:\n\n- `auth`\n- `db`\n- `db_postgres_user`\n- `pooler`\n- `realtime`\n- `rest`\n- `storage`\n- `pg_bouncer`',
              ),
              v.metadata({ examples: [['auth,db', 'auth']] }),
            ),
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.picklist([
                    'auth',
                    'db',
                    'db_postgres_user',
                    'pooler',
                    'realtime',
                    'rest',
                    'storage',
                    'pg_bouncer',
                  ]),
                ),
              ),
              v.description('Array of enums.'),
              v.metadata({ examples: [['{field}=auth&{field}=db', '{field}=auth']] }),
            ),
          ]),
          v.metadata({ examples: [['auth,db', 'auth']] }),
        ),
        timeout_ms: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(10000),
            ),
            v.metadata({ examples: [2000] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/signing-keys/legacy',
    describeRoute({
      operationId: 'v1-get-legacy-signing-key',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(SigningKeyResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary:
        'Get the signing key information for the JWT secret imported as signing key for this project. This endpoint will be removed in the future, check for HTTP 404 Not Found.',
      tags: ['Auth'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/auth/signing-keys/legacy',
    describeRoute({
      operationId: 'v1-create-legacy-signing-key',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(SigningKeyResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary:
        "Set up the project's existing JWT secret as an in_use JWT signing key. This endpoint will be removed in the future always check for HTTP 404 Not Found.",
      tags: ['Auth'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/signing-keys',
    describeRoute({
      operationId: 'v1-get-project-signing-keys',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(SigningKeysResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'List all signing keys for the project',
      tags: ['Auth'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/auth/signing-keys',
    describeRoute({
      operationId: 'v1-create-project-signing-key',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(SigningKeyResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Create a new signing key for the project in standby status',
      tags: ['Auth'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', CreateSigningKeyBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/signing-keys/:id',
    describeRoute({
      operationId: 'v1-get-project-signing-key',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(SigningKeyResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Get information about a signing key',
      tags: ['Auth'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['33333333-3333-4333-8333-333333333333'] }),
        ),
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/config/auth/signing-keys/:id',
    describeRoute({
      operationId: 'v1-remove-project-signing-key',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(SigningKeyResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary:
        'Remove a signing key from a project. Only possible if the key has been in revoked status for a while.',
      tags: ['Auth'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['33333333-3333-4333-8333-333333333333'] }),
        ),
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/auth/signing-keys/:id',
    describeRoute({
      operationId: 'v1-update-project-signing-key',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(SigningKeyResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Update a signing key, mainly its status',
      tags: ['Auth'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['33333333-3333-4333-8333-333333333333'] }),
        ),
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', UpdateSigningKeyBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth',
    describeRoute({
      operationId: 'v1-get-auth-service-config',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(AuthConfigResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to retrieve project's auth config" },
      },
      security: [{ bearer: [] }],
      summary: "Gets project's auth config",
      tags: ['Auth'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/auth',
    describeRoute({
      operationId: 'v1-update-auth-service-config',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(AuthConfigResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '402': {
          description: 'An auth setting in the request is not available on the organization plan',
          content: { 'application/json': { schema: resolver(PlanGateErrorBodySchema) } },
        },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to update project's auth config" },
      },
      security: [{ bearer: [] }],
      summary: "Updates a project's auth config",
      tags: ['Auth'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', UpdateAuthConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/third-party-auth',
    describeRoute({
      operationId: 'v1-list-project-tpa-integrations',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(v.array(ThirdPartyAuthOutputSchema)) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Lists all third-party auth integrations',
      tags: ['Auth'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/auth/third-party-auth',
    describeRoute({
      operationId: 'v1-create-project-tpa-integration',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(ThirdPartyAuthOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Creates a new third-party auth integration',
      tags: ['Auth'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', CreateThirdPartyAuthBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/third-party-auth/:tpa_id',
    describeRoute({
      operationId: 'v1-get-project-tpa-integration',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ThirdPartyAuthOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Get a third-party integration',
      tags: ['Auth'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        tpa_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['88888888-8888-4888-8888-888888888888'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/config/auth/third-party-auth/:tpa_id',
    describeRoute({
      operationId: 'v1-delete-project-tpa-integration',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ThirdPartyAuthOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Removes a third-party auth integration',
      tags: ['Auth'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        tpa_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['88888888-8888-4888-8888-888888888888'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/pause',
    describeRoute({
      operationId: 'v1-pause-a-project',
      responses: {
        '200': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Pauses the given project',
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/restart',
    describeRoute({
      operationId: 'v1-restart-a-project',
      responses: {
        '200': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Restarts the given project',
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/restore',
    describeRoute({
      operationId: 'v1-list-available-restore-versions',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(GetProjectAvailableRestoreVersionsResponseOutputSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Lists available restore versions for the given project',
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/restore',
    describeRoute({
      operationId: 'v1-restore-a-project',
      responses: {
        '200': { description: '' },
        '401': { description: 'Unauthorized' },
        '402': {
          description:
            'The restore is not available on the organization plan, or the organization has overdue invoices or a service restriction',
          content: { 'application/json': { schema: resolver(PlanGateErrorBodySchema) } },
        },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Restores the given project',
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/restore/cancel',
    describeRoute({
      operationId: 'v1-cancel-a-project-restoration',
      responses: {
        '200': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Cancels the given project restoration',
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/billing/addons',
    describeRoute({
      description:
        'Returns the billing addons that are currently applied, including the active compute instance size, and lists every addon option that can be provisioned with pricing metadata.',
      operationId: 'v1-list-project-addons',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(ListProjectAddonsResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to list project addons' },
      },
      security: [{ bearer: [] }],
      summary: 'List billing addons and compute instance selections',
      tags: ['Billing'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/billing/addons',
    describeRoute({
      description:
        'Selects an addon variant, for example scaling the project’s compute instance up or down, and applies it to the project.',
      operationId: 'v1-apply-project-addon',
      responses: {
        '200': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to apply project addon' },
      },
      security: [{ bearer: [] }],
      summary: 'Apply or update billing addons, including compute instance size',
      tags: ['Billing'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', ApplyProjectAddonBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/billing/addons/:addon_variant',
    describeRoute({
      description:
        'Disables the selected addon variant, including rolling the compute instance back to its previous size.',
      operationId: 'v1-remove-project-addon',
      responses: {
        '200': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to remove project addon' },
      },
      security: [{ bearer: [] }],
      summary: 'Remove billing addons or revert compute instance sizing',
      tags: ['Billing'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        addon_variant: v.pipe(
          v.union([
            v.picklist([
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
            ]),
            v.literal('cd_default'),
            v.picklist(['pitr_7', 'pitr_14', 'pitr_28']),
            v.literal('ipv4_default'),
          ]),
          v.metadata({ examples: ['pitr_7'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/claim-token',
    describeRoute({
      operationId: 'v1-get-project-claim-token',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(ProjectClaimTokenResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Gets project claim token',
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/claim-token',
    describeRoute({
      operationId: 'v1-create-project-claim-token',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(CreateProjectClaimTokenResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Creates project claim token',
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/claim-token',
    describeRoute({
      operationId: 'v1-delete-project-claim-token',
      responses: {
        '204': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Revokes project claim token',
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/advisors/performance',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.',
      operationId: 'v1-get-performance-advisors',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(V1ProjectAdvisorsResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Gets project performance advisors.',
      tags: ['Advisors'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/advisors/security',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.',
      operationId: 'v1-get-security-advisors',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(V1ProjectAdvisorsResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Gets project security advisors.',
      tags: ['Advisors'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({ lint_type: v.pipe(v.literal('sql'), v.metadata({ examples: ['sql'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/logs.all',
    describeRoute({
      deprecated: true,
      description:
        'This endpoint has been removed and always responds with `410 Gone`. Use `GET /v1/projects/{ref}/analytics/endpoints/logs` instead. See the [migration guide](https://supabase.com/changelog/48235-migration-of-supabase-management-api-logs-all-analytics-endpoint-to-logs-endpoint).',
      operationId: 'v1-get-project-logs-all',
      responses: {
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '410': { description: 'This endpoint has been removed' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: "Gets project's logs",
      tags: ['Analytics'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/logs',
    describeRoute({
      deprecated: false,
      description:
        "Executes an SQL or LQL query on the project's unified logs stream.\n\n  Either the `iso_timestamp_start` and `iso_timestamp_end` parameters must be provided.\n  If both are not provided, only the last 1 minute of logs will be queried.\n  The timestamp range must be no more than 24 hours and is rounded to the nearest minute. If the range is more than 24 hours, a validation error will be thrown.\n\n  Filter by the `source` column to specify specific log sources, such as edge_logs, postgres_logs, etc.\n\n  Note: SQL must be written in **ClickHouse SQL dialect**.\n",
      operationId: 'v1-get-project-logs',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(AnalyticsResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '402': { description: 'Usage exceeded. Enable additional usage to continue querying' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: "Gets all project's logs in a single log stream",
      tags: ['Analytics'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          sql: v.pipe(
            v.string(),
            v.metadata({ examples: ['select event_message from edge_logs limit 10'] }),
          ),
          lql: v.pipe(v.string(), v.metadata({ examples: ['s:event_message'] })),
          iso_timestamp_start: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
              ),
            ),
            v.metadata({ examples: ['2025-03-01T00:00:00Z'] }),
          ),
          iso_timestamp_end: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
              ),
            ),
            v.metadata({ examples: ['2025-03-01T23:59:59Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/analytics/endpoints/logs',
    describeRoute({
      deprecated: false,
      description:
        "Executes an SQL or LQL query on the project's unified logs stream.\n\n  Either the `iso_timestamp_start` and `iso_timestamp_end` parameters must be provided.\n  If both are not provided, only the last 1 minute of logs will be queried.\n  The timestamp range must be no more than 24 hours and is rounded to the nearest minute. If the range is more than 24 hours, a validation error will be thrown.\n\n  Filter by the `source` column to specify specific log sources, such as edge_logs, postgres_logs, etc.\n\n  Note: SQL must be written in **ClickHouse SQL dialect**.\n",
      operationId: 'v1-post-project-logs',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(AnalyticsResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '402': { description: 'Usage exceeded. Enable additional usage to continue querying' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: "Gets all project's logs in a single log stream",
      tags: ['Analytics'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', V1PostProjectLogsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/usage.api-counts',
    describeRoute({
      operationId: 'v1-get-project-usage-api-count',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(V1GetUsageApiCountResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to get project's usage api counts" },
      },
      security: [{ bearer: [] }],
      summary: "Gets project's usage api counts",
      tags: ['Analytics'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          interval: v.pipe(
            v.picklist(['15min', '30min', '1hr', '3hr', '1day', '3day', '7day']),
            v.metadata({ examples: ['1day'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/usage.api-requests-count',
    describeRoute({
      operationId: 'v1-get-project-usage-request-count',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(V1GetUsageApiRequestsCountResponseOutputSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to get project's usage api requests count" },
      },
      security: [{ bearer: [] }],
      summary: "Gets project's usage api requests count",
      tags: ['Analytics'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/functions.combined-stats',
    describeRoute({
      operationId: 'v1-get-project-function-combined-stats',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(AnalyticsResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to get project's function combined statistics" },
      },
      security: [{ bearer: [] }],
      summary: "Gets a project's function combined statistics",
      tags: ['Analytics'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        interval: v.pipe(
          v.picklist(['15min', '1hr', '3hr', '1day']),
          v.metadata({ examples: ['1hr'] }),
        ),
        function_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['3c078cce-ad70-4148-9f37-4da362789053'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/analytics/endpoints/metrics',
    describeRoute({
      description:
        'Prometheus scrape endpoint. Returns metrics of a customer project in the Prometheus open exposition format.',
      operationId: 'v1-scrape-project-metrics',
      responses: {
        '200': {
          description: 'Prometheus / OpenMetrics text exposition',
          content: {
            'text/plain': { schema: resolver(v.string()) },
            'application/openmetrics-text': { schema: resolver(v.string()) },
          },
        },
        '400': {
          description:
            'Project must be active and healthy, or metrics are not available for this project',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to fetch project's metrics" },
      },
      security: [{ bearer: [] }],
      summary: "Scrape a project's metrics",
      tags: ['Analytics'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/cli/login-role',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-create-login-role',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(CreateRoleResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to create login role' },
      },
      security: [{ bearer: [] }],
      summary: 'Create a login role for CLI with temporary password',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', CreateRoleBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/cli/login-role',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-delete-login-roles',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(DeleteRolesResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to delete login roles' },
      },
      security: [{ bearer: [] }],
      summary: 'Delete existing login roles used by CLI',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/migrations',
    describeRoute({
      operationId: 'v1-list-migration-history',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(V1ListMigrationsResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to list database migrations' },
      },
      security: [{ bearer: [] }],
      summary: 'List applied migration versions',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/database/migrations',
    describeRoute({
      operationId: 'v1-upsert-a-migration',
      responses: {
        '200': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to upsert database migration' },
      },
      security: [{ bearer: [] }],
      summary: 'Upsert a database migration without applying',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    validator('json', V1UpsertMigrationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/migrations',
    describeRoute({
      operationId: 'v1-apply-a-migration',
      responses: {
        '200': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to apply database migration' },
      },
      security: [{ bearer: [] }],
      summary: 'Apply a database migration',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    validator('json', V1CreateMigrationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/database/migrations',
    describeRoute({
      operationId: 'v1-rollback-migrations',
      responses: {
        '200': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to rollback database migration' },
      },
      security: [{ bearer: [] }],
      summary: 'Rollback database migrations and remove them from history table',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        gte: v.pipe(
          v.pipe(v.string(), v.regex(/^\d+$/)),
          v.metadata({ examples: ['20250312000000'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/migrations/:version',
    describeRoute({
      operationId: 'v1-get-a-migration',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(V1GetMigrationResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to get database migration' },
      },
      security: [{ bearer: [] }],
      summary: 'Fetch an existing entry from migration history',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        version: v.pipe(
          v.pipe(v.string(), v.regex(/^\d+$/)),
          v.metadata({ examples: ['20250312000000'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/database/migrations/:version',
    describeRoute({
      operationId: 'v1-patch-a-migration',
      responses: {
        '200': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to patch database migration' },
      },
      security: [{ bearer: [] }],
      summary: 'Patch an existing entry in migration history',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        version: v.pipe(
          v.pipe(v.string(), v.regex(/^\d+$/)),
          v.metadata({ examples: ['20250312000000'] }),
        ),
      }),
    ),
    validator('json', V1PatchMigrationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/query',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-run-a-query',
      responses: {
        '201': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to run sql query' },
      },
      security: [{ bearer: [] }],
      summary: 'Run sql query',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', V1RunQueryBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/query/read-only',
    describeRoute({
      description:
        'All entity references must be schema qualified.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-read-only-query',
      responses: {
        '201': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to run read-only sql query' },
      },
      security: [{ bearer: [] }],
      summary: 'Run a sql query as supabase_read_only_user',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', V1ReadOnlyQueryBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/webhooks/enable',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-enable-database-webhook',
      responses: {
        '201': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to enable Database Webhooks on the project' },
      },
      security: [{ bearer: [] }],
      summary: 'Enables Database Webhooks on the project',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/context',
    describeRoute({
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.',
      operationId: 'v1-get-database-metadata',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(GetProjectDbMetadataResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Gets database metadata for the given project.',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/database/password',
    describeRoute({
      operationId: 'v1-update-database-password',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(V1UpdatePasswordResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to update database password' },
      },
      security: [{ bearer: [] }],
      summary: 'Updates the database password',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', V1UpdatePasswordBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/jit',
    describeRoute({
      description: 'Mappings of roles a user can assume in the project database',
      operationId: 'v1-get-jit-access',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(JitAccessResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to list database jit access' },
      },
      security: [{ bearer: [] }],
      summary: 'Get user-id to role mappings for JIT access',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/database/jit',
    describeRoute({
      description: 'Modifies the roles that can be assumed and for how long',
      operationId: 'v1-update-jit-access',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(JitAccessResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to update JIT access' },
      },
      security: [{ bearer: [] }],
      summary: 'Updates a user mapping for JIT access',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', UpdateJitAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/jit',
    describeRoute({
      description: 'Authorizes the request to assume a role in the project database',
      operationId: 'v1-authorize-jit-access',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(JitAuthorizeAccessResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to authorize database jit access' },
      },
      security: [{ bearer: [] }],
      summary: 'Authorize user-id to role mappings for JIT access',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', AuthorizeJitAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/jit/list',
    describeRoute({
      description: 'Mappings of roles a user can assume in the project database',
      operationId: 'v1-list-jit-access',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(JitListAccessResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to list database jit access' },
      },
      security: [{ bearer: [] }],
      summary: 'List all user-id to role mappings for JIT access',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/jit/invite',
    describeRoute({
      description:
        'Invites the external user and sets initial roles that can be assumed and for how long',
      operationId: 'v1-invite-external-jit-access',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(InviteExternalUserJitResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to invite external user' },
      },
      security: [{ bearer: [] }],
      summary: 'Invites an external user to a database for JIT access',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', InviteExternalUserJitAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/jit/invite/accept',
    describeRoute({
      description: 'Accepts the invitation to JIT database access',
      operationId: 'v1-accept-invite-external-jit-access',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(JitAccessResponseOutputSchema) } },
        },
        '500': { description: 'Failed to accept invitation' },
      },
      security: [{ bearer: [] }],
      summary: 'Accepts invitation for JIT database access',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', AcceptInviteExternalUserJitAccessBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/database/jit/invite/:invite_id',
    describeRoute({
      description: 'Revokes and deletes the invitation',
      operationId: 'v1-delete-invite-external-jit-access',
      responses: {
        '200': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to revoke invite for external user' },
      },
      security: [{ bearer: [] }],
      summary: 'Deletes the invite for an external user to a database for JIT access',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        invite_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['55555555-5555-4555-8555-555555555555'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/database/jit/:user_id',
    describeRoute({
      description: 'Remove JIT mappings of a user, revoking all JIT database access',
      operationId: 'v1-delete-jit-access',
      responses: {
        '200': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to remove JIT access' },
      },
      security: [{ bearer: [] }],
      summary: 'Delete JIT access by user-id',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['55555555-5555-4555-8555-555555555555'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/openapi',
    describeRoute({
      description:
        'Returns the PostgREST OpenAPI specification for the project. This is the replacement for querying `/rest/v1/` directly with the anon key.',
      operationId: 'v1-get-database-openapi',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to fetch PostgREST OpenAPI spec' },
      },
      security: [{ bearer: [] }],
      summary: 'Get PostgREST OpenAPI spec',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('query', v.object({ schema: v.optional(v.string(), 'public') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/functions',
    describeRoute({
      description: "Returns all functions you've previously added to the specified project.",
      operationId: 'v1-list-all-functions',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(v.array(FunctionResponseOutputSchema)) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to retrieve project's functions" },
      },
      security: [{ bearer: [] }],
      summary: 'List all functions',
      tags: ['Edge Functions'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/functions',
    describeRoute({
      description:
        'Bulk update functions. It will create a new function or replace existing. The operation is idempotent. NOTE: You will need to manually bump the version.',
      operationId: 'v1-bulk-update-functions',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(BulkUpdateFunctionResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '402': {
          description: 'Maximum number of functions reached for Plan',
          content: { 'application/json': { schema: resolver(PlanGateErrorBodySchema) } },
        },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to update functions' },
      },
      security: [{ bearer: [] }],
      summary: 'Bulk update functions',
      tags: ['Edge Functions'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', BulkUpdateFunctionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/functions',
    describeRoute({
      deprecated: true,
      description:
        'This endpoint is deprecated - use the deploy endpoint. Creates a function and adds it to the specified project.',
      operationId: 'v1-create-a-function',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(FunctionResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '402': {
          description: 'Maximum number of functions reached for Plan',
          content: { 'application/json': { schema: resolver(PlanGateErrorBodySchema) } },
        },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to create project's function" },
      },
      security: [{ bearer: [] }],
      summary: 'Create a function',
      tags: ['Edge Functions'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          slug: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
            v.metadata({ examples: ['hello-world'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Hello World'] })),
          verify_jwt: v.pipe(v.string(), v.metadata({ examples: [true] })),
          import_map: v.pipe(v.string(), v.metadata({ examples: [false] })),
          entrypoint_path: v.pipe(v.string(), v.metadata({ examples: ['index.ts'] })),
          import_map_path: v.pipe(v.string(), v.metadata({ examples: ['import_map.json'] })),
          ezbr_sha256: v.pipe(
            v.string(),
            v.metadata({
              examples: ['44c691990518d25498f0fd80cf6631ecf2b58eb9c5eb2a087dd1688f2904dac7'],
            }),
          ),
        }),
      ),
    ),
    validator('json', V1CreateFunctionBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/functions',
    describeRoute({
      operationId: 'v1-delete-all-functions',
      responses: {
        '204': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to delete project's functions" },
      },
      security: [{ bearer: [] }],
      summary: 'Deletes all Edge Functions from a project',
      tags: ['Edge Functions'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/functions/deploy',
    describeRoute({
      description: 'A new endpoint to deploy functions. It will create if function does not exist.',
      operationId: 'v1-deploy-a-function',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(DeployFunctionResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '402': {
          description: 'Maximum number of functions reached for Plan',
          content: { 'application/json': { schema: resolver(PlanGateErrorBodySchema) } },
        },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to deploy function' },
      },
      security: [{ bearer: [] }],
      summary: 'Deploy a function',
      tags: ['Edge Functions'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          slug: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_-]*$/)),
            v.metadata({ examples: ['hello-world'] }),
          ),
          bundleOnly: v.pipe(v.string(), v.metadata({ examples: [false] })),
        }),
      ),
    ),
    validator(
      'form',
      v.pipe(
        v.object({
          file: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.file()),
          ),
          metadata: v.object({
            entrypoint_path: v.string(),
            import_map_path: v.optional(v.string()),
            static_patterns: v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ),
            verify_jwt: v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            name: v.optional(v.string()),
          }),
        }),
        v.metadata({
          examples: [
            {
              file: ['./supabase/functions/hello-world/index.ts'],
              metadata: { entrypoint_path: 'index.ts', verify_jwt: true, name: 'Hello World' },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/functions/:function_slug',
    describeRoute({
      description: 'Retrieves a function with the specified slug and project.',
      operationId: 'v1-get-a-function',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(FunctionSlugResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to retrieve function with given slug' },
      },
      security: [{ bearer: [] }],
      summary: 'Retrieve a function',
      tags: ['Edge Functions'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        function_slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
          v.metadata({ examples: ['hello-world'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/functions/:function_slug',
    describeRoute({
      description: 'Deletes a function with the specified slug from the specified project.',
      operationId: 'v1-delete-a-function',
      responses: {
        '200': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to delete function with given slug' },
      },
      security: [{ bearer: [] }],
      summary: 'Delete a function',
      tags: ['Edge Functions'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        function_slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
          v.metadata({ examples: ['hello-world'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/functions/:function_slug',
    describeRoute({
      description: 'Updates a function with the specified slug and project.',
      operationId: 'v1-update-a-function',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(FunctionSlugResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to update function with given slug' },
      },
      security: [{ bearer: [] }],
      summary: 'Update a function',
      tags: ['Edge Functions'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        function_slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
          v.metadata({ examples: ['hello-world'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          slug: v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
            v.metadata({ examples: ['hello-world'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['Hello World'] })),
          verify_jwt: v.pipe(v.string(), v.metadata({ examples: [true] })),
          import_map: v.pipe(v.string(), v.metadata({ examples: [false] })),
          entrypoint_path: v.pipe(v.string(), v.metadata({ examples: ['index.ts'] })),
          import_map_path: v.pipe(v.string(), v.metadata({ examples: ['import_map.json'] })),
          ezbr_sha256: v.pipe(
            v.string(),
            v.metadata({
              examples: ['44c691990518d25498f0fd80cf6631ecf2b58eb9c5eb2a087dd1688f2904dac7'],
            }),
          ),
        }),
      ),
    ),
    validator('json', V1UpdateFunctionBodyJsonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/functions/:function_slug/body',
    describeRoute({
      description: 'Retrieves a function body for the specified slug and project.',
      operationId: 'v1-get-a-function-body',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(StreamableFileSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to retrieve function body with given slug' },
      },
      security: [{ bearer: [] }],
      summary: 'Retrieve a function body',
      tags: ['Edge Functions'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        function_slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
          v.metadata({ examples: ['hello-world'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/storage/buckets',
    describeRoute({
      operationId: 'v1-list-all-buckets',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(v.array(V1StorageBucketResponseOutputSchema)) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to get list of buckets' },
      },
      security: [{ bearer: [] }],
      summary: 'Lists all buckets',
      tags: ['Storage'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/disk',
    describeRoute({
      operationId: 'v1-get-database-disk',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(DiskResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to get database disk attributes' },
      },
      security: [{ bearer: [] }],
      summary: 'Get database disk attributes',
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/disk',
    describeRoute({
      operationId: 'v1-modify-database-disk',
      responses: {
        '201': { description: '' },
        '401': { description: 'Unauthorized' },
        '402': {
          description: 'Disk modifications are not available on the organization plan',
          content: { 'application/json': { schema: resolver(PlanGateErrorBodySchema) } },
        },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to modify database disk' },
      },
      security: [{ bearer: [] }],
      summary: 'Modify database disk',
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', DiskRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/disk/util',
    describeRoute({
      operationId: 'v1-get-disk-utilization',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(DiskUtilMetricsResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to get disk utilization' },
      },
      security: [{ bearer: [] }],
      summary: 'Get disk utilization',
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/disk/autoscale',
    describeRoute({
      operationId: 'v1-get-project-disk-autoscale-config',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(DiskAutoscaleConfigOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to get project disk autoscale config' },
      },
      security: [{ bearer: [] }],
      summary: 'Gets project disk autoscale config',
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/storage',
    describeRoute({
      operationId: 'v1-get-storage-config',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(StorageConfigResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to retrieve project's storage config" },
      },
      security: [{ bearer: [] }],
      summary: "Gets project's storage config",
      tags: ['Storage'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/storage',
    describeRoute({
      operationId: 'v1-update-storage-config',
      responses: {
        '200': { description: '' },
        '401': { description: 'Unauthorized' },
        '402': {
          description:
            'A storage feature or file size limit in the request is not available on the organization plan',
          content: { 'application/json': { schema: resolver(PlanGateErrorBodySchema) } },
        },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to update project's storage config" },
      },
      security: [{ bearer: [] }],
      summary: "Updates project's storage config",
      tags: ['Storage'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', UpdateStorageConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/database/pgbouncer',
    describeRoute({
      operationId: 'v1-get-project-pgbouncer-config',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(V1PgbouncerConfigResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to retrieve project's pgbouncer config" },
      },
      summary: "Get project's pgbouncer config",
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/database/pooler',
    describeRoute({
      operationId: 'v1-get-pooler-config',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(v.array(SupavisorConfigResponseOutputSchema)) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to retrieve project's supavisor config" },
      },
      security: [{ bearer: [] }],
      summary: "Gets project's supavisor config",
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/database/pooler',
    describeRoute({
      operationId: 'v1-update-pooler-config',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(UpdateSupavisorConfigResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to update project's supavisor config" },
      },
      security: [{ bearer: [] }],
      summary: "Updates project's supavisor config",
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', UpdateSupavisorConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/database/postgres',
    describeRoute({
      operationId: 'v1-get-postgres-config',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(PostgresConfigResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to retrieve project's Postgres config" },
      },
      security: [{ bearer: [] }],
      summary: "Gets project's Postgres config",
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/config/database/postgres',
    describeRoute({
      operationId: 'v1-update-postgres-config',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(PostgresConfigResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to update project's Postgres config" },
      },
      security: [{ bearer: [] }],
      summary: "Updates project's Postgres config",
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', UpdatePostgresConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/database/postgres',
    describeRoute({
      operationId: 'v1-patch-postgres-config',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(PostgresConfigResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: "Failed to update project's Postgres config" },
      },
      security: [{ bearer: [] }],
      summary: "Partially updates project's Postgres config",
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', UpdatePostgresConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/realtime',
    describeRoute({
      operationId: 'v1-get-realtime-config',
      responses: {
        '200': {
          description: "Gets project's realtime configuration",
          content: { 'application/json': { schema: resolver(RealtimeConfigResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Gets realtime configuration',
      tags: ['Realtime'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/config/realtime',
    describeRoute({
      operationId: 'v1-update-realtime-config',
      responses: {
        '204': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Updates realtime configuration',
      tags: ['Realtime'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', UpdateRealtimeConfigBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/realtime/shutdown',
    describeRoute({
      operationId: 'v1-shutdown-realtime',
      responses: {
        '204': { description: 'Realtime connections shutdown successfully' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '404': { description: 'Tenant not found' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Shutdowns realtime connections for a project',
      tags: ['Realtime'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/sso/providers',
    describeRoute({
      operationId: 'v1-list-all-sso-provider',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ListProvidersResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '404': { description: 'SAML 2.0 support is not enabled for this project' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Lists all SSO providers',
      tags: ['Auth'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/config/auth/sso/providers',
    describeRoute({
      operationId: 'v1-create-a-sso-provider',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(CreateProviderResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '402': {
          description: 'This feature requires the Pro, Team, or Enterprise organization plan.',
          content: { 'application/json': { schema: resolver(PlanGateErrorBodySchema) } },
        },
        '403': { description: 'Forbidden action' },
        '404': { description: 'SAML 2.0 support is not enabled for this project' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Creates a new SSO provider',
      tags: ['Auth'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', CreateProviderBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/config/auth/sso/providers/:provider_id',
    describeRoute({
      operationId: 'v1-get-a-sso-provider',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(GetProviderResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '404': {
          description:
            'Either SAML 2.0 was not enabled for this project, or the provider does not exist',
        },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Gets a SSO provider by its UUID',
      tags: ['Auth'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        provider_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['77777777-7777-4777-8777-777777777777'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/projects/:ref/config/auth/sso/providers/:provider_id',
    describeRoute({
      operationId: 'v1-update-a-sso-provider',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(UpdateProviderResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '402': {
          description: 'This feature requires the Pro, Team, or Enterprise organization plan.',
          content: { 'application/json': { schema: resolver(PlanGateErrorBodySchema) } },
        },
        '403': { description: 'Forbidden action' },
        '404': {
          description:
            'Either SAML 2.0 was not enabled for this project, or the provider does not exist',
        },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Updates a SSO provider by its UUID',
      tags: ['Auth'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        provider_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['77777777-7777-4777-8777-777777777777'] }),
        ),
      }),
    ),
    validator('json', UpdateProviderBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:ref/config/auth/sso/providers/:provider_id',
    describeRoute({
      operationId: 'v1-delete-a-sso-provider',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(DeleteProviderResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '404': {
          description:
            'Either SAML 2.0 was not enabled for this project, or the provider does not exist',
        },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Removes a SSO provider by its UUID',
      tags: ['Auth'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
        provider_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['77777777-7777-4777-8777-777777777777'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/backups',
    describeRoute({
      operationId: 'v1-list-all-backups',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(V1BackupsResponseOutputSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to get backups' },
      },
      security: [{ bearer: [] }],
      summary: 'Lists all backups',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/backups/restore-pitr',
    describeRoute({
      operationId: 'v1-restore-pitr-backup',
      responses: {
        '201': { description: '' },
        '400': {
          description:
            'The project does not have the PITR add-on, or the request cannot be fulfilled',
          content: { 'application/json': { schema: resolver(PlanGateErrorBodySchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Restores a PITR backup for a database',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', V1RestorePitrBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/backups/restore-point',
    describeRoute({
      operationId: 'v1-get-restore-point',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(V1RestorePointResponseSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to get requested restore points' },
      },
      security: [{ bearer: [] }],
      summary: 'Get restore points for project',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ name: v.pipe(v.string(), v.maxCodePoints(20)) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/backups/restore-point',
    describeRoute({
      operationId: 'v1-create-restore-point',
      responses: {
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(V1RestorePointResponseSchema) } },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Initiates a creation of a restore point for a database',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', V1RestorePointPostBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/backups/restore',
    describeRoute({
      operationId: 'v1-restore-physical-backup',
      responses: {
        '201': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Restores a physical backup for a database',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', V1RestoreBackupBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:ref/database/backups/schedule',
    describeRoute({
      operationId: 'v1-get-backup-schedule',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(V1BackupScheduleResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '402': {
          description: 'This feature requires the Enterprise organization plan.',
          content: { 'application/json': { schema: resolver(PlanGateErrorBodySchema) } },
        },
        '403': { description: 'Forbidden action' },
        '404': { description: 'Project or backup schedule not found' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to retrieve backup schedule' },
      },
      security: [{ bearer: [] }],
      summary: 'Gets the backup schedule for a project',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/projects/:ref/database/backups/schedule',
    describeRoute({
      description:
        'Sets the time at which the daily backup runs. The change takes effect on the next backup window that includes the new time. If the new time has already passed for today, the first backup at the new time will occur the following day. It can only be updated 3 times per 24 hours.',
      operationId: 'v1-update-backup-schedule',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(V1BackupScheduleResponseOutputSchema) },
          },
        },
        '400': { description: 'Invalid schedule_for format' },
        '401': { description: 'Unauthorized' },
        '402': {
          description: 'This feature requires the Enterprise organization plan.',
          content: { 'application/json': { schema: resolver(PlanGateErrorBodySchema) } },
        },
        '403': { description: 'Forbidden action' },
        '404': { description: 'Project or backup schedule not found' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to update backup schedule' },
      },
      security: [{ bearer: [] }],
      summary: 'Updates the backup schedule time for a project',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', V1UpdateBackupScheduleBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:ref/database/backups/undo',
    describeRoute({
      operationId: 'v1-undo',
      responses: {
        '201': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Initiates an undo to a given restore point',
      tags: ['Database'],
    }),
    validator(
      'param',
      v.object({
        ref: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
          v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
        ),
      }),
    ),
    validator('json', V1UndoBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug/entitlements',
    describeRoute({
      description:
        'Returns the entitlements available to the organization based on their plan and any overrides.',
      operationId: 'v1-get-organization-entitlements',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(V1ListEntitlementsResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Get entitlements for an organization',
      tags: ['Organizations'],
    }),
    validator(
      'param',
      v.object({
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w-]+$/)),
          v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug/members',
    describeRoute({
      operationId: 'v1-list-organization-members',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(v.array(V1OrganizationMemberResponseOutputSchema)),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'List members of an organization',
      tags: ['Organizations'],
    }),
    validator(
      'param',
      v.object({
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w-]+$/)),
          v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug',
    describeRoute({
      operationId: 'v1-get-an-organization',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(V1OrganizationSlugResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Gets information about the organization',
      tags: ['Organizations'],
    }),
    validator(
      'param',
      v.object({
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w-]+$/)),
          v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug/project-claim/:token',
    describeRoute({
      operationId: 'v1-get-organization-project-claim',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(OrganizationProjectClaimResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Gets project details for the specified organization and claim token',
      tags: ['Organizations'],
    }),
    validator(
      'param',
      v.object({
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w-]+$/)),
          v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
        ),
        token: v.pipe(
          v.string(),
          v.metadata({ examples: ['0123456789abcdef0123456789abcdef01234567'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/organizations/:slug/project-claim/:token',
    describeRoute({
      operationId: 'v1-claim-project-for-organization',
      responses: {
        '204': { description: '' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
      },
      security: [{ bearer: [] }],
      summary: 'Claims project for the specified organization',
      tags: ['Organizations'],
    }),
    validator(
      'param',
      v.object({
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w-]+$/)),
          v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
        ),
        token: v.pipe(
          v.string(),
          v.metadata({ examples: ['0123456789abcdef0123456789abcdef01234567'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:slug/projects',
    describeRoute({
      description:
        'Returns a paginated list of projects for the specified organization.\n\nThis endpoint uses offset-based pagination. Use the `offset` parameter to skip a number of projects and the `limit` parameter to control the number of projects returned per page.',
      operationId: 'v1-get-all-projects-for-organization',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': { schema: resolver(OrganizationProjectsResponseOutputSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden action' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Failed to retrieve projects' },
      },
      security: [{ bearer: [] }],
      summary: 'Gets all projects for the given organization',
      tags: ['Projects'],
    }),
    validator(
      'param',
      v.object({
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[\w-]+$/)),
          v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 9007199254740991 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(9007199254740991),
            ),
            '0',
          ),
          v.metadata({ examples: [0], default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ examples: [20], default: 100 }),
        ),
        search: v.optional(v.pipe(v.string(), v.metadata({ examples: ['acme'] }))),
        sort: v.pipe(
          v.optional(
            v.picklist(['name_asc', 'name_desc', 'created_asc', 'created_desc']),
            'name_asc',
          ),
          v.metadata({ examples: ['created_desc'] }),
        ),
        statuses: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['ACTIVE_HEALTHY,INACTIVE'] })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
