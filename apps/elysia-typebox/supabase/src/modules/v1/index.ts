import { Elysia, t } from 'elysia'
import {
  AcceptInviteExternalUserJitAccessBodySchema,
  ActionRunResponseOutputSchema,
  ActivateVanitySubdomainResponseOutputSchema,
  AnalyticsResponseOutputSchema,
  ApiKeyResponseOutputSchema,
  ApplyProjectAddonBodySchema,
  AuthConfigResponseOutputSchema,
  AuthorizeJitAccessBodySchema,
  BranchActionBodySchema,
  BranchDeleteResponseOutputSchema,
  BranchDetailResponseOutputSchema,
  BranchResponseOutputSchema,
  BranchRestoreResponseOutputSchema,
  BranchUpdateResponseOutputSchema,
  BulkUpdateFunctionBodySchema,
  BulkUpdateFunctionResponseOutputSchema,
  CreateApiKeyBodySchema,
  CreateBranchBodySchema,
  CreateOrganizationV1Schema,
  CreateProjectClaimTokenResponseOutputSchema,
  CreateProviderBodySchema,
  CreateProviderResponseOutputSchema,
  CreateRoleBodySchema,
  CreateRoleResponseOutputSchema,
  CreateSecretBodySchema,
  CreateSigningKeyBodySchema,
  CreateThirdPartyAuthBodySchema,
  DatabaseUpgradeStatusResponseOutputSchema,
  DeleteProviderResponseOutputSchema,
  DeleteRolesResponseOutputSchema,
  DeleteSecretsBodySchema,
  DeployFunctionResponseOutputSchema,
  DiskAutoscaleConfigOutputSchema,
  DiskRequestBodySchema,
  DiskResponseOutputSchema,
  DiskUtilMetricsResponseOutputSchema,
  FunctionResponseOutputSchema,
  FunctionSlugResponseOutputSchema,
  GetProjectAvailableRestoreVersionsResponseOutputSchema,
  GetProjectDbMetadataResponseOutputSchema,
  GetProviderResponseOutputSchema,
  InviteExternalUserJitAccessBodySchema,
  InviteExternalUserJitResponseOutputSchema,
  JitAccessRequestRequestSchema,
  JitAccessResponseOutputSchema,
  JitAuthorizeAccessResponseOutputSchema,
  JitListAccessResponseOutputSchema,
  JsonValueOutputSchema,
  LegacyApiKeysResponseOutputSchema,
  ListActionRunResponseOutputSchema,
  ListProjectAddonsResponseOutputSchema,
  ListProvidersResponseOutputSchema,
  NetworkBanResponseEnrichedOutputSchema,
  NetworkBanResponseOutputSchema,
  NetworkRestrictionsPatchRequestSchema,
  NetworkRestrictionsRequestSchema,
  NetworkRestrictionsResponseOutputSchema,
  NetworkRestrictionsReviewRequestSchema,
  NetworkRestrictionsV2ResponseOutputSchema,
  OAuthRevokeTokenBodySchema,
  OAuthTokenResponseOutputSchema,
  OrganizationProjectClaimResponseOutputSchema,
  OrganizationProjectsResponseOutputSchema,
  OrganizationResponseV1OutputSchema,
  PgsodiumConfigResponseOutputSchema,
  PlanGateErrorBodySchema,
  PostgresConfigResponseOutputSchema,
  PostgrestConfigWithJWTSecretResponseOutputSchema,
  ProjectClaimTokenResponseOutputSchema,
  ProjectUpgradeEligibilityResponseOutputSchema,
  ProjectUpgradeInitiateResponseOutputSchema,
  ReadOnlyStatusResponseOutputSchema,
  RealtimeConfigResponseOutputSchema,
  RegionsInfoV1OutputSchema,
  RemoveNetworkBanRequestSchema,
  RemoveReadReplicaBodySchema,
  SecretResponseOutputSchema,
  SetUpReadReplicaBodySchema,
  SigningKeyResponseOutputSchema,
  SigningKeysResponseOutputSchema,
  SnippetListOutputSchema,
  SnippetResponseOutputSchema,
  SslEnforcementRequestSchema,
  SslEnforcementResponseOutputSchema,
  StorageConfigResponseOutputSchema,
  StreamableFileSchema,
  SubdomainAvailabilityResponseOutputSchema,
  SupavisorConfigResponseOutputSchema,
  ThirdPartyAuthOutputSchema,
  TypescriptResponseOutputSchema,
  UpdateApiKeyBodySchema,
  UpdateAuthConfigBodySchema,
  UpdateBranchBodySchema,
  UpdateCustomHostnameBodySchema,
  UpdateCustomHostnameResponseOutputSchema,
  UpdateJitAccessBodySchema,
  UpdatePgsodiumConfigBodySchema,
  UpdatePostgresConfigBodySchema,
  UpdateProviderBodySchema,
  UpdateProviderResponseOutputSchema,
  UpdateRealtimeConfigBodySchema,
  UpdateRunStatusBodySchema,
  UpdateRunStatusResponseOutputSchema,
  UpdateSigningKeyBodySchema,
  UpdateStorageConfigBodySchema,
  UpdateSupavisorConfigBodySchema,
  UpdateSupavisorConfigResponseOutputSchema,
  UpgradeDatabaseBodySchema,
  V1BackupScheduleResponseOutputSchema,
  V1BackupsResponseOutputSchema,
  V1CreateFunctionBodySchema,
  V1CreateMigrationBodySchema,
  V1CreateProjectBodySchema,
  V1GetMigrationResponseOutputSchema,
  V1GetUsageApiCountResponseOutputSchema,
  V1GetUsageApiRequestsCountResponseOutputSchema,
  V1ListEntitlementsResponseOutputSchema,
  V1ListMigrationsResponseOutputSchema,
  V1OrganizationMemberResponseOutputSchema,
  V1OrganizationSlugResponseOutputSchema,
  V1PatchMigrationBodySchema,
  V1PgbouncerConfigResponseOutputSchema,
  V1PostProjectLogsBodySchema,
  V1PostgrestConfigResponseOutputSchema,
  V1ProfileResponseOutputSchema,
  V1ProjectAdvisorsResponseOutputSchema,
  V1ProjectRefResponseOutputSchema,
  V1ProjectResponseOutputSchema,
  V1ProjectWithDatabaseResponseOutputSchema,
  V1ReadOnlyQueryBodySchema,
  V1RestoreBackupBodySchema,
  V1RestorePitrBodySchema,
  V1RestorePointPostBodySchema,
  V1RestorePointResponseSchema,
  V1RunQueryBodySchema,
  V1ServiceHealthResponseOutputSchema,
  V1StorageBucketResponseOutputSchema,
  V1UndoBodySchema,
  V1UpdateBackupScheduleBodySchema,
  V1UpdateFunctionBodyJsonSchema,
  V1UpdatePasswordBodySchema,
  V1UpdatePasswordResponseOutputSchema,
  V1UpdatePostgrestConfigBodySchema,
  V1UpdateProjectBodySchema,
  V1UpsertMigrationBodySchema,
  VanitySubdomainBodySchema,
  VanitySubdomainConfigResponseOutputSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AcceptInviteExternalUserJitAccessBody: AcceptInviteExternalUserJitAccessBodySchema,
    ActionRunResponseOutput: ActionRunResponseOutputSchema,
    ActivateVanitySubdomainResponseOutput: ActivateVanitySubdomainResponseOutputSchema,
    AnalyticsResponseOutput: AnalyticsResponseOutputSchema,
    ApiKeyResponseOutput: ApiKeyResponseOutputSchema,
    ApplyProjectAddonBody: ApplyProjectAddonBodySchema,
    AuthConfigResponseOutput: AuthConfigResponseOutputSchema,
    AuthorizeJitAccessBody: AuthorizeJitAccessBodySchema,
    BranchActionBody: BranchActionBodySchema,
    BranchDeleteResponseOutput: BranchDeleteResponseOutputSchema,
    BranchDetailResponseOutput: BranchDetailResponseOutputSchema,
    BranchResponseOutput: BranchResponseOutputSchema,
    BranchRestoreResponseOutput: BranchRestoreResponseOutputSchema,
    BranchUpdateResponseOutput: BranchUpdateResponseOutputSchema,
    BulkUpdateFunctionBody: BulkUpdateFunctionBodySchema,
    BulkUpdateFunctionResponseOutput: BulkUpdateFunctionResponseOutputSchema,
    CreateApiKeyBody: CreateApiKeyBodySchema,
    CreateBranchBody: CreateBranchBodySchema,
    CreateOrganizationV1: CreateOrganizationV1Schema,
    CreateProjectClaimTokenResponseOutput: CreateProjectClaimTokenResponseOutputSchema,
    CreateProviderBody: CreateProviderBodySchema,
    CreateProviderResponseOutput: CreateProviderResponseOutputSchema,
    CreateRoleBody: CreateRoleBodySchema,
    CreateRoleResponseOutput: CreateRoleResponseOutputSchema,
    CreateSecretBody: CreateSecretBodySchema,
    CreateSigningKeyBody: CreateSigningKeyBodySchema,
    CreateThirdPartyAuthBody: CreateThirdPartyAuthBodySchema,
    DatabaseUpgradeStatusResponseOutput: DatabaseUpgradeStatusResponseOutputSchema,
    DeleteProviderResponseOutput: DeleteProviderResponseOutputSchema,
    DeleteRolesResponseOutput: DeleteRolesResponseOutputSchema,
    DeleteSecretsBody: DeleteSecretsBodySchema,
    DeployFunctionResponseOutput: DeployFunctionResponseOutputSchema,
    DiskAutoscaleConfigOutput: DiskAutoscaleConfigOutputSchema,
    DiskRequestBody: DiskRequestBodySchema,
    DiskResponseOutput: DiskResponseOutputSchema,
    DiskUtilMetricsResponseOutput: DiskUtilMetricsResponseOutputSchema,
    FunctionResponseOutput: FunctionResponseOutputSchema,
    FunctionSlugResponseOutput: FunctionSlugResponseOutputSchema,
    GetProjectAvailableRestoreVersionsResponseOutput:
      GetProjectAvailableRestoreVersionsResponseOutputSchema,
    GetProjectDbMetadataResponseOutput: GetProjectDbMetadataResponseOutputSchema,
    GetProviderResponseOutput: GetProviderResponseOutputSchema,
    InviteExternalUserJitAccessBody: InviteExternalUserJitAccessBodySchema,
    InviteExternalUserJitResponseOutput: InviteExternalUserJitResponseOutputSchema,
    JitAccessRequestRequest: JitAccessRequestRequestSchema,
    JitAccessResponseOutput: JitAccessResponseOutputSchema,
    JitAuthorizeAccessResponseOutput: JitAuthorizeAccessResponseOutputSchema,
    JitListAccessResponseOutput: JitListAccessResponseOutputSchema,
    JsonValueOutput: JsonValueOutputSchema,
    LegacyApiKeysResponseOutput: LegacyApiKeysResponseOutputSchema,
    ListActionRunResponseOutput: ListActionRunResponseOutputSchema,
    ListProjectAddonsResponseOutput: ListProjectAddonsResponseOutputSchema,
    ListProvidersResponseOutput: ListProvidersResponseOutputSchema,
    NetworkBanResponseEnrichedOutput: NetworkBanResponseEnrichedOutputSchema,
    NetworkBanResponseOutput: NetworkBanResponseOutputSchema,
    NetworkRestrictionsPatchRequest: NetworkRestrictionsPatchRequestSchema,
    NetworkRestrictionsRequest: NetworkRestrictionsRequestSchema,
    NetworkRestrictionsResponseOutput: NetworkRestrictionsResponseOutputSchema,
    NetworkRestrictionsReviewRequest: NetworkRestrictionsReviewRequestSchema,
    NetworkRestrictionsV2ResponseOutput: NetworkRestrictionsV2ResponseOutputSchema,
    OAuthRevokeTokenBody: OAuthRevokeTokenBodySchema,
    OAuthTokenResponseOutput: OAuthTokenResponseOutputSchema,
    OrganizationProjectClaimResponseOutput: OrganizationProjectClaimResponseOutputSchema,
    OrganizationProjectsResponseOutput: OrganizationProjectsResponseOutputSchema,
    OrganizationResponseV1Output: OrganizationResponseV1OutputSchema,
    PgsodiumConfigResponseOutput: PgsodiumConfigResponseOutputSchema,
    PlanGateErrorBody: PlanGateErrorBodySchema,
    PostgresConfigResponseOutput: PostgresConfigResponseOutputSchema,
    PostgrestConfigWithJWTSecretResponseOutput: PostgrestConfigWithJWTSecretResponseOutputSchema,
    ProjectClaimTokenResponseOutput: ProjectClaimTokenResponseOutputSchema,
    ProjectUpgradeEligibilityResponseOutput: ProjectUpgradeEligibilityResponseOutputSchema,
    ProjectUpgradeInitiateResponseOutput: ProjectUpgradeInitiateResponseOutputSchema,
    ReadOnlyStatusResponseOutput: ReadOnlyStatusResponseOutputSchema,
    RealtimeConfigResponseOutput: RealtimeConfigResponseOutputSchema,
    RegionsInfoV1Output: RegionsInfoV1OutputSchema,
    RemoveNetworkBanRequest: RemoveNetworkBanRequestSchema,
    RemoveReadReplicaBody: RemoveReadReplicaBodySchema,
    SecretResponseOutput: SecretResponseOutputSchema,
    SetUpReadReplicaBody: SetUpReadReplicaBodySchema,
    SigningKeyResponseOutput: SigningKeyResponseOutputSchema,
    SigningKeysResponseOutput: SigningKeysResponseOutputSchema,
    SnippetListOutput: SnippetListOutputSchema,
    SnippetResponseOutput: SnippetResponseOutputSchema,
    SslEnforcementRequest: SslEnforcementRequestSchema,
    SslEnforcementResponseOutput: SslEnforcementResponseOutputSchema,
    StorageConfigResponseOutput: StorageConfigResponseOutputSchema,
    StreamableFile: StreamableFileSchema,
    SubdomainAvailabilityResponseOutput: SubdomainAvailabilityResponseOutputSchema,
    SupavisorConfigResponseOutput: SupavisorConfigResponseOutputSchema,
    ThirdPartyAuthOutput: ThirdPartyAuthOutputSchema,
    TypescriptResponseOutput: TypescriptResponseOutputSchema,
    UpdateApiKeyBody: UpdateApiKeyBodySchema,
    UpdateAuthConfigBody: UpdateAuthConfigBodySchema,
    UpdateBranchBody: UpdateBranchBodySchema,
    UpdateCustomHostnameBody: UpdateCustomHostnameBodySchema,
    UpdateCustomHostnameResponseOutput: UpdateCustomHostnameResponseOutputSchema,
    UpdateJitAccessBody: UpdateJitAccessBodySchema,
    UpdatePgsodiumConfigBody: UpdatePgsodiumConfigBodySchema,
    UpdatePostgresConfigBody: UpdatePostgresConfigBodySchema,
    UpdateProviderBody: UpdateProviderBodySchema,
    UpdateProviderResponseOutput: UpdateProviderResponseOutputSchema,
    UpdateRealtimeConfigBody: UpdateRealtimeConfigBodySchema,
    UpdateRunStatusBody: UpdateRunStatusBodySchema,
    UpdateRunStatusResponseOutput: UpdateRunStatusResponseOutputSchema,
    UpdateSigningKeyBody: UpdateSigningKeyBodySchema,
    UpdateStorageConfigBody: UpdateStorageConfigBodySchema,
    UpdateSupavisorConfigBody: UpdateSupavisorConfigBodySchema,
    UpdateSupavisorConfigResponseOutput: UpdateSupavisorConfigResponseOutputSchema,
    UpgradeDatabaseBody: UpgradeDatabaseBodySchema,
    V1BackupScheduleResponseOutput: V1BackupScheduleResponseOutputSchema,
    V1BackupsResponseOutput: V1BackupsResponseOutputSchema,
    V1CreateFunctionBody: V1CreateFunctionBodySchema,
    V1CreateMigrationBody: V1CreateMigrationBodySchema,
    V1CreateProjectBody: V1CreateProjectBodySchema,
    V1GetMigrationResponseOutput: V1GetMigrationResponseOutputSchema,
    V1GetUsageApiCountResponseOutput: V1GetUsageApiCountResponseOutputSchema,
    V1GetUsageApiRequestsCountResponseOutput: V1GetUsageApiRequestsCountResponseOutputSchema,
    V1ListEntitlementsResponseOutput: V1ListEntitlementsResponseOutputSchema,
    V1ListMigrationsResponseOutput: V1ListMigrationsResponseOutputSchema,
    V1OrganizationMemberResponseOutput: V1OrganizationMemberResponseOutputSchema,
    V1OrganizationSlugResponseOutput: V1OrganizationSlugResponseOutputSchema,
    V1PatchMigrationBody: V1PatchMigrationBodySchema,
    V1PgbouncerConfigResponseOutput: V1PgbouncerConfigResponseOutputSchema,
    V1PostProjectLogsBody: V1PostProjectLogsBodySchema,
    V1PostgrestConfigResponseOutput: V1PostgrestConfigResponseOutputSchema,
    V1ProfileResponseOutput: V1ProfileResponseOutputSchema,
    V1ProjectAdvisorsResponseOutput: V1ProjectAdvisorsResponseOutputSchema,
    V1ProjectRefResponseOutput: V1ProjectRefResponseOutputSchema,
    V1ProjectResponseOutput: V1ProjectResponseOutputSchema,
    V1ProjectWithDatabaseResponseOutput: V1ProjectWithDatabaseResponseOutputSchema,
    V1ReadOnlyQueryBody: V1ReadOnlyQueryBodySchema,
    V1RestoreBackupBody: V1RestoreBackupBodySchema,
    V1RestorePitrBody: V1RestorePitrBodySchema,
    V1RestorePointPostBody: V1RestorePointPostBodySchema,
    V1RestorePointResponse: V1RestorePointResponseSchema,
    V1RunQueryBody: V1RunQueryBodySchema,
    V1ServiceHealthResponseOutput: V1ServiceHealthResponseOutputSchema,
    V1StorageBucketResponseOutput: V1StorageBucketResponseOutputSchema,
    V1UndoBody: V1UndoBodySchema,
    V1UpdateBackupScheduleBody: V1UpdateBackupScheduleBodySchema,
    V1UpdateFunctionBodyJson: V1UpdateFunctionBodyJsonSchema,
    V1UpdatePasswordBody: V1UpdatePasswordBodySchema,
    V1UpdatePasswordResponseOutput: V1UpdatePasswordResponseOutputSchema,
    V1UpdatePostgrestConfigBody: V1UpdatePostgrestConfigBodySchema,
    V1UpdateProjectBody: V1UpdateProjectBodySchema,
    V1UpsertMigrationBody: V1UpsertMigrationBodySchema,
    VanitySubdomainBody: VanitySubdomainBodySchema,
    VanitySubdomainConfigResponseOutput: VanitySubdomainConfigResponseOutputSchema,
  })
  .get('/v1/branches/:branch_id_or_ref', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetABranchConfigParams,
    response: {
      200: 'BranchDetailResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Environments'],
      summary: 'Get database branch config',
      description: 'Fetches configurations of the specified database branch',
      operationId: 'v1-get-a-branch-config',
      security: [{ bearer: [] }],
    },
  })
  .delete('/v1/branches/:branch_id_or_ref', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1DeleteABranchParams,
    query: V1Model.v1DeleteABranchQuery,
    response: {
      200: 'BranchDeleteResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Environments'],
      summary: 'Delete a database branch',
      description:
        'Deletes the specified database branch. By default, deletes immediately. Use force=false to schedule deletion with 1-hour grace period (only when soft deletion is enabled).',
      operationId: 'v1-delete-a-branch',
      security: [{ bearer: [] }],
    },
  })
  .patch('/v1/branches/:branch_id_or_ref', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UpdateABranchConfigParams,
    body: 'UpdateBranchBody',
    response: {
      200: 'BranchResponseOutput',
      401: t.Void(),
      402: 'PlanGateErrorBody',
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Environments'],
      summary: 'Update database branch config',
      description: 'Updates the configuration of the specified database branch',
      operationId: 'v1-update-a-branch-config',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/branches/:branch_id_or_ref/push', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1PushABranchParams,
    body: 'BranchActionBody',
    response: {
      201: 'BranchUpdateResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Environments'],
      summary: 'Pushes a database branch',
      description: 'Pushes the specified database branch',
      operationId: 'v1-push-a-branch',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/branches/:branch_id_or_ref/merge', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1MergeABranchParams,
    body: 'BranchActionBody',
    response: {
      201: 'BranchUpdateResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Environments'],
      summary: 'Merges a database branch',
      description: 'Merges the specified database branch',
      operationId: 'v1-merge-a-branch',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/branches/:branch_id_or_ref/reset', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ResetABranchParams,
    body: 'BranchActionBody',
    response: {
      201: 'BranchUpdateResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Environments'],
      summary: 'Resets a database branch',
      description: 'Resets the specified database branch',
      operationId: 'v1-reset-a-branch',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/branches/:branch_id_or_ref/restore', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1RestoreABranchParams,
    response: {
      201: 'BranchRestoreResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Environments'],
      summary: 'Restore a scheduled branch deletion',
      description: 'Cancels scheduled deletion and restores the branch to active state',
      operationId: 'v1-restore-a-branch',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/branches/:branch_id_or_ref/diff', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1DiffABranchParams,
    query: V1Model.v1DiffABranchQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Environments'],
      summary: 'Diffs a database branch',
      description:
        'Diffs the specified database branch\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-diff-a-branch',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects', () => { throw new Error('Not implemented') }, {
    response: {
      200: V1Model.v1ListAllProjectsResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: 'List all projects',
      description: "Returns a list of all projects you've previously created.",
      operationId: 'v1-list-all-projects',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'V1CreateProjectBody',
    response: {
      201: 'V1ProjectResponseOutput',
      401: t.Void(),
      402: 'PlanGateErrorBody',
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: 'Create a project',
      operationId: 'v1-create-a-project',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/available-regions', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.v1GetAvailableRegionsQuery,
    response: { 200: 'RegionsInfoV1Output' },
    detail: {
      tags: ['Projects'],
      summary: 'Gets the list of available regions that can be used for a new project',
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-get-available-regions',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/organizations', () => { throw new Error('Not implemented') }, {
    response: {
      200: V1Model.v1ListAllOrganizationsResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: 'List all organizations',
      description: 'Returns a list of organizations that you currently belong to.',
      operationId: 'v1-list-all-organizations',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/organizations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateOrganizationV1',
    response: {
      201: 'OrganizationResponseV1Output',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Create an organization',
      operationId: 'v1-create-an-organization',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/oauth/authorize', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.v1AuthorizeUserQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['OAuth'],
      summary: 'Authorize user through oauth',
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-authorize-user',
    },
  })
  .post('/v1/oauth/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.v1ExchangeOauthTokenBody,
    response: { 200: 'OAuthTokenResponseOutput', 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['OAuth'],
      summary: "Exchange auth code for user's access and refresh token",
      description:
        'Supports `authorization_code`, `refresh_token`, and `urn:ietf:params:oauth:grant-type:jwt-bearer` grant types. The `jwt-bearer` grant type (IDJAG — identity-directed JWT assertion) is in beta and available on Team and Enterprise plans only.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-exchange-oauth-token',
    },
  })
  .post('/v1/oauth/revoke', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OAuthRevokeTokenBody',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['OAuth'],
      summary: "Revoke oauth app authorization and it's corresponding tokens",
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-revoke-token',
    },
  })
  .get('/v1/oauth/authorize/project-claim', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.v1OauthAuthorizeProjectClaimQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['OAuth'],
      summary: 'Authorize user through oauth and claim a project',
      description:
        'Initiates the OAuth authorization flow for the specified provider. After successful authentication, the user can claim ownership of the specified project.',
      operationId: 'v1-oauth-authorize-project-claim',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/snippets', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.v1ListAllSnippetsQuery,
    response: {
      200: 'SnippetListOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: 'Lists SQL snippets for the logged in user',
      operationId: 'v1-list-all-snippets',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/snippets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetASnippetParams,
    response: {
      200: 'SnippetResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: 'Gets a specific SQL snippet',
      operationId: 'v1-get-a-snippet',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/profile', () => { throw new Error('Not implemented') }, {
    response: { 200: 'V1ProfileResponseOutput' },
    detail: {
      tags: ['Profile'],
      summary: "Gets the user's profile",
      operationId: 'v1-get-profile',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/actions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ListActionRunsParams,
    query: V1Model.v1ListActionRunsQuery,
    response: {
      200: 'ListActionRunResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Environments'],
      summary: 'List all action runs',
      description: 'Returns a paginated list of action runs of the specified project.',
      operationId: 'v1-list-action-runs',
      security: [{ bearer: [] }],
    },
  })
  .head('/v1/projects/:ref/actions', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1CountActionRunsParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Environments'],
      summary: 'Count the number of action runs',
      description: 'Returns the total number of action runs of the specified project.',
      operationId: 'v1-count-action-runs',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/actions/:run_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetActionRunParams,
    response: {
      200: 'ActionRunResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Environments'],
      summary: 'Get the status of an action run',
      description: 'Returns the current status of the specified action run.',
      operationId: 'v1-get-action-run',
      security: [{ bearer: [] }],
    },
  })
  .patch('/v1/projects/:ref/actions/:run_id/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UpdateActionRunStatusParams,
    body: 'UpdateRunStatusBody',
    response: {
      200: 'UpdateRunStatusResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Environments'],
      summary: 'Update the status of an action run',
      description: 'Updates the status of an ongoing action run.',
      operationId: 'v1-update-action-run-status',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/actions/:run_id/logs', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetActionRunLogsParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Environments'],
      summary: 'Get the logs of an action run',
      description: 'Returns the logs from the specified action run.',
      operationId: 'v1-get-action-run-logs',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/api-keys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetProjectApiKeysParams,
    query: V1Model.v1GetProjectApiKeysQuery,
    response: {
      200: V1Model.v1GetProjectApiKeysResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Secrets'],
      summary: 'Get project api keys',
      operationId: 'v1-get-project-api-keys',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/api-keys', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1CreateProjectApiKeyParams,
    query: V1Model.v1CreateProjectApiKeyQuery,
    body: 'CreateApiKeyBody',
    response: {
      201: 'ApiKeyResponseOutput',
      401: t.Void(),
      402: 'PlanGateErrorBody',
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Secrets'],
      summary: 'Creates a new API key for the project',
      operationId: 'v1-create-project-api-key',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/api-keys/legacy', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetProjectLegacyApiKeysParams,
    response: { 200: 'LegacyApiKeysResponseOutput', 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Secrets'],
      summary:
        'Check whether JWT based legacy (anon, service_role) API keys are enabled. This API endpoint will be removed in the future, check for HTTP 404 Not Found.',
      operationId: 'v1-get-project-legacy-api-keys',
      security: [{ bearer: [] }],
    },
  })
  .put('/v1/projects/:ref/api-keys/legacy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UpdateProjectLegacyApiKeysParams,
    query: V1Model.v1UpdateProjectLegacyApiKeysQuery,
    response: { 200: 'LegacyApiKeysResponseOutput', 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Secrets'],
      summary:
        'Disable or re-enable JWT based legacy (anon, service_role) API keys. This API endpoint will be removed in the future, check for HTTP 404 Not Found.',
      operationId: 'v1-update-project-legacy-api-keys',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/api-keys/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetProjectApiKeyParams,
    query: V1Model.v1GetProjectApiKeyQuery,
    response: {
      200: 'ApiKeyResponseOutput',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Secrets'],
      summary: 'Get API key',
      operationId: 'v1-get-project-api-key',
      security: [{ bearer: [] }],
    },
  })
  .delete('/v1/projects/:ref/api-keys/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1DeleteProjectApiKeyParams,
    query: V1Model.v1DeleteProjectApiKeyQuery,
    response: {
      200: 'ApiKeyResponseOutput',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Secrets'],
      summary: 'Deletes an API key for the project',
      operationId: 'v1-delete-project-api-key',
      security: [{ bearer: [] }],
    },
  })
  .patch('/v1/projects/:ref/api-keys/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UpdateProjectApiKeyParams,
    query: V1Model.v1UpdateProjectApiKeyQuery,
    body: 'UpdateApiKeyBody',
    response: {
      200: 'ApiKeyResponseOutput',
      401: t.Void(),
      402: 'PlanGateErrorBody',
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Secrets'],
      summary: 'Updates an API key for the project',
      operationId: 'v1-update-project-api-key',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/branches', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ListAllBranchesParams,
    response: {
      200: V1Model.v1ListAllBranchesResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Environments'],
      summary: 'List all database branches',
      description: 'Returns all database branches of the specified project.',
      operationId: 'v1-list-all-branches',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/branches', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1CreateABranchParams,
    body: 'CreateBranchBody',
    response: {
      201: 'BranchResponseOutput',
      401: t.Void(),
      402: 'PlanGateErrorBody',
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Environments'],
      summary: 'Create a database branch',
      description: 'Creates a database branch from the specified project.',
      operationId: 'v1-create-a-branch',
      security: [{ bearer: [] }],
    },
  })
  .delete('/v1/projects/:ref/branches', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1DisablePreviewBranchingParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Environments'],
      summary: 'Disables preview branching',
      description: 'Disables preview branching for the specified project',
      operationId: 'v1-disable-preview-branching',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/branches/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetABranchParams,
    response: {
      200: 'BranchResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Environments'],
      summary: 'Get a database branch',
      description: 'Fetches the specified database branch by its name.',
      operationId: 'v1-get-a-branch',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/custom-hostname', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetHostnameConfigParams,
    response: {
      200: 'UpdateCustomHostnameResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Domains'],
      summary: "Gets project's custom hostname config",
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-get-hostname-config',
      security: [{ bearer: [] }],
    },
  })
  .delete('/v1/projects/:ref/custom-hostname', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1DeleteHostnameConfigParams,
    query: V1Model.v1DeleteHostnameConfigQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Domains'],
      summary: "Deletes a project's custom hostname configuration",
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-Delete hostname config',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/custom-hostname/initialize', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UpdateHostnameConfigParams,
    body: 'UpdateCustomHostnameBody',
    response: {
      201: 'UpdateCustomHostnameResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Domains'],
      summary: "Updates project's custom hostname configuration",
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-update-hostname-config',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/custom-hostname/reverify', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1VerifyDnsConfigParams,
    response: {
      201: 'UpdateCustomHostnameResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Domains'],
      summary:
        "Attempts to verify the DNS configuration for project's custom hostname configuration",
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-verify-dns-config',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/custom-hostname/activate', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ActivateCustomHostnameParams,
    response: {
      201: 'UpdateCustomHostnameResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Domains'],
      summary: 'Activates a custom hostname for a project.',
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-activate-custom-hostname',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/jit-access', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetJitAccessConfigParams,
    response: {
      200: V1Model.v1GetJitAccessConfigResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: "Get project's temporary access configuration.",
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-get-jit-access-config',
      security: [{ bearer: [] }],
    },
  })
  .put('/v1/projects/:ref/jit-access', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UpdateJitAccessConfigParams,
    body: 'JitAccessRequestRequest',
    response: {
      200: V1Model.v1UpdateJitAccessConfigResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: "Update project's temporary access configuration.",
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-update-jit-access-config',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/network-bans/retrieve', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ListAllNetworkBansParams,
    response: {
      201: 'NetworkBanResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: "Gets project's network bans",
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-list-all-network-bans',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/network-bans/retrieve/enriched', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ListAllNetworkBansEnrichedParams,
    response: {
      201: 'NetworkBanResponseEnrichedOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary:
        "Gets project's network bans with additional information about which databases they affect",
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-list-all-network-bans-enriched',
      security: [{ bearer: [] }],
    },
  })
  .delete('/v1/projects/:ref/network-bans', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1DeleteNetworkBansParams,
    body: 'RemoveNetworkBanRequest',
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Remove network bans.',
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-delete-network-bans',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/network-restrictions', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetNetworkRestrictionsParams,
    response: {
      200: 'NetworkRestrictionsResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: "Gets project's network restrictions",
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-get-network-restrictions',
      security: [{ bearer: [] }],
    },
  })
  .patch('/v1/projects/:ref/network-restrictions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1PatchNetworkRestrictionsParams,
    body: 'NetworkRestrictionsPatchRequest',
    response: {
      200: 'NetworkRestrictionsV2ResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: "Updates project's network restrictions by adding or removing CIDRs",
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Alpha** stage.',
      operationId: 'v1-patch-network-restrictions',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/network-restrictions/apply', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UpdateNetworkRestrictionsParams,
    body: 'NetworkRestrictionsRequest',
    response: {
      201: 'NetworkRestrictionsResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: "Updates project's network restrictions",
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-update-network-restrictions',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/network-restrictions/review', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ReviewNetworkRestrictionsParams,
    body: 'NetworkRestrictionsReviewRequest',
    response: {
      200: 'NetworkRestrictionsResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: "Applies or rejects the change in review in a project's network restrictions",
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Alpha** stage.',
      operationId: 'v1-review-network-restrictions',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/pgsodium', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetPgsodiumConfigParams,
    response: {
      200: 'PgsodiumConfigResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Secrets'],
      summary: "Gets project's pgsodium config",
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-get-pgsodium-config',
      security: [{ bearer: [] }],
    },
  })
  .put('/v1/projects/:ref/pgsodium', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UpdatePgsodiumConfigParams,
    body: 'UpdatePgsodiumConfigBody',
    response: {
      200: 'PgsodiumConfigResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Secrets'],
      summary:
        "Updates project's pgsodium config. Updating the root_key can cause all data encrypted with the older key to become inaccessible.",
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-update-pgsodium-config',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/postgrest', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetPostgrestServiceConfigParams,
    response: {
      200: 'PostgrestConfigWithJWTSecretResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Rest'],
      summary: "Gets project's postgrest config",
      operationId: 'v1-get-postgrest-service-config',
      security: [{ bearer: [] }],
    },
  })
  .patch('/v1/projects/:ref/postgrest', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UpdatePostgrestServiceConfigParams,
    body: 'V1UpdatePostgrestConfigBody',
    response: {
      200: 'V1PostgrestConfigResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Rest'],
      summary: "Updates project's postgrest config",
      operationId: 'v1-update-postgrest-service-config',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetProjectParams,
    response: {
      200: 'V1ProjectWithDatabaseResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: 'Gets a specific project that belongs to the authenticated user',
      operationId: 'v1-get-project',
      security: [{ bearer: [] }],
    },
  })
  .delete('/v1/projects/:ref', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1DeleteAProjectParams,
    response: { 200: 'V1ProjectRefResponseOutput', 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Deletes the given project',
      operationId: 'v1-delete-a-project',
      security: [{ bearer: [] }],
    },
  })
  .patch('/v1/projects/:ref', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UpdateAProjectParams,
    body: 'V1UpdateProjectBody',
    response: {
      200: 'V1ProjectRefResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: 'Updates the given project',
      operationId: 'v1-update-a-project',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/secrets', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ListAllSecretsParams,
    response: {
      200: V1Model.v1ListAllSecretsResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Secrets'],
      summary: 'List all secrets',
      description: "Returns all secrets you've previously added to the specified project.",
      operationId: 'v1-list-all-secrets',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/secrets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1BulkCreateSecretsParams,
    body: 'CreateSecretBody',
    response: { 201: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Secrets'],
      summary: 'Bulk create secrets',
      description: 'Creates multiple secrets and adds them to the specified project.',
      operationId: 'v1-bulk-create-secrets',
      security: [{ bearer: [] }],
    },
  })
  .delete('/v1/projects/:ref/secrets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1BulkDeleteSecretsParams,
    body: 'DeleteSecretsBody',
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Secrets'],
      summary: 'Bulk delete secrets',
      description: 'Deletes all secrets with the given names from the specified project',
      operationId: 'v1-bulk-delete-secrets',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/ssl-enforcement', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetSslEnforcementConfigParams,
    response: {
      200: 'SslEnforcementResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: "Get project's SSL enforcement configuration.",
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-get-ssl-enforcement-config',
      security: [{ bearer: [] }],
    },
  })
  .put('/v1/projects/:ref/ssl-enforcement', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UpdateSslEnforcementConfigParams,
    body: 'SslEnforcementRequest',
    response: {
      200: 'SslEnforcementResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: "Update project's SSL enforcement configuration.",
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-update-ssl-enforcement-config',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/types/typescript', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GenerateTypescriptTypesParams,
    query: V1Model.v1GenerateTypescriptTypesQuery,
    response: {
      200: 'TypescriptResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: 'Generate TypeScript types',
      description: 'Returns the TypeScript types of your schema for use with supabase-js.',
      operationId: 'v1-generate-typescript-types',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/vanity-subdomain', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetVanitySubdomainConfigParams,
    response: {
      200: 'VanitySubdomainConfigResponseOutput',
      400: 'PlanGateErrorBody',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Domains'],
      summary: 'Gets current vanity subdomain config',
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-get-vanity-subdomain-config',
      security: [{ bearer: [] }],
    },
  })
  .delete('/v1/projects/:ref/vanity-subdomain', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1DeactivateVanitySubdomainConfigParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Domains'],
      summary: "Deletes a project's vanity subdomain configuration",
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-deactivate-vanity-subdomain-config',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/vanity-subdomain/check-availability', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1CheckVanitySubdomainAvailabilityParams,
    body: 'VanitySubdomainBody',
    response: {
      201: 'SubdomainAvailabilityResponseOutput',
      400: 'PlanGateErrorBody',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Domains'],
      summary: 'Checks vanity subdomain availability',
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-check-vanity-subdomain-availability',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/vanity-subdomain/activate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ActivateVanitySubdomainConfigParams,
    body: 'VanitySubdomainBody',
    response: {
      201: 'ActivateVanitySubdomainResponseOutput',
      400: 'PlanGateErrorBody',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Domains'],
      summary: 'Activates a vanity subdomain for a project.',
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-activate-vanity-subdomain-config',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/upgrade', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UpgradePostgresVersionParams,
    body: 'UpgradeDatabaseBody',
    response: {
      201: 'ProjectUpgradeInitiateResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: "Upgrades the project's Postgres version",
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-upgrade-postgres-version',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/upgrade/eligibility', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetPostgresUpgradeEligibilityParams,
    response: {
      200: 'ProjectUpgradeEligibilityResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: "Returns the project's eligibility for upgrades",
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-get-postgres-upgrade-eligibility',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/upgrade/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetPostgresUpgradeStatusParams,
    query: V1Model.v1GetPostgresUpgradeStatusQuery,
    response: {
      200: 'DatabaseUpgradeStatusResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: "Gets the latest status of the project's upgrade",
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-get-postgres-upgrade-status',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/readonly', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetReadonlyModeStatusParams,
    response: {
      200: 'ReadOnlyStatusResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: "Returns project's readonly mode status",
      operationId: 'v1-get-readonly-mode-status',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/readonly/temporary-disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1DisableReadonlyModeTemporarilyParams,
    response: { 201: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Database'],
      summary: "Disables project's readonly mode for the next 15 minutes",
      operationId: 'v1-disable-readonly-mode-temporarily',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/read-replicas/setup', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1SetupAReadReplicaParams,
    body: 'SetUpReadReplicaBody',
    response: {
      204: t.Void(),
      401: t.Void(),
      402: 'PlanGateErrorBody',
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: 'Set up a read replica',
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-setup-a-read-replica',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/read-replicas/remove', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1RemoveAReadReplicaParams,
    body: 'RemoveReadReplicaBody',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Database'],
      summary: 'Remove a read replica',
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-remove-a-read-replica',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/health', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetServicesHealthParams,
    query: V1Model.v1GetServicesHealthQuery,
    response: {
      200: V1Model.v1GetServicesHealthResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: "Gets project's service health status",
      operationId: 'v1-get-services-health',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/config/auth/signing-keys/legacy', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetLegacySigningKeyParams,
    response: { 200: 'SigningKeyResponseOutput', 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Auth'],
      summary:
        'Get the signing key information for the JWT secret imported as signing key for this project. This endpoint will be removed in the future, check for HTTP 404 Not Found.',
      operationId: 'v1-get-legacy-signing-key',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/config/auth/signing-keys/legacy', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1CreateLegacySigningKeyParams,
    response: { 201: 'SigningKeyResponseOutput', 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Auth'],
      summary:
        "Set up the project's existing JWT secret as an in_use JWT signing key. This endpoint will be removed in the future always check for HTTP 404 Not Found.",
      operationId: 'v1-create-legacy-signing-key',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/config/auth/signing-keys', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetProjectSigningKeysParams,
    response: { 200: 'SigningKeysResponseOutput', 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Auth'],
      summary: 'List all signing keys for the project',
      operationId: 'v1-get-project-signing-keys',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/config/auth/signing-keys', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1CreateProjectSigningKeyParams,
    body: 'CreateSigningKeyBody',
    response: { 201: 'SigningKeyResponseOutput', 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Auth'],
      summary: 'Create a new signing key for the project in standby status',
      operationId: 'v1-create-project-signing-key',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/config/auth/signing-keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetProjectSigningKeyParams,
    response: { 200: 'SigningKeyResponseOutput', 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Auth'],
      summary: 'Get information about a signing key',
      operationId: 'v1-get-project-signing-key',
      security: [{ bearer: [] }],
    },
  })
  .delete('/v1/projects/:ref/config/auth/signing-keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1RemoveProjectSigningKeyParams,
    response: { 200: 'SigningKeyResponseOutput', 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Auth'],
      summary:
        'Remove a signing key from a project. Only possible if the key has been in revoked status for a while.',
      operationId: 'v1-remove-project-signing-key',
      security: [{ bearer: [] }],
    },
  })
  .patch('/v1/projects/:ref/config/auth/signing-keys/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UpdateProjectSigningKeyParams,
    body: 'UpdateSigningKeyBody',
    response: { 200: 'SigningKeyResponseOutput', 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Auth'],
      summary: 'Update a signing key, mainly its status',
      operationId: 'v1-update-project-signing-key',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/config/auth', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetAuthServiceConfigParams,
    response: {
      200: 'AuthConfigResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Auth'],
      summary: "Gets project's auth config",
      operationId: 'v1-get-auth-service-config',
      security: [{ bearer: [] }],
    },
  })
  .patch('/v1/projects/:ref/config/auth', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UpdateAuthServiceConfigParams,
    body: 'UpdateAuthConfigBody',
    response: {
      200: 'AuthConfigResponseOutput',
      401: t.Void(),
      402: 'PlanGateErrorBody',
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Auth'],
      summary: "Updates a project's auth config",
      operationId: 'v1-update-auth-service-config',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/config/auth/third-party-auth', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ListProjectTpaIntegrationsParams,
    response: {
      200: V1Model.v1ListProjectTpaIntegrationsResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Auth'],
      summary: 'Lists all third-party auth integrations',
      operationId: 'v1-list-project-tpa-integrations',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/config/auth/third-party-auth', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1CreateProjectTpaIntegrationParams,
    body: 'CreateThirdPartyAuthBody',
    response: { 201: 'ThirdPartyAuthOutput', 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Auth'],
      summary: 'Creates a new third-party auth integration',
      operationId: 'v1-create-project-tpa-integration',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/config/auth/third-party-auth/:tpa_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetProjectTpaIntegrationParams,
    response: { 200: 'ThirdPartyAuthOutput', 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Auth'],
      summary: 'Get a third-party integration',
      operationId: 'v1-get-project-tpa-integration',
      security: [{ bearer: [] }],
    },
  })
  .delete('/v1/projects/:ref/config/auth/third-party-auth/:tpa_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1DeleteProjectTpaIntegrationParams,
    response: { 200: 'ThirdPartyAuthOutput', 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Auth'],
      summary: 'Removes a third-party auth integration',
      operationId: 'v1-delete-project-tpa-integration',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/pause', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1PauseAProjectParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Pauses the given project',
      operationId: 'v1-pause-a-project',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/restart', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1RestartAProjectParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Restarts the given project',
      operationId: 'v1-restart-a-project',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/restore', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ListAvailableRestoreVersionsParams,
    response: {
      200: 'GetProjectAvailableRestoreVersionsResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: 'Lists available restore versions for the given project',
      operationId: 'v1-list-available-restore-versions',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/restore', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1RestoreAProjectParams,
    response: {
      200: t.Void(),
      401: t.Void(),
      402: 'PlanGateErrorBody',
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: 'Restores the given project',
      operationId: 'v1-restore-a-project',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/restore/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1CancelAProjectRestorationParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Cancels the given project restoration',
      operationId: 'v1-cancel-a-project-restoration',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/billing/addons', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ListProjectAddonsParams,
    response: {
      200: 'ListProjectAddonsResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Billing'],
      summary: 'List billing addons and compute instance selections',
      description:
        'Returns the billing addons that are currently applied, including the active compute instance size, and lists every addon option that can be provisioned with pricing metadata.',
      operationId: 'v1-list-project-addons',
      security: [{ bearer: [] }],
    },
  })
  .patch('/v1/projects/:ref/billing/addons', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ApplyProjectAddonParams,
    body: 'ApplyProjectAddonBody',
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Billing'],
      summary: 'Apply or update billing addons, including compute instance size',
      description:
        'Selects an addon variant, for example scaling the project’s compute instance up or down, and applies it to the project.',
      operationId: 'v1-apply-project-addon',
      security: [{ bearer: [] }],
    },
  })
  .delete('/v1/projects/:ref/billing/addons/:addon_variant', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1RemoveProjectAddonParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Billing'],
      summary: 'Remove billing addons or revert compute instance sizing',
      description:
        'Disables the selected addon variant, including rolling the compute instance back to its previous size.',
      operationId: 'v1-remove-project-addon',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/claim-token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetProjectClaimTokenParams,
    response: {
      200: 'ProjectClaimTokenResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: 'Gets project claim token',
      operationId: 'v1-get-project-claim-token',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/claim-token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1CreateProjectClaimTokenParams,
    response: {
      200: 'CreateProjectClaimTokenResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: 'Creates project claim token',
      operationId: 'v1-create-project-claim-token',
      security: [{ bearer: [] }],
    },
  })
  .delete('/v1/projects/:ref/claim-token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1DeleteProjectClaimTokenParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Projects'],
      summary: 'Revokes project claim token',
      operationId: 'v1-delete-project-claim-token',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/advisors/performance', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetPerformanceAdvisorsParams,
    response: {
      200: 'V1ProjectAdvisorsResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Advisors'],
      summary: 'Gets project performance advisors.',
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.',
      operationId: 'v1-get-performance-advisors',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/advisors/security', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetSecurityAdvisorsParams,
    query: V1Model.v1GetSecurityAdvisorsQuery,
    response: {
      200: 'V1ProjectAdvisorsResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Advisors'],
      summary: 'Gets project security advisors.',
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.',
      operationId: 'v1-get-security-advisors',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/analytics/endpoints/logs.all', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetProjectLogsAllParams,
    response: { 401: t.Void(), 403: t.Void(), 410: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Analytics'],
      summary: "Gets project's logs",
      description:
        'This endpoint has been removed and always responds with `410 Gone`. Use `GET /v1/projects/{ref}/analytics/endpoints/logs` instead. See the [migration guide](https://supabase.com/changelog/48235-migration-of-supabase-management-api-logs-all-analytics-endpoint-to-logs-endpoint).',
      operationId: 'v1-get-project-logs-all',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/analytics/endpoints/logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetProjectLogsParams,
    query: V1Model.v1GetProjectLogsQuery,
    response: {
      200: 'AnalyticsResponseOutput',
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Analytics'],
      summary: "Gets all project's logs in a single log stream",
      description:
        "Executes an SQL or LQL query on the project's unified logs stream.\n\n  Either the `iso_timestamp_start` and `iso_timestamp_end` parameters must be provided.\n  If both are not provided, only the last 1 minute of logs will be queried.\n  The timestamp range must be no more than 24 hours and is rounded to the nearest minute. If the range is more than 24 hours, a validation error will be thrown.\n\n  Filter by the `source` column to specify specific log sources, such as edge_logs, postgres_logs, etc.\n\n  Note: SQL must be written in **ClickHouse SQL dialect**.\n",
      operationId: 'v1-get-project-logs',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/analytics/endpoints/logs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1PostProjectLogsParams,
    body: 'V1PostProjectLogsBody',
    response: {
      200: 'AnalyticsResponseOutput',
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Analytics'],
      summary: "Gets all project's logs in a single log stream",
      description:
        "Executes an SQL or LQL query on the project's unified logs stream.\n\n  Either the `iso_timestamp_start` and `iso_timestamp_end` parameters must be provided.\n  If both are not provided, only the last 1 minute of logs will be queried.\n  The timestamp range must be no more than 24 hours and is rounded to the nearest minute. If the range is more than 24 hours, a validation error will be thrown.\n\n  Filter by the `source` column to specify specific log sources, such as edge_logs, postgres_logs, etc.\n\n  Note: SQL must be written in **ClickHouse SQL dialect**.\n",
      operationId: 'v1-post-project-logs',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/analytics/endpoints/usage.api-counts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetProjectUsageApiCountParams,
    query: V1Model.v1GetProjectUsageApiCountQuery,
    response: {
      200: 'V1GetUsageApiCountResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Analytics'],
      summary: "Gets project's usage api counts",
      operationId: 'v1-get-project-usage-api-count',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/analytics/endpoints/usage.api-requests-count', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetProjectUsageRequestCountParams,
    response: {
      200: 'V1GetUsageApiRequestsCountResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Analytics'],
      summary: "Gets project's usage api requests count",
      operationId: 'v1-get-project-usage-request-count',
      security: [{ bearer: [] }],
    },
  })
  .get(
    '/v1/projects/:ref/analytics/endpoints/functions.combined-stats',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.v1GetProjectFunctionCombinedStatsParams,
      query: V1Model.v1GetProjectFunctionCombinedStatsQuery,
      response: {
        200: 'AnalyticsResponseOutput',
        401: t.Void(),
        403: t.Void(),
        429: t.Void(),
        500: t.Void(),
      },
      detail: {
        tags: ['Analytics'],
        summary: "Gets a project's function combined statistics",
        operationId: 'v1-get-project-function-combined-stats',
        security: [{ bearer: [] }],
      },
    },
  )
  .get('/v1/projects/:ref/analytics/endpoints/metrics', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ScrapeProjectMetricsParams,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Analytics'],
      summary: "Scrape a project's metrics",
      description:
        'Prometheus scrape endpoint. Returns metrics of a customer project in the Prometheus open exposition format.',
      operationId: 'v1-scrape-project-metrics',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/cli/login-role', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1CreateLoginRoleParams,
    body: 'CreateRoleBody',
    response: {
      201: 'CreateRoleResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: 'Create a login role for CLI with temporary password',
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-create-login-role',
      security: [{ bearer: [] }],
    },
  })
  .delete('/v1/projects/:ref/cli/login-role', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1DeleteLoginRolesParams,
    response: {
      200: 'DeleteRolesResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: 'Delete existing login roles used by CLI',
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-delete-login-roles',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/database/migrations', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ListMigrationHistoryParams,
    response: {
      200: 'V1ListMigrationsResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: 'List applied migration versions',
      operationId: 'v1-list-migration-history',
      security: [{ bearer: [] }],
    },
  })
  .put('/v1/projects/:ref/database/migrations', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UpsertAMigrationParams,
    headers: V1Model.v1UpsertAMigrationHeaders,
    body: 'V1UpsertMigrationBody',
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Database'],
      summary: 'Upsert a database migration without applying',
      operationId: 'v1-upsert-a-migration',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/database/migrations', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ApplyAMigrationParams,
    headers: V1Model.v1ApplyAMigrationHeaders,
    body: 'V1CreateMigrationBody',
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Database'],
      summary: 'Apply a database migration',
      operationId: 'v1-apply-a-migration',
      security: [{ bearer: [] }],
    },
  })
  .delete('/v1/projects/:ref/database/migrations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1RollbackMigrationsParams,
    query: V1Model.v1RollbackMigrationsQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Database'],
      summary: 'Rollback database migrations and remove them from history table',
      operationId: 'v1-rollback-migrations',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/database/migrations/:version', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetAMigrationParams,
    response: {
      200: 'V1GetMigrationResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: 'Fetch an existing entry from migration history',
      operationId: 'v1-get-a-migration',
      security: [{ bearer: [] }],
    },
  })
  .patch('/v1/projects/:ref/database/migrations/:version', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1PatchAMigrationParams,
    body: 'V1PatchMigrationBody',
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Database'],
      summary: 'Patch an existing entry in migration history',
      operationId: 'v1-patch-a-migration',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/database/query', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1RunAQueryParams,
    body: 'V1RunQueryBody',
    response: { 201: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Database'],
      summary: 'Run sql query',
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-run-a-query',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/database/query/read-only', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ReadOnlyQueryParams,
    body: 'V1ReadOnlyQueryBody',
    response: { 201: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Database'],
      summary: 'Run a sql query as supabase_read_only_user',
      description:
        'All entity references must be schema qualified.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-read-only-query',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/database/webhooks/enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1EnableDatabaseWebhookParams,
    response: { 201: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Database'],
      summary: 'Enables Database Webhooks on the project',
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.\n\nThis endpoint is currently in its **Beta** stage.',
      operationId: 'v1-enable-database-webhook',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/database/context', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetDatabaseMetadataParams,
    response: {
      200: 'GetProjectDbMetadataResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: 'Gets database metadata for the given project.',
      description:
        'This is an **experimental** endpoint. It is subject to change or removal in future versions. Use it with caution, as it may not remain supported or stable.',
      operationId: 'v1-get-database-metadata',
      security: [{ bearer: [] }],
    },
  })
  .patch('/v1/projects/:ref/database/password', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UpdateDatabasePasswordParams,
    body: 'V1UpdatePasswordBody',
    response: {
      200: 'V1UpdatePasswordResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: 'Updates the database password',
      operationId: 'v1-update-database-password',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/database/jit', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetJitAccessParams,
    response: {
      200: 'JitAccessResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: 'Get user-id to role mappings for JIT access',
      description: 'Mappings of roles a user can assume in the project database',
      operationId: 'v1-get-jit-access',
      security: [{ bearer: [] }],
    },
  })
  .put('/v1/projects/:ref/database/jit', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UpdateJitAccessParams,
    body: 'UpdateJitAccessBody',
    response: {
      200: 'JitAccessResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: 'Updates a user mapping for JIT access',
      description: 'Modifies the roles that can be assumed and for how long',
      operationId: 'v1-update-jit-access',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/database/jit', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1AuthorizeJitAccessParams,
    body: 'AuthorizeJitAccessBody',
    response: {
      200: 'JitAuthorizeAccessResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: 'Authorize user-id to role mappings for JIT access',
      description: 'Authorizes the request to assume a role in the project database',
      operationId: 'v1-authorize-jit-access',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/database/jit/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ListJitAccessParams,
    response: {
      200: 'JitListAccessResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: 'List all user-id to role mappings for JIT access',
      description: 'Mappings of roles a user can assume in the project database',
      operationId: 'v1-list-jit-access',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/database/jit/invite', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1InviteExternalJitAccessParams,
    body: 'InviteExternalUserJitAccessBody',
    response: {
      200: 'InviteExternalUserJitResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: 'Invites an external user to a database for JIT access',
      description:
        'Invites the external user and sets initial roles that can be assumed and for how long',
      operationId: 'v1-invite-external-jit-access',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/database/jit/invite/accept', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1AcceptInviteExternalJitAccessParams,
    body: 'AcceptInviteExternalUserJitAccessBody',
    response: { 200: 'JitAccessResponseOutput', 500: t.Void() },
    detail: {
      tags: ['Database'],
      summary: 'Accepts invitation for JIT database access',
      description: 'Accepts the invitation to JIT database access',
      operationId: 'v1-accept-invite-external-jit-access',
      security: [{ bearer: [] }],
    },
  })
  .delete('/v1/projects/:ref/database/jit/invite/:invite_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1DeleteInviteExternalJitAccessParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Database'],
      summary: 'Deletes the invite for an external user to a database for JIT access',
      description: 'Revokes and deletes the invitation',
      operationId: 'v1-delete-invite-external-jit-access',
      security: [{ bearer: [] }],
    },
  })
  .delete('/v1/projects/:ref/database/jit/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1DeleteJitAccessParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Database'],
      summary: 'Delete JIT access by user-id',
      description: 'Remove JIT mappings of a user, revoking all JIT database access',
      operationId: 'v1-delete-jit-access',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/database/openapi', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetDatabaseOpenapiParams,
    query: V1Model.v1GetDatabaseOpenapiQuery,
    response: {
      200: V1Model.v1GetDatabaseOpenapiResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: 'Get PostgREST OpenAPI spec',
      description:
        'Returns the PostgREST OpenAPI specification for the project. This is the replacement for querying `/rest/v1/` directly with the anon key.',
      operationId: 'v1-get-database-openapi',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/functions', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ListAllFunctionsParams,
    response: {
      200: V1Model.v1ListAllFunctionsResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Edge Functions'],
      summary: 'List all functions',
      description: "Returns all functions you've previously added to the specified project.",
      operationId: 'v1-list-all-functions',
      security: [{ bearer: [] }],
    },
  })
  .put('/v1/projects/:ref/functions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1BulkUpdateFunctionsParams,
    body: 'BulkUpdateFunctionBody',
    response: {
      200: 'BulkUpdateFunctionResponseOutput',
      401: t.Void(),
      402: 'PlanGateErrorBody',
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Edge Functions'],
      summary: 'Bulk update functions',
      description:
        'Bulk update functions. It will create a new function or replace existing. The operation is idempotent. NOTE: You will need to manually bump the version.',
      operationId: 'v1-bulk-update-functions',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/functions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1CreateAFunctionParams,
    query: V1Model.v1CreateAFunctionQuery,
    body: 'V1CreateFunctionBody',
    response: {
      201: 'FunctionResponseOutput',
      401: t.Void(),
      402: 'PlanGateErrorBody',
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Edge Functions'],
      summary: 'Create a function',
      description:
        'This endpoint is deprecated - use the deploy endpoint. Creates a function and adds it to the specified project.',
      operationId: 'v1-create-a-function',
      security: [{ bearer: [] }],
    },
  })
  .delete('/v1/projects/:ref/functions', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1DeleteAllFunctionsParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Edge Functions'],
      summary: 'Deletes all Edge Functions from a project',
      operationId: 'v1-delete-all-functions',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/functions/deploy', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1DeployAFunctionParams,
    query: V1Model.v1DeployAFunctionQuery,
    body: V1Model.v1DeployAFunctionBody,
    response: {
      201: 'DeployFunctionResponseOutput',
      401: t.Void(),
      402: 'PlanGateErrorBody',
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Edge Functions'],
      summary: 'Deploy a function',
      description: 'A new endpoint to deploy functions. It will create if function does not exist.',
      operationId: 'v1-deploy-a-function',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/functions/:function_slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetAFunctionParams,
    response: {
      200: 'FunctionSlugResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Edge Functions'],
      summary: 'Retrieve a function',
      description: 'Retrieves a function with the specified slug and project.',
      operationId: 'v1-get-a-function',
      security: [{ bearer: [] }],
    },
  })
  .delete('/v1/projects/:ref/functions/:function_slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1DeleteAFunctionParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Edge Functions'],
      summary: 'Delete a function',
      description: 'Deletes a function with the specified slug from the specified project.',
      operationId: 'v1-delete-a-function',
      security: [{ bearer: [] }],
    },
  })
  .patch('/v1/projects/:ref/functions/:function_slug', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UpdateAFunctionParams,
    query: V1Model.v1UpdateAFunctionQuery,
    body: 'V1UpdateFunctionBodyJson',
    response: {
      200: 'FunctionSlugResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Edge Functions'],
      summary: 'Update a function',
      description: 'Updates a function with the specified slug and project.',
      operationId: 'v1-update-a-function',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/functions/:function_slug/body', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetAFunctionBodyParams,
    response: { 200: 'StreamableFile', 401: t.Void(), 403: t.Void(), 429: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Edge Functions'],
      summary: 'Retrieve a function body',
      description: 'Retrieves a function body for the specified slug and project.',
      operationId: 'v1-get-a-function-body',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/storage/buckets', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ListAllBucketsParams,
    response: {
      200: V1Model.v1ListAllBucketsResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Storage'],
      summary: 'Lists all buckets',
      operationId: 'v1-list-all-buckets',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/config/disk', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetDatabaseDiskParams,
    response: {
      200: 'DiskResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get database disk attributes',
      operationId: 'v1-get-database-disk',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/config/disk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ModifyDatabaseDiskParams,
    body: 'DiskRequestBody',
    response: {
      201: t.Void(),
      401: t.Void(),
      402: 'PlanGateErrorBody',
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: 'Modify database disk',
      operationId: 'v1-modify-database-disk',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/config/disk/util', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetDiskUtilizationParams,
    response: {
      200: 'DiskUtilMetricsResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get disk utilization',
      operationId: 'v1-get-disk-utilization',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/config/disk/autoscale', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetProjectDiskAutoscaleConfigParams,
    response: {
      200: 'DiskAutoscaleConfigOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: 'Gets project disk autoscale config',
      operationId: 'v1-get-project-disk-autoscale-config',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/config/storage', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetStorageConfigParams,
    response: {
      200: 'StorageConfigResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Storage'],
      summary: "Gets project's storage config",
      operationId: 'v1-get-storage-config',
      security: [{ bearer: [] }],
    },
  })
  .patch('/v1/projects/:ref/config/storage', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UpdateStorageConfigParams,
    body: 'UpdateStorageConfigBody',
    response: {
      200: t.Void(),
      401: t.Void(),
      402: 'PlanGateErrorBody',
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Storage'],
      summary: "Updates project's storage config",
      operationId: 'v1-update-storage-config',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/config/database/pgbouncer', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetProjectPgbouncerConfigParams,
    response: {
      200: 'V1PgbouncerConfigResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: "Get project's pgbouncer config",
      operationId: 'v1-get-project-pgbouncer-config',
    },
  })
  .get('/v1/projects/:ref/config/database/pooler', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetPoolerConfigParams,
    response: {
      200: V1Model.v1GetPoolerConfigResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: "Gets project's supavisor config",
      operationId: 'v1-get-pooler-config',
      security: [{ bearer: [] }],
    },
  })
  .patch('/v1/projects/:ref/config/database/pooler', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UpdatePoolerConfigParams,
    body: 'UpdateSupavisorConfigBody',
    response: {
      200: 'UpdateSupavisorConfigResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: "Updates project's supavisor config",
      operationId: 'v1-update-pooler-config',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/config/database/postgres', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetPostgresConfigParams,
    response: {
      200: 'PostgresConfigResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: "Gets project's Postgres config",
      operationId: 'v1-get-postgres-config',
      security: [{ bearer: [] }],
    },
  })
  .put('/v1/projects/:ref/config/database/postgres', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UpdatePostgresConfigParams,
    body: 'UpdatePostgresConfigBody',
    response: {
      200: 'PostgresConfigResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: "Updates project's Postgres config",
      operationId: 'v1-update-postgres-config',
      security: [{ bearer: [] }],
    },
  })
  .patch('/v1/projects/:ref/config/database/postgres', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1PatchPostgresConfigParams,
    body: 'UpdatePostgresConfigBody',
    response: {
      200: 'PostgresConfigResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: "Partially updates project's Postgres config",
      operationId: 'v1-patch-postgres-config',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/config/realtime', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetRealtimeConfigParams,
    response: { 200: 'RealtimeConfigResponseOutput', 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Realtime'],
      summary: 'Gets realtime configuration',
      operationId: 'v1-get-realtime-config',
      security: [{ bearer: [] }],
    },
  })
  .patch('/v1/projects/:ref/config/realtime', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UpdateRealtimeConfigParams,
    body: 'UpdateRealtimeConfigBody',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Realtime'],
      summary: 'Updates realtime configuration',
      operationId: 'v1-update-realtime-config',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/config/realtime/shutdown', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ShutdownRealtimeParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Realtime'],
      summary: 'Shutdowns realtime connections for a project',
      operationId: 'v1-shutdown-realtime',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/config/auth/sso/providers', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ListAllSsoProviderParams,
    response: {
      200: 'ListProvidersResponseOutput',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Auth'],
      summary: 'Lists all SSO providers',
      operationId: 'v1-list-all-sso-provider',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/config/auth/sso/providers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1CreateASsoProviderParams,
    body: 'CreateProviderBody',
    response: {
      201: 'CreateProviderResponseOutput',
      401: t.Void(),
      402: 'PlanGateErrorBody',
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Auth'],
      summary: 'Creates a new SSO provider',
      operationId: 'v1-create-a-sso-provider',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/config/auth/sso/providers/:provider_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetASsoProviderParams,
    response: {
      200: 'GetProviderResponseOutput',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Auth'],
      summary: 'Gets a SSO provider by its UUID',
      operationId: 'v1-get-a-sso-provider',
      security: [{ bearer: [] }],
    },
  })
  .put('/v1/projects/:ref/config/auth/sso/providers/:provider_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UpdateASsoProviderParams,
    body: 'UpdateProviderBody',
    response: {
      200: 'UpdateProviderResponseOutput',
      401: t.Void(),
      402: 'PlanGateErrorBody',
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Auth'],
      summary: 'Updates a SSO provider by its UUID',
      operationId: 'v1-update-a-sso-provider',
      security: [{ bearer: [] }],
    },
  })
  .delete('/v1/projects/:ref/config/auth/sso/providers/:provider_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1DeleteASsoProviderParams,
    response: {
      200: 'DeleteProviderResponseOutput',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Auth'],
      summary: 'Removes a SSO provider by its UUID',
      operationId: 'v1-delete-a-sso-provider',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/database/backups', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ListAllBackupsParams,
    response: {
      200: 'V1BackupsResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: 'Lists all backups',
      operationId: 'v1-list-all-backups',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/database/backups/restore-pitr', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1RestorePitrBackupParams,
    body: 'V1RestorePitrBody',
    response: {
      201: t.Void(),
      400: 'PlanGateErrorBody',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: 'Restores a PITR backup for a database',
      operationId: 'v1-restore-pitr-backup',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/database/backups/restore-point', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetRestorePointParams,
    query: V1Model.v1GetRestorePointQuery,
    response: {
      200: 'V1RestorePointResponse',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: 'Get restore points for project',
      operationId: 'v1-get-restore-point',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/database/backups/restore-point', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1CreateRestorePointParams,
    body: 'V1RestorePointPostBody',
    response: { 201: 'V1RestorePointResponse', 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Database'],
      summary: 'Initiates a creation of a restore point for a database',
      operationId: 'v1-create-restore-point',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/database/backups/restore', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1RestorePhysicalBackupParams,
    body: 'V1RestoreBackupBody',
    response: { 201: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Database'],
      summary: 'Restores a physical backup for a database',
      operationId: 'v1-restore-physical-backup',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/projects/:ref/database/backups/schedule', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetBackupScheduleParams,
    response: {
      200: 'V1BackupScheduleResponseOutput',
      401: t.Void(),
      402: 'PlanGateErrorBody',
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: 'Gets the backup schedule for a project',
      operationId: 'v1-get-backup-schedule',
      security: [{ bearer: [] }],
    },
  })
  .patch('/v1/projects/:ref/database/backups/schedule', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UpdateBackupScheduleParams,
    body: 'V1UpdateBackupScheduleBody',
    response: {
      200: 'V1BackupScheduleResponseOutput',
      400: t.Void(),
      401: t.Void(),
      402: 'PlanGateErrorBody',
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Database'],
      summary: 'Updates the backup schedule time for a project',
      description:
        'Sets the time at which the daily backup runs. The change takes effect on the next backup window that includes the new time. If the new time has already passed for today, the first backup at the new time will occur the following day. It can only be updated 3 times per 24 hours.',
      operationId: 'v1-update-backup-schedule',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/projects/:ref/database/backups/undo', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1UndoParams,
    body: 'V1UndoBody',
    response: { 201: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Database'],
      summary: 'Initiates an undo to a given restore point',
      operationId: 'v1-undo',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/organizations/:slug/entitlements', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetOrganizationEntitlementsParams,
    response: {
      200: 'V1ListEntitlementsResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Get entitlements for an organization',
      description:
        'Returns the entitlements available to the organization based on their plan and any overrides.',
      operationId: 'v1-get-organization-entitlements',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/organizations/:slug/members', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ListOrganizationMembersParams,
    response: {
      200: V1Model.v1ListOrganizationMembersResponse200,
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: 'List members of an organization',
      operationId: 'v1-list-organization-members',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/organizations/:slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetAnOrganizationParams,
    response: {
      200: 'V1OrganizationSlugResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Gets information about the organization',
      operationId: 'v1-get-an-organization',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/organizations/:slug/project-claim/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetOrganizationProjectClaimParams,
    response: {
      200: 'OrganizationProjectClaimResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Organizations'],
      summary: 'Gets project details for the specified organization and claim token',
      operationId: 'v1-get-organization-project-claim',
      security: [{ bearer: [] }],
    },
  })
  .post('/v1/organizations/:slug/project-claim/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1ClaimProjectForOrganizationParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Organizations'],
      summary: 'Claims project for the specified organization',
      operationId: 'v1-claim-project-for-organization',
      security: [{ bearer: [] }],
    },
  })
  .get('/v1/organizations/:slug/projects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.v1GetAllProjectsForOrganizationParams,
    query: V1Model.v1GetAllProjectsForOrganizationQuery,
    response: {
      200: 'OrganizationProjectsResponseOutput',
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Projects'],
      summary: 'Gets all projects for the given organization',
      description:
        'Returns a paginated list of projects for the specified organization.\n\nThis endpoint uses offset-based pagination. Use the `offset` parameter to skip a number of projects and the `limit` parameter to control the number of projects returned per page.',
      operationId: 'v1-get-all-projects-for-organization',
      security: [{ bearer: [] }],
    },
  })
