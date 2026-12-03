import { t } from 'elysia'

export const CreateDatabaseRequestSchema = t.Object(
  {
    region: t.Optional(
      t.String({
        description:
          "The region where the database should be created. Defaults to the site's functions region if not specified.",
      }),
    ),
  },
  { description: 'Request body for creating a database' },
)

export const DatabaseResponseSchema = t.Object(
  {
    connection_string: t.Optional(
      t.String({ description: 'The connection string for the database' }),
    ),
  },
  { description: 'Response containing the database connection string' },
)

export const CreateDatabaseBranchRequestSchema = t.Object(
  {
    parent_branch_id: t.Optional(
      t.String({
        description:
          'The ID of the parent branch to create the new branch from. Defaults to the production branch if not specified.',
      }),
    ),
    branch_id: t.String({ description: 'The branch identifier' }),
    metadata: t.Optional(
      t.Object({}, { description: 'Arbitrary metadata to associate with the branch' }),
    ),
  },
  { description: 'Request body for creating a database branch' },
)

export const DatabaseBranchResponseSchema = t.Object(
  {
    connection_string: t.Optional(
      t.String({ description: 'The connection string for the database branch' }),
    ),
    metadata: t.Optional(t.Object({}, { description: 'Metadata associated with the branch' })),
  },
  { description: 'Response containing the database branch connection string' },
)

export const DatabaseBranchComputeSchema = t.Object(
  {
    current_state: t.Optional(
      t.UnionEnum(['active', 'idle'], {
        description: 'The current state of the compute endpoint',
        default: undefined,
      }),
    ),
    autoscaling_limit_min_cu: t.Optional(
      t.Number({ format: 'double', description: 'Minimum compute units for autoscaling' }),
    ),
    autoscaling_limit_max_cu: t.Optional(
      t.Number({ format: 'double', description: 'Maximum compute units for autoscaling' }),
    ),
    suspend_timeout_seconds: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Seconds of inactivity before the compute endpoint is suspended',
      }),
    ),
    last_active: t.Optional(t.String({ description: 'When the compute endpoint was last active' })),
  },
  { description: 'Compute endpoint status for a branch' },
)

export const DatabaseBranchDetailSchema = t.Object(
  {
    branch_id: t.Optional(t.String({ description: 'The branch identifier' })),
    name: t.Optional(t.String({ description: 'The branch name' })),
    connection_string: t.Optional(
      t.String({ description: 'The connection string for the branch' }),
    ),
    state: t.Optional(
      t.UnionEnum(['init', 'creating', 'resetting', 'ready', 'archived'], {
        description: 'The current state of the branch',
        default: undefined,
      }),
    ),
    logical_size_bytes: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The logical size of the branch in bytes',
      }),
    ),
    created_at: t.Optional(t.String({ description: 'When the branch was created' })),
    updated_at: t.Optional(t.String({ description: 'When the branch was last updated' })),
    last_active_at: t.Optional(t.String({ description: 'When the branch was last active' })),
    compute: t.Optional(DatabaseBranchComputeSchema),
    metadata: t.Optional(t.Object({}, { description: 'Metadata associated with the branch' })),
  },
  { description: 'Detailed information about a database branch' },
)

export const DatabaseBranchesResponseSchema = t.Object(
  {
    branches: t.Optional(
      t.Array(DatabaseBranchDetailSchema, { description: 'List of database branches' }),
    ),
  },
  { description: 'Response containing a list of database branches' },
)

export const DatabaseSnapshotMetadataSchema = t.Object(
  {
    deploy: t.Optional(
      t.Object({}, { description: 'Deploy information associated with the snapshot' }),
    ),
    source: t.Optional(t.String({ description: 'The source that created the snapshot' })),
  },
  { description: 'Metadata associated with a snapshot' },
)

export const CreateDatabaseSnapshotRequestSchema = t.Object(
  {
    branch_id: t.Optional(
      t.String({
        description: 'The ID of the branch to snapshot. Defaults to "production" if not specified.',
      }),
    ),
    name: t.Optional(t.String({ description: 'A name for the snapshot' })),
    metadata: t.Optional(DatabaseSnapshotMetadataSchema),
  },
  { description: 'Request body for creating a database snapshot' },
)

export const DatabaseSnapshotSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'The unique identifier of the snapshot' })),
    source_branch_id: t.Optional(
      t.String({ description: 'The ID of the branch that was snapshotted' }),
    ),
    manual: t.Optional(t.Boolean({ description: 'Whether this snapshot was manually created' })),
    created_at: t.Optional(t.String({ description: 'When the snapshot was created' })),
    expires_at: t.Optional(t.String({ description: 'When the snapshot expires' })),
    timestamp: t.Optional(t.String({ description: 'The point-in-time timestamp of the snapshot' })),
    metadata: t.Optional(DatabaseSnapshotMetadataSchema),
  },
  { description: 'A point-in-time snapshot of a database branch' },
)

export const DatabaseSnapshotsResponseSchema = t.Object(
  {
    snapshots: t.Optional(
      t.Array(DatabaseSnapshotSchema, { description: 'List of database snapshots' }),
    ),
  },
  { description: 'Response containing a list of database snapshots' },
)

export const RestoreDatabaseSnapshotRequestSchema = t.Object(
  {
    branch_id: t.Optional(
      t.String({
        description:
          'The ID of the branch to restore the snapshot to. Defaults to "production" if not specified.',
      }),
    ),
  },
  { description: 'Request body for restoring a database snapshot' },
)

export const DatabaseComputeSettingsRequestSchema = t.Object(
  {
    min_cu: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          minimum: 0.25,
          maximum: 16,
          description:
            'Minimum compute units (0.25 to 16.0). Must be less than or equal to max_cu.',
        }),
        t.Null(),
      ]),
    ),
    max_cu: t.Optional(
      t.Union([
        t.Number({
          format: 'double',
          minimum: 0.25,
          maximum: 16,
          description:
            'Maximum compute units (0.25 to 16.0). Must be greater than or equal to min_cu. max_cu - min_cu must not exceed 8.0.',
        }),
        t.Null(),
      ]),
    ),
    sleep_timeout_seconds: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: -1,
          maximum: 9007199254740991,
          description:
            'Seconds of inactivity before the compute endpoint is suspended. Use -1 for always on, or a non-negative value.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Request body for setting compute settings. All fields are optional; only provided fields are updated.',
  },
)

export const DatabaseComputeSettingsSchema = t.Object(
  {
    min_cu: t.Optional(t.Number({ format: 'double', description: 'Minimum compute units' })),
    max_cu: t.Optional(t.Number({ format: 'double', description: 'Maximum compute units' })),
    sleep_timeout_seconds: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Seconds of inactivity before suspension',
      }),
    ),
  },
  { description: 'Compute settings for a database or branch' },
)

export const RunDatabaseMigrationsRequestSchema = t.Object(
  {
    dry_run: t.Optional(
      t.Boolean({ description: 'If true, validates migrations without applying them.' }),
    ),
  },
  { description: 'Request body for running database migrations' },
)

export const ResetDatabaseBranchRequestSchema = t.Object(
  {
    source_branch_id: t.Optional(
      t.String({
        description:
          'The ID of the branch to re-fork the target branch from. Defaults to "production" if not specified.',
      }),
    ),
  },
  { description: 'Request body for resetting a database branch' },
)

export const ResetDatabaseBranchResponseSchema = t.Object(
  {
    reset: t.Optional(
      t.Boolean({
        description:
          'Whether the branch was actually re-forked. False when the target was already in sync with the source and `force=true` was not set.',
      }),
    ),
    connection_string: t.Optional(
      t.String({ description: 'The connection string for the reset (or unchanged) branch' }),
    ),
    metadata: t.Optional(t.Object({}, { description: 'Metadata associated with the branch' })),
  },
  { description: 'Response for a database branch reset' },
)

export const DatabaseMigrationSchema = t.Object(
  {
    version: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The migration version number',
      }),
    ),
    name: t.Optional(t.String({ description: 'The migration name' })),
    path: t.Optional(
      t.String({ description: 'The path to the migration file in the deploy bundle' }),
    ),
    applied: t.Optional(
      t.Boolean({ description: 'Whether this migration has been applied to the branch' }),
    ),
  },
  { description: 'A migration available to a database branch' },
)

export const ListDatabaseMigrationsResponseSchema = t.Object(
  {
    migrations: t.Optional(t.Array(DatabaseMigrationSchema, { description: 'List of migrations' })),
  },
  { description: 'Response containing the list of migrations for a branch' },
)

export const DatabaseMigrationDetailSchema = t.Object(
  {
    version: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The migration version number',
      }),
    ),
    name: t.Optional(t.String({ description: 'The migration name' })),
    path: t.Optional(
      t.String({ description: 'The path to the migration file in the deploy bundle' }),
    ),
    content: t.Optional(t.String({ description: 'The raw contents of the migration file' })),
  },
  { description: 'A migration with its file contents' },
)

export const DeployValidationsReportSecretScanResultSchema = t.Object({
  scannedFilesCount: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The number of files scanned' }),
  ),
  secretsScanMatches: t.Optional(
    t.Array(t.String(), { description: 'The list of secrets scan matches' }),
  ),
})

export const DeployValidationsReportSchema = t.Object({
  id: t.Optional(t.String({ description: 'The id of the deploy validations report' })),
  deploy_id: t.Optional(t.String({ description: 'The id of the deploy' })),
  secret_scan_result: t.Optional(DeployValidationsReportSecretScanResultSchema),
})

export const SplitTestSetupSchema = t.Object({ branch_tests: t.Optional(t.Object({})) })

export const SplitTestSchema = t.Object({
  id: t.Optional(t.String()),
  site_id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  path: t.Optional(t.String()),
  branches: t.Optional(t.Array(t.Object({}))),
  active: t.Optional(t.Boolean()),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
  unpublished_at: t.Optional(t.String()),
})

export const SplitTestsSchema = t.Array(SplitTestSchema)

export const ServiceInstanceSchema = t.Object({
  id: t.Optional(t.String()),
  url: t.Optional(t.String()),
  config: t.Optional(t.Object({})),
  external_attributes: t.Optional(t.Object({})),
  service_slug: t.Optional(t.String()),
  service_path: t.Optional(t.String()),
  service_name: t.Optional(t.String()),
  env: t.Optional(t.Object({})),
  snippets: t.Optional(t.Array(t.Object({}))),
  auth_url: t.Optional(t.String()),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
})

export const ServiceSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  slug: t.Optional(t.String()),
  service_path: t.Optional(t.String()),
  long_description: t.Optional(t.String()),
  description: t.Optional(t.String()),
  events: t.Optional(t.Array(t.Object({}))),
  tags: t.Optional(t.Array(t.String())),
  icon: t.Optional(t.String()),
  manifest_url: t.Optional(t.String()),
  environments: t.Optional(t.Array(t.String())),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
})

export const FunctionScheduleSchema = t.Object({
  name: t.Optional(t.String()),
  cron: t.Optional(t.String()),
})

export const DeploySchema = t.Object({
  id: t.Optional(t.String()),
  site_id: t.Optional(t.String()),
  user_id: t.Optional(t.String()),
  build_id: t.Optional(t.String()),
  state: t.Optional(t.String()),
  name: t.Optional(t.String()),
  url: t.Optional(t.String()),
  ssl_url: t.Optional(t.String()),
  admin_url: t.Optional(t.String()),
  deploy_url: t.Optional(t.String()),
  deploy_ssl_url: t.Optional(t.String()),
  screenshot_url: t.Optional(t.String()),
  review_id: t.Optional(t.Number()),
  draft: t.Optional(t.Boolean()),
  required: t.Optional(t.Array(t.String())),
  required_functions: t.Optional(t.Array(t.String())),
  required_edge_functions: t.Optional(
    t.Array(t.String(), {
      description:
        'An array of code_shas for the edge-function bundles that need to be uploaded to\ncomplete the deploy.\n',
    }),
  ),
  required_server: t.Optional(
    t.Array(t.String(), {
      description:
        "The SHA256 digest of the deploy's Netlify Server bundle, when it still needs to\nbe uploaded to complete the deploy. A deploy has at most one server, so this\nholds either nothing or a single digest.\n",
    }),
  ),
  error_message: t.Optional(t.String()),
  branch: t.Optional(t.String()),
  commit_ref: t.Optional(t.String()),
  commit_url: t.Optional(t.String()),
  skipped: t.Optional(t.Boolean()),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
  published_at: t.Optional(t.String()),
  title: t.Optional(t.String()),
  context: t.Optional(t.String()),
  locked: t.Optional(t.Boolean()),
  review_url: t.Optional(t.String()),
  framework: t.Optional(t.String()),
  skew_protection_token: t.Optional(t.String()),
  function_schedules: t.Optional(t.Array(FunctionScheduleSchema)),
  functions_region: t.Optional(
    t.String({ description: 'The functions region for this deploy as an airport code.\n' }),
  ),
  functions_region_overrides: t.Optional(
    t.Array(t.Object({ name: t.Optional(t.String()), region: t.Optional(t.String()) }), {
      description:
        'Functions in the deploy that explicitly specify their own region\n(airport code).\n',
    }),
  ),
})

export const RepoInfoSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  provider: t.Optional(t.String()),
  deploy_key_id: t.Optional(t.String()),
  repo_path: t.Optional(t.String()),
  repo_branch: t.Optional(t.String()),
  dir: t.Optional(t.String()),
  functions_dir: t.Optional(
    t.String({
      description:
        'The directory where Netlify can find your compiled functions to deploy them. Defaults to netlify/functions if not set. You can also define and override this setting in your project’s netlify.toml file.',
    }),
  ),
  cmd: t.Optional(
    t.String({
      description:
        'The build command to run. This is the command that Netlify runs to build your site. If a site has a netlify.toml file with a build command it will override this value.',
    }),
  ),
  allowed_branches: t.Optional(t.Array(t.String())),
  public_repo: t.Optional(t.Boolean()),
  private_logs: t.Optional(t.Boolean()),
  repo_url: t.Optional(t.String()),
  env: t.Optional(t.Record(t.String(), t.String())),
  installation_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  stop_builds: t.Optional(
    t.Boolean({
      description:
        'When true, Netlify will not build your project automatically. You can build locally via the CLI and then publish new deploys manually via the CLI or the API.',
    }),
  ),
})

export const SiteSchema = t.Object({
  id: t.Optional(t.String()),
  state: t.Optional(t.String()),
  plan: t.Optional(t.String()),
  name: t.Optional(t.String()),
  custom_domain: t.Optional(t.String()),
  domain_aliases: t.Optional(t.Array(t.String())),
  branch_deploy_custom_domain: t.Optional(t.String()),
  deploy_preview_custom_domain: t.Optional(t.String()),
  password: t.Optional(t.String()),
  notification_email: t.Optional(t.String()),
  url: t.Optional(t.String()),
  ssl_url: t.Optional(t.String()),
  admin_url: t.Optional(t.String()),
  screenshot_url: t.Optional(t.String()),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
  user_id: t.Optional(t.String()),
  session_id: t.Optional(t.String()),
  ssl: t.Optional(t.Boolean()),
  force_ssl: t.Optional(t.Boolean()),
  managed_dns: t.Optional(t.Boolean()),
  deploy_url: t.Optional(t.String()),
  published_deploy: t.Optional(DeploySchema),
  account_id: t.Optional(t.String()),
  account_name: t.Optional(t.String()),
  account_slug: t.Optional(t.String()),
  git_provider: t.Optional(t.String()),
  deploy_hook: t.Optional(t.String()),
  capabilities: t.Optional(t.Record(t.String(), t.Object({}))),
  processing_settings: t.Optional(
    t.Object({ html: t.Optional(t.Object({ pretty_urls: t.Optional(t.Boolean()) })) }),
  ),
  build_settings: t.Optional(RepoInfoSchema),
  id_domain: t.Optional(t.String()),
  default_hooks_data: t.Optional(t.Object({ access_token: t.Optional(t.String()) })),
  build_image: t.Optional(t.String()),
  prerender: t.Optional(t.String()),
  functions_region: t.Optional(t.String()),
  prevent_non_git_prod_deploys: t.Optional(t.Boolean({ default: false })),
})

export const SiteSetupSchema = t.Intersect([
  SiteSchema,
  t.Object({ repo: t.Optional(RepoInfoSchema) }),
])

export const SubmissionSchema = t.Object({
  id: t.Optional(t.String()),
  number: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  email: t.Optional(t.String()),
  name: t.Optional(t.String()),
  first_name: t.Optional(t.String()),
  last_name: t.Optional(t.String()),
  company: t.Optional(t.String()),
  summary: t.Optional(t.String()),
  body: t.Optional(t.String()),
  data: t.Optional(t.Object({})),
  created_at: t.Optional(t.String()),
  site_url: t.Optional(t.String()),
})

export const EnvVarValueSchema = t.Object(
  {
    id: t.Optional(
      t.String({ description: "The environment variable value's universally unique ID" }),
    ),
    value: t.Optional(t.String({ description: "The environment variable's unencrypted value" })),
    context: t.Optional(
      t.UnionEnum(
        ['all', 'dev', 'dev-server', 'branch-deploy', 'deploy-preview', 'production', 'branch'],
        {
          description:
            'The deploy context in which this value will be used. `dev` refers to local development when running `netlify dev`.',
          default: undefined,
        },
      ),
    ),
    context_parameter: t.Optional(
      t.String({
        description:
          'An additional parameter for custom branches. Currently, this is used for specifying a branch name when `context=branch`.',
      }),
    ),
  },
  { description: 'Environment variable value model definition' },
)

export const EnvVarUserSchema = t.Object({
  id: t.Optional(t.String({ description: "The user's unique identifier" })),
  full_name: t.Optional(t.String({ description: "The user's full name (first and last)" })),
  email: t.Optional(t.String({ description: "The user's email address" })),
  avatar_url: t.Optional(t.String({ description: "A URL pointing to the user's avatar" })),
})

export const EnvVarSchema = t.Object(
  {
    key: t.Optional(
      t.String({ description: 'The environment variable key, like ALGOLIA_ID (case-sensitive)' }),
    ),
    scopes: t.Optional(
      t.Array(
        t.UnionEnum(['builds', 'functions', 'runtime', 'post-processing'], { default: undefined }),
        { description: 'The scopes that this environment variable is set to' },
      ),
    ),
    values: t.Optional(
      t.Array(EnvVarValueSchema, {
        description: 'An array of Value objects containing values and metadata',
      }),
    ),
    is_secret: t.Optional(
      t.Boolean({
        description:
          "Secret values are only readable by code running on Netlify's systems. With secrets, only the local development context values are readable from the UI, API, and CLI. By default, environment variable values are not secret.",
      }),
    ),
    updated_at: t.Optional(
      t.Date({ description: 'The timestamp of when the value was last updated' }),
    ),
    updated_by: t.Optional(EnvVarUserSchema),
  },
  { description: 'Environment variable model definition' },
)

export const FormSchema = t.Object({
  id: t.Optional(t.String()),
  site_id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  paths: t.Optional(t.Array(t.String())),
  submission_count: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  fields: t.Optional(t.Array(t.Object({}))),
  created_at: t.Optional(t.String()),
})

export const IdentityUserSchema = t.Object({
  id: t.Optional(t.String()),
  email: t.Optional(t.String()),
  aud: t.Optional(t.String()),
  role: t.Optional(t.String()),
  confirmed_at: t.Optional(t.String()),
  invited_at: t.Optional(t.String()),
  confirmation_sent_at: t.Optional(t.String()),
  recovery_sent_at: t.Optional(t.String()),
  email_change_sent_at: t.Optional(t.String()),
  last_sign_in_at: t.Optional(t.String()),
  app_metadata: t.Optional(
    t.Object({ provider: t.Optional(t.String()), roles: t.Optional(t.Array(t.String())) }),
  ),
  user_metadata: t.Optional(t.Object({})),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
})

export const HookTypeSchema = t.Object({
  name: t.Optional(t.String()),
  events: t.Optional(t.Array(t.String())),
  fields: t.Optional(t.Array(t.Object({}))),
})

export const HookSchema = t.Object({
  id: t.Optional(t.String()),
  site_id: t.Optional(t.String()),
  type: t.Optional(t.String()),
  event: t.Optional(t.String()),
  data: t.Optional(t.Object({})),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
  disabled: t.Optional(t.Boolean()),
})

export const FileSchema = t.Object({
  id: t.Optional(t.String()),
  path: t.Optional(t.String()),
  sha: t.Optional(t.String()),
  mime_type: t.Optional(t.String()),
  size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const FunctionSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  sha: t.Optional(t.String()),
  region: t.Optional(t.String()),
})

export const SnippetSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  site_id: t.Optional(t.String()),
  title: t.Optional(t.String()),
  general: t.Optional(t.String()),
  general_position: t.Optional(t.String()),
  goal: t.Optional(t.String()),
  goal_position: t.Optional(t.String()),
})

export const PurgeSchema = t.Object({
  site_id: t.Optional(t.String()),
  site_slug: t.Optional(t.String()),
  cache_tags: t.Optional(t.Array(t.String())),
})

export const DeployEnvironmentVariableSchema = t.Object({
  key: t.String(),
  value: t.String(),
  is_secret: t.Boolean(),
  scopes: t.Array(
    t.UnionEnum(['builds', 'functions', 'runtime', 'post-processing'], { default: undefined }),
  ),
})

export const FunctionRouteSchema = t.Object({
  pattern: t.Optional(t.String()),
  literal: t.Optional(t.String()),
  expression: t.Optional(t.String()),
  methods: t.Optional(
    t.Array(
      t.UnionEnum(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'], { default: undefined }),
    ),
  ),
  prefer_static: t.Optional(t.Boolean()),
})

export const ExcludedFunctionRouteSchema = t.Object({
  pattern: t.Optional(t.String()),
  literal: t.Optional(t.String()),
  expression: t.Optional(t.String()),
})

export const TrafficRulesRateLimitConfigSchema = t.Object({
  algorithm: t.Optional(t.Literal('sliding_window')),
  window_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  window_limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const TrafficRulesAggregateConfigSchema = t.Object({
  keys: t.Optional(
    t.Array(t.Object({ type: t.Optional(t.UnionEnum(['ip', 'domain'], { default: undefined })) })),
  ),
})

export const TrafficRulesConfigSchema = t.Object({
  action: t.Optional(
    t.Object({
      type: t.Optional(t.String()),
      config: t.Optional(
        t.Object({
          to: t.Optional(t.String()),
          rate_limit_config: t.Optional(TrafficRulesRateLimitConfigSchema),
          aggregate: t.Optional(TrafficRulesAggregateConfigSchema),
        }),
      ),
    }),
  ),
})

export const FunctionConfigSchema = t.Object({
  display_name: t.Optional(t.String()),
  generator: t.Optional(t.String()),
  build_data: t.Optional(t.Object({})),
  memory: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: "The function's memory allocation in MB. Mutually exclusive with `vcpu`.\n",
    }),
  ),
  routes: t.Optional(t.Array(FunctionRouteSchema)),
  excluded_routes: t.Optional(t.Array(ExcludedFunctionRouteSchema)),
  priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  region: t.Optional(t.String()),
  traffic_rules: t.Optional(TrafficRulesConfigSchema),
  vcpu: t.Optional(
    t.Number({
      format: 'float',
      description: 'Number of vCPUs to provision for the function. Allowed range is\n0.5–2.\n',
    }),
  ),
  event_subscriptions: t.Optional(t.Array(t.String())),
})

export const DeployFilesSchema = t.Object(
  {
    files: t.Optional(
      t.Object(
        {},
        { description: 'A hash mapping file paths to SHA1 digests of the file contents.' },
      ),
    ),
    zip: t.Optional(
      t.File({
        description:
          "A zip file containing the site files to deploy. Alternative to 'files'.\nTo use this field, set Content-Type to 'application/json' and include the zip content here.\nAlternatively, you can set Content-Type to 'application/zip' and send the zip as the raw request body (not as JSON).\n",
      }),
    ),
    draft: t.Optional(t.Boolean()),
    async: t.Optional(t.Boolean()),
    functions: t.Optional(t.Object({})),
    edge_functions: t.Optional(
      t.Object(
        {},
        {
          description:
            "A hash mapping edge-function bundle formats to the code_sha of each bundle. The\nresponse's required_edge_functions lists which of these still need to be uploaded.\n",
        },
      ),
    ),
    server: t.Optional(
      t.Object(
        {
          sha: t.String({ description: 'The SHA256 digest of the server bundle.' }),
          region: t.Optional(
            t.String({
              description:
                'Where the server runs. Defaults to the region configured at the site level\nwhen absent.\n',
            }),
          ),
          instance_size: t.Optional(
            t.UnionEnum(['small', 'medium', 'large'], {
              description:
                'The size of the instances the server runs on. A default size is used when\nabsent.\n',
              default: undefined,
            }),
          ),
          routes: t.Optional(
            t.Array(FunctionRouteSchema, { description: 'The paths the server handles.' }),
          ),
          excluded_routes: t.Optional(
            t.Array(ExcludedFunctionRouteSchema, {
              description: 'Paths within `routes` that the server does not handle.',
            }),
          ),
          runtime_version: t.Optional(
            t.String({
              description:
                'The runtime version the server was built for, such as `nodejs24.x`. A\ndefault version is used when absent.\n',
            }),
          ),
          scale: t.Optional(
            t.Object(
              {
                min: t.Optional(
                  t.Union([
                    t.Integer({
                      format: 'int64',
                      minimum: 0,
                      maximum: 9007199254740991,
                      description:
                        'The minimum number of instances the server keeps running. Defaults to 0\nwhen absent.\n',
                    }),
                    t.Null(),
                  ]),
                ),
                max: t.Optional(
                  t.Union([
                    t.Integer({
                      format: 'int64',
                      minimum: 1,
                      maximum: 9007199254740991,
                      description:
                        "The maximum number of instances the server scales to. Defaults to the\nhighest the account's plan allows when absent.\n",
                    }),
                    t.Null(),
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
    function_schedules: t.Optional(t.Array(FunctionScheduleSchema)),
    functions_config: t.Optional(t.Record(t.String(), FunctionConfigSchema)),
    branch: t.Optional(t.String()),
    framework: t.Optional(t.String()),
    framework_version: t.Optional(t.String()),
    environment: t.Optional(
      t.Array(DeployEnvironmentVariableSchema, {
        description:
          'A list of deploy-specific environment variable data. Data specified this way applies only\nto this specific deploy and is merged into any existing environment variables set on the\naccount and site.\n\nDeploy-specific environment variable data takes precedence over account and site\nenvironment variable data: For example, a deploy-specific variable with the key `NODE_ENV`\nwill take priority over any existing site- and account-level environment variable data\nwith the key `NODE_ENV`.\n\nEnvironment variable data may be provided at one of two times:\n\n- When creating a new Deploy with deploy files (most common)\n- When finalizing an existing Deploy with deploy files\n\nOnce set, environment variables for a specific deploy cannot be modified. Subsequent\nattempts to modify environment variable data for a deploy will be ignored.\n',
      }),
    ),
  },
  {
    description:
      "Deploy files can be provided in two ways:\n1. As a JSON object using 'files' (a hash mapping file paths to SHA1 digests), OR\n2. As a zip file using one of these methods:\n   - Set Content-Type to 'application/zip' and send the zip file as the raw request body\n   - Include the zip file content in the 'zip' field of this JSON object with Content-Type 'application/json'\n",
  },
)

export const PluginParamsSchema = t.Object({ pinned_version: t.Optional(t.String()) })

export const PluginSchema = t.Object({
  package: t.Optional(t.String()),
  pinned_version: t.Optional(t.String()),
})

export const BuildStatusSchema = t.Object({
  active: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  pending_concurrency: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  enqueued: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  build_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  minutes: t.Optional(
    t.Object({
      current: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      current_average_sec: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      previous: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      period_start_date: t.Optional(t.String()),
      period_end_date: t.Optional(t.String()),
      last_updated_at: t.Optional(t.String()),
      included_minutes: t.Optional(t.String()),
      included_minutes_with_packs: t.Optional(t.String()),
    }),
  ),
})

export const BuildSchema = t.Object({
  id: t.Optional(t.String()),
  deploy_id: t.Optional(t.String()),
  sha: t.Optional(t.String()),
  done: t.Optional(t.Boolean()),
  error: t.Optional(t.String()),
  created_at: t.Optional(t.String()),
})

export const BuildLogMsgSchema = t.Object({
  message: t.Optional(t.String()),
  error: t.Optional(t.Boolean()),
  section: t.Optional(
    t.UnionEnum(['initializing', 'building', 'deploying', 'cleanup', 'postprocessing'], {
      default: undefined,
    }),
  ),
})

export const PluginRunDataSchema = t.Object({
  package: t.Optional(t.String()),
  version: t.Optional(t.String()),
  state: t.Optional(t.String()),
  reporting_event: t.Optional(t.String()),
  title: t.Optional(t.String()),
  summary: t.Optional(t.String()),
  text: t.Optional(t.String()),
})

export const PluginRunSchema = t.Intersect([
  PluginRunDataSchema,
  t.Object({ deploy_id: t.Optional(t.String()) }),
])

export const MetadataSchema = t.Object({})

export const DnsZoneSetupSchema = t.Object({
  account_slug: t.Optional(t.String()),
  site_id: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const DnsRecordSchema = t.Object({
  id: t.Optional(t.String()),
  hostname: t.Optional(t.String()),
  type: t.Optional(t.String()),
  value: t.Optional(t.String()),
  ttl: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  priority: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  dns_zone_id: t.Optional(t.String()),
  site_id: t.Optional(t.String()),
  flag: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  tag: t.Optional(t.String()),
  managed: t.Optional(t.Boolean()),
})

export const DnsZoneSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  errors: t.Optional(t.Array(t.String())),
  supported_record_types: t.Optional(t.Array(t.String())),
  user_id: t.Optional(t.String()),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
  records: t.Optional(t.Array(DnsRecordSchema)),
  dns_servers: t.Optional(t.Array(t.String())),
  account_id: t.Optional(t.String()),
  site_id: t.Optional(t.String()),
  account_slug: t.Optional(t.String()),
  account_name: t.Optional(t.String()),
  domain: t.Optional(t.String()),
  ipv6_enabled: t.Optional(t.Boolean()),
  dedicated: t.Optional(t.Boolean()),
})

export const DnsZonesSchema = t.Array(DnsZoneSchema)

export const DnsRecordCreateSchema = t.Object({
  type: t.Optional(t.String()),
  hostname: t.Optional(t.String()),
  value: t.Optional(t.String()),
  ttl: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  priority: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  weight: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  port: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  flag: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  tag: t.Optional(t.String()),
})

export const DnsRecordsSchema = t.Array(DnsRecordSchema)

export const SniCertificateSchema = t.Object({
  state: t.Optional(t.String()),
  domains: t.Optional(t.Array(t.String())),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
  expires_at: t.Optional(t.String()),
})

export const TicketSchema = t.Object({
  id: t.Optional(t.String()),
  client_id: t.Optional(t.String()),
  authorized: t.Optional(t.Boolean()),
  created_at: t.Optional(t.String()),
})

export const AccessTokenSchema = t.Object({
  id: t.Optional(t.String()),
  access_token: t.Optional(t.String()),
  user_id: t.Optional(t.String()),
  user_email: t.Optional(t.String()),
  created_at: t.Optional(t.String()),
})

export const AssetSchema = t.Object({
  id: t.Optional(t.String()),
  site_id: t.Optional(t.String()),
  creator_id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  state: t.Optional(t.String()),
  content_type: t.Optional(t.String()),
  url: t.Optional(t.String()),
  key: t.Optional(t.String()),
  visibility: t.Optional(t.String()),
  size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
})

export const AssetFormSchema = t.Object({
  url: t.Optional(t.String()),
  fields: t.Optional(t.Record(t.String(), t.String())),
})

export const AssetSignatureSchema = t.Object({
  form: t.Optional(AssetFormSchema),
  asset: t.Optional(AssetSchema),
})

export const AssetPublicSignatureSchema = t.Object({ url: t.Optional(t.String()) })

export const DeployKeySchema = t.Object({
  id: t.Optional(t.String()),
  public_key: t.Optional(t.String()),
  created_at: t.Optional(t.String()),
})

export const MemberSchema = t.Object({
  id: t.Optional(t.String()),
  full_name: t.Optional(t.String()),
  email: t.Optional(t.String()),
  avatar: t.Optional(t.String()),
  role: t.Optional(t.String()),
})

export const PaymentMethodSchema = t.Object({
  id: t.Optional(t.String()),
  method_name: t.Optional(t.String()),
  type: t.Optional(t.String()),
  state: t.Optional(t.String()),
  data: t.Optional(
    t.Object({
      card_type: t.Optional(t.String()),
      last4: t.Optional(t.String()),
      email: t.Optional(t.String()),
    }),
  ),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
})

export const AccountTypeSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  capabilities: t.Optional(t.Object({})),
  monthly_dollar_price: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  yearly_dollar_price: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  monthly_seats_addon_dollar_price: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  yearly_seats_addon_dollar_price: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const AccountSetupSchema = t.Object({
  name: t.String(),
  type_id: t.String(),
  payment_method_id: t.Optional(t.String()),
  period: t.Optional(t.UnionEnum(['monthly', 'yearly'], { default: undefined })),
  extra_seats_block: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const AccountUpdateSetupSchema = t.Object({
  name: t.Optional(t.String()),
  slug: t.Optional(t.String()),
  type_id: t.Optional(t.String()),
  extra_seats_block: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  billing_name: t.Optional(t.String()),
  billing_email: t.Optional(t.String()),
  billing_details: t.Optional(t.String()),
})

export const AccountAddMemberSetupSchema = t.Object({
  role: t.Optional(
    t.UnionEnum(['Owner', 'Developer', 'Billing Admin', 'Reviewer'], { default: undefined }),
  ),
  email: t.Optional(t.String()),
})

export const AccountUpdateMemberSetupSchema = t.Object({
  role: t.Optional(
    t.UnionEnum(['Owner', 'Developer', 'Billing Admin', 'Reviewer'], { default: undefined }),
  ),
  site_access: t.Optional(t.UnionEnum(['all', 'none', 'selected'], { default: undefined })),
  site_ids: t.Optional(t.Array(t.String())),
})

export const AccountUsageCapabilitySchema = t.Object({
  included: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  used: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const AccountMembershipSchema = t.Object({
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  slug: t.Optional(t.String()),
  type: t.Optional(t.String()),
  capabilities: t.Optional(
    t.Object({
      sites: t.Optional(AccountUsageCapabilitySchema),
      collaborators: t.Optional(AccountUsageCapabilitySchema),
    }),
  ),
  billing_name: t.Optional(t.String()),
  billing_email: t.Optional(t.String()),
  billing_details: t.Optional(t.String()),
  billing_period: t.Optional(t.String()),
  payment_method_id: t.Optional(t.String()),
  type_name: t.Optional(t.String()),
  type_id: t.Optional(t.String()),
  owner_ids: t.Optional(t.Array(t.String())),
  roles_allowed: t.Optional(t.Array(t.String())),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
})

export const AuditLogSchema = t.Object({
  id: t.Optional(t.String()),
  account_id: t.Optional(t.String()),
  payload: t.Optional(
    t.Object(
      {
        actor_id: t.Optional(t.String()),
        actor_name: t.Optional(t.String()),
        actor_email: t.Optional(t.String()),
        action: t.Optional(t.String()),
        timestamp: t.Optional(t.String()),
        log_type: t.Optional(t.String()),
      },
      { additionalProperties: t.Object({}) },
    ),
  ),
})

export const AgentRunnerUserSchema = t.Object({
  id: t.Optional(t.String()),
  full_name: t.Optional(t.String()),
  email: t.Optional(t.String()),
  avatar_url: t.Optional(t.String()),
})

export const AgentRunnerSchema = t.Object({
  id: t.Optional(t.String()),
  site_id: t.Optional(t.String()),
  parent_agent_runner_id: t.Optional(t.String()),
  state: t.Optional(
    t.String({
      description:
        'One of `new`, `running`, `await_input`, `interrupted`, `error`, `done`, `cancelled` or `archived`.',
    }),
  ),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
  done_at: t.Optional(t.String()),
  title: t.Optional(t.String()),
  branch: t.Optional(t.String()),
  result_branch: t.Optional(t.String()),
  pr_url: t.Optional(t.String()),
  pr_branch: t.Optional(t.String()),
  pr_state: t.Optional(t.String({ description: 'One of `open`, `draft`, `merged` or `closed`.' })),
  pr_number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  pr_is_being_created: t.Optional(t.Boolean()),
  pr_error: t.Optional(t.String()),
  current_task: t.Optional(
    t.String({ description: 'What the agent is working on in the active session.' }),
  ),
  result_diff: t.Optional(t.String()),
  sha: t.Optional(t.String()),
  merge_commit_sha: t.Optional(t.String()),
  merge_commit_error: t.Optional(t.String()),
  merge_commit_is_being_created: t.Optional(t.Boolean()),
  base_deploy_id: t.Optional(t.String()),
  attached_file_keys: t.Optional(t.Array(t.String())),
  active_session_created_at: t.Optional(t.String()),
  has_result_diff: t.Optional(
    t.Boolean({
      description:
        'Whether the run has changes, available from `GET /agent_runners/{agent_runner_id}/diff`.',
    }),
  ),
  latest_session_deploy_id: t.Optional(t.String()),
  latest_session_deploy_url: t.Optional(t.String()),
  preview_state: t.Optional(
    t.String({
      description:
        'State of the deploy building the latest preview. Null until that deploy exists; `ready` once the preview is live.',
    }),
  ),
  user: t.Optional(AgentRunnerUserSchema),
})

export const AgentRunnerSetupSchema = t.Object({
  prompt: t.String(),
  branch: t.Optional(
    t.String({ description: "Branch to start from. Defaults to the site's production branch." }),
  ),
  deploy_id: t.Optional(
    t.String({ description: 'Deploy to start from. Takes precedence over `branch`.' }),
  ),
  agent: t.Optional(t.String({ description: 'Agent to run, for example `claude` or `codex`.' })),
  model: t.Optional(
    t.String({ description: 'Model for the agent to use. Omit to let Netlify choose.' }),
  ),
  effort: t.Optional(
    t.UnionEnum(['low', 'medium', 'high'], {
      description: 'Reasoning effort. Omit to let the agent decide.',
      default: undefined,
    }),
  ),
  mode: t.Optional(
    t.UnionEnum(['normal', 'ask'], {
      description:
        '`normal` (the default) changes code; `ask` answers questions without changing code.',
      default: undefined,
    }),
  ),
})

export const AgentRunnerSessionConfigSchema = t.Object({
  agent: t.Optional(t.String()),
  model: t.Optional(t.String()),
})

export const AgentRunnerSessionUsageSchema = t.Object({
  total_input_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  total_output_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  total_cached_input_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  total_cached_output_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  total_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  total_credits_cost: t.Optional(t.Number({ description: 'Credits the session used.' })),
})

export const AgentRunnerSessionInteractionSchema = t.Object({
  type: t.Optional(
    t.String({
      description:
        'One of `question`, `authorization` or `setup_request`. Only questions can be answered; the others can only be skipped.',
    }),
  ),
  status: t.Optional(t.String({ description: 'One of `pending`, `answered` or `skipped`.' })),
  payload: t.Optional(t.Unknown()),
  response: t.Optional(
    t.Array(t.Unknown(), {
      description: 'Answers aligned to `payload`; null entries were skipped.',
    }),
  ),
})

export const AgentRunnerSessionStepSchema = t.Object({
  title: t.Optional(t.String()),
  message: t.Optional(t.String()),
})

export const AgentRunnerSessionSchema = t.Object({
  id: t.Optional(t.String()),
  agent_runner_id: t.Optional(t.String()),
  dev_server_id: t.Optional(t.String()),
  state: t.Optional(
    t.String({
      description:
        'One of `new`, `running`, `await_input`, `interrupted`, `error`, `done` or `cancelled`.',
    }),
  ),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
  done_at: t.Optional(t.String()),
  paused_at: t.Optional(
    t.String({
      description: 'When the session paused waiting on an interaction. Null once it resumes.',
    }),
  ),
  title: t.Optional(t.String()),
  prompt: t.Optional(t.String()),
  agent_config: t.Optional(AgentRunnerSessionConfigSchema),
  result: t.Optional(t.String({ description: "The agent's summary of what it did." })),
  result_diff: t.Optional(t.String()),
  commit_sha: t.Optional(t.String()),
  deploy_id: t.Optional(t.String()),
  deploy_url: t.Optional(t.String({ description: "URL of the session's deploy preview." })),
  duration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  usage: t.Optional(AgentRunnerSessionUsageSchema),
  interactions: t.Optional(
    t.Record(t.String(), AgentRunnerSessionInteractionSchema, {
      description:
        "Questions and requests from the agent, keyed by reference ID. A pending one pauses the session in `await_input` until it's answered or skipped.",
    }),
  ),
  steps: t.Optional(t.Array(AgentRunnerSessionStepSchema)),
  user: t.Optional(AgentRunnerUserSchema),
  attached_file_keys: t.Optional(t.Array(t.String())),
  result_zip_file_name: t.Optional(t.String()),
  is_published: t.Optional(t.Boolean()),
})

export const AgentRunnerSessionSetupSchema = t.Object({
  prompt: t.Optional(t.String({ description: 'What the agent should do. Required.' })),
  agent: t.Optional(t.String()),
  model: t.Optional(
    t.String({ description: 'Model for the agent to use. Omit to let Netlify choose.' }),
  ),
  mode: t.Optional(
    t.UnionEnum(['normal', 'ask'], {
      description:
        '`normal` (the default) changes code; `ask` answers questions without changing code.',
      default: undefined,
    }),
  ),
})

export const AgentRunnerSessionAnswerSchema = t.Object({
  refId: t.String({
    description: "Key of the pending interaction in the session's `interactions`.",
  }),
  response: t.Optional(
    t.Array(t.Unknown(), {
      description:
        "One entry per question in the interaction's `payload`: a string, an array of strings for a multi-select question, or null to skip that question.",
    }),
  ),
  skipped: t.Optional(
    t.Boolean({ description: 'Skip the whole interaction instead of answering it.' }),
  ),
  instruction: t.Optional(t.String({ description: 'Instruction for the agent when skipping.' })),
})

export const ErrorSchema = t.Object({
  code: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  message: t.String(),
})

export const AgentRunnerErrorSchema = t.Intersect([
  ErrorSchema,
  t.Object({
    error_code: t.Optional(
      t.String({
        description: 'Machine-readable reason. Each operation lists the codes it can return.',
      }),
    ),
  }),
])

export const AgentRunnerHookSchema = t.Object({
  id: t.Optional(t.String()),
  site_id: t.Optional(t.String()),
  title: t.Optional(t.String()),
  branch: t.Optional(t.String()),
  prompt: t.Optional(t.String()),
  agent: t.Optional(t.String()),
  url: t.Optional(t.String()),
  msg: t.Optional(t.String()),
  created_at: t.Optional(t.String()),
})

export const AgentRunnerHookSetupSchema = t.Object({
  title: t.Optional(t.String()),
  branch: t.Optional(t.String()),
  prompt: t.Optional(t.String()),
  agent: t.Optional(t.String()),
})

export const AgentRunnerHookCreatedSchema = t.Intersect([
  AgentRunnerHookSchema,
  t.Object({ secret: t.Optional(t.String()) }),
])

export const BuildSetupSchema = t.Object({
  image: t.Optional(t.String()),
  clear_cache: t.Optional(t.Boolean()),
})

export const BuildHookSetupSchema = t.Object({
  title: t.Optional(t.String()),
  branch: t.Optional(t.String()),
})

export const BuildHookSchema = t.Object({
  id: t.Optional(t.String()),
  title: t.Optional(t.String()),
  branch: t.Optional(t.String()),
  url: t.Optional(t.String()),
  site_id: t.Optional(t.String()),
  created_at: t.Optional(t.String()),
})

export const DeployedBranchSchema = t.Object({
  id: t.Optional(t.String()),
  deploy_id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  slug: t.Optional(t.String()),
  url: t.Optional(t.String()),
  ssl_url: t.Optional(t.String()),
})

export const UserSchema = t.Object({
  id: t.Optional(t.String()),
  uid: t.Optional(t.String()),
  full_name: t.Optional(t.String()),
  avatar_url: t.Optional(t.String()),
  email: t.Optional(t.String()),
  affiliate_id: t.Optional(t.String()),
  site_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  created_at: t.Optional(t.String()),
  last_login: t.Optional(t.String()),
  login_providers: t.Optional(t.Array(t.String())),
  onboarding_progress: t.Optional(t.Object({ slides: t.Optional(t.String()) })),
})

export const SiteFunctionSchema = t.Object({
  branch: t.Optional(t.String()),
  created_at: t.Optional(t.String()),
  functions: t.Optional(t.Array(t.Object({}))),
  id: t.Optional(t.String()),
  log_type: t.Optional(t.String()),
  provider: t.Optional(t.String()),
})

export const DevServerSchema = t.Object({
  id: t.Optional(t.String()),
  site_id: t.Optional(t.String()),
  branch: t.Optional(t.String()),
  url: t.Optional(t.String()),
  state: t.Optional(t.String()),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
  starting_at: t.Optional(t.String()),
  error_at: t.Optional(t.String()),
  live_at: t.Optional(t.String()),
  done_at: t.Optional(t.String()),
  title: t.Optional(t.String()),
})

export const DevServerHookSchema = t.Object({
  id: t.Optional(t.String()),
  title: t.Optional(t.String()),
  branch: t.Optional(t.String()),
  url: t.Optional(t.String()),
  site_id: t.Optional(t.String()),
  created_at: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['new_dev_server', 'content_refresh'], { default: undefined })),
})

export const DevServerHookSetupSchema = t.Object({
  title: t.Optional(t.String()),
  branch: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['new_dev_server', 'content_refresh'], { default: undefined })),
})

export const ProviderDefinitionSchema = t.Object({
  token_env_var: t.Optional(t.String()),
  url_env_var: t.Optional(t.String()),
  models: t.Optional(t.Array(t.String())),
})

export const AiGatewayTokenSchema = t.Object({
  token: t.Optional(t.String({ description: 'The AI Gateway authentication token' })),
  url: t.Optional(t.String({ description: 'AI gateway base url' })),
  expires_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp when the token expires',
    }),
  ),
})
