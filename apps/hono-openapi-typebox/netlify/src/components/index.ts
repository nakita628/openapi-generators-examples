import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const CreateDatabaseRequestSchema = Type.Object(
  {
    region: Type.Optional(
      Type.String({
        description:
          "The region where the database should be created. Defaults to the site's functions region if not specified.",
      }),
    ),
  },
  { ref: 'createDatabaseRequest', description: 'Request body for creating a database' },
)

export type CreateDatabaseRequest = Static<typeof CreateDatabaseRequestSchema>

export const DatabaseResponseSchema = Type.Object(
  {
    connection_string: Type.Optional(
      Type.String({ description: 'The connection string for the database' }),
    ),
  },
  { ref: 'databaseResponse', description: 'Response containing the database connection string' },
)

export type DatabaseResponse = Static<typeof DatabaseResponseSchema>

export const CreateDatabaseBranchRequestSchema = Type.Object(
  {
    parent_branch_id: Type.Optional(
      Type.String({
        description:
          'The ID of the parent branch to create the new branch from. Defaults to the production branch if not specified.',
      }),
    ),
    branch_id: Type.String({ description: 'The branch identifier' }),
    metadata: Type.Optional(
      Type.Any({ description: 'Arbitrary metadata to associate with the branch' }),
    ),
  },
  {
    ref: 'createDatabaseBranchRequest',
    description: 'Request body for creating a database branch',
  },
)

export type CreateDatabaseBranchRequest = Static<typeof CreateDatabaseBranchRequestSchema>

export const DatabaseBranchResponseSchema = Type.Object(
  {
    connection_string: Type.Optional(
      Type.String({ description: 'The connection string for the database branch' }),
    ),
    metadata: Type.Optional(Type.Any({ description: 'Metadata associated with the branch' })),
  },
  {
    ref: 'databaseBranchResponse',
    description: 'Response containing the database branch connection string',
  },
)

export type DatabaseBranchResponse = Static<typeof DatabaseBranchResponseSchema>

export const DatabaseBranchComputeSchema = Type.Object(
  {
    current_state: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('idle')], {
        description: 'The current state of the compute endpoint',
      }),
    ),
    autoscaling_limit_min_cu: Type.Optional(
      Type.Number({ description: 'Minimum compute units for autoscaling' }),
    ),
    autoscaling_limit_max_cu: Type.Optional(
      Type.Number({ description: 'Maximum compute units for autoscaling' }),
    ),
    suspend_timeout_seconds: Type.Optional(
      Type.Integer({
        description: 'Seconds of inactivity before the compute endpoint is suspended',
      }),
    ),
    last_active: Type.Optional(
      Type.String({ description: 'When the compute endpoint was last active' }),
    ),
  },
  { ref: 'databaseBranchCompute', description: 'Compute endpoint status for a branch' },
)

export type DatabaseBranchCompute = Static<typeof DatabaseBranchComputeSchema>

export const DatabaseBranchDetailSchema = Type.Object(
  {
    branch_id: Type.Optional(Type.String({ description: 'The branch identifier' })),
    name: Type.Optional(Type.String({ description: 'The branch name' })),
    connection_string: Type.Optional(
      Type.String({ description: 'The connection string for the branch' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('init'),
          Type.Literal('creating'),
          Type.Literal('resetting'),
          Type.Literal('ready'),
          Type.Literal('archived'),
        ],
        { description: 'The current state of the branch' },
      ),
    ),
    logical_size_bytes: Type.Optional(
      Type.Integer({ description: 'The logical size of the branch in bytes' }),
    ),
    created_at: Type.Optional(Type.String({ description: 'When the branch was created' })),
    updated_at: Type.Optional(Type.String({ description: 'When the branch was last updated' })),
    last_active_at: Type.Optional(Type.String({ description: 'When the branch was last active' })),
    compute: Type.Optional(DatabaseBranchComputeSchema),
    metadata: Type.Optional(Type.Any({ description: 'Metadata associated with the branch' })),
  },
  { ref: 'databaseBranchDetail', description: 'Detailed information about a database branch' },
)

export type DatabaseBranchDetail = Static<typeof DatabaseBranchDetailSchema>

export const DatabaseBranchesResponseSchema = Type.Object(
  {
    branches: Type.Optional(
      Type.Array(DatabaseBranchDetailSchema, { description: 'List of database branches' }),
    ),
  },
  {
    ref: 'databaseBranchesResponse',
    description: 'Response containing a list of database branches',
  },
)

export type DatabaseBranchesResponse = Static<typeof DatabaseBranchesResponseSchema>

export const DatabaseSnapshotMetadataSchema = Type.Object(
  {
    deploy: Type.Optional(
      Type.Any({ description: 'Deploy information associated with the snapshot' }),
    ),
    source: Type.Optional(Type.String({ description: 'The source that created the snapshot' })),
  },
  { ref: 'databaseSnapshotMetadata', description: 'Metadata associated with a snapshot' },
)

export type DatabaseSnapshotMetadata = Static<typeof DatabaseSnapshotMetadataSchema>

export const CreateDatabaseSnapshotRequestSchema = Type.Object(
  {
    branch_id: Type.Optional(
      Type.String({
        description: 'The ID of the branch to snapshot. Defaults to "production" if not specified.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'A name for the snapshot' })),
    metadata: Type.Optional(DatabaseSnapshotMetadataSchema),
  },
  {
    ref: 'createDatabaseSnapshotRequest',
    description: 'Request body for creating a database snapshot',
  },
)

export type CreateDatabaseSnapshotRequest = Static<typeof CreateDatabaseSnapshotRequestSchema>

export const DatabaseSnapshotSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The unique identifier of the snapshot' })),
    source_branch_id: Type.Optional(
      Type.String({ description: 'The ID of the branch that was snapshotted' }),
    ),
    manual: Type.Optional(
      Type.Boolean({ description: 'Whether this snapshot was manually created' }),
    ),
    created_at: Type.Optional(Type.String({ description: 'When the snapshot was created' })),
    expires_at: Type.Optional(Type.String({ description: 'When the snapshot expires' })),
    timestamp: Type.Optional(
      Type.String({ description: 'The point-in-time timestamp of the snapshot' }),
    ),
    metadata: Type.Optional(DatabaseSnapshotMetadataSchema),
  },
  { ref: 'databaseSnapshot', description: 'A point-in-time snapshot of a database branch' },
)

export type DatabaseSnapshot = Static<typeof DatabaseSnapshotSchema>

export const DatabaseSnapshotsResponseSchema = Type.Object(
  {
    snapshots: Type.Optional(
      Type.Array(DatabaseSnapshotSchema, { description: 'List of database snapshots' }),
    ),
  },
  {
    ref: 'databaseSnapshotsResponse',
    description: 'Response containing a list of database snapshots',
  },
)

export type DatabaseSnapshotsResponse = Static<typeof DatabaseSnapshotsResponseSchema>

export const RestoreDatabaseSnapshotRequestSchema = Type.Object(
  {
    branch_id: Type.Optional(
      Type.String({
        description:
          'The ID of the branch to restore the snapshot to. Defaults to "production" if not specified.',
      }),
    ),
  },
  {
    ref: 'restoreDatabaseSnapshotRequest',
    description: 'Request body for restoring a database snapshot',
  },
)

export type RestoreDatabaseSnapshotRequest = Static<typeof RestoreDatabaseSnapshotRequestSchema>

export const DatabaseComputeSettingsRequestSchema = Type.Object(
  {
    min_cu: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0.25,
          maximum: 16,
          description:
            'Minimum compute units (0.25 to 16.0). Must be less than or equal to max_cu.',
        }),
        Type.Null(),
      ]),
    ),
    max_cu: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0.25,
          maximum: 16,
          description:
            'Maximum compute units (0.25 to 16.0). Must be greater than or equal to min_cu. max_cu - min_cu must not exceed 8.0.',
        }),
        Type.Null(),
      ]),
    ),
    sleep_timeout_seconds: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -1,
          description:
            'Seconds of inactivity before the compute endpoint is suspended. Use -1 for always on, or a non-negative value.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'databaseComputeSettingsRequest',
    description:
      'Request body for setting compute settings. All fields are optional; only provided fields are updated.',
  },
)

export type DatabaseComputeSettingsRequest = Static<typeof DatabaseComputeSettingsRequestSchema>

export const DatabaseComputeSettingsSchema = Type.Object(
  {
    min_cu: Type.Optional(Type.Number({ description: 'Minimum compute units' })),
    max_cu: Type.Optional(Type.Number({ description: 'Maximum compute units' })),
    sleep_timeout_seconds: Type.Optional(
      Type.Integer({ description: 'Seconds of inactivity before suspension' }),
    ),
  },
  { ref: 'databaseComputeSettings', description: 'Compute settings for a database or branch' },
)

export type DatabaseComputeSettings = Static<typeof DatabaseComputeSettingsSchema>

export const RunDatabaseMigrationsRequestSchema = Type.Object(
  {
    dry_run: Type.Optional(
      Type.Boolean({ description: 'If true, validates migrations without applying them.' }),
    ),
  },
  {
    ref: 'runDatabaseMigrationsRequest',
    description: 'Request body for running database migrations',
  },
)

export type RunDatabaseMigrationsRequest = Static<typeof RunDatabaseMigrationsRequestSchema>

export const ResetDatabaseBranchRequestSchema = Type.Object(
  {
    source_branch_id: Type.Optional(
      Type.String({
        description:
          'The ID of the branch to re-fork the target branch from. Defaults to "production" if not specified.',
      }),
    ),
  },
  {
    ref: 'resetDatabaseBranchRequest',
    description: 'Request body for resetting a database branch',
  },
)

export type ResetDatabaseBranchRequest = Static<typeof ResetDatabaseBranchRequestSchema>

export const ResetDatabaseBranchResponseSchema = Type.Object(
  {
    reset: Type.Optional(
      Type.Boolean({
        description:
          'Whether the branch was actually re-forked. False when the target was already in sync with the source and `force=true` was not set.',
      }),
    ),
    connection_string: Type.Optional(
      Type.String({ description: 'The connection string for the reset (or unchanged) branch' }),
    ),
    metadata: Type.Optional(Type.Any({ description: 'Metadata associated with the branch' })),
  },
  { ref: 'resetDatabaseBranchResponse', description: 'Response for a database branch reset' },
)

export type ResetDatabaseBranchResponse = Static<typeof ResetDatabaseBranchResponseSchema>

export const DatabaseMigrationSchema = Type.Object(
  {
    version: Type.Optional(Type.Integer({ description: 'The migration version number' })),
    name: Type.Optional(Type.String({ description: 'The migration name' })),
    path: Type.Optional(
      Type.String({ description: 'The path to the migration file in the deploy bundle' }),
    ),
    applied: Type.Optional(
      Type.Boolean({ description: 'Whether this migration has been applied to the branch' }),
    ),
  },
  { ref: 'databaseMigration', description: 'A migration available to a database branch' },
)

export type DatabaseMigration = Static<typeof DatabaseMigrationSchema>

export const ListDatabaseMigrationsResponseSchema = Type.Object(
  {
    migrations: Type.Optional(
      Type.Array(DatabaseMigrationSchema, { description: 'List of migrations' }),
    ),
  },
  {
    ref: 'listDatabaseMigrationsResponse',
    description: 'Response containing the list of migrations for a branch',
  },
)

export type ListDatabaseMigrationsResponse = Static<typeof ListDatabaseMigrationsResponseSchema>

export const DatabaseMigrationDetailSchema = Type.Object(
  {
    version: Type.Optional(Type.Integer({ description: 'The migration version number' })),
    name: Type.Optional(Type.String({ description: 'The migration name' })),
    path: Type.Optional(
      Type.String({ description: 'The path to the migration file in the deploy bundle' }),
    ),
    content: Type.Optional(Type.String({ description: 'The raw contents of the migration file' })),
  },
  { ref: 'databaseMigrationDetail', description: 'A migration with its file contents' },
)

export type DatabaseMigrationDetail = Static<typeof DatabaseMigrationDetailSchema>

export const DeployValidationsReportSecretScanResultSchema = Type.Object(
  {
    scannedFilesCount: Type.Optional(Type.Integer({ description: 'The number of files scanned' })),
    secretsScanMatches: Type.Optional(
      Type.Array(Type.String(), { description: 'The list of secrets scan matches' }),
    ),
  },
  { ref: 'DeployValidationsReport_SecretScanResult' },
)

export type DeployValidationsReportSecretScanResult = Static<
  typeof DeployValidationsReportSecretScanResultSchema
>

export const DeployValidationsReportSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The id of the deploy validations report' })),
    deploy_id: Type.Optional(Type.String({ description: 'The id of the deploy' })),
    secret_scan_result: Type.Optional(DeployValidationsReportSecretScanResultSchema),
  },
  { ref: 'DeployValidationsReport' },
)

export type DeployValidationsReport = Static<typeof DeployValidationsReportSchema>

export const SplitTestSetupSchema = Type.Object(
  { branch_tests: Type.Optional(Type.Object({})) },
  { ref: 'splitTestSetup' },
)

export type SplitTestSetup = Static<typeof SplitTestSetupSchema>

export const SplitTestSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    site_id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    branches: Type.Optional(Type.Array(Type.Object({}))),
    active: Type.Optional(Type.Boolean()),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
    unpublished_at: Type.Optional(Type.String()),
  },
  { ref: 'splitTest' },
)

export type SplitTest = Static<typeof SplitTestSchema>

export const SplitTestsSchema = Type.Array(SplitTestSchema, { ref: 'splitTests' })

export type SplitTests = Static<typeof SplitTestsSchema>

export const ServiceInstanceSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    config: Type.Optional(Type.Object({})),
    external_attributes: Type.Optional(Type.Object({})),
    service_slug: Type.Optional(Type.String()),
    service_path: Type.Optional(Type.String()),
    service_name: Type.Optional(Type.String()),
    env: Type.Optional(Type.Object({})),
    snippets: Type.Optional(Type.Array(Type.Object({}))),
    auth_url: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
  },
  { ref: 'serviceInstance' },
)

export type ServiceInstance = Static<typeof ServiceInstanceSchema>

export const ServiceSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    slug: Type.Optional(Type.String()),
    service_path: Type.Optional(Type.String()),
    long_description: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    events: Type.Optional(Type.Array(Type.Object({}))),
    tags: Type.Optional(Type.Array(Type.String())),
    icon: Type.Optional(Type.String()),
    manifest_url: Type.Optional(Type.String()),
    environments: Type.Optional(Type.Array(Type.String())),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
  },
  { ref: 'service' },
)

export type Service = Static<typeof ServiceSchema>

export const FunctionScheduleSchema = Type.Object(
  { name: Type.Optional(Type.String()), cron: Type.Optional(Type.String()) },
  { ref: 'functionSchedule' },
)

export type FunctionSchedule = Static<typeof FunctionScheduleSchema>

export const DeploySchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    site_id: Type.Optional(Type.String()),
    user_id: Type.Optional(Type.String()),
    build_id: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    ssl_url: Type.Optional(Type.String()),
    admin_url: Type.Optional(Type.String()),
    deploy_url: Type.Optional(Type.String()),
    deploy_ssl_url: Type.Optional(Type.String()),
    screenshot_url: Type.Optional(Type.String()),
    review_id: Type.Optional(Type.Number()),
    draft: Type.Optional(Type.Boolean()),
    required: Type.Optional(Type.Array(Type.String())),
    required_functions: Type.Optional(Type.Array(Type.String())),
    required_edge_functions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'An array of code_shas for the edge-function bundles that need to be uploaded to\ncomplete the deploy.\n',
      }),
    ),
    required_server: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The SHA256 digest of the deploy's Netlify Server bundle, when it still needs to\nbe uploaded to complete the deploy. A deploy has at most one server, so this\nholds either nothing or a single digest.\n",
      }),
    ),
    error_message: Type.Optional(Type.String()),
    branch: Type.Optional(Type.String()),
    commit_ref: Type.Optional(Type.String()),
    commit_url: Type.Optional(Type.String()),
    skipped: Type.Optional(Type.Boolean()),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
    published_at: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    context: Type.Optional(Type.String()),
    locked: Type.Optional(Type.Boolean()),
    review_url: Type.Optional(Type.String()),
    framework: Type.Optional(Type.String()),
    skew_protection_token: Type.Optional(Type.String()),
    function_schedules: Type.Optional(Type.Array(FunctionScheduleSchema)),
    functions_region: Type.Optional(
      Type.String({ description: 'The functions region for this deploy as an airport code.\n' }),
    ),
    functions_region_overrides: Type.Optional(
      Type.Array(
        Type.Object({ name: Type.Optional(Type.String()), region: Type.Optional(Type.String()) }),
        {
          description:
            'Functions in the deploy that explicitly specify their own region\n(airport code).\n',
        },
      ),
    ),
  },
  { ref: 'deploy' },
)

export type Deploy = Static<typeof DeploySchema>

export const RepoInfoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    provider: Type.Optional(Type.String()),
    deploy_key_id: Type.Optional(Type.String()),
    repo_path: Type.Optional(Type.String()),
    repo_branch: Type.Optional(Type.String()),
    dir: Type.Optional(Type.String()),
    functions_dir: Type.Optional(
      Type.String({
        description:
          'The directory where Netlify can find your compiled functions to deploy them. Defaults to netlify/functions if not set. You can also define and override this setting in your project’s netlify.toml file.',
      }),
    ),
    cmd: Type.Optional(
      Type.String({
        description:
          'The build command to run. This is the command that Netlify runs to build your site. If a site has a netlify.toml file with a build command it will override this value.',
      }),
    ),
    allowed_branches: Type.Optional(Type.Array(Type.String())),
    public_repo: Type.Optional(Type.Boolean()),
    private_logs: Type.Optional(Type.Boolean()),
    repo_url: Type.Optional(Type.String()),
    env: Type.Optional(Type.Record(Type.String(), Type.String())),
    installation_id: Type.Optional(Type.Integer()),
    stop_builds: Type.Optional(
      Type.Boolean({
        description:
          'When true, Netlify will not build your project automatically. You can build locally via the CLI and then publish new deploys manually via the CLI or the API.',
      }),
    ),
  },
  { ref: 'repoInfo' },
)

export type RepoInfo = Static<typeof RepoInfoSchema>

export const SiteSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    plan: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    custom_domain: Type.Optional(Type.String()),
    domain_aliases: Type.Optional(Type.Array(Type.String())),
    branch_deploy_custom_domain: Type.Optional(Type.String()),
    deploy_preview_custom_domain: Type.Optional(Type.String()),
    password: Type.Optional(Type.String()),
    notification_email: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    ssl_url: Type.Optional(Type.String()),
    admin_url: Type.Optional(Type.String()),
    screenshot_url: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
    user_id: Type.Optional(Type.String()),
    session_id: Type.Optional(Type.String()),
    ssl: Type.Optional(Type.Boolean()),
    force_ssl: Type.Optional(Type.Boolean()),
    managed_dns: Type.Optional(Type.Boolean()),
    deploy_url: Type.Optional(Type.String()),
    published_deploy: Type.Optional(DeploySchema),
    account_id: Type.Optional(Type.String()),
    account_name: Type.Optional(Type.String()),
    account_slug: Type.Optional(Type.String()),
    git_provider: Type.Optional(Type.String()),
    deploy_hook: Type.Optional(Type.String()),
    capabilities: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    processing_settings: Type.Optional(
      Type.Object({
        html: Type.Optional(Type.Object({ pretty_urls: Type.Optional(Type.Boolean()) })),
      }),
    ),
    build_settings: Type.Optional(RepoInfoSchema),
    id_domain: Type.Optional(Type.String()),
    default_hooks_data: Type.Optional(Type.Object({ access_token: Type.Optional(Type.String()) })),
    build_image: Type.Optional(Type.String()),
    prerender: Type.Optional(Type.String()),
    functions_region: Type.Optional(Type.String()),
    prevent_non_git_prod_deploys: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'site' },
)

export type Site = Static<typeof SiteSchema>

export const SiteSetupSchema = Type.Intersect(
  [SiteSchema, Type.Object({ repo: Type.Optional(RepoInfoSchema) })],
  { ref: 'siteSetup' },
)

export type SiteSetup = Static<typeof SiteSetupSchema>

export const SubmissionSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    number: Type.Optional(Type.Integer()),
    email: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    first_name: Type.Optional(Type.String()),
    last_name: Type.Optional(Type.String()),
    company: Type.Optional(Type.String()),
    summary: Type.Optional(Type.String()),
    body: Type.Optional(Type.String()),
    data: Type.Optional(Type.Object({})),
    created_at: Type.Optional(Type.String()),
    site_url: Type.Optional(Type.String()),
  },
  { ref: 'submission' },
)

export type Submission = Static<typeof SubmissionSchema>

export const EnvVarValueSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: "The environment variable value's universally unique ID" }),
    ),
    value: Type.Optional(
      Type.String({ description: "The environment variable's unencrypted value" }),
    ),
    context: Type.Optional(
      Type.Union(
        [
          Type.Literal('all'),
          Type.Literal('dev'),
          Type.Literal('dev-server'),
          Type.Literal('branch-deploy'),
          Type.Literal('deploy-preview'),
          Type.Literal('production'),
          Type.Literal('branch'),
        ],
        {
          description:
            'The deploy context in which this value will be used. `dev` refers to local development when running `netlify dev`.',
        },
      ),
    ),
    context_parameter: Type.Optional(
      Type.String({
        description:
          'An additional parameter for custom branches. Currently, this is used for specifying a branch name when `context=branch`.',
      }),
    ),
  },
  { ref: 'envVarValue', description: 'Environment variable value model definition' },
)

export type EnvVarValue = Static<typeof EnvVarValueSchema>

export const EnvVarUserSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: "The user's unique identifier" })),
    full_name: Type.Optional(Type.String({ description: "The user's full name (first and last)" })),
    email: Type.Optional(Type.String({ description: "The user's email address" })),
    avatar_url: Type.Optional(Type.String({ description: "A URL pointing to the user's avatar" })),
  },
  { ref: 'envVarUser' },
)

export type EnvVarUser = Static<typeof EnvVarUserSchema>

export const EnvVarSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description: 'The environment variable key, like ALGOLIA_ID (case-sensitive)',
      }),
    ),
    scopes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('builds'),
          Type.Literal('functions'),
          Type.Literal('runtime'),
          Type.Literal('post-processing'),
        ]),
        { description: 'The scopes that this environment variable is set to' },
      ),
    ),
    values: Type.Optional(
      Type.Array(EnvVarValueSchema, {
        description: 'An array of Value objects containing values and metadata',
      }),
    ),
    is_secret: Type.Optional(
      Type.Boolean({
        description:
          "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp of when the value was last updated',
      }),
    ),
    updated_by: Type.Optional(EnvVarUserSchema),
  },
  { ref: 'envVar', description: 'Environment variable model definition' },
)

export type EnvVar = Static<typeof EnvVarSchema>

export const FormSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    site_id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    paths: Type.Optional(Type.Array(Type.String())),
    submission_count: Type.Optional(Type.Integer()),
    fields: Type.Optional(Type.Array(Type.Object({}))),
    created_at: Type.Optional(Type.String()),
  },
  { ref: 'form' },
)

export type Form = Static<typeof FormSchema>

export const IdentityUserSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    aud: Type.Optional(Type.String()),
    role: Type.Optional(Type.String()),
    confirmed_at: Type.Optional(Type.String()),
    invited_at: Type.Optional(Type.String()),
    confirmation_sent_at: Type.Optional(Type.String()),
    recovery_sent_at: Type.Optional(Type.String()),
    email_change_sent_at: Type.Optional(Type.String()),
    last_sign_in_at: Type.Optional(Type.String()),
    app_metadata: Type.Optional(
      Type.Object({
        provider: Type.Optional(Type.String()),
        roles: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    user_metadata: Type.Optional(Type.Object({})),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
  },
  { ref: 'identityUser' },
)

export type IdentityUser = Static<typeof IdentityUserSchema>

export const HookTypeSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    events: Type.Optional(Type.Array(Type.String())),
    fields: Type.Optional(Type.Array(Type.Object({}))),
  },
  { ref: 'hookType' },
)

export type HookType = Static<typeof HookTypeSchema>

export const HookSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    site_id: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    event: Type.Optional(Type.String()),
    data: Type.Optional(Type.Object({})),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
    disabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'hook' },
)

export type Hook = Static<typeof HookSchema>

export const FileSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    sha: Type.Optional(Type.String()),
    mime_type: Type.Optional(Type.String()),
    size: Type.Optional(Type.Integer()),
  },
  { ref: 'file' },
)

export type File = Static<typeof FileSchema>

export const FunctionSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    sha: Type.Optional(Type.String()),
    region: Type.Optional(Type.String()),
  },
  { ref: 'function' },
)

export type Function = Static<typeof FunctionSchema>

export const SnippetSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    site_id: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    general: Type.Optional(Type.String()),
    general_position: Type.Optional(Type.String()),
    goal: Type.Optional(Type.String()),
    goal_position: Type.Optional(Type.String()),
  },
  { ref: 'snippet' },
)

export type Snippet = Static<typeof SnippetSchema>

export const PurgeSchema = Type.Object(
  {
    site_id: Type.Optional(Type.String()),
    site_slug: Type.Optional(Type.String()),
    cache_tags: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'purge' },
)

export type Purge = Static<typeof PurgeSchema>

export const DeployEnvironmentVariableSchema = Type.Object(
  {
    key: Type.String(),
    value: Type.String(),
    is_secret: Type.Boolean(),
    scopes: Type.Array(
      Type.Union([
        Type.Literal('builds'),
        Type.Literal('functions'),
        Type.Literal('runtime'),
        Type.Literal('post-processing'),
      ]),
    ),
  },
  { ref: 'deployEnvironmentVariable' },
)

export type DeployEnvironmentVariable = Static<typeof DeployEnvironmentVariableSchema>

export const FunctionRouteSchema = Type.Object(
  {
    pattern: Type.Optional(Type.String()),
    literal: Type.Optional(Type.String()),
    expression: Type.Optional(Type.String()),
    methods: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('GET'),
          Type.Literal('POST'),
          Type.Literal('PUT'),
          Type.Literal('PATCH'),
          Type.Literal('DELETE'),
          Type.Literal('OPTIONS'),
        ]),
      ),
    ),
    prefer_static: Type.Optional(Type.Boolean()),
  },
  { ref: 'functionRoute' },
)

export type FunctionRoute = Static<typeof FunctionRouteSchema>

export const ExcludedFunctionRouteSchema = Type.Object(
  {
    pattern: Type.Optional(Type.String()),
    literal: Type.Optional(Type.String()),
    expression: Type.Optional(Type.String()),
  },
  { ref: 'excludedFunctionRoute' },
)

export type ExcludedFunctionRoute = Static<typeof ExcludedFunctionRouteSchema>

export const TrafficRulesRateLimitConfigSchema = Type.Object(
  {
    algorithm: Type.Optional(Type.Literal('sliding_window')),
    window_size: Type.Optional(Type.Integer()),
    window_limit: Type.Optional(Type.Integer()),
  },
  { ref: 'trafficRulesRateLimitConfig' },
)

export type TrafficRulesRateLimitConfig = Static<typeof TrafficRulesRateLimitConfigSchema>

export const TrafficRulesAggregateConfigSchema = Type.Object(
  {
    keys: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Optional(Type.Union([Type.Literal('ip'), Type.Literal('domain')])),
        }),
      ),
    ),
  },
  { ref: 'trafficRulesAggregateConfig' },
)

export type TrafficRulesAggregateConfig = Static<typeof TrafficRulesAggregateConfigSchema>

export const TrafficRulesConfigSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Object({
        type: Type.Optional(Type.String()),
        config: Type.Optional(
          Type.Object({
            to: Type.Optional(Type.String()),
            rate_limit_config: Type.Optional(TrafficRulesRateLimitConfigSchema),
            aggregate: Type.Optional(TrafficRulesAggregateConfigSchema),
          }),
        ),
      }),
    ),
  },
  { ref: 'trafficRulesConfig' },
)

export type TrafficRulesConfig = Static<typeof TrafficRulesConfigSchema>

export const FunctionConfigSchema = Type.Object(
  {
    display_name: Type.Optional(Type.String()),
    generator: Type.Optional(Type.String()),
    build_data: Type.Optional(Type.Object({})),
    memory: Type.Optional(
      Type.Integer({
        description: "The function's memory allocation in MB. Mutually exclusive with `vcpu`.\n",
      }),
    ),
    routes: Type.Optional(Type.Array(FunctionRouteSchema)),
    excluded_routes: Type.Optional(Type.Array(ExcludedFunctionRouteSchema)),
    priority: Type.Optional(Type.Integer()),
    region: Type.Optional(Type.String()),
    traffic_rules: Type.Optional(TrafficRulesConfigSchema),
    vcpu: Type.Optional(
      Type.Number({
        description: 'Number of vCPUs to provision for the function. Allowed range is\n0.5–2.\n',
      }),
    ),
    event_subscriptions: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'functionConfig' },
)

export type FunctionConfig = Static<typeof FunctionConfigSchema>

export const DeployFilesSchema = Type.Object(
  {
    files: Type.Optional(
      Type.Object(
        {},
        { description: 'A hash mapping file paths to SHA1 digests of the file contents.' },
      ),
    ),
    zip: Type.Optional(
      Type.String({
        description:
          "A zip file containing the site files to deploy. Alternative to 'files'.\nTo use this field, set Content-Type to 'application/json' and include the zip content here.\nAlternatively, you can set Content-Type to 'application/zip' and send the zip as the raw request body (not as JSON).\n",
      }),
    ),
    draft: Type.Optional(Type.Boolean()),
    async: Type.Optional(Type.Boolean()),
    functions: Type.Optional(Type.Object({})),
    edge_functions: Type.Optional(
      Type.Object(
        {},
        {
          description:
            "A hash mapping edge-function bundle formats to the code_sha of each bundle. The\nresponse's required_edge_functions lists which of these still need to be uploaded.\n",
        },
      ),
    ),
    server: Type.Optional(
      Type.Object(
        {
          sha: Type.String({ description: 'The SHA256 digest of the server bundle.' }),
          region: Type.Optional(
            Type.String({
              description:
                'Where the server runs. Defaults to the region configured at the site level\nwhen absent.\n',
            }),
          ),
          instance_size: Type.Optional(
            Type.Union([Type.Literal('small'), Type.Literal('medium'), Type.Literal('large')], {
              description:
                'The size of the instances the server runs on. A default size is used when\nabsent.\n',
            }),
          ),
          routes: Type.Optional(
            Type.Array(FunctionRouteSchema, { description: 'The paths the server handles.' }),
          ),
          excluded_routes: Type.Optional(
            Type.Array(ExcludedFunctionRouteSchema, {
              description: 'Paths within `routes` that the server does not handle.',
            }),
          ),
          runtime_version: Type.Optional(
            Type.String({
              description:
                'The runtime version the server was built for, such as `nodejs24.x`. A\ndefault version is used when absent.\n',
            }),
          ),
          scale: Type.Optional(
            Type.Object(
              {
                min: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      minimum: 0,
                      description:
                        'The minimum number of instances the server keeps running. Defaults to 0\nwhen absent.\n',
                    }),
                    Type.Null(),
                  ]),
                ),
                max: Type.Optional(
                  Type.Union([
                    Type.Integer({
                      minimum: 1,
                      description:
                        "The maximum number of instances the server scales to. Defaults to the\nhighest the account's plan allows when absent.\n",
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: 'How many instances of the server run.' },
            ),
          ),
        },
        {
          description:
            "The deploy's Netlify Server. A deploy has at most one. The response's\nrequired_server says whether it still needs to be uploaded.\n",
        },
      ),
    ),
    function_schedules: Type.Optional(Type.Array(FunctionScheduleSchema)),
    functions_config: Type.Optional(Type.Record(Type.String(), FunctionConfigSchema)),
    branch: Type.Optional(Type.String()),
    framework: Type.Optional(Type.String()),
    framework_version: Type.Optional(Type.String()),
    environment: Type.Optional(
      Type.Array(DeployEnvironmentVariableSchema, {
        description:
          'A list of deploy-specific environment variable data. Data specified this way applies only\nto this specific deploy and is merged into any existing environment variables set on the\naccount and site.\n\nDeploy-specific environment variable data takes precedence over account and site\nenvironment variable data: For example, a deploy-specific variable with the key `NODE_ENV`\nwill take priority over any existing site- and account-level environment variable data\nwith the key `NODE_ENV`.\n\nEnvironment variable data may be provided at one of two times:\n\n- When creating a new Deploy with deploy files (most common)\n- When finalizing an existing Deploy with deploy files\n\nOnce set, environment variables for a specific deploy cannot be modified. Subsequent\nattempts to modify environment variable data for a deploy will be ignored.\n',
      }),
    ),
  },
  {
    ref: 'deployFiles',
    description:
      "Deploy files can be provided in two ways:\n1. As a JSON object using 'files' (a hash mapping file paths to SHA1 digests), OR\n2. As a zip file using one of these methods:\n   - Set Content-Type to 'application/zip' and send the zip file as the raw request body\n   - Include the zip file content in the 'zip' field of this JSON object with Content-Type 'application/json'\n",
  },
)

export type DeployFiles = Static<typeof DeployFilesSchema>

export const PluginParamsSchema = Type.Object(
  { pinned_version: Type.Optional(Type.String()) },
  { ref: 'pluginParams' },
)

export type PluginParams = Static<typeof PluginParamsSchema>

export const PluginSchema = Type.Object(
  { package: Type.Optional(Type.String()), pinned_version: Type.Optional(Type.String()) },
  { ref: 'plugin' },
)

export type Plugin = Static<typeof PluginSchema>

export const BuildStatusSchema = Type.Object(
  {
    active: Type.Optional(Type.Integer()),
    pending_concurrency: Type.Optional(Type.Integer()),
    enqueued: Type.Optional(Type.Integer()),
    build_count: Type.Optional(Type.Integer()),
    minutes: Type.Optional(
      Type.Object({
        current: Type.Optional(Type.Integer()),
        current_average_sec: Type.Optional(Type.Integer()),
        previous: Type.Optional(Type.Integer()),
        period_start_date: Type.Optional(Type.String()),
        period_end_date: Type.Optional(Type.String()),
        last_updated_at: Type.Optional(Type.String()),
        included_minutes: Type.Optional(Type.String()),
        included_minutes_with_packs: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'buildStatus' },
)

export type BuildStatus = Static<typeof BuildStatusSchema>

export const BuildSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    deploy_id: Type.Optional(Type.String()),
    sha: Type.Optional(Type.String()),
    done: Type.Optional(Type.Boolean()),
    error: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String()),
  },
  { ref: 'build' },
)

export type Build = Static<typeof BuildSchema>

export const BuildLogMsgSchema = Type.Object(
  {
    message: Type.Optional(Type.String()),
    error: Type.Optional(Type.Boolean()),
    section: Type.Optional(
      Type.Union([
        Type.Literal('initializing'),
        Type.Literal('building'),
        Type.Literal('deploying'),
        Type.Literal('cleanup'),
        Type.Literal('postprocessing'),
      ]),
    ),
  },
  { ref: 'buildLogMsg' },
)

export type BuildLogMsg = Static<typeof BuildLogMsgSchema>

export const PluginRunDataSchema = Type.Object(
  {
    package: Type.Optional(Type.String()),
    version: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    reporting_event: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    summary: Type.Optional(Type.String()),
    text: Type.Optional(Type.String()),
  },
  { ref: 'pluginRunData' },
)

export type PluginRunData = Static<typeof PluginRunDataSchema>

export const PluginRunSchema = Type.Intersect(
  [PluginRunDataSchema, Type.Object({ deploy_id: Type.Optional(Type.String()) })],
  { ref: 'pluginRun' },
)

export type PluginRun = Static<typeof PluginRunSchema>

export const MetadataSchema = Type.Object({}, { ref: 'metadata' })

export type Metadata = Static<typeof MetadataSchema>

export const DnsZoneSetupSchema = Type.Object(
  {
    account_slug: Type.Optional(Type.String()),
    site_id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'dnsZoneSetup' },
)

export type DnsZoneSetup = Static<typeof DnsZoneSetupSchema>

export const DnsRecordSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    hostname: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
    ttl: Type.Optional(Type.Integer()),
    priority: Type.Optional(Type.Integer()),
    dns_zone_id: Type.Optional(Type.String()),
    site_id: Type.Optional(Type.String()),
    flag: Type.Optional(Type.Integer()),
    tag: Type.Optional(Type.String()),
    managed: Type.Optional(Type.Boolean()),
  },
  { ref: 'dnsRecord' },
)

export type DnsRecord = Static<typeof DnsRecordSchema>

export const DnsZoneSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    errors: Type.Optional(Type.Array(Type.String())),
    supported_record_types: Type.Optional(Type.Array(Type.String())),
    user_id: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
    records: Type.Optional(Type.Array(DnsRecordSchema)),
    dns_servers: Type.Optional(Type.Array(Type.String())),
    account_id: Type.Optional(Type.String()),
    site_id: Type.Optional(Type.String()),
    account_slug: Type.Optional(Type.String()),
    account_name: Type.Optional(Type.String()),
    domain: Type.Optional(Type.String()),
    ipv6_enabled: Type.Optional(Type.Boolean()),
    dedicated: Type.Optional(Type.Boolean()),
  },
  { ref: 'dnsZone' },
)

export type DnsZone = Static<typeof DnsZoneSchema>

export const DnsZonesSchema = Type.Array(DnsZoneSchema, { ref: 'dnsZones' })

export type DnsZones = Static<typeof DnsZonesSchema>

export const DnsRecordCreateSchema = Type.Object(
  {
    type: Type.Optional(Type.String()),
    hostname: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
    ttl: Type.Optional(Type.Integer()),
    priority: Type.Optional(Type.Integer()),
    weight: Type.Optional(Type.Integer()),
    port: Type.Optional(Type.Integer()),
    flag: Type.Optional(Type.Integer()),
    tag: Type.Optional(Type.String()),
  },
  { ref: 'dnsRecordCreate' },
)

export type DnsRecordCreate = Static<typeof DnsRecordCreateSchema>

export const DnsRecordsSchema = Type.Array(DnsRecordSchema, { ref: 'dnsRecords' })

export type DnsRecords = Static<typeof DnsRecordsSchema>

export const SniCertificateSchema = Type.Object(
  {
    state: Type.Optional(Type.String()),
    domains: Type.Optional(Type.Array(Type.String())),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
    expires_at: Type.Optional(Type.String()),
  },
  { ref: 'sniCertificate' },
)

export type SniCertificate = Static<typeof SniCertificateSchema>

export const TicketSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    client_id: Type.Optional(Type.String()),
    authorized: Type.Optional(Type.Boolean()),
    created_at: Type.Optional(Type.String()),
  },
  { ref: 'ticket' },
)

export type Ticket = Static<typeof TicketSchema>

export const AccessTokenSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    access_token: Type.Optional(Type.String()),
    user_id: Type.Optional(Type.String()),
    user_email: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String()),
  },
  { ref: 'accessToken' },
)

export type AccessToken = Static<typeof AccessTokenSchema>

export const AssetSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    site_id: Type.Optional(Type.String()),
    creator_id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    content_type: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    key: Type.Optional(Type.String()),
    visibility: Type.Optional(Type.String()),
    size: Type.Optional(Type.Integer()),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
  },
  { ref: 'asset' },
)

export type Asset = Static<typeof AssetSchema>

export const AssetFormSchema = Type.Object(
  {
    url: Type.Optional(Type.String()),
    fields: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'assetForm' },
)

export type AssetForm = Static<typeof AssetFormSchema>

export const AssetSignatureSchema = Type.Object(
  { form: Type.Optional(AssetFormSchema), asset: Type.Optional(AssetSchema) },
  { ref: 'assetSignature' },
)

export type AssetSignature = Static<typeof AssetSignatureSchema>

export const AssetPublicSignatureSchema = Type.Object(
  { url: Type.Optional(Type.String()) },
  { ref: 'assetPublicSignature' },
)

export type AssetPublicSignature = Static<typeof AssetPublicSignatureSchema>

export const DeployKeySchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    public_key: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String()),
  },
  { ref: 'deployKey' },
)

export type DeployKey = Static<typeof DeployKeySchema>

export const MemberSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    full_name: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    avatar: Type.Optional(Type.String()),
    role: Type.Optional(Type.String()),
  },
  { ref: 'member' },
)

export type Member = Static<typeof MemberSchema>

export const PaymentMethodSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    method_name: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    data: Type.Optional(
      Type.Object({
        card_type: Type.Optional(Type.String()),
        last4: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
      }),
    ),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
  },
  { ref: 'paymentMethod' },
)

export type PaymentMethod = Static<typeof PaymentMethodSchema>

export const AccountTypeSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    capabilities: Type.Optional(Type.Object({})),
    monthly_dollar_price: Type.Optional(Type.Integer()),
    yearly_dollar_price: Type.Optional(Type.Integer()),
    monthly_seats_addon_dollar_price: Type.Optional(Type.Integer()),
    yearly_seats_addon_dollar_price: Type.Optional(Type.Integer()),
  },
  { ref: 'accountType' },
)

export type AccountType = Static<typeof AccountTypeSchema>

export const AccountSetupSchema = Type.Object(
  {
    name: Type.String(),
    type_id: Type.String(),
    payment_method_id: Type.Optional(Type.String()),
    period: Type.Optional(Type.Union([Type.Literal('monthly'), Type.Literal('yearly')])),
    extra_seats_block: Type.Optional(Type.Integer()),
  },
  { ref: 'accountSetup' },
)

export type AccountSetup = Static<typeof AccountSetupSchema>

export const AccountUpdateSetupSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    slug: Type.Optional(Type.String()),
    type_id: Type.Optional(Type.String()),
    extra_seats_block: Type.Optional(Type.Integer()),
    billing_name: Type.Optional(Type.String()),
    billing_email: Type.Optional(Type.String()),
    billing_details: Type.Optional(Type.String()),
  },
  { ref: 'accountUpdateSetup' },
)

export type AccountUpdateSetup = Static<typeof AccountUpdateSetupSchema>

export const AccountAddMemberSetupSchema = Type.Object(
  {
    role: Type.Optional(
      Type.Union([
        Type.Literal('Owner'),
        Type.Literal('Developer'),
        Type.Literal('Billing Admin'),
        Type.Literal('Reviewer'),
      ]),
    ),
    email: Type.Optional(Type.String()),
  },
  { ref: 'accountAddMemberSetup' },
)

export type AccountAddMemberSetup = Static<typeof AccountAddMemberSetupSchema>

export const AccountUpdateMemberSetupSchema = Type.Object(
  {
    role: Type.Optional(
      Type.Union([
        Type.Literal('Owner'),
        Type.Literal('Developer'),
        Type.Literal('Billing Admin'),
        Type.Literal('Reviewer'),
      ]),
    ),
    site_access: Type.Optional(
      Type.Union([Type.Literal('all'), Type.Literal('none'), Type.Literal('selected')]),
    ),
    site_ids: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'accountUpdateMemberSetup' },
)

export type AccountUpdateMemberSetup = Static<typeof AccountUpdateMemberSetupSchema>

export const AccountUsageCapabilitySchema = Type.Object(
  { included: Type.Optional(Type.Integer()), used: Type.Optional(Type.Integer()) },
  { ref: 'accountUsageCapability' },
)

export type AccountUsageCapability = Static<typeof AccountUsageCapabilitySchema>

export const AccountMembershipSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    slug: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    capabilities: Type.Optional(
      Type.Object({
        sites: Type.Optional(AccountUsageCapabilitySchema),
        collaborators: Type.Optional(AccountUsageCapabilitySchema),
      }),
    ),
    billing_name: Type.Optional(Type.String()),
    billing_email: Type.Optional(Type.String()),
    billing_details: Type.Optional(Type.String()),
    billing_period: Type.Optional(Type.String()),
    payment_method_id: Type.Optional(Type.String()),
    type_name: Type.Optional(Type.String()),
    type_id: Type.Optional(Type.String()),
    owner_ids: Type.Optional(Type.Array(Type.String())),
    roles_allowed: Type.Optional(Type.Array(Type.String())),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
  },
  { ref: 'accountMembership' },
)

export type AccountMembership = Static<typeof AccountMembershipSchema>

export const AuditLogSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    account_id: Type.Optional(Type.String()),
    payload: Type.Optional(
      Type.Object(
        {
          actor_id: Type.Optional(Type.String()),
          actor_name: Type.Optional(Type.String()),
          actor_email: Type.Optional(Type.String()),
          action: Type.Optional(Type.String()),
          timestamp: Type.Optional(Type.String()),
          log_type: Type.Optional(Type.String()),
        },
        { additionalProperties: Type.Object({}) },
      ),
    ),
  },
  { ref: 'auditLog' },
)

export type AuditLog = Static<typeof AuditLogSchema>

export const AgentRunnerUserSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    full_name: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    avatar_url: Type.Optional(Type.String()),
  },
  { ref: 'agentRunnerUser' },
)

export type AgentRunnerUser = Static<typeof AgentRunnerUserSchema>

export const AgentRunnerSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    site_id: Type.Optional(Type.String()),
    parent_agent_runner_id: Type.Optional(Type.String()),
    state: Type.Optional(
      Type.String({
        description:
          'One of `new`, `running`, `await_input`, `interrupted`, `error`, `done`, `cancelled` or `archived`.',
      }),
    ),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
    done_at: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    branch: Type.Optional(Type.String()),
    result_branch: Type.Optional(Type.String()),
    pr_url: Type.Optional(Type.String()),
    pr_branch: Type.Optional(Type.String()),
    pr_state: Type.Optional(
      Type.String({ description: 'One of `open`, `draft`, `merged` or `closed`.' }),
    ),
    pr_number: Type.Optional(Type.Integer()),
    pr_is_being_created: Type.Optional(Type.Boolean()),
    pr_error: Type.Optional(Type.String()),
    current_task: Type.Optional(
      Type.String({ description: 'What the agent is working on in the active session.' }),
    ),
    result_diff: Type.Optional(Type.String()),
    sha: Type.Optional(Type.String()),
    merge_commit_sha: Type.Optional(Type.String()),
    merge_commit_error: Type.Optional(Type.String()),
    merge_commit_is_being_created: Type.Optional(Type.Boolean()),
    base_deploy_id: Type.Optional(Type.String()),
    attached_file_keys: Type.Optional(Type.Array(Type.String())),
    active_session_created_at: Type.Optional(Type.String()),
    has_result_diff: Type.Optional(
      Type.Boolean({
        description:
          'Whether the run has changes, available from `GET /agent_runners/{agent_runner_id}/diff`.',
      }),
    ),
    latest_session_deploy_id: Type.Optional(Type.String()),
    latest_session_deploy_url: Type.Optional(Type.String()),
    preview_state: Type.Optional(
      Type.String({
        description:
          'State of the deploy building the latest preview. Null until that deploy exists; `ready` once the preview is live.',
      }),
    ),
    user: Type.Optional(AgentRunnerUserSchema),
  },
  { ref: 'agentRunner' },
)

export type AgentRunner = Static<typeof AgentRunnerSchema>

export const AgentRunnerSetupSchema = Type.Object(
  {
    prompt: Type.String(),
    branch: Type.Optional(
      Type.String({
        description: "Branch to start from. Defaults to the site's production branch.",
      }),
    ),
    deploy_id: Type.Optional(
      Type.String({ description: 'Deploy to start from. Takes precedence over `branch`.' }),
    ),
    agent: Type.Optional(
      Type.String({ description: 'Agent to run, for example `claude` or `codex`.' }),
    ),
    model: Type.Optional(
      Type.String({ description: 'Model for the agent to use. Omit to let Netlify choose.' }),
    ),
    effort: Type.Optional(
      Type.Union([Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')], {
        description: 'Reasoning effort. Omit to let the agent decide.',
      }),
    ),
    mode: Type.Optional(
      Type.Union([Type.Literal('normal'), Type.Literal('ask')], {
        description:
          '`normal` (the default) changes code; `ask` answers questions without changing code.',
      }),
    ),
  },
  { ref: 'agentRunnerSetup' },
)

export type AgentRunnerSetup = Static<typeof AgentRunnerSetupSchema>

export const AgentRunnerSessionConfigSchema = Type.Object(
  { agent: Type.Optional(Type.String()), model: Type.Optional(Type.String()) },
  { ref: 'agentRunnerSessionConfig' },
)

export type AgentRunnerSessionConfig = Static<typeof AgentRunnerSessionConfigSchema>

export const AgentRunnerSessionUsageSchema = Type.Object(
  {
    total_input_tokens: Type.Optional(Type.Integer()),
    total_output_tokens: Type.Optional(Type.Integer()),
    total_cached_input_tokens: Type.Optional(Type.Integer()),
    total_cached_output_tokens: Type.Optional(Type.Integer()),
    total_tokens: Type.Optional(Type.Integer()),
    total_credits_cost: Type.Optional(Type.Number({ description: 'Credits the session used.' })),
  },
  { ref: 'agentRunnerSessionUsage' },
)

export type AgentRunnerSessionUsage = Static<typeof AgentRunnerSessionUsageSchema>

export const AgentRunnerSessionInteractionSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description:
          'One of `question`, `authorization` or `setup_request`. Only questions can be answered; the others can only be skipped.',
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'One of `pending`, `answered` or `skipped`.' }),
    ),
    payload: Type.Optional(
      Type.Any({
        description:
          'For a question, an array of questions, each with `question`, an optional `header`, `multiSelect` and `options` (each with `label` and an optional `description`). For `authorization` and `setup_request`, an object describing the request.',
      }),
    ),
    response: Type.Optional(
      Type.Array(Type.Any(), {
        description: 'Answers aligned to `payload`; null entries were skipped.',
      }),
    ),
  },
  { ref: 'agentRunnerSessionInteraction' },
)

export type AgentRunnerSessionInteraction = Static<typeof AgentRunnerSessionInteractionSchema>

export const AgentRunnerSessionStepSchema = Type.Object(
  { title: Type.Optional(Type.String()), message: Type.Optional(Type.String()) },
  { ref: 'agentRunnerSessionStep' },
)

export type AgentRunnerSessionStep = Static<typeof AgentRunnerSessionStepSchema>

export const AgentRunnerSessionSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    agent_runner_id: Type.Optional(Type.String()),
    dev_server_id: Type.Optional(Type.String()),
    state: Type.Optional(
      Type.String({
        description:
          'One of `new`, `running`, `await_input`, `interrupted`, `error`, `done` or `cancelled`.',
      }),
    ),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
    done_at: Type.Optional(Type.String()),
    paused_at: Type.Optional(
      Type.String({
        description: 'When the session paused waiting on an interaction. Null once it resumes.',
      }),
    ),
    title: Type.Optional(Type.String()),
    prompt: Type.Optional(Type.String()),
    agent_config: Type.Optional(AgentRunnerSessionConfigSchema),
    result: Type.Optional(Type.String({ description: "The agent's summary of what it did." })),
    result_diff: Type.Optional(Type.String()),
    commit_sha: Type.Optional(Type.String()),
    deploy_id: Type.Optional(Type.String()),
    deploy_url: Type.Optional(Type.String({ description: "URL of the session's deploy preview." })),
    duration: Type.Optional(Type.Integer()),
    usage: Type.Optional(AgentRunnerSessionUsageSchema),
    interactions: Type.Optional(
      Type.Record(Type.String(), AgentRunnerSessionInteractionSchema, {
        description:
          "Questions and requests from the agent, keyed by reference ID. A pending one pauses the session in `await_input` until it's answered or skipped.",
      }),
    ),
    steps: Type.Optional(Type.Array(AgentRunnerSessionStepSchema)),
    user: Type.Optional(AgentRunnerUserSchema),
    attached_file_keys: Type.Optional(Type.Array(Type.String())),
    result_zip_file_name: Type.Optional(Type.String()),
    is_published: Type.Optional(Type.Boolean()),
  },
  { ref: 'agentRunnerSession' },
)

export type AgentRunnerSession = Static<typeof AgentRunnerSessionSchema>

export const AgentRunnerSessionSetupSchema = Type.Object(
  {
    prompt: Type.Optional(Type.String({ description: 'What the agent should do. Required.' })),
    agent: Type.Optional(Type.String()),
    model: Type.Optional(
      Type.String({ description: 'Model for the agent to use. Omit to let Netlify choose.' }),
    ),
    mode: Type.Optional(
      Type.Union([Type.Literal('normal'), Type.Literal('ask')], {
        description:
          '`normal` (the default) changes code; `ask` answers questions without changing code.',
      }),
    ),
  },
  { ref: 'agentRunnerSessionSetup' },
)

export type AgentRunnerSessionSetup = Static<typeof AgentRunnerSessionSetupSchema>

export const AgentRunnerSessionAnswerSchema = Type.Object(
  {
    refId: Type.String({
      description: "Key of the pending interaction in the session's `interactions`.",
    }),
    response: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          "One entry per question in the interaction's `payload`: a string, an array of strings for a multi-select question, or null to skip that question.",
      }),
    ),
    skipped: Type.Optional(
      Type.Boolean({ description: 'Skip the whole interaction instead of answering it.' }),
    ),
    instruction: Type.Optional(
      Type.String({ description: 'Instruction for the agent when skipping.' }),
    ),
  },
  { ref: 'agentRunnerSessionAnswer' },
)

export type AgentRunnerSessionAnswer = Static<typeof AgentRunnerSessionAnswerSchema>

export const ErrorSchema = Type.Object(
  { code: Type.Optional(Type.Integer()), message: Type.String() },
  { ref: 'error' },
)

export type Error = Static<typeof ErrorSchema>

export const AgentRunnerErrorSchema = Type.Intersect(
  [
    ErrorSchema,
    Type.Object({
      error_code: Type.Optional(
        Type.String({
          description: 'Machine-readable reason. Each operation lists the codes it can return.',
        }),
      ),
    }),
  ],
  { ref: 'agentRunnerError' },
)

export type AgentRunnerError = Static<typeof AgentRunnerErrorSchema>

export const AgentRunnerHookSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    site_id: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    branch: Type.Optional(Type.String()),
    prompt: Type.Optional(Type.String()),
    agent: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    msg: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String()),
  },
  { ref: 'agentRunnerHook' },
)

export type AgentRunnerHook = Static<typeof AgentRunnerHookSchema>

export const AgentRunnerHookSetupSchema = Type.Object(
  {
    title: Type.Optional(Type.String()),
    branch: Type.Optional(Type.String()),
    prompt: Type.Optional(Type.String()),
    agent: Type.Optional(Type.String()),
  },
  { ref: 'agentRunnerHookSetup' },
)

export type AgentRunnerHookSetup = Static<typeof AgentRunnerHookSetupSchema>

export const AgentRunnerHookCreatedSchema = Type.Intersect(
  [AgentRunnerHookSchema, Type.Object({ secret: Type.Optional(Type.String()) })],
  { ref: 'agentRunnerHookCreated' },
)

export type AgentRunnerHookCreated = Static<typeof AgentRunnerHookCreatedSchema>

export const BuildSetupSchema = Type.Object(
  { image: Type.Optional(Type.String()), clear_cache: Type.Optional(Type.Boolean()) },
  { ref: 'buildSetup' },
)

export type BuildSetup = Static<typeof BuildSetupSchema>

export const BuildHookSetupSchema = Type.Object(
  { title: Type.Optional(Type.String()), branch: Type.Optional(Type.String()) },
  { ref: 'buildHookSetup' },
)

export type BuildHookSetup = Static<typeof BuildHookSetupSchema>

export const BuildHookSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    branch: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    site_id: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String()),
  },
  { ref: 'buildHook' },
)

export type BuildHook = Static<typeof BuildHookSchema>

export const DeployedBranchSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    deploy_id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    slug: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    ssl_url: Type.Optional(Type.String()),
  },
  { ref: 'deployedBranch' },
)

export type DeployedBranch = Static<typeof DeployedBranchSchema>

export const UserSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    uid: Type.Optional(Type.String()),
    full_name: Type.Optional(Type.String()),
    avatar_url: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    affiliate_id: Type.Optional(Type.String()),
    site_count: Type.Optional(Type.Integer()),
    created_at: Type.Optional(Type.String()),
    last_login: Type.Optional(Type.String()),
    login_providers: Type.Optional(Type.Array(Type.String())),
    onboarding_progress: Type.Optional(Type.Object({ slides: Type.Optional(Type.String()) })),
  },
  { ref: 'user' },
)

export type User = Static<typeof UserSchema>

export const SiteFunctionSchema = Type.Object(
  {
    branch: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String()),
    functions: Type.Optional(Type.Array(Type.Object({}))),
    id: Type.Optional(Type.String()),
    log_type: Type.Optional(Type.String()),
    provider: Type.Optional(Type.String()),
  },
  { ref: 'siteFunction' },
)

export type SiteFunction = Static<typeof SiteFunctionSchema>

export const DevServerSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    site_id: Type.Optional(Type.String()),
    branch: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
    starting_at: Type.Optional(Type.String()),
    error_at: Type.Optional(Type.String()),
    live_at: Type.Optional(Type.String()),
    done_at: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
  },
  { ref: 'devServer' },
)

export type DevServer = Static<typeof DevServerSchema>

export const DevServerHookSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    branch: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    site_id: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([Type.Literal('new_dev_server'), Type.Literal('content_refresh')]),
    ),
  },
  { ref: 'devServerHook' },
)

export type DevServerHook = Static<typeof DevServerHookSchema>

export const DevServerHookSetupSchema = Type.Object(
  {
    title: Type.Optional(Type.String()),
    branch: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([Type.Literal('new_dev_server'), Type.Literal('content_refresh')]),
    ),
  },
  { ref: 'devServerHookSetup' },
)

export type DevServerHookSetup = Static<typeof DevServerHookSetupSchema>

export const ProviderDefinitionSchema = Type.Object(
  {
    token_env_var: Type.Optional(Type.String()),
    url_env_var: Type.Optional(Type.String()),
    models: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'providerDefinition' },
)

export type ProviderDefinition = Static<typeof ProviderDefinitionSchema>

export const AiGatewayTokenSchema = Type.Object(
  {
    token: Type.Optional(Type.String({ description: 'The AI Gateway authentication token' })),
    url: Type.Optional(Type.String({ description: 'AI gateway base url' })),
    expires_at: Type.Optional(
      Type.Integer({ description: 'Unix timestamp when the token expires' }),
    ),
  },
  { ref: 'aiGatewayToken' },
)

export type AiGatewayToken = Static<typeof AiGatewayTokenSchema>

export const PageParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PerPageParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const RetryCountParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)

export const NetlifyAuthSecurityScheme = {
  type: 'oauth2',
  flows: { implicit: { authorizationUrl: 'https://app.netlify.com/authorize', scopes: {} } },
}

export const DevServerHookSetupRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DevServerHookSetupSchema)) },
  },
  required: true,
}
export const CreateServiceInstanceConfigRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) } },
  required: true,
}
export const SnippetRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SnippetSchema)) } },
  required: true,
}
export const DeployFilesRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeployFilesSchema)) } },
  required: true,
}
export const UploadDeployFileFileBodyRequestBody = {
  content: { 'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) } },
  required: true,
}
export const SiteSetupRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SiteSetupSchema)) } },
  required: true,
}
export const BuildHookSetupRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(BuildHookSetupSchema)) } },
  required: true,
}
export const HookRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(HookSchema)) } },
  required: true,
}
export const SplitTestSetupRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SplitTestSetupSchema)) } },
  required: true,
}
export const DatabaseComputeSettingsRequestRequestBody = {
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(DatabaseComputeSettingsRequestSchema)),
    },
  },
  required: true,
}

export const ErrorResponse = {
  description: 'error',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
