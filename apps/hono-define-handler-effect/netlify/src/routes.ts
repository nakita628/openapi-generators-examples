import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CreateDatabaseRequestSchema = Schema.Struct({
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The region where the database should be created. Defaults to the site's functions region if not specified.",
    }),
  ),
}).annotate({ description: 'Request body for creating a database' })

export type CreateDatabaseRequest = Schema.Schema.Type<typeof CreateDatabaseRequestSchema>

export const DatabaseResponseSchema = Schema.Struct({
  connection_string: Schema.optionalKey(
    Schema.String.annotate({ description: 'The connection string for the database' }),
  ),
}).annotate({ description: 'Response containing the database connection string' })

export type DatabaseResponse = Schema.Schema.Type<typeof DatabaseResponseSchema>

export const CreateDatabaseBranchRequestSchema = Schema.Struct({
  parent_branch_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the parent branch to create the new branch from. Defaults to the production branch if not specified.',
    }),
  ),
  branch_id: Schema.String.annotate({ description: 'The branch identifier' }),
  metadata: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Arbitrary metadata to associate with the branch' }),
  ),
}).annotate({ description: 'Request body for creating a database branch' })

export type CreateDatabaseBranchRequest = Schema.Schema.Type<
  typeof CreateDatabaseBranchRequestSchema
>

export const DatabaseBranchResponseSchema = Schema.Struct({
  connection_string: Schema.optionalKey(
    Schema.String.annotate({ description: 'The connection string for the database branch' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Metadata associated with the branch' }),
  ),
}).annotate({ description: 'Response containing the database branch connection string' })

export type DatabaseBranchResponse = Schema.Schema.Type<typeof DatabaseBranchResponseSchema>

export const DatabaseBranchComputeSchema = Schema.Struct({
  current_state: Schema.optionalKey(
    Schema.Literals(['active', 'idle']).annotate({
      description: 'The current state of the compute endpoint',
    }),
  ),
  autoscaling_limit_min_cu: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Minimum compute units for autoscaling' }),
  ),
  autoscaling_limit_max_cu: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Maximum compute units for autoscaling' }),
  ),
  suspend_timeout_seconds: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Seconds of inactivity before the compute endpoint is suspended' }),
  ),
  last_active: Schema.optionalKey(
    Schema.String.annotate({ description: 'When the compute endpoint was last active' }),
  ),
}).annotate({ description: 'Compute endpoint status for a branch' })

export type DatabaseBranchCompute = Schema.Schema.Type<typeof DatabaseBranchComputeSchema>

export const DatabaseBranchDetailSchema = Schema.Struct({
  branch_id: Schema.optionalKey(Schema.String.annotate({ description: 'The branch identifier' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The branch name' })),
  connection_string: Schema.optionalKey(
    Schema.String.annotate({ description: 'The connection string for the branch' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['init', 'creating', 'resetting', 'ready', 'archived']).annotate({
      description: 'The current state of the branch',
    }),
  ),
  logical_size_bytes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The logical size of the branch in bytes' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'When the branch was created' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'When the branch was last updated' }),
  ),
  last_active_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'When the branch was last active' }),
  ),
  compute: Schema.optionalKey(DatabaseBranchComputeSchema),
  metadata: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Metadata associated with the branch' }),
  ),
}).annotate({ description: 'Detailed information about a database branch' })

export type DatabaseBranchDetail = Schema.Schema.Type<typeof DatabaseBranchDetailSchema>

export const DatabaseBranchesResponseSchema = Schema.Struct({
  branches: Schema.optionalKey(
    Schema.Array(DatabaseBranchDetailSchema).annotate({ description: 'List of database branches' }),
  ),
}).annotate({ description: 'Response containing a list of database branches' })

export type DatabaseBranchesResponse = Schema.Schema.Type<typeof DatabaseBranchesResponseSchema>

export const DatabaseSnapshotMetadataSchema = Schema.Struct({
  deploy: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Deploy information associated with the snapshot' }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({ description: 'The source that created the snapshot' }),
  ),
}).annotate({ description: 'Metadata associated with a snapshot' })

export type DatabaseSnapshotMetadata = Schema.Schema.Type<typeof DatabaseSnapshotMetadataSchema>

export const CreateDatabaseSnapshotRequestSchema = Schema.Struct({
  branch_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the branch to snapshot. Defaults to "production" if not specified.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'A name for the snapshot' })),
  metadata: Schema.optionalKey(DatabaseSnapshotMetadataSchema),
}).annotate({ description: 'Request body for creating a database snapshot' })

export type CreateDatabaseSnapshotRequest = Schema.Schema.Type<
  typeof CreateDatabaseSnapshotRequestSchema
>

export const DatabaseSnapshotSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the snapshot' }),
  ),
  source_branch_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the branch that was snapshotted' }),
  ),
  manual: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this snapshot was manually created' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'When the snapshot was created' }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'When the snapshot expires' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({ description: 'The point-in-time timestamp of the snapshot' }),
  ),
  metadata: Schema.optionalKey(DatabaseSnapshotMetadataSchema),
}).annotate({ description: 'A point-in-time snapshot of a database branch' })

export type DatabaseSnapshot = Schema.Schema.Type<typeof DatabaseSnapshotSchema>

export const DatabaseSnapshotsResponseSchema = Schema.Struct({
  snapshots: Schema.optionalKey(
    Schema.Array(DatabaseSnapshotSchema).annotate({ description: 'List of database snapshots' }),
  ),
}).annotate({ description: 'Response containing a list of database snapshots' })

export type DatabaseSnapshotsResponse = Schema.Schema.Type<typeof DatabaseSnapshotsResponseSchema>

export const RestoreDatabaseSnapshotRequestSchema = Schema.Struct({
  branch_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the branch to restore the snapshot to. Defaults to "production" if not specified.',
    }),
  ),
}).annotate({ description: 'Request body for restoring a database snapshot' })

export type RestoreDatabaseSnapshotRequest = Schema.Schema.Type<
  typeof RestoreDatabaseSnapshotRequestSchema
>

export const DatabaseComputeSettingsRequestSchema = Schema.Struct({
  min_cu: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0.25), Schema.isLessThanOrEqualTo(16)),
    ).annotate({
      description: 'Minimum compute units (0.25 to 16.0). Must be less than or equal to max_cu.',
    }),
  ),
  max_cu: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0.25), Schema.isLessThanOrEqualTo(16)),
    ).annotate({
      description:
        'Maximum compute units (0.25 to 16.0). Must be greater than or equal to min_cu. max_cu - min_cu must not exceed 8.0.',
    }),
  ),
  sleep_timeout_seconds: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(-1n),
        ),
    ).annotate({
      description:
        'Seconds of inactivity before the compute endpoint is suspended. Use -1 for always on, or a non-negative value.',
    }),
  ),
}).annotate({
  description:
    'Request body for setting compute settings. All fields are optional; only provided fields are updated.',
})

export type DatabaseComputeSettingsRequest = Schema.Schema.Type<
  typeof DatabaseComputeSettingsRequestSchema
>

export const DatabaseComputeSettingsSchema = Schema.Struct({
  min_cu: Schema.optionalKey(Schema.Number.annotate({ description: 'Minimum compute units' })),
  max_cu: Schema.optionalKey(Schema.Number.annotate({ description: 'Maximum compute units' })),
  sleep_timeout_seconds: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Seconds of inactivity before suspension' }),
  ),
}).annotate({ description: 'Compute settings for a database or branch' })

export type DatabaseComputeSettings = Schema.Schema.Type<typeof DatabaseComputeSettingsSchema>

export const RunDatabaseMigrationsRequestSchema = Schema.Struct({
  dry_run: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, validates migrations without applying them.',
    }),
  ),
}).annotate({ description: 'Request body for running database migrations' })

export type RunDatabaseMigrationsRequest = Schema.Schema.Type<
  typeof RunDatabaseMigrationsRequestSchema
>

export const ResetDatabaseBranchRequestSchema = Schema.Struct({
  source_branch_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the branch to re-fork the target branch from. Defaults to "production" if not specified.',
    }),
  ),
}).annotate({ description: 'Request body for resetting a database branch' })

export type ResetDatabaseBranchRequest = Schema.Schema.Type<typeof ResetDatabaseBranchRequestSchema>

export const ResetDatabaseBranchResponseSchema = Schema.Struct({
  reset: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the branch was actually re-forked. False when the target was already in sync with the source and `force=true` was not set.',
    }),
  ),
  connection_string: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The connection string for the reset (or unchanged) branch',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Metadata associated with the branch' }),
  ),
}).annotate({ description: 'Response for a database branch reset' })

export type ResetDatabaseBranchResponse = Schema.Schema.Type<
  typeof ResetDatabaseBranchResponseSchema
>

export const DatabaseMigrationSchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The migration version number' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The migration name' })),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'The path to the migration file in the deploy bundle' }),
  ),
  applied: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this migration has been applied to the branch',
    }),
  ),
}).annotate({ description: 'A migration available to a database branch' })

export type DatabaseMigration = Schema.Schema.Type<typeof DatabaseMigrationSchema>

export const ListDatabaseMigrationsResponseSchema = Schema.Struct({
  migrations: Schema.optionalKey(
    Schema.Array(DatabaseMigrationSchema).annotate({ description: 'List of migrations' }),
  ),
}).annotate({ description: 'Response containing the list of migrations for a branch' })

export type ListDatabaseMigrationsResponse = Schema.Schema.Type<
  typeof ListDatabaseMigrationsResponseSchema
>

export const DatabaseMigrationDetailSchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The migration version number' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The migration name' })),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'The path to the migration file in the deploy bundle' }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'The raw contents of the migration file' }),
  ),
}).annotate({ description: 'A migration with its file contents' })

export type DatabaseMigrationDetail = Schema.Schema.Type<typeof DatabaseMigrationDetailSchema>

export const DeployValidationsReportSecretScanResultSchema = Schema.Struct({
  scannedFilesCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The number of files scanned' }),
  ),
  secretsScanMatches: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The list of secrets scan matches' }),
  ),
})

export type DeployValidationsReportSecretScanResult = Schema.Schema.Type<
  typeof DeployValidationsReportSecretScanResultSchema
>

export const DeployValidationsReportSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the deploy validations report' }),
  ),
  deploy_id: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the deploy' })),
  secret_scan_result: Schema.optionalKey(DeployValidationsReportSecretScanResultSchema),
})

export type DeployValidationsReport = Schema.Schema.Type<typeof DeployValidationsReportSchema>

export const SplitTestSetupSchema = Schema.Struct({
  branch_tests: Schema.optionalKey(Schema.Struct({})),
})

export type SplitTestSetup = Schema.Schema.Type<typeof SplitTestSetupSchema>

export const SplitTestSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  site_id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  branches: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  active: Schema.optionalKey(Schema.Boolean),
  created_at: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
  unpublished_at: Schema.optionalKey(Schema.String),
})

export type SplitTest = Schema.Schema.Type<typeof SplitTestSchema>

export const SplitTestsSchema = Schema.Array(SplitTestSchema)

export type SplitTests = Schema.Schema.Type<typeof SplitTestsSchema>

export const ServiceInstanceSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  config: Schema.optionalKey(Schema.Struct({})),
  external_attributes: Schema.optionalKey(Schema.Struct({})),
  service_slug: Schema.optionalKey(Schema.String),
  service_path: Schema.optionalKey(Schema.String),
  service_name: Schema.optionalKey(Schema.String),
  env: Schema.optionalKey(Schema.Struct({})),
  snippets: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  auth_url: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
})

export type ServiceInstance = Schema.Schema.Type<typeof ServiceInstanceSchema>

export const ServiceSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  slug: Schema.optionalKey(Schema.String),
  service_path: Schema.optionalKey(Schema.String),
  long_description: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  events: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  icon: Schema.optionalKey(Schema.String),
  manifest_url: Schema.optionalKey(Schema.String),
  environments: Schema.optionalKey(Schema.Array(Schema.String)),
  created_at: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
})

export type Service = Schema.Schema.Type<typeof ServiceSchema>

export const FunctionScheduleSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  cron: Schema.optionalKey(Schema.String),
})

export type FunctionSchedule = Schema.Schema.Type<typeof FunctionScheduleSchema>

export const DeploySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  site_id: Schema.optionalKey(Schema.String),
  user_id: Schema.optionalKey(Schema.String),
  build_id: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  ssl_url: Schema.optionalKey(Schema.String),
  admin_url: Schema.optionalKey(Schema.String),
  deploy_url: Schema.optionalKey(Schema.String),
  deploy_ssl_url: Schema.optionalKey(Schema.String),
  screenshot_url: Schema.optionalKey(Schema.String),
  review_id: Schema.optionalKey(Schema.Number),
  draft: Schema.optionalKey(Schema.Boolean),
  required: Schema.optionalKey(Schema.Array(Schema.String)),
  required_functions: Schema.optionalKey(Schema.Array(Schema.String)),
  required_edge_functions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'An array of code_shas for the edge-function bundles that need to be uploaded to\ncomplete the deploy.\n',
    }),
  ),
  required_server: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The SHA256 digest of the deploy's Netlify Server bundle, when it still needs to\nbe uploaded to complete the deploy. A deploy has at most one server, so this\nholds either nothing or a single digest.\n",
    }),
  ),
  error_message: Schema.optionalKey(Schema.String),
  branch: Schema.optionalKey(Schema.String),
  commit_ref: Schema.optionalKey(Schema.String),
  commit_url: Schema.optionalKey(Schema.String),
  skipped: Schema.optionalKey(Schema.Boolean),
  created_at: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
  published_at: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  context: Schema.optionalKey(Schema.String),
  locked: Schema.optionalKey(Schema.Boolean),
  review_url: Schema.optionalKey(Schema.String),
  framework: Schema.optionalKey(Schema.String),
  skew_protection_token: Schema.optionalKey(Schema.String),
  function_schedules: Schema.optionalKey(Schema.Array(FunctionScheduleSchema)),
  functions_region: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The functions region for this deploy as an airport code.\n',
    }),
  ),
  functions_region_overrides: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        region: Schema.optionalKey(Schema.String),
      }),
    ).annotate({
      description:
        'Functions in the deploy that explicitly specify their own region\n(airport code).\n',
    }),
  ),
})

export type Deploy = Schema.Schema.Type<typeof DeploySchema>

export const RepoInfoSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  provider: Schema.optionalKey(Schema.String),
  deploy_key_id: Schema.optionalKey(Schema.String),
  repo_path: Schema.optionalKey(Schema.String),
  repo_branch: Schema.optionalKey(Schema.String),
  dir: Schema.optionalKey(Schema.String),
  functions_dir: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The directory where Netlify can find your compiled functions to deploy them. Defaults to netlify/functions if not set. You can also define and override this setting in your project’s netlify.toml file.',
    }),
  ),
  cmd: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The build command to run. This is the command that Netlify runs to build your site. If a site has a netlify.toml file with a build command it will override this value.',
    }),
  ),
  allowed_branches: Schema.optionalKey(Schema.Array(Schema.String)),
  public_repo: Schema.optionalKey(Schema.Boolean),
  private_logs: Schema.optionalKey(Schema.Boolean),
  repo_url: Schema.optionalKey(Schema.String),
  env: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  installation_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  stop_builds: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When true, Netlify will not build your project automatically. You can build locally via the CLI and then publish new deploys manually via the CLI or the API.',
    }),
  ),
})

export type RepoInfo = Schema.Schema.Type<typeof RepoInfoSchema>

export const SiteSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  plan: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  custom_domain: Schema.optionalKey(Schema.String),
  domain_aliases: Schema.optionalKey(Schema.Array(Schema.String)),
  branch_deploy_custom_domain: Schema.optionalKey(Schema.String),
  deploy_preview_custom_domain: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
  notification_email: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  ssl_url: Schema.optionalKey(Schema.String),
  admin_url: Schema.optionalKey(Schema.String),
  screenshot_url: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
  user_id: Schema.optionalKey(Schema.String),
  session_id: Schema.optionalKey(Schema.String),
  ssl: Schema.optionalKey(Schema.Boolean),
  force_ssl: Schema.optionalKey(Schema.Boolean),
  managed_dns: Schema.optionalKey(Schema.Boolean),
  deploy_url: Schema.optionalKey(Schema.String),
  published_deploy: Schema.optionalKey(DeploySchema),
  account_id: Schema.optionalKey(Schema.String),
  account_name: Schema.optionalKey(Schema.String),
  account_slug: Schema.optionalKey(Schema.String),
  git_provider: Schema.optionalKey(Schema.String),
  deploy_hook: Schema.optionalKey(Schema.String),
  capabilities: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  processing_settings: Schema.optionalKey(
    Schema.Struct({
      html: Schema.optionalKey(Schema.Struct({ pretty_urls: Schema.optionalKey(Schema.Boolean) })),
    }),
  ),
  build_settings: Schema.optionalKey(RepoInfoSchema),
  id_domain: Schema.optionalKey(Schema.String),
  default_hooks_data: Schema.optionalKey(
    Schema.Struct({ access_token: Schema.optionalKey(Schema.String) }),
  ),
  build_image: Schema.optionalKey(Schema.String),
  prerender: Schema.optionalKey(Schema.String),
  functions_region: Schema.optionalKey(Schema.String),
  prevent_non_git_prod_deploys: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
})

export type Site = Schema.Schema.Type<typeof SiteSchema>

export const SiteSetupSchema = (() => {
  const M0 = SiteSchema
  const M1 = Schema.Struct({ repo: Schema.optionalKey(RepoInfoSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SiteSetup = Schema.Schema.Type<typeof SiteSetupSchema>

export const SubmissionSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  email: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  first_name: Schema.optionalKey(Schema.String),
  last_name: Schema.optionalKey(Schema.String),
  company: Schema.optionalKey(Schema.String),
  summary: Schema.optionalKey(Schema.String),
  body: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Struct({})),
  created_at: Schema.optionalKey(Schema.String),
  site_url: Schema.optionalKey(Schema.String),
})

export type Submission = Schema.Schema.Type<typeof SubmissionSchema>

export const EnvVarValueSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The environment variable value's universally unique ID",
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: "The environment variable's unencrypted value" }),
  ),
  context: Schema.optionalKey(
    Schema.Literals([
      'all',
      'dev',
      'dev-server',
      'branch-deploy',
      'deploy-preview',
      'production',
      'branch',
    ]).annotate({
      description:
        'The deploy context in which this value will be used. `dev` refers to local development when running `netlify dev`.',
    }),
  ),
  context_parameter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An additional parameter for custom branches. Currently, this is used for specifying a branch name when `context=branch`.',
    }),
  ),
}).annotate({ description: 'Environment variable value model definition' })

export type EnvVarValue = Schema.Schema.Type<typeof EnvVarValueSchema>

export const EnvVarUserSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: "The user's unique identifier" })),
  full_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The user's full name (first and last)" }),
  ),
  email: Schema.optionalKey(Schema.String.annotate({ description: "The user's email address" })),
  avatar_url: Schema.optionalKey(
    Schema.String.annotate({ description: "A URL pointing to the user's avatar" }),
  ),
})

export type EnvVarUser = Schema.Schema.Type<typeof EnvVarUserSchema>

export const EnvVarSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The environment variable key, like ALGOLIA_ID (case-sensitive)',
    }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.Literals(['builds', 'functions', 'runtime', 'post-processing'])).annotate({
      description: 'The scopes that this environment variable is set to',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(EnvVarValueSchema).annotate({
      description: 'An array of Value objects containing values and metadata',
    }),
  ),
  is_secret: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp of when the value was last updated' }),
  ),
  updated_by: Schema.optionalKey(EnvVarUserSchema),
}).annotate({ description: 'Environment variable model definition' })

export type EnvVar = Schema.Schema.Type<typeof EnvVarSchema>

export const FormSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  site_id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  paths: Schema.optionalKey(Schema.Array(Schema.String)),
  submission_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  fields: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  created_at: Schema.optionalKey(Schema.String),
})

export type Form = Schema.Schema.Type<typeof FormSchema>

export const IdentityUserSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  aud: Schema.optionalKey(Schema.String),
  role: Schema.optionalKey(Schema.String),
  confirmed_at: Schema.optionalKey(Schema.String),
  invited_at: Schema.optionalKey(Schema.String),
  confirmation_sent_at: Schema.optionalKey(Schema.String),
  recovery_sent_at: Schema.optionalKey(Schema.String),
  email_change_sent_at: Schema.optionalKey(Schema.String),
  last_sign_in_at: Schema.optionalKey(Schema.String),
  app_metadata: Schema.optionalKey(
    Schema.Struct({
      provider: Schema.optionalKey(Schema.String),
      roles: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  user_metadata: Schema.optionalKey(Schema.Struct({})),
  created_at: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
})

export type IdentityUser = Schema.Schema.Type<typeof IdentityUserSchema>

export const HookTypeSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  events: Schema.optionalKey(Schema.Array(Schema.String)),
  fields: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
})

export type HookType = Schema.Schema.Type<typeof HookTypeSchema>

export const HookSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  site_id: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  event: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Struct({})),
  created_at: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
  disabled: Schema.optionalKey(Schema.Boolean),
})

export type Hook = Schema.Schema.Type<typeof HookSchema>

export const FileSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  sha: Schema.optionalKey(Schema.String),
  mime_type: Schema.optionalKey(Schema.String),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type File = Schema.Schema.Type<typeof FileSchema>

export const FunctionSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  sha: Schema.optionalKey(Schema.String),
  region: Schema.optionalKey(Schema.String),
})

export type Function = Schema.Schema.Type<typeof FunctionSchema>

export const SnippetSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  site_id: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  general: Schema.optionalKey(Schema.String),
  general_position: Schema.optionalKey(Schema.String),
  goal: Schema.optionalKey(Schema.String),
  goal_position: Schema.optionalKey(Schema.String),
})

export type Snippet = Schema.Schema.Type<typeof SnippetSchema>

export const PurgeSchema = Schema.Struct({
  site_id: Schema.optionalKey(Schema.String),
  site_slug: Schema.optionalKey(Schema.String),
  cache_tags: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type Purge = Schema.Schema.Type<typeof PurgeSchema>

export const DeployEnvironmentVariableSchema = Schema.Struct({
  key: Schema.String,
  value: Schema.String,
  is_secret: Schema.Boolean,
  scopes: Schema.Array(Schema.Literals(['builds', 'functions', 'runtime', 'post-processing'])),
})

export type DeployEnvironmentVariable = Schema.Schema.Type<typeof DeployEnvironmentVariableSchema>

export const FunctionRouteSchema = Schema.Struct({
  pattern: Schema.optionalKey(Schema.String),
  literal: Schema.optionalKey(Schema.String),
  expression: Schema.optionalKey(Schema.String),
  methods: Schema.optionalKey(
    Schema.Array(Schema.Literals(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'])),
  ),
  prefer_static: Schema.optionalKey(Schema.Boolean),
})

export type FunctionRoute = Schema.Schema.Type<typeof FunctionRouteSchema>

export const ExcludedFunctionRouteSchema = Schema.Struct({
  pattern: Schema.optionalKey(Schema.String),
  literal: Schema.optionalKey(Schema.String),
  expression: Schema.optionalKey(Schema.String),
})

export type ExcludedFunctionRoute = Schema.Schema.Type<typeof ExcludedFunctionRouteSchema>

export const TrafficRulesRateLimitConfigSchema = Schema.Struct({
  algorithm: Schema.optionalKey(Schema.Literal('sliding_window')),
  window_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  window_limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type TrafficRulesRateLimitConfig = Schema.Schema.Type<
  typeof TrafficRulesRateLimitConfigSchema
>

export const TrafficRulesAggregateConfigSchema = Schema.Struct({
  keys: Schema.optionalKey(
    Schema.Array(Schema.Struct({ type: Schema.optionalKey(Schema.Literals(['ip', 'domain'])) })),
  ),
})

export type TrafficRulesAggregateConfig = Schema.Schema.Type<
  typeof TrafficRulesAggregateConfigSchema
>

export const TrafficRulesConfigSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(Schema.String),
      config: Schema.optionalKey(
        Schema.Struct({
          to: Schema.optionalKey(Schema.String),
          rate_limit_config: Schema.optionalKey(TrafficRulesRateLimitConfigSchema),
          aggregate: Schema.optionalKey(TrafficRulesAggregateConfigSchema),
        }),
      ),
    }),
  ),
})

export type TrafficRulesConfig = Schema.Schema.Type<typeof TrafficRulesConfigSchema>

export const FunctionConfigSchema = Schema.Struct({
  display_name: Schema.optionalKey(Schema.String),
  generator: Schema.optionalKey(Schema.String),
  build_data: Schema.optionalKey(Schema.Struct({})),
  memory: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The function's memory allocation in MB. Mutually exclusive with `vcpu`.\n",
    }),
  ),
  routes: Schema.optionalKey(Schema.Array(FunctionRouteSchema)),
  excluded_routes: Schema.optionalKey(Schema.Array(ExcludedFunctionRouteSchema)),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  region: Schema.optionalKey(Schema.String),
  traffic_rules: Schema.optionalKey(TrafficRulesConfigSchema),
  vcpu: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Number of vCPUs to provision for the function. Allowed range is\n0.5–2.\n',
    }),
  ),
  event_subscriptions: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type FunctionConfig = Schema.Schema.Type<typeof FunctionConfigSchema>

export const DeployFilesSchema = Schema.Struct({
  files: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'A hash mapping file paths to SHA1 digests of the file contents.',
    }),
  ),
  zip: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description:
        "A zip file containing the site files to deploy. Alternative to 'files'.\nTo use this field, set Content-Type to 'application/json' and include the zip content here.\nAlternatively, you can set Content-Type to 'application/zip' and send the zip as the raw request body (not as JSON).\n",
    }),
  ),
  draft: Schema.optionalKey(Schema.Boolean),
  async: Schema.optionalKey(Schema.Boolean),
  functions: Schema.optionalKey(Schema.Struct({})),
  edge_functions: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        "A hash mapping edge-function bundle formats to the code_sha of each bundle. The\nresponse's required_edge_functions lists which of these still need to be uploaded.\n",
    }),
  ),
  server: Schema.optionalKey(
    Schema.Struct({
      sha: Schema.String.annotate({ description: 'The SHA256 digest of the server bundle.' }),
      region: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Where the server runs. Defaults to the region configured at the site level\nwhen absent.\n',
        }),
      ),
      instance_size: Schema.optionalKey(
        Schema.Literals(['small', 'medium', 'large']).annotate({
          description:
            'The size of the instances the server runs on. A default size is used when\nabsent.\n',
        }),
      ),
      routes: Schema.optionalKey(
        Schema.Array(FunctionRouteSchema).annotate({
          description: 'The paths the server handles.',
        }),
      ),
      excluded_routes: Schema.optionalKey(
        Schema.Array(ExcludedFunctionRouteSchema).annotate({
          description: 'Paths within `routes` that the server does not handle.',
        }),
      ),
      runtime_version: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The runtime version the server was built for, such as `nodejs24.x`. A\ndefault version is used when absent.\n',
        }),
      ),
      scale: Schema.optionalKey(
        Schema.Struct({
          min: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                ),
            ).annotate({
              description:
                'The minimum number of instances the server keeps running. Defaults to 0\nwhen absent.\n',
            }),
          ),
          max: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(1n),
                ),
            ).annotate({
              description:
                "The maximum number of instances the server scales to. Defaults to the\nhighest the account's plan allows when absent.\n",
            }),
          ),
        }).annotate({ description: 'How many instances of the server run.' }),
      ),
    }).annotate({
      description:
        "The deploy's Netlify Server. A deploy has at most one. The response's\nrequired_server says whether it still needs to be uploaded.\n",
    }),
  ),
  function_schedules: Schema.optionalKey(Schema.Array(FunctionScheduleSchema)),
  functions_config: Schema.optionalKey(Schema.Record(Schema.String, FunctionConfigSchema)),
  branch: Schema.optionalKey(Schema.String),
  framework: Schema.optionalKey(Schema.String),
  framework_version: Schema.optionalKey(Schema.String),
  environment: Schema.optionalKey(
    Schema.Array(DeployEnvironmentVariableSchema).annotate({
      description:
        'A list of deploy-specific environment variable data. Data specified this way applies only\nto this specific deploy and is merged into any existing environment variables set on the\naccount and site.\n\nDeploy-specific environment variable data takes precedence over account and site\nenvironment variable data: For example, a deploy-specific variable with the key `NODE_ENV`\nwill take priority over any existing site- and account-level environment variable data\nwith the key `NODE_ENV`.\n\nEnvironment variable data may be provided at one of two times:\n\n- When creating a new Deploy with deploy files (most common)\n- When finalizing an existing Deploy with deploy files\n\nOnce set, environment variables for a specific deploy cannot be modified. Subsequent\nattempts to modify environment variable data for a deploy will be ignored.\n',
    }),
  ),
}).annotate({
  description:
    "Deploy files can be provided in two ways:\n1. As a JSON object using 'files' (a hash mapping file paths to SHA1 digests), OR\n2. As a zip file using one of these methods:\n   - Set Content-Type to 'application/zip' and send the zip file as the raw request body\n   - Include the zip file content in the 'zip' field of this JSON object with Content-Type 'application/json'\n",
})

export type DeployFiles = Schema.Schema.Type<typeof DeployFilesSchema>

export const PluginParamsSchema = Schema.Struct({
  pinned_version: Schema.optionalKey(Schema.String),
})

export type PluginParams = Schema.Schema.Type<typeof PluginParamsSchema>

export const PluginSchema = Schema.Struct({
  package: Schema.optionalKey(Schema.String),
  pinned_version: Schema.optionalKey(Schema.String),
})

export type Plugin = Schema.Schema.Type<typeof PluginSchema>

export const BuildStatusSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pending_concurrency: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  enqueued: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  build_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  minutes: Schema.optionalKey(
    Schema.Struct({
      current: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      current_average_sec: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      previous: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      period_start_date: Schema.optionalKey(Schema.String),
      period_end_date: Schema.optionalKey(Schema.String),
      last_updated_at: Schema.optionalKey(Schema.String),
      included_minutes: Schema.optionalKey(Schema.String),
      included_minutes_with_packs: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type BuildStatus = Schema.Schema.Type<typeof BuildStatusSchema>

export const BuildSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  deploy_id: Schema.optionalKey(Schema.String),
  sha: Schema.optionalKey(Schema.String),
  done: Schema.optionalKey(Schema.Boolean),
  error: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(Schema.String),
})

export type Build = Schema.Schema.Type<typeof BuildSchema>

export const BuildLogMsgSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  error: Schema.optionalKey(Schema.Boolean),
  section: Schema.optionalKey(
    Schema.Literals(['initializing', 'building', 'deploying', 'cleanup', 'postprocessing']),
  ),
})

export type BuildLogMsg = Schema.Schema.Type<typeof BuildLogMsgSchema>

export const PluginRunDataSchema = Schema.Struct({
  package: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  reporting_event: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  summary: Schema.optionalKey(Schema.String),
  text: Schema.optionalKey(Schema.String),
})

export type PluginRunData = Schema.Schema.Type<typeof PluginRunDataSchema>

export const PluginRunSchema = (() => {
  const M0 = PluginRunDataSchema
  const M1 = Schema.Struct({ deploy_id: Schema.optionalKey(Schema.String) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type PluginRun = Schema.Schema.Type<typeof PluginRunSchema>

export const MetadataSchema = Schema.Struct({})

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const DnsZoneSetupSchema = Schema.Struct({
  account_slug: Schema.optionalKey(Schema.String),
  site_id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type DnsZoneSetup = Schema.Schema.Type<typeof DnsZoneSetupSchema>

export const DnsRecordSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  hostname: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
  ttl: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  priority: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  dns_zone_id: Schema.optionalKey(Schema.String),
  site_id: Schema.optionalKey(Schema.String),
  flag: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  tag: Schema.optionalKey(Schema.String),
  managed: Schema.optionalKey(Schema.Boolean),
})

export type DnsRecord = Schema.Schema.Type<typeof DnsRecordSchema>

export const DnsZoneSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  errors: Schema.optionalKey(Schema.Array(Schema.String)),
  supported_record_types: Schema.optionalKey(Schema.Array(Schema.String)),
  user_id: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
  records: Schema.optionalKey(Schema.Array(DnsRecordSchema)),
  dns_servers: Schema.optionalKey(Schema.Array(Schema.String)),
  account_id: Schema.optionalKey(Schema.String),
  site_id: Schema.optionalKey(Schema.String),
  account_slug: Schema.optionalKey(Schema.String),
  account_name: Schema.optionalKey(Schema.String),
  domain: Schema.optionalKey(Schema.String),
  ipv6_enabled: Schema.optionalKey(Schema.Boolean),
  dedicated: Schema.optionalKey(Schema.Boolean),
})

export type DnsZone = Schema.Schema.Type<typeof DnsZoneSchema>

export const DnsZonesSchema = Schema.Array(DnsZoneSchema)

export type DnsZones = Schema.Schema.Type<typeof DnsZonesSchema>

export const DnsRecordCreateSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
  hostname: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
  ttl: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  priority: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  weight: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  port: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  flag: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  tag: Schema.optionalKey(Schema.String),
})

export type DnsRecordCreate = Schema.Schema.Type<typeof DnsRecordCreateSchema>

export const DnsRecordsSchema = Schema.Array(DnsRecordSchema)

export type DnsRecords = Schema.Schema.Type<typeof DnsRecordsSchema>

export const SniCertificateSchema = Schema.Struct({
  state: Schema.optionalKey(Schema.String),
  domains: Schema.optionalKey(Schema.Array(Schema.String)),
  created_at: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
  expires_at: Schema.optionalKey(Schema.String),
})

export type SniCertificate = Schema.Schema.Type<typeof SniCertificateSchema>

export const TicketSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  client_id: Schema.optionalKey(Schema.String),
  authorized: Schema.optionalKey(Schema.Boolean),
  created_at: Schema.optionalKey(Schema.String),
})

export type Ticket = Schema.Schema.Type<typeof TicketSchema>

export const AccessTokenSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  access_token: Schema.optionalKey(Schema.String),
  user_id: Schema.optionalKey(Schema.String),
  user_email: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(Schema.String),
})

export type AccessToken = Schema.Schema.Type<typeof AccessTokenSchema>

export const AssetSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  site_id: Schema.optionalKey(Schema.String),
  creator_id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  content_type: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  key: Schema.optionalKey(Schema.String),
  visibility: Schema.optionalKey(Schema.String),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  created_at: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
})

export type Asset = Schema.Schema.Type<typeof AssetSchema>

export const AssetFormSchema = Schema.Struct({
  url: Schema.optionalKey(Schema.String),
  fields: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type AssetForm = Schema.Schema.Type<typeof AssetFormSchema>

export const AssetSignatureSchema = Schema.Struct({
  form: Schema.optionalKey(AssetFormSchema),
  asset: Schema.optionalKey(AssetSchema),
})

export type AssetSignature = Schema.Schema.Type<typeof AssetSignatureSchema>

export const AssetPublicSignatureSchema = Schema.Struct({ url: Schema.optionalKey(Schema.String) })

export type AssetPublicSignature = Schema.Schema.Type<typeof AssetPublicSignatureSchema>

export const DeployKeySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  public_key: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(Schema.String),
})

export type DeployKey = Schema.Schema.Type<typeof DeployKeySchema>

export const MemberSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  full_name: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  avatar: Schema.optionalKey(Schema.String),
  role: Schema.optionalKey(Schema.String),
})

export type Member = Schema.Schema.Type<typeof MemberSchema>

export const PaymentMethodSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  method_name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(
    Schema.Struct({
      card_type: Schema.optionalKey(Schema.String),
      last4: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
    }),
  ),
  created_at: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
})

export type PaymentMethod = Schema.Schema.Type<typeof PaymentMethodSchema>

export const AccountTypeSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  capabilities: Schema.optionalKey(Schema.Struct({})),
  monthly_dollar_price: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  yearly_dollar_price: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  monthly_seats_addon_dollar_price: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  yearly_seats_addon_dollar_price: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type AccountType = Schema.Schema.Type<typeof AccountTypeSchema>

export const AccountSetupSchema = Schema.Struct({
  name: Schema.String,
  type_id: Schema.String,
  payment_method_id: Schema.optionalKey(Schema.String),
  period: Schema.optionalKey(Schema.Literals(['monthly', 'yearly'])),
  extra_seats_block: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type AccountSetup = Schema.Schema.Type<typeof AccountSetupSchema>

export const AccountUpdateSetupSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  slug: Schema.optionalKey(Schema.String),
  type_id: Schema.optionalKey(Schema.String),
  extra_seats_block: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  billing_name: Schema.optionalKey(Schema.String),
  billing_email: Schema.optionalKey(Schema.String),
  billing_details: Schema.optionalKey(Schema.String),
})

export type AccountUpdateSetup = Schema.Schema.Type<typeof AccountUpdateSetupSchema>

export const AccountAddMemberSetupSchema = Schema.Struct({
  role: Schema.optionalKey(Schema.Literals(['Owner', 'Developer', 'Billing Admin', 'Reviewer'])),
  email: Schema.optionalKey(Schema.String),
})

export type AccountAddMemberSetup = Schema.Schema.Type<typeof AccountAddMemberSetupSchema>

export const AccountUpdateMemberSetupSchema = Schema.Struct({
  role: Schema.optionalKey(Schema.Literals(['Owner', 'Developer', 'Billing Admin', 'Reviewer'])),
  site_access: Schema.optionalKey(Schema.Literals(['all', 'none', 'selected'])),
  site_ids: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type AccountUpdateMemberSetup = Schema.Schema.Type<typeof AccountUpdateMemberSetupSchema>

export const AccountUsageCapabilitySchema = Schema.Struct({
  included: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  used: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type AccountUsageCapability = Schema.Schema.Type<typeof AccountUsageCapabilitySchema>

export const AccountMembershipSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  slug: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  capabilities: Schema.optionalKey(
    Schema.Struct({
      sites: Schema.optionalKey(AccountUsageCapabilitySchema),
      collaborators: Schema.optionalKey(AccountUsageCapabilitySchema),
    }),
  ),
  billing_name: Schema.optionalKey(Schema.String),
  billing_email: Schema.optionalKey(Schema.String),
  billing_details: Schema.optionalKey(Schema.String),
  billing_period: Schema.optionalKey(Schema.String),
  payment_method_id: Schema.optionalKey(Schema.String),
  type_name: Schema.optionalKey(Schema.String),
  type_id: Schema.optionalKey(Schema.String),
  owner_ids: Schema.optionalKey(Schema.Array(Schema.String)),
  roles_allowed: Schema.optionalKey(Schema.Array(Schema.String)),
  created_at: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
})

export type AccountMembership = Schema.Schema.Type<typeof AccountMembershipSchema>

export const AuditLogSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  account_id: Schema.optionalKey(Schema.String),
  payload: Schema.optionalKey(
    Schema.StructWithRest(
      Schema.Struct({
        actor_id: Schema.optionalKey(Schema.String),
        actor_name: Schema.optionalKey(Schema.String),
        actor_email: Schema.optionalKey(Schema.String),
        action: Schema.optionalKey(Schema.String),
        timestamp: Schema.optionalKey(Schema.String),
        log_type: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['actor_id', 'actor_name', 'actor_email', 'action', 'timestamp', 'log_type'].includes(
              key,
            ) || Schema.is(Schema.toEncoded(Schema.Struct({})))(value),
        ),
      ),
    ),
  ),
})

export type AuditLog = Schema.Schema.Type<typeof AuditLogSchema>

export const AgentRunnerUserSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  full_name: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  avatar_url: Schema.optionalKey(Schema.String),
})

export type AgentRunnerUser = Schema.Schema.Type<typeof AgentRunnerUserSchema>

export const AgentRunnerSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  site_id: Schema.optionalKey(Schema.String),
  parent_agent_runner_id: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'One of `new`, `running`, `await_input`, `interrupted`, `error`, `done`, `cancelled` or `archived`.',
    }),
  ),
  created_at: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
  done_at: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  branch: Schema.optionalKey(Schema.String),
  result_branch: Schema.optionalKey(Schema.String),
  pr_url: Schema.optionalKey(Schema.String),
  pr_branch: Schema.optionalKey(Schema.String),
  pr_state: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of `open`, `draft`, `merged` or `closed`.' }),
  ),
  pr_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pr_is_being_created: Schema.optionalKey(Schema.Boolean),
  pr_error: Schema.optionalKey(Schema.String),
  current_task: Schema.optionalKey(
    Schema.String.annotate({ description: 'What the agent is working on in the active session.' }),
  ),
  result_diff: Schema.optionalKey(Schema.String),
  sha: Schema.optionalKey(Schema.String),
  merge_commit_sha: Schema.optionalKey(Schema.String),
  merge_commit_error: Schema.optionalKey(Schema.String),
  merge_commit_is_being_created: Schema.optionalKey(Schema.Boolean),
  base_deploy_id: Schema.optionalKey(Schema.String),
  attached_file_keys: Schema.optionalKey(Schema.Array(Schema.String)),
  active_session_created_at: Schema.optionalKey(Schema.String),
  has_result_diff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the run has changes, available from `GET /agent_runners/{agent_runner_id}/diff`.',
    }),
  ),
  latest_session_deploy_id: Schema.optionalKey(Schema.String),
  latest_session_deploy_url: Schema.optionalKey(Schema.String),
  preview_state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'State of the deploy building the latest preview. Null until that deploy exists; `ready` once the preview is live.',
    }),
  ),
  user: Schema.optionalKey(AgentRunnerUserSchema),
})

export type AgentRunner = Schema.Schema.Type<typeof AgentRunnerSchema>

export const AgentRunnerSetupSchema = Schema.Struct({
  prompt: Schema.String,
  branch: Schema.optionalKey(
    Schema.String.annotate({
      description: "Branch to start from. Defaults to the site's production branch.",
    }),
  ),
  deploy_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deploy to start from. Takes precedence over `branch`.',
    }),
  ),
  agent: Schema.optionalKey(
    Schema.String.annotate({ description: 'Agent to run, for example `claude` or `codex`.' }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Model for the agent to use. Omit to let Netlify choose.',
    }),
  ),
  effort: Schema.optionalKey(
    Schema.Literals(['low', 'medium', 'high']).annotate({
      description: 'Reasoning effort. Omit to let the agent decide.',
    }),
  ),
  mode: Schema.optionalKey(
    Schema.Literals(['normal', 'ask']).annotate({
      description:
        '`normal` (the default) changes code; `ask` answers questions without changing code.',
    }),
  ),
})

export type AgentRunnerSetup = Schema.Schema.Type<typeof AgentRunnerSetupSchema>

export const AgentRunnerSessionConfigSchema = Schema.Struct({
  agent: Schema.optionalKey(Schema.String),
  model: Schema.optionalKey(Schema.String),
})

export type AgentRunnerSessionConfig = Schema.Schema.Type<typeof AgentRunnerSessionConfigSchema>

export const AgentRunnerSessionUsageSchema = Schema.Struct({
  total_input_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_output_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_cached_input_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_cached_output_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_credits_cost: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Credits the session used.' }),
  ),
})

export type AgentRunnerSessionUsage = Schema.Schema.Type<typeof AgentRunnerSessionUsageSchema>

export const AgentRunnerSessionInteractionSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'One of `question`, `authorization` or `setup_request`. Only questions can be answered; the others can only be skipped.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'One of `pending`, `answered` or `skipped`.' }),
  ),
  payload: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'For a question, an array of questions, each with `question`, an optional `header`, `multiSelect` and `options` (each with `label` and an optional `description`). For `authorization` and `setup_request`, an object describing the request.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description: 'Answers aligned to `payload`; null entries were skipped.',
    }),
  ),
})

export type AgentRunnerSessionInteraction = Schema.Schema.Type<
  typeof AgentRunnerSessionInteractionSchema
>

export const AgentRunnerSessionStepSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
})

export type AgentRunnerSessionStep = Schema.Schema.Type<typeof AgentRunnerSessionStepSchema>

export const AgentRunnerSessionSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  agent_runner_id: Schema.optionalKey(Schema.String),
  dev_server_id: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'One of `new`, `running`, `await_input`, `interrupted`, `error`, `done` or `cancelled`.',
    }),
  ),
  created_at: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
  done_at: Schema.optionalKey(Schema.String),
  paused_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the session paused waiting on an interaction. Null once it resumes.',
    }),
  ),
  title: Schema.optionalKey(Schema.String),
  prompt: Schema.optionalKey(Schema.String),
  agent_config: Schema.optionalKey(AgentRunnerSessionConfigSchema),
  result: Schema.optionalKey(
    Schema.String.annotate({ description: "The agent's summary of what it did." }),
  ),
  result_diff: Schema.optionalKey(Schema.String),
  commit_sha: Schema.optionalKey(Schema.String),
  deploy_id: Schema.optionalKey(Schema.String),
  deploy_url: Schema.optionalKey(
    Schema.String.annotate({ description: "URL of the session's deploy preview." }),
  ),
  duration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  usage: Schema.optionalKey(AgentRunnerSessionUsageSchema),
  interactions: Schema.optionalKey(
    Schema.Record(Schema.String, AgentRunnerSessionInteractionSchema).annotate({
      description:
        "Questions and requests from the agent, keyed by reference ID. A pending one pauses the session in `await_input` until it's answered or skipped.",
    }),
  ),
  steps: Schema.optionalKey(Schema.Array(AgentRunnerSessionStepSchema)),
  user: Schema.optionalKey(AgentRunnerUserSchema),
  attached_file_keys: Schema.optionalKey(Schema.Array(Schema.String)),
  result_zip_file_name: Schema.optionalKey(Schema.String),
  is_published: Schema.optionalKey(Schema.Boolean),
})

export type AgentRunnerSession = Schema.Schema.Type<typeof AgentRunnerSessionSchema>

export const AgentRunnerSessionSetupSchema = Schema.Struct({
  prompt: Schema.optionalKey(
    Schema.String.annotate({ description: 'What the agent should do. Required.' }),
  ),
  agent: Schema.optionalKey(Schema.String),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Model for the agent to use. Omit to let Netlify choose.',
    }),
  ),
  mode: Schema.optionalKey(
    Schema.Literals(['normal', 'ask']).annotate({
      description:
        '`normal` (the default) changes code; `ask` answers questions without changing code.',
    }),
  ),
})

export type AgentRunnerSessionSetup = Schema.Schema.Type<typeof AgentRunnerSessionSetupSchema>

export const AgentRunnerSessionAnswerSchema = Schema.Struct({
  refId: Schema.String.annotate({
    description: "Key of the pending interaction in the session's `interactions`.",
  }),
  response: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description:
        "One entry per question in the interaction's `payload`: a string, an array of strings for a multi-select question, or null to skip that question.",
    }),
  ),
  skipped: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Skip the whole interaction instead of answering it.' }),
  ),
  instruction: Schema.optionalKey(
    Schema.String.annotate({ description: 'Instruction for the agent when skipping.' }),
  ),
})

export type AgentRunnerSessionAnswer = Schema.Schema.Type<typeof AgentRunnerSessionAnswerSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  message: Schema.String,
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const AgentRunnerErrorSchema = (() => {
  const M0 = ErrorSchema
  const M1 = Schema.Struct({
    error_code: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Machine-readable reason. Each operation lists the codes it can return.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AgentRunnerError = Schema.Schema.Type<typeof AgentRunnerErrorSchema>

export const AgentRunnerHookSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  site_id: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  branch: Schema.optionalKey(Schema.String),
  prompt: Schema.optionalKey(Schema.String),
  agent: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  msg: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(Schema.String),
})

export type AgentRunnerHook = Schema.Schema.Type<typeof AgentRunnerHookSchema>

export const AgentRunnerHookSetupSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String),
  branch: Schema.optionalKey(Schema.String),
  prompt: Schema.optionalKey(Schema.String),
  agent: Schema.optionalKey(Schema.String),
})

export type AgentRunnerHookSetup = Schema.Schema.Type<typeof AgentRunnerHookSetupSchema>

export const AgentRunnerHookCreatedSchema = (() => {
  const M0 = AgentRunnerHookSchema
  const M1 = Schema.Struct({ secret: Schema.optionalKey(Schema.String) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AgentRunnerHookCreated = Schema.Schema.Type<typeof AgentRunnerHookCreatedSchema>

export const BuildSetupSchema = Schema.Struct({
  image: Schema.optionalKey(Schema.String),
  clear_cache: Schema.optionalKey(Schema.Boolean),
})

export type BuildSetup = Schema.Schema.Type<typeof BuildSetupSchema>

export const BuildHookSetupSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String),
  branch: Schema.optionalKey(Schema.String),
})

export type BuildHookSetup = Schema.Schema.Type<typeof BuildHookSetupSchema>

export const BuildHookSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  branch: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  site_id: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(Schema.String),
})

export type BuildHook = Schema.Schema.Type<typeof BuildHookSchema>

export const DeployedBranchSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  deploy_id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  slug: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  ssl_url: Schema.optionalKey(Schema.String),
})

export type DeployedBranch = Schema.Schema.Type<typeof DeployedBranchSchema>

export const UserSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  uid: Schema.optionalKey(Schema.String),
  full_name: Schema.optionalKey(Schema.String),
  avatar_url: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  affiliate_id: Schema.optionalKey(Schema.String),
  site_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  created_at: Schema.optionalKey(Schema.String),
  last_login: Schema.optionalKey(Schema.String),
  login_providers: Schema.optionalKey(Schema.Array(Schema.String)),
  onboarding_progress: Schema.optionalKey(
    Schema.Struct({ slides: Schema.optionalKey(Schema.String) }),
  ),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const SiteFunctionSchema = Schema.Struct({
  branch: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(Schema.String),
  functions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  id: Schema.optionalKey(Schema.String),
  log_type: Schema.optionalKey(Schema.String),
  provider: Schema.optionalKey(Schema.String),
})

export type SiteFunction = Schema.Schema.Type<typeof SiteFunctionSchema>

export const DevServerSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  site_id: Schema.optionalKey(Schema.String),
  branch: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
  starting_at: Schema.optionalKey(Schema.String),
  error_at: Schema.optionalKey(Schema.String),
  live_at: Schema.optionalKey(Schema.String),
  done_at: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
})

export type DevServer = Schema.Schema.Type<typeof DevServerSchema>

export const DevServerHookSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  branch: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  site_id: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['new_dev_server', 'content_refresh'])),
})

export type DevServerHook = Schema.Schema.Type<typeof DevServerHookSchema>

export const DevServerHookSetupSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String),
  branch: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['new_dev_server', 'content_refresh'])),
})

export type DevServerHookSetup = Schema.Schema.Type<typeof DevServerHookSetupSchema>

export const ProviderDefinitionSchema = Schema.Struct({
  token_env_var: Schema.optionalKey(Schema.String),
  url_env_var: Schema.optionalKey(Schema.String),
  models: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ProviderDefinition = Schema.Schema.Type<typeof ProviderDefinitionSchema>

export const AiGatewayTokenSchema = Schema.Struct({
  token: Schema.optionalKey(
    Schema.String.annotate({ description: 'The AI Gateway authentication token' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'AI gateway base url' })),
  expires_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Unix timestamp when the token expires' }),
  ),
})

export type AiGatewayToken = Schema.Schema.Type<typeof AiGatewayTokenSchema>

export const PageParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32())
export const PerPageParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt32())
export const RetryCountParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())

export const NetlifyAuthSecurityScheme = {
  type: 'oauth2',
  flows: { implicit: { authorizationUrl: 'https://app.netlify.com/authorize', scopes: {} } },
}

export const DevServerHookSetupRequestBody = {
  content: { 'application/json': { schema: DevServerHookSetupSchema } },
  required: true,
}
export const CreateServiceInstanceConfigRequestBody = {
  content: { 'application/json': { schema: Schema.Struct({}) } },
  required: true,
}
export const SnippetRequestBody = {
  content: { 'application/json': { schema: SnippetSchema } },
  required: true,
}
export const DeployFilesRequestBody = {
  content: { 'application/json': { schema: DeployFilesSchema } },
  required: true,
}
export const UploadDeployFileFileBodyRequestBody = {
  content: { 'application/octet-stream': { schema: Schema.instanceOf(File) } },
  required: true,
}
export const SiteSetupRequestBody = {
  content: { 'application/json': { schema: SiteSetupSchema } },
  required: true,
}
export const BuildHookSetupRequestBody = {
  content: { 'application/json': { schema: BuildHookSetupSchema } },
  required: true,
}
export const HookRequestBody = {
  content: { 'application/json': { schema: HookSchema } },
  required: true,
}
export const SplitTestSetupRequestBody = {
  content: { 'application/json': { schema: SplitTestSetupSchema } },
  required: true,
}
export const DatabaseComputeSettingsRequestRequestBody = {
  content: { 'application/json': { schema: DatabaseComputeSettingsRequestSchema } },
  required: true,
}

export const ErrorResponse = {
  description: 'error',
  content: { 'application/json': { schema: ErrorSchema } },
}

export const getSitesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.Literals(['all', 'owner', 'guest'])),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SiteSchema)),
})

export const postSitesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      configure_dns: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SiteSetupSchema),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const getSitesSiteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const deleteSitesSiteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
})

export const patchSitesSiteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  json: Schema.toStandardSchemaV1(SiteSetupSchema),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const getSitesSiteIdSslHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  response: Schema.toStandardSchemaV1(SniCertificateSchema),
})

export const postSitesSiteIdSslHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificate: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      ca_certificates: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SniCertificateSchema),
})

export const getSitesSiteIdSslCertificatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(SniCertificateSchema)),
})

export const getSitesSiteIdFunctionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ filter: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(SiteFunctionSchema)),
})

export const getSitesSiteIdFormsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(FormSchema)),
})

export const deleteSitesSiteIdFormsFormIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, form_id: Schema.String }),
  ),
})

export const getSitesSiteIdSubmissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SubmissionSchema)),
})

export const getSitesSiteIdFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(FileSchema)),
})

export const getSitesSiteIdAssetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(AssetSchema)),
})

export const postSitesSiteIdAssetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String,
      size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      content_type: Schema.String,
      visibility: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AssetSignatureSchema),
})

export const getSitesSiteIdAssetsAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, asset_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(AssetSchema),
})

export const putSitesSiteIdAssetsAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, asset_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ state: Schema.String })),
  response: Schema.toStandardSchemaV1(AssetSchema),
})

export const deleteSitesSiteIdAssetsAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, asset_id: Schema.String }),
  ),
})

export const getSitesSiteIdAssetsAssetIdPublicSignatureHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, asset_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(AssetPublicSignatureSchema),
})

export const getSitesSiteIdFilesFilePathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, file_path: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const getSitesSiteIdSnippetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(SnippetSchema)),
})

export const postSitesSiteIdSnippetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  json: Schema.toStandardSchemaV1(SnippetSchema),
  response: Schema.toStandardSchemaV1(SnippetSchema),
})

export const getSitesSiteIdSnippetsSnippetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, snippet_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(SnippetSchema),
})

export const putSitesSiteIdSnippetsSnippetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, snippet_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(SnippetSchema),
})

export const deleteSitesSiteIdSnippetsSnippetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, snippet_id: Schema.String }),
  ),
})

export const getSitesSiteIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  response: Schema.toStandardSchemaV1(MetadataSchema),
})

export const putSitesSiteIdMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  json: Schema.toStandardSchemaV1(MetadataSchema),
})

export const getSitesSiteIdBuildHooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(BuildHookSchema)),
})

export const postSitesSiteIdBuildHooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  json: Schema.toStandardSchemaV1(BuildHookSetupSchema),
  response: Schema.toStandardSchemaV1(BuildHookSchema),
})

export const getSitesSiteIdBuildHooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(BuildHookSchema),
})

export const putSitesSiteIdBuildHooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(BuildHookSetupSchema),
})

export const deleteSitesSiteIdBuildHooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
})

export const getSitesSiteIdDeploysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'deploy-previews': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      production: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      state: Schema.optionalKey(
        Schema.Literals([
          'new',
          'pending_review',
          'accepted',
          'rejected',
          'enqueued',
          'building',
          'uploading',
          'uploaded',
          'preparing',
          'prepared',
          'processing',
          'processed',
          'ready',
          'error',
          'retrying',
        ]),
      ),
      branch: Schema.optionalKey(Schema.String),
      'latest-published': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DeploySchema)),
})

export const postSitesSiteIdDeploysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'deploy-previews': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      production: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      state: Schema.optionalKey(
        Schema.Literals([
          'new',
          'pending_review',
          'accepted',
          'rejected',
          'enqueued',
          'building',
          'uploading',
          'uploaded',
          'preparing',
          'prepared',
          'processing',
          'processed',
          'ready',
          'error',
          'retrying',
        ]),
      ),
      branch: Schema.optionalKey(Schema.String),
      'latest-published': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      title: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DeployFilesSchema),
  response: Schema.toStandardSchemaV1(DeploySchema),
})

export const getSitesSiteIdDeploysDeployIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, deploy_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DeploySchema),
})

export const putSitesSiteIdDeploysDeployIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, deploy_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ commit_ref: Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DeployFilesSchema),
  response: Schema.toStandardSchemaV1(DeploySchema),
})

export const deleteSitesSiteIdDeploysDeployIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ deploy_id: Schema.String, site_id: Schema.String }),
  ),
})

export const postSitesSiteIdDeploysDeployIdRestoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, deploy_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DeploySchema),
})

export const getSitesSiteIdBuildsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BuildSchema)),
})

export const postSitesSiteIdBuildsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      branch: Schema.optionalKey(Schema.String),
      clear_cache: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      commit_sha: Schema.optionalKey(Schema.String),
      draft: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      image: Schema.optionalKey(Schema.String),
      review_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      template_id: Schema.optionalKey(Schema.String),
      title: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      zip: Schema.optionalKey(
        Schema.instanceOf(File).annotate({
          description:
            "A zip file containing the site files to build.\nOnly used with Content-Type 'multipart/form-data'.\nAlternatively, set Content-Type to 'application/zip' and send the zip as the raw request body (no 'zip' parameter needed).\n",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildSchema),
})

export const getSitesSiteIdDeployedBranchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(DeployedBranchSchema)),
})

export const putSitesSiteIdUnlinkRepoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const putSitesSiteIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
})

export const putSitesSiteIdDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ reason: Schema.String })),
})

export const getSitesSiteIdDnsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(DnsZoneSchema)),
})

export const putSitesSiteIdDnsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(DnsZoneSchema)),
})

export const putSitesSiteIdRollbackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
})

export const postSitesSiteIdAgentRunnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  json: Schema.toStandardSchemaV1(AgentRunnerSetupSchema),
  response: Schema.toStandardSchemaV1(AgentRunnerSchema),
})

export const getSitesSiteIdServiceInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ServiceInstanceSchema)),
})

export const postSitesSiteIdServicesAddonInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, addon: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(ServiceInstanceSchema),
})

export const getSitesSiteIdServicesAddonInstancesInstanceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, addon: Schema.String, instance_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ServiceInstanceSchema),
})

export const putSitesSiteIdServicesAddonInstancesInstanceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, addon: Schema.String, instance_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const deleteSitesSiteIdServicesAddonInstancesInstanceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, addon: Schema.String, instance_id: Schema.String }),
  ),
})

export const getSitesSiteIdIdentityIdentityIdUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, identity_id: Schema.String, user_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(IdentityUserSchema),
})

export const postSitesSiteIdIdentityIdentityIdUsersLookupHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, identity_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })),
  response: Schema.toStandardSchemaV1(IdentityUserSchema),
})

export const getSitesSiteIdTrafficSplitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  response: Schema.toStandardSchemaV1(SplitTestsSchema),
})

export const postSitesSiteIdTrafficSplitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  json: Schema.toStandardSchemaV1(SplitTestSetupSchema),
  response: Schema.toStandardSchemaV1(SplitTestSchema),
})

export const getSitesSiteIdTrafficSplitsSplitTestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, split_test_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(SplitTestSchema),
})

export const putSitesSiteIdTrafficSplitsSplitTestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, split_test_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(SplitTestSetupSchema),
  response: Schema.toStandardSchemaV1(SplitTestSchema),
})

export const postSitesSiteIdTrafficSplitsSplitTestIdPublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, split_test_id: Schema.String }),
  ),
})

export const postSitesSiteIdTrafficSplitsSplitTestIdUnpublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, split_test_id: Schema.String }),
  ),
})

export const getSitesSiteIdDevServersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DevServerSchema)),
})

export const postSitesSiteIdDevServersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ branch: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(DevServerSchema)),
})

export const deleteSitesSiteIdDevServersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ branch: Schema.optionalKey(Schema.String) })),
})

export const getSitesSiteIdDevServersDevServerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, dev_server_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DevServerSchema),
})

export const postSitesSiteIdDevServersDevServerIdStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, dev_server_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.Literals(['starting', 'live', 'error', 'done']),
      task_id: Schema.optionalKey(Schema.String),
      error: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DevServerSchema),
})

export const getSitesSiteIdDevServerHooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(DevServerHookSchema)),
})

export const postSitesSiteIdDevServerHooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  json: Schema.toStandardSchemaV1(DevServerHookSetupSchema),
  response: Schema.toStandardSchemaV1(DevServerHookSchema),
})

export const getSitesSiteIdDevServerHooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(DevServerHookSchema),
})

export const putSitesSiteIdDevServerHooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(DevServerHookSetupSchema),
})

export const deleteSitesSiteIdDevServerHooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, id: Schema.String })),
})

export const getSitesSiteIdAiGatewayTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  response: Schema.toStandardSchemaV1(AiGatewayTokenSchema),
})

export const getSitesSiteIdDatabaseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      role: Schema.optionalKey(Schema.Literals(['netlifydb_owner', 'netlifydb_readonly'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatabaseResponseSchema),
})

export const postSitesSiteIdDatabaseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateDatabaseRequestSchema),
  response: Schema.toStandardSchemaV1(DatabaseResponseSchema),
})

export const deleteSitesSiteIdDatabaseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
})

export const postSitesSiteIdDatabaseBranchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateDatabaseBranchRequestSchema),
  response: Schema.toStandardSchemaV1(DatabaseBranchResponseSchema),
})

export const getSitesSiteIdDatabaseBranchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DatabaseBranchesResponseSchema),
})

export const getSitesSiteIdDatabaseBranchBranchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, branch_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      role: Schema.optionalKey(Schema.Literals(['netlifydb_owner', 'netlifydb_readonly'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(DatabaseBranchResponseSchema),
})

export const deleteSitesSiteIdDatabaseBranchBranchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, branch_id: Schema.String }),
  ),
})

export const postSitesSiteIdDatabaseBranchBranchIdResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, branch_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      force: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      role: Schema.optionalKey(Schema.Literals(['netlifydb_owner', 'netlifydb_readonly'])),
    }),
  ),
  json: Schema.toStandardSchemaV1(ResetDatabaseBranchRequestSchema),
  response: Schema.toStandardSchemaV1(ResetDatabaseBranchResponseSchema),
})

export const putSitesSiteIdDatabaseBranchBranchIdComputeSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, branch_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(DatabaseComputeSettingsRequestSchema),
  response: Schema.toStandardSchemaV1(DatabaseComputeSettingsSchema),
})

export const getSitesSiteIdDatabaseComputeSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DatabaseComputeSettingsSchema),
})

export const putSitesSiteIdDatabaseComputeSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  json: Schema.toStandardSchemaV1(DatabaseComputeSettingsRequestSchema),
  response: Schema.toStandardSchemaV1(DatabaseComputeSettingsSchema),
})

export const deleteSitesSiteIdDatabaseComputeSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
})

export const getSitesSiteIdDatabaseMigrationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ branch: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ListDatabaseMigrationsResponseSchema),
})

export const getSitesSiteIdDatabaseMigrationsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String, name: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ branch: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(DatabaseMigrationDetailSchema),
})

export const postSitesSiteIdDatabaseMigrationsDeployIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, deploy_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RunDatabaseMigrationsRequestSchema),
})

export const postSitesSiteIdDatabaseSnapshotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateDatabaseSnapshotRequestSchema),
  response: Schema.toStandardSchemaV1(DatabaseSnapshotSchema),
})

export const getSitesSiteIdDatabaseSnapshotsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DatabaseSnapshotsResponseSchema),
})

export const deleteSitesSiteIdDatabaseSnapshotSnapshotIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, snapshot_id: Schema.String }),
  ),
})

export const postSitesSiteIdDatabaseSnapshotSnapshotIdRestoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ site_id: Schema.String, snapshot_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RestoreDatabaseSnapshotRequestSchema),
})

export const getAccountsAccountIdEnvHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      context_name: Schema.optionalKey(
        Schema.Literals([
          'all',
          'dev',
          'dev-server',
          'branch-deploy',
          'deploy-preview',
          'production',
        ]),
      ),
      scope: Schema.optionalKey(
        Schema.Literals(['builds', 'functions', 'runtime', 'post-processing']),
      ),
      site_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EnvVarSchema)),
})

export const postAccountsAccountIdEnvHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        key: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The existing or new name of the key, if you wish to rename it (case-sensitive)',
          }),
        ),
        scopes: Schema.optionalKey(
          Schema.Array(
            Schema.Literals(['builds', 'functions', 'runtime', 'post-processing']),
          ).annotate({
            description:
              'The scopes that this environment variable is set to (Pro plans and above)',
          }),
        ),
        values: Schema.optionalKey(Schema.Array(EnvVarValueSchema)),
        is_secret: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
          }),
        ),
      }),
    ),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EnvVarSchema)),
})

export const getAccountsAccountIdEnvKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String, key: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(EnvVarSchema),
})

export const putAccountsAccountIdEnvKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String, key: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The existing or new name of the key, if you wish to rename it (case-sensitive)',
        }),
      ),
      scopes: Schema.optionalKey(
        Schema.Array(
          Schema.Literals(['builds', 'functions', 'runtime', 'post-processing']),
        ).annotate({
          description: 'The scopes that this environment variable is set to (Pro plans and above)',
        }),
      ),
      values: Schema.optionalKey(Schema.Array(EnvVarValueSchema)),
      is_secret: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EnvVarSchema),
})

export const deleteAccountsAccountIdEnvKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String, key: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.optionalKey(Schema.String) })),
})

export const patchAccountsAccountIdEnvKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String, key: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      context: Schema.optionalKey(
        Schema.Literals([
          'all',
          'dev',
          'dev-server',
          'branch-deploy',
          'deploy-preview',
          'production',
          'branch',
        ]).annotate({
          description:
            'The deploy context in which this value will be used. `dev` refers to local development when running `netlify dev`. `branch` must be provided with a value in `context_parameter`.',
        }),
      ),
      context_parameter: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'An additional parameter for custom branches. Currently, this is used for providing a branch name when `context=branch`.',
        }),
      ),
      value: Schema.optionalKey(
        Schema.String.annotate({ description: "The environment variable's unencrypted value" }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EnvVarSchema),
})

export const deleteAccountsAccountIdEnvKeyValueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_id: Schema.String, id: Schema.String, key: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.optionalKey(Schema.String) })),
})

export const getAccountsTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(AccountTypeSchema)),
})

export const getAccountsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(AccountMembershipSchema)),
})

export const postAccountsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AccountSetupSchema),
  response: Schema.toStandardSchemaV1(AccountMembershipSchema),
})

export const getAccountsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
  response: Schema.toStandardSchemaV1(AccountMembershipSchema),
})

export const putAccountsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
  json: Schema.toStandardSchemaV1(AccountUpdateSetupSchema),
  response: Schema.toStandardSchemaV1(AccountMembershipSchema),
})

export const deleteAccountsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
})

export const getAccountsAccountIdAuditHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      log_type: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AuditLogSchema)),
})

export const getAccountsAccountIdAiGatewayTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
  response: Schema.toStandardSchemaV1(AiGatewayTokenSchema),
})

export const getApiV1SitesSiteIdEnvHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      context_name: Schema.optionalKey(
        Schema.Literals([
          'all',
          'dev',
          'dev-server',
          'branch-deploy',
          'deploy-preview',
          'production',
        ]),
      ),
      scope: Schema.optionalKey(
        Schema.Literals(['builds', 'functions', 'runtime', 'post_processing']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EnvVarSchema)),
})

export const postPurgeHandler = defineHandler({ json: Schema.toStandardSchemaV1(PurgeSchema) })

export const postDeploysDeployIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deploy_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeploySchema),
})

export const getDeploysDeployIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deploy_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeploySchema),
})

export const deleteDeploysDeployIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deploy_id: Schema.String })),
})

export const postDeploysDeployIdLockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deploy_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeploySchema),
})

export const postDeploysDeployIdUnlockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ deploy_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeploySchema),
})

export const putDeploysDeployIdFilesPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ deploy_id: Schema.String, path: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FileSchema),
})

export const putDeploysDeployIdFunctionsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ deploy_id: Schema.String, name: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      runtime: Schema.optionalKey(Schema.String),
      invocation_mode: Schema.optionalKey(Schema.String),
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nf-retry-count': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FunctionSchema),
})

export const putDeploysDeployIdServerCodeShaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ deploy_id: Schema.String, code_sha: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      size: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nf-retry-count': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
})

export const putDeploysDeployIdEdgeFunctionsCodeShaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ deploy_id: Schema.String, code_sha: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-nf-retry-count': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
})

export const getBuildsBuildIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ build_id: Schema.String })),
  response: Schema.toStandardSchemaV1(BuildSchema),
})

export const postBuildsBuildIdLogHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ build_id: Schema.String })),
})

export const postBuildsBuildIdStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ build_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      buildbot_version: Schema.optionalKey(Schema.String),
      build_version: Schema.optionalKey(Schema.String),
      task_id: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getAccountIdBuildsStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(BuildStatusSchema)),
})

export const getFormsFormIdSubmissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ form_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SubmissionSchema)),
})

export const getHooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      site_id: Schema.String,
      form_id: Schema.optionalKey(Schema.String),
      event: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(HookSchema)),
})

export const postHooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.String })),
  json: Schema.toStandardSchemaV1(HookSchema),
  response: Schema.toStandardSchemaV1(HookSchema),
})

export const getHooksHookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ hook_id: Schema.String })),
  response: Schema.toStandardSchemaV1(HookSchema),
})

export const putHooksHookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ hook_id: Schema.String })),
  json: Schema.toStandardSchemaV1(HookSchema),
  response: Schema.toStandardSchemaV1(HookSchema),
})

export const deleteHooksHookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ hook_id: Schema.String })),
})

export const postHooksHookIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ hook_id: Schema.String })),
  response: Schema.toStandardSchemaV1(HookSchema),
})

export const getHooksTypesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(HookTypeSchema)),
})

export const postOauthTicketsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(TicketSchema),
})

export const getOauthTicketsTicketIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String })),
  response: Schema.toStandardSchemaV1(TicketSchema),
})

export const postOauthTicketsTicketIdExchangeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String })),
  response: Schema.toStandardSchemaV1(AccessTokenSchema),
})

export const getDeployKeysHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(DeployKeySchema)),
})

export const postDeployKeysHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DeployKeySchema),
})

export const getDeployKeysKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeployKeySchema),
})

export const deleteDeployKeysKeyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key_id: Schema.String })),
})

export const getAccountSlugSitesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_slug: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SiteSchema)),
})

export const postAccountSlugSitesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_slug: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      configure_dns: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SiteSetupSchema),
  response: Schema.toStandardSchemaV1(SiteSchema),
})

export const getAccountSlugMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_slug: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(MemberSchema)),
})

export const postAccountSlugMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account_slug: Schema.String })),
  json: Schema.toStandardSchemaV1(AccountAddMemberSetupSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(MemberSchema)),
})

export const getAccountSlugMembersMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_slug: Schema.String, member_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(MemberSchema),
})

export const putAccountSlugMembersMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_slug: Schema.String, member_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(AccountUpdateMemberSetupSchema),
  response: Schema.toStandardSchemaV1(MemberSchema),
})

export const deleteAccountSlugMembersMemberIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account_slug: Schema.String, member_id: Schema.String }),
  ),
})

export const getBillingPaymentMethodsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(PaymentMethodSchema)),
})

export const getAgentRunnersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      site_id: Schema.String,
      account_id: Schema.String,
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      state: Schema.optionalKey(Schema.String),
      title: Schema.optionalKey(Schema.String),
      branch: Schema.optionalKey(Schema.String),
      result_branch: Schema.optionalKey(Schema.String),
      user_id: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      to: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AgentRunnerSchema)),
})

export const postAgentRunnersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      site_id: Schema.String,
      deploy_id: Schema.optionalKey(Schema.String),
      branch: Schema.optionalKey(Schema.String),
      prompt: Schema.optionalKey(Schema.String),
      agent: Schema.optionalKey(Schema.String),
      model: Schema.optionalKey(Schema.String),
      parent_agent_runner_id: Schema.optionalKey(Schema.String),
      dev_server_image: Schema.optionalKey(Schema.String),
      file_keys: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AgentRunnerSchema),
})

export const getAgentRunnersAgentRunnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ agent_runner_id: Schema.String })),
  response: Schema.toStandardSchemaV1(AgentRunnerSchema),
})

export const deleteAgentRunnersAgentRunnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ agent_runner_id: Schema.String })),
})

export const patchAgentRunnersAgentRunnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ agent_runner_id: Schema.String })),
  response: Schema.toStandardSchemaV1(AgentRunnerSchema),
})

export const postAgentRunnersAgentRunnerIdStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ agent_runner_id: Schema.String })),
})

export const getAgentRunnersAgentRunnerIdDiffHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ agent_runner_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      strip_binary: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const postAgentRunnersAgentRunnerIdArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ agent_runner_id: Schema.String })),
})

export const getAgentRunnersAgentRunnerIdSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ agent_runner_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      state: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      to: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      order_by: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AgentRunnerSessionSchema)),
})

export const postAgentRunnersAgentRunnerIdSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ agent_runner_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      prompt: Schema.optionalKey(Schema.String),
      agent: Schema.optionalKey(Schema.String),
      model: Schema.optionalKey(Schema.String),
      file_keys: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AgentRunnerSessionSetupSchema),
  response: Schema.toStandardSchemaV1(AgentRunnerSessionSchema),
})

export const getAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ agent_runner_id: Schema.String, agent_runner_session_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(AgentRunnerSessionSchema),
})

export const deleteAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ agent_runner_id: Schema.String, agent_runner_session_id: Schema.String }),
  ),
})

export const patchAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ agent_runner_id: Schema.String, agent_runner_session_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      is_published: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AgentRunnerSessionSchema),
})

export const postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ agent_runner_id: Schema.String, agent_runner_session_id: Schema.String }),
  ),
})

export const postAgentRunnersAgentRunnerIdSessionsAgentRunnerSessionIdAnswersHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ agent_runner_id: Schema.String, agent_runner_session_id: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(AgentRunnerSessionAnswerSchema),
    response: Schema.toStandardSchemaV1(AgentRunnerSessionSchema),
  })

export const getSubmissionsSubmissionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ submission_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SubmissionSchema)),
})

export const deleteSubmissionsSubmissionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ submission_id: Schema.String })),
})

export const getServicesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ServiceSchema)),
})

export const getServicesAddonNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ addonName: Schema.String })),
  response: Schema.toStandardSchemaV1(ServiceSchema),
})

export const getServicesAddonNameManifestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ addonName: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getUserHandler = defineHandler({ response: Schema.toStandardSchemaV1(UserSchema) })

export const getDnsZonesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ account_slug: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DnsZonesSchema),
})

export const postDnsZonesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DnsZoneSetupSchema),
  response: Schema.toStandardSchemaV1(DnsZoneSchema),
})

export const getDnsZonesZoneIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ zone_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DnsZoneSchema),
})

export const deleteDnsZonesZoneIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ zone_id: Schema.String })),
})

export const putDnsZonesZoneIdTransferHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ zone_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String,
      transfer_account_id: Schema.String,
      transfer_user_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(DnsZoneSchema),
})

export const getDnsZonesZoneIdDnsRecordsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ zone_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DnsRecordsSchema),
})

export const postDnsZonesZoneIdDnsRecordsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ zone_id: Schema.String })),
  json: Schema.toStandardSchemaV1(DnsRecordCreateSchema),
  response: Schema.toStandardSchemaV1(DnsRecordSchema),
})

export const getDnsZonesZoneIdDnsRecordsDnsRecordIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ zone_id: Schema.String, dns_record_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DnsRecordSchema),
})

export const deleteDnsZonesZoneIdDnsRecordsDnsRecordIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ zone_id: Schema.String, dns_record_id: Schema.String }),
  ),
})

export const getAiGatewayProvidersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      providers: Schema.optionalKey(Schema.Record(Schema.String, ProviderDefinitionSchema)),
    }),
  ),
})
