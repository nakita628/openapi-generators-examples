import { t } from 'elysia'

export const BranchDetailResponseOutputSchema = t.Object({
  ref: t.String(),
  postgres_version: t.String(),
  postgres_engine: t.String(),
  release_channel: t.String(),
  status: t.UnionEnum(
    [
      'INACTIVE',
      'ACTIVE_HEALTHY',
      'ACTIVE_UNHEALTHY',
      'COMING_UP',
      'UNKNOWN',
      'GOING_DOWN',
      'INIT_FAILED',
      'REMOVED',
      'RESTORING',
      'UPGRADING',
      'PAUSING',
      'RESTORE_FAILED',
      'RESTARTING',
      'PAUSE_FAILED',
      'RESIZING',
      'PROMOTING',
      'RIGHTSIZING',
    ],
    { default: undefined },
  ),
  db_host: t.String(),
  db_port: t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }),
  db_user: t.Optional(t.String()),
  db_pass: t.Optional(t.String()),
  jwt_secret: t.Optional(t.String()),
})

export const UpdateBranchBodySchema = t.Object(
  {
    branch_name: t.Optional(t.String()),
    git_branch: t.Optional(t.String()),
    reset_on_push: t.Optional(
      t.Boolean({
        description:
          'This field is deprecated and will be ignored. Use v1-reset-a-branch endpoint directly instead.',
        deprecated: true,
      }),
    ),
    persistent: t.Optional(t.Boolean()),
    status: t.Optional(
      t.UnionEnum(
        [
          'CREATING_PROJECT',
          'RUNNING_MIGRATIONS',
          'MIGRATIONS_PASSED',
          'MIGRATIONS_FAILED',
          'FUNCTIONS_DEPLOYED',
          'FUNCTIONS_FAILED',
        ],
        { default: undefined },
      ),
    ),
    request_review: t.Optional(t.Boolean()),
    notify_url: t.Optional(
      t.String({ format: 'uri', description: 'HTTP endpoint to receive branch status updates.' }),
    ),
  },
  {
    example: {
      branch_name: 'preview-login-page',
      git_branch: 'feature/login-page',
      persistent: true,
      request_review: true,
      notify_url: 'https://example.com/webhooks/branches',
    },
  },
)

export const BranchResponseOutputSchema = t.Object({
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
  }),
  name: t.String(),
  project_ref: t.String(),
  parent_project_ref: t.String(),
  is_default: t.Boolean(),
  git_branch: t.Optional(t.String()),
  pr_number: t.Optional(
    t.Integer({ format: 'int32', minimum: -9007199254740991, maximum: 9007199254740991 }),
  ),
  latest_check_run_id: t.Optional(
    t.Number({
      description: 'This field is deprecated and will not be populated.',
      deprecated: true,
    }),
  ),
  persistent: t.Boolean(),
  status: t.UnionEnum(
    [
      'CREATING_PROJECT',
      'RUNNING_MIGRATIONS',
      'MIGRATIONS_PASSED',
      'MIGRATIONS_FAILED',
      'FUNCTIONS_DEPLOYED',
      'FUNCTIONS_FAILED',
    ],
    {
      description: 'This field is deprecated. List action runs to get branch status instead.',
      deprecated: true,
      default: undefined,
    },
  ),
  created_at: t.Date(),
  updated_at: t.Date(),
  review_requested_at: t.Optional(t.Date()),
  with_data: t.Boolean(),
  notify_url: t.Optional(t.String({ format: 'uri' })),
  deletion_scheduled_at: t.Optional(t.Date()),
  preview_project_status: t.Optional(
    t.UnionEnum(
      [
        'INACTIVE',
        'ACTIVE_HEALTHY',
        'ACTIVE_UNHEALTHY',
        'COMING_UP',
        'UNKNOWN',
        'GOING_DOWN',
        'INIT_FAILED',
        'REMOVED',
        'RESTORING',
        'UPGRADING',
        'PAUSING',
        'RESTORE_FAILED',
        'RESTARTING',
        'PAUSE_FAILED',
        'RESIZING',
        'PROMOTING',
        'RIGHTSIZING',
      ],
      { default: undefined },
    ),
  ),
})

export const PlanGateErrorBodySchema = t.Object({
  message: t.String({ description: 'Human-readable explanation of the plan gate' }),
  error: t.Optional(
    t.Object(
      {
        code: t.Literal('entitlement_required', {
          description: 'Machine-readable marker for plan-gated denials',
        }),
        feature: t.String({ description: 'Entitlement feature key that failed the check' }),
        upgrade_url: t.Optional(
          t.String({
            description:
              'Dashboard URL where the feature can be unlocked: the organization billing page, or the project add-ons page when a per-project add-on is missing. Present when the organization or project is resolvable',
          }),
        ),
      },
      {
        description:
          'Present on entitlement denials. Other errors with this status code (validation, billing state) carry only message.',
      },
    ),
  ),
})

export const BranchDeleteResponseOutputSchema = t.Object({ message: t.Literal('ok') })

export const BranchActionBodySchema = t.Object(
  { migration_version: t.Optional(t.String()) },
  { example: { migration_version: '20250312000000' } },
)

export const BranchUpdateResponseOutputSchema = t.Object({
  workflow_run_id: t.String(),
  message: t.Literal('ok'),
})

export const BranchRestoreResponseOutputSchema = t.Object({
  message: t.Literal('Branch restoration initiated'),
})

export const V1ProjectWithDatabaseResponseOutputSchema = t.Object({
  id: t.String({ description: 'Deprecated: Use `ref` instead.', deprecated: true }),
  ref: t.String({
    pattern: '^[a-z]+$',
    minLength: 20,
    maxLength: 20,
    example: 'abcdefghijklmnopqrst',
    description: 'Project ref',
  }),
  organization_id: t.String({
    description: 'Deprecated: Use `organization_slug` instead.',
    deprecated: true,
  }),
  organization_slug: t.String({
    pattern: '^[\\w-]+$',
    example: 'tsrqponmlkjihgfedcba',
    description: 'Organization slug',
  }),
  name: t.String({ description: 'Name of your project' }),
  region: t.String({ description: 'Region of your project' }),
  created_at: t.String({ description: 'Creation timestamp' }),
  status: t.UnionEnum(
    [
      'INACTIVE',
      'ACTIVE_HEALTHY',
      'ACTIVE_UNHEALTHY',
      'COMING_UP',
      'UNKNOWN',
      'GOING_DOWN',
      'INIT_FAILED',
      'REMOVED',
      'RESTORING',
      'UPGRADING',
      'PAUSING',
      'RESTORE_FAILED',
      'RESTARTING',
      'PAUSE_FAILED',
      'RESIZING',
      'PROMOTING',
      'RIGHTSIZING',
    ],
    { default: undefined },
  ),
  database: t.Object({
    host: t.String({ description: 'Database host' }),
    version: t.String({ description: 'Database version' }),
    postgres_engine: t.String({ description: 'Database engine' }),
    release_channel: t.String({ description: 'Release channel' }),
  }),
})

export const V1CreateProjectBodySchema = t.Object(
  {
    db_pass: t.String({ description: 'Database password' }),
    name: t.String({ maxLength: 256, description: 'Name of your project' }),
    organization_id: t.Optional(
      t.String({ description: 'Deprecated: Use `organization_slug` instead.', deprecated: true }),
    ),
    organization_slug: t.String({
      pattern: '^[\\w-]+$',
      example: 'tsrqponmlkjihgfedcba',
      description: 'Organization slug',
    }),
    plan: t.Optional(
      t.UnionEnum(['free', 'pro'], {
        description:
          'Subscription Plan is now set on organization level and is ignored in this request',
        deprecated: true,
        default: undefined,
      }),
    ),
    region: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Region you want your server to reside in. Use region_selection instead.',
          deprecated: true,
          default: undefined,
        },
      ),
    ),
    region_selection: t.Optional(
      t.Union(
        [
          t.Object({
            type: t.Literal('specific'),
            code: t.UnionEnum(
              [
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
              ],
              {
                description:
                  'Specific region code. The codes supported are not a stable API, and should be retrieved from the /available-regions endpoint.',
                default: undefined,
              },
            ),
          }),
          t.Object({
            type: t.Literal('smartGroup'),
            code: t.UnionEnum(['americas', 'emea', 'apac'], {
              description:
                "The Smart Region Group's code. The codes supported are not a stable API, and should be retrieved from the /available-regions endpoint.",
              default: undefined,
            }),
          }),
        ],
        {
          description: 'Region selection. Only one of region or region_selection can be specified.',
        },
      ),
    ),
    kps_enabled: t.Optional(
      t.Boolean({
        description: 'This field is deprecated and is ignored in this request',
        deprecated: true,
      }),
    ),
    desired_instance_size: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Desired instance size. Omit this field to always default to the smallest possible size.',
          default: undefined,
        },
      ),
    ),
    template_url: t.Optional(
      t.String({
        format: 'uri',
        description: 'Template URL used to create the project from the CLI.',
      }),
    ),
    release_channel: t.Optional(t.Null()),
    postgres_engine: t.Optional(t.Null()),
    high_availability: t.Optional(
      t.Boolean({
        description: '[Experimental] Whether to enable high availability for the project.',
      }),
    ),
    db_sql: t.Optional(
      t.String({
        maxLength: 1024,
        description:
          'Initial SQL to run on the database. Limited to 1024 characters (1 KiB). For complex database changes, please use migrations https://supabase.com/docs/guides/deployment/database-migrations',
      }),
    ),
    auth_site_url: t.Optional(
      t.String({ format: 'uri', description: 'URL of the authentication site.' }),
    ),
    data_api_exposed_schemas: t.Optional(
      t.Array(t.String(), { description: 'Schemas exposed by the data API.' }),
    ),
    data_api_use_api_schema: t.Optional(
      t.Boolean({ description: 'Whether to use the API schema for the data API.' }),
    ),
    data_api_revoke_default_privileges: t.Optional(
      t.Boolean({
        description:
          'Force revoke default privileges for the data API. This flag will be ignored if the organization enforces `true` by default, and cannot be overridden.',
      }),
    ),
    github_installation_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description:
          'GitHub installation ID for linkage. Must first grant access to the repository on the Dashboard.',
      }),
    ),
    github_repository_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description:
          'GitHub repository ID for linkage. Must first grant access to the repository on the Dashboard.',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      db_pass: 'correct-horse-battery-staple',
      name: 'acme-prod',
      organization_slug: 'tsrqponmlkjihgfedcba',
      region: 'us-east-1',
    },
  },
)

export const V1ProjectResponseOutputSchema = t.Object({
  id: t.String({ description: 'Deprecated: Use `ref` instead.', deprecated: true }),
  ref: t.String({
    pattern: '^[a-z]+$',
    minLength: 20,
    maxLength: 20,
    example: 'abcdefghijklmnopqrst',
    description: 'Project ref',
  }),
  organization_id: t.String({
    description: 'Deprecated: Use `organization_slug` instead.',
    deprecated: true,
  }),
  organization_slug: t.String({
    pattern: '^[\\w-]+$',
    example: 'tsrqponmlkjihgfedcba',
    description: 'Organization slug',
  }),
  name: t.String({ description: 'Name of your project' }),
  region: t.String({ description: 'Region of your project' }),
  created_at: t.String({ description: 'Creation timestamp' }),
  status: t.UnionEnum(
    [
      'INACTIVE',
      'ACTIVE_HEALTHY',
      'ACTIVE_UNHEALTHY',
      'COMING_UP',
      'UNKNOWN',
      'GOING_DOWN',
      'INIT_FAILED',
      'REMOVED',
      'RESTORING',
      'UPGRADING',
      'PAUSING',
      'RESTORE_FAILED',
      'RESTARTING',
      'PAUSE_FAILED',
      'RESIZING',
      'PROMOTING',
      'RIGHTSIZING',
    ],
    { default: undefined },
  ),
})

export const RegionsInfoV1OutputSchema = t.Object({
  recommendations: t.Object({
    smartGroup: t.Object({
      name: t.String(),
      code: t.UnionEnum(['americas', 'emea', 'apac'], { default: undefined }),
      type: t.Literal('smartGroup'),
    }),
    specific: t.Array(
      t.Object({
        name: t.String(),
        code: t.UnionEnum(
          [
            'us-east-1',
            'us-east-2',
            'us-west-1',
            'us-west-2',
            'ap-southeast-1',
            'ap-northeast-1',
            'ap-northeast-2',
            'ap-east-1',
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
          ],
          { default: undefined },
        ),
        type: t.Literal('specific'),
        provider: t.UnionEnum(['AWS', 'AWS_K8S', 'AWS_NIMBUS'], { default: undefined }),
        status: t.Optional(t.UnionEnum(['capacity', 'other'], { default: undefined })),
      }),
    ),
  }),
  all: t.Object({
    smartGroup: t.Array(
      t.Object({
        name: t.String(),
        code: t.UnionEnum(['americas', 'emea', 'apac'], { default: undefined }),
        type: t.Literal('smartGroup'),
      }),
    ),
    specific: t.Array(
      t.Object({
        name: t.String(),
        code: t.UnionEnum(
          [
            'us-east-1',
            'us-east-2',
            'us-west-1',
            'us-west-2',
            'ap-southeast-1',
            'ap-northeast-1',
            'ap-northeast-2',
            'ap-east-1',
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
          ],
          { default: undefined },
        ),
        type: t.Literal('specific'),
        provider: t.UnionEnum(['AWS', 'AWS_K8S', 'AWS_NIMBUS'], { default: undefined }),
        status: t.Optional(t.UnionEnum(['capacity', 'other'], { default: undefined })),
      }),
    ),
  }),
})

export const OrganizationResponseV1OutputSchema = t.Object({
  id: t.String({ description: 'Deprecated: Use `slug` instead.', deprecated: true }),
  slug: t.String({
    pattern: '^[\\w-]+$',
    example: 'tsrqponmlkjihgfedcba',
    description: 'Organization slug',
  }),
  name: t.String(),
})

export const CreateOrganizationV1Schema = t.Object(
  { name: t.String({ maxLength: 256 }) },
  { additionalProperties: false, example: { name: 'Acme' } },
)

export const OAuthTokenBodySchema = t.Object(
  {
    grant_type: t.Optional(
      t.UnionEnum(
        ['authorization_code', 'refresh_token', 'urn:ietf:params:oauth:grant-type:jwt-bearer'],
        { default: undefined },
      ),
    ),
    client_id: t.Optional(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      }),
    ),
    client_secret: t.Optional(t.String()),
    code: t.Optional(t.String()),
    code_verifier: t.Optional(t.String()),
    redirect_uri: t.Optional(t.String()),
    refresh_token: t.Optional(t.String()),
    assertion: t.Optional(
      t.String({
        description:
          'IDJAG assertion JWT for grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer. Beta - available on Team and Enterprise plans only.',
      }),
    ),
    resource: t.Optional(
      t.String({
        format: 'uri',
        description: 'Resource indicator for MCP (Model Context Protocol) clients',
      }),
    ),
    scope: t.Optional(t.String()),
  },
  {
    additionalProperties: false,
    example: {
      grant_type: 'authorization_code',
      client_id: '66666666-6666-4666-8666-666666666666',
      client_secret: 'sb_secret_live_example_9f4d3a206b2e4a7e8c91',
      code: 'oauth_code_9f4d3a206b2e4a7e8c91',
      code_verifier: 'qW0Z6d9pQnW0mL1dK1q9wFq6Yz2nV5rA8jT3mP7sH4c',
      redirect_uri: 'https://app.acme.com/auth/callback',
      scope: 'projects:read projects:write',
    },
  },
)

export const OAuthTokenResponseOutputSchema = t.Object({
  access_token: t.String(),
  refresh_token: t.Optional(
    t.String({
      description:
        'The `urn:ietf:params:oauth:grant-type:jwt-bearer` grant type issues access tokens only, no refresh token is returned and the token cannot be revoked via `/v1/oauth/revoke`.',
    }),
  ),
  expires_in: t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
  token_type: t.Literal('Bearer'),
  scope: t.Optional(
    t.String({
      example: 'projects:read projects:write',
      description:
        'Space-delimited scopes granted to the token. Omitted when no scopes were granted.',
    }),
  ),
  project_refs: t.Union([
    t.Array(t.String(), {
      description: 'Project refs the token is limited to. `null` means all projects.',
    }),
    t.Null(),
  ]),
})

export const OAuthRevokeTokenBodySchema = t.Object(
  {
    client_id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
    }),
    client_secret: t.String(),
    refresh_token: t.String(),
  },
  {
    additionalProperties: false,
    example: {
      client_id: '66666666-6666-4666-8666-666666666666',
      client_secret: 'sb_secret_live_example_9f4d3a206b2e4a7e8c91',
      refresh_token: 'oauth_refresh_9f4d3a206b2e4a7e8c91',
    },
  },
)

export const SnippetListOutputSchema = t.Object({
  data: t.Array(
    t.Object({
      id: t.String(),
      inserted_at: t.String(),
      updated_at: t.String(),
      type: t.Literal('sql'),
      visibility: t.UnionEnum(['user', 'project', 'org', 'public'], { default: undefined }),
      name: t.String(),
      description: t.Union([t.String(), t.Null()]),
      project: t.Object({ id: t.Number(), name: t.String() }),
      owner: t.Object({ id: t.Number(), username: t.String() }),
      updated_by: t.Object({ id: t.Number(), username: t.String() }),
      favorite: t.Boolean(),
    }),
  ),
  cursor: t.Optional(t.String()),
})

export const SnippetResponseOutputSchema = t.Object({
  id: t.String(),
  inserted_at: t.String(),
  updated_at: t.String(),
  type: t.Literal('sql'),
  visibility: t.UnionEnum(['user', 'project', 'org', 'public'], { default: undefined }),
  name: t.String(),
  description: t.Union([t.String(), t.Null()]),
  project: t.Object({ id: t.Number(), name: t.String() }),
  owner: t.Object({ id: t.Number(), username: t.String() }),
  updated_by: t.Object({ id: t.Number(), username: t.String() }),
  favorite: t.Boolean(),
  content: t.Object({
    favorite: t.Optional(
      t.Boolean({
        description: 'Deprecated: Rely on root-level favorite property instead.',
        deprecated: true,
      }),
    ),
    schema_version: t.Optional(t.String()),
    sql: t.String(),
  }),
})

export const V1ProfileResponseOutputSchema = t.Object({
  gotrue_id: t.String(),
  primary_email: t.String(),
  username: t.String(),
})

export const ListActionRunResponseOutputSchema = t.Array(
  t.Object({
    id: t.String(),
    branch_id: t.String(),
    run_steps: t.Array(
      t.Object({
        name: t.UnionEnum(['clone', 'pull', 'health', 'configure', 'migrate', 'seed', 'deploy'], {
          default: undefined,
        }),
        status: t.UnionEnum(
          ['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING'],
          { default: undefined },
        ),
        created_at: t.String(),
        updated_at: t.String(),
      }),
    ),
    git_config: t.Optional(t.Unknown()),
    workdir: t.Union([t.String(), t.Null()]),
    check_run_id: t.Union([t.Number(), t.Null()]),
    created_at: t.String(),
    updated_at: t.String(),
  }),
)

export const ActionRunResponseOutputSchema = t.Object({
  id: t.String(),
  branch_id: t.String(),
  run_steps: t.Array(
    t.Object({
      name: t.UnionEnum(['clone', 'pull', 'health', 'configure', 'migrate', 'seed', 'deploy'], {
        default: undefined,
      }),
      status: t.UnionEnum(
        ['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING'],
        { default: undefined },
      ),
      created_at: t.String(),
      updated_at: t.String(),
    }),
  ),
  git_config: t.Optional(t.Unknown()),
  workdir: t.Union([t.String(), t.Null()]),
  check_run_id: t.Union([t.Number(), t.Null()]),
  created_at: t.String(),
  updated_at: t.String(),
})

export const UpdateRunStatusBodySchema = t.Object(
  {
    clone: t.Optional(
      t.UnionEnum(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING'], {
        default: undefined,
      }),
    ),
    pull: t.Optional(
      t.UnionEnum(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING'], {
        default: undefined,
      }),
    ),
    health: t.Optional(
      t.UnionEnum(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING'], {
        default: undefined,
      }),
    ),
    configure: t.Optional(
      t.UnionEnum(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING'], {
        default: undefined,
      }),
    ),
    migrate: t.Optional(
      t.UnionEnum(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING'], {
        default: undefined,
      }),
    ),
    seed: t.Optional(
      t.UnionEnum(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING'], {
        default: undefined,
      }),
    ),
    deploy: t.Optional(
      t.UnionEnum(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING'], {
        default: undefined,
      }),
    ),
    api_errors: t.Optional(
      t.Array(
        t.Object({
          step: t.UnionEnum(['clone', 'pull', 'health', 'configure', 'migrate', 'seed', 'deploy'], {
            default: undefined,
          }),
          method: t.String({ maxLength: 16 }),
          path: t.String({ maxLength: 512 }),
          status_code: t.Integer({
            minimum: 0,
            maximum: 599,
            description: 'HTTP status code of the response, or 0 if the request timed out',
          }),
        }),
        {
          maxItems: 200,
          description:
            'Management API errors of the run so far. For each step whose status is in the request, these replace its stored errors, or clear them if none are listed. Errors of a step without a status in the request are ignored.',
        },
      ),
    ),
  },
  {
    example: {
      clone: 'RUNNING',
      configure: 'RUNNING',
      migrate: 'RUNNING',
      deploy: 'CREATED',
      api_errors: [
        {
          step: 'configure',
          method: 'PUT',
          path: '/v1/projects/abcdefghijklmnopqrst/config/auth',
          status_code: 503,
        },
      ],
    },
  },
)

export const UpdateRunStatusResponseOutputSchema = t.Object({ message: t.Literal('ok') })

export const ApiKeyResponseOutputSchema = t.Object({
  api_key: t.Optional(t.Union([t.String(), t.Null()])),
  id: t.Optional(t.Union([t.String(), t.Null()])),
  type: t.Optional(
    t.Union([
      t.Union([t.Literal('legacy'), t.Literal('publishable'), t.Literal('secret'), t.Null()]),
      t.Null(),
    ]),
  ),
  prefix: t.Optional(t.Union([t.String(), t.Null()])),
  name: t.String(),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  hash: t.Optional(t.Union([t.String(), t.Null()])),
  secret_jwt_template: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
  inserted_at: t.Optional(t.Union([t.Date(), t.Null()])),
  updated_at: t.Optional(t.Union([t.Date(), t.Null()])),
})

export const LegacyApiKeysResponseOutputSchema = t.Object({ enabled: t.Boolean() })

export const CreateApiKeyBodySchema = t.Object(
  {
    type: t.UnionEnum(['publishable', 'secret'], { default: undefined }),
    name: t.String({ pattern: '^[a-z_][a-z0-9_]+$', minLength: 4, maxLength: 64 }),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    secret_jwt_template: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
  },
  { example: { type: 'secret', name: 'ci_secret_key', description: 'CI deploy key' } },
)

export const UpdateApiKeyBodySchema = t.Object(
  {
    name: t.Optional(t.String({ pattern: '^[a-z_][a-z0-9_]+$', minLength: 4, maxLength: 64 })),
    description: t.Optional(t.Union([t.String(), t.Null()])),
    secret_jwt_template: t.Optional(t.Union([t.Record(t.String(), t.Unknown()), t.Null()])),
  },
  { example: { name: 'ci_secret_key_rotated', description: 'Rotated after March release' } },
)

export const CreateBranchBodySchema = t.Object(
  {
    branch_name: t.String({ minLength: 1 }),
    git_branch: t.Optional(t.String()),
    is_default: t.Optional(t.Boolean()),
    persistent: t.Optional(t.Boolean()),
    region: t.Optional(t.String()),
    desired_instance_size: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    release_channel: t.Optional(
      t.UnionEnum(['internal', 'alpha', 'beta', 'ga', 'withdrawn', 'preview'], {
        description: 'Release channel. If not provided, GA will be used.',
        default: undefined,
      }),
    ),
    postgres_engine: t.Optional(
      t.UnionEnum(['15', '17', '17-oriole'], {
        description: 'Postgres engine version. If not provided, the latest version will be used.',
        default: undefined,
      }),
    ),
    secrets: t.Optional(t.Record(t.String(), t.String())),
    with_data: t.Optional(t.Boolean()),
    notify_url: t.Optional(
      t.String({ format: 'uri', description: 'HTTP endpoint to receive branch status updates.' }),
    ),
  },
  {
    example: {
      branch_name: 'preview-login-page',
      git_branch: 'feature/login-page',
      persistent: true,
      with_data: false,
      notify_url: 'https://example.com/webhooks/branches',
    },
  },
)

export const JsonValueOutputSchema = t.Recursive((Self) =>
  t.Union(
    [
      t.Union([t.Union([t.String(), t.Number(), t.Boolean()]), t.Null()]),
      t.Array(Self),
      t.Record(t.String(), Self),
    ],
    { description: 'Any JSON-serializable value' },
  ),
)

export const UpdateCustomHostnameResponseOutputSchema = t.Object({
  status: t.UnionEnum(
    [
      '1_not_started',
      '2_initiated',
      '3_challenge_verified',
      '4_origin_setup_completed',
      '5_services_reconfigured',
    ],
    { default: undefined },
  ),
  custom_hostname: t.Optional(t.String()),
  data: t.Object({
    success: t.Boolean(),
    errors: t.Array(JsonValueOutputSchema),
    messages: t.Array(JsonValueOutputSchema),
    result: t.Object({
      id: t.String(),
      hostname: t.String(),
      ssl: t.Optional(
        t.Object({
          status: t.Optional(t.String()),
          validation_records: t.Optional(
            t.Array(
              t.Object({ txt_name: t.Optional(t.String()), txt_value: t.Optional(t.String()) }),
            ),
          ),
          validation_errors: t.Optional(t.Array(t.Object({ message: t.String() }))),
        }),
      ),
      ownership_verification: t.Optional(
        t.Object({
          type: t.Optional(t.String()),
          name: t.Optional(t.String()),
          value: t.Optional(t.String()),
        }),
      ),
      custom_origin_server: t.Optional(t.String()),
      verification_errors: t.Optional(t.Array(t.String())),
      status: t.Optional(t.String()),
    }),
  }),
})

export const UpdateCustomHostnameBodySchema = t.Object(
  { custom_hostname: t.String({ minLength: 1, maxLength: 253 }) },
  { example: { custom_hostname: 'docs.example.com' } },
)

export const JitAccessRequestRequestSchema = t.Object(
  { state: t.UnionEnum(['enabled', 'disabled'], { default: undefined }) },
  { example: { state: 'enabled' } },
)

export const NetworkBanResponseOutputSchema = t.Object({
  banned_ipv4_addresses: t.Array(t.String()),
})

export const NetworkBanResponseEnrichedOutputSchema = t.Object({
  banned_ipv4_addresses: t.Array(
    t.Object({ banned_address: t.String(), identifier: t.String(), type: t.String() }),
  ),
})

export const RemoveNetworkBanRequestSchema = t.Object(
  {
    ipv4_addresses: t.Array(t.String(), { description: 'List of IP addresses to unban.' }),
    requester_ip: t.Optional(
      t.Boolean({
        description: "Include requester's public IP in the list of addresses to unban.",
        default: false,
      }),
    ),
    identifier: t.Optional(t.String()),
  },
  { example: { ipv4_addresses: ['203.0.113.10'], requester_ip: false } },
)

export const NetworkRestrictionsResponseOutputSchema = t.Object({
  entitlement: t.UnionEnum(['disallowed', 'allowed'], { default: undefined }),
  config: t.Object(
    {
      dbAllowedCidrs: t.Optional(t.Array(t.String())),
      dbAllowedCidrsV6: t.Optional(t.Array(t.String())),
    },
    {
      example: { dbAllowedCidrs: ['203.0.113.0/24'], dbAllowedCidrsV6: ['2001:db8::/32'] },
      description:
        'At any given point in time, this is the config that the user has requested be applied to their project. The `status` field indicates if it has been applied to the project, or is pending. When an updated config is received, the applied config is moved to `old_config`.',
    },
  ),
  old_config: t.Optional(
    t.Object(
      {
        dbAllowedCidrs: t.Optional(t.Array(t.String())),
        dbAllowedCidrsV6: t.Optional(t.Array(t.String())),
      },
      {
        example: { dbAllowedCidrs: ['203.0.113.0/24'], dbAllowedCidrsV6: ['2001:db8::/32'] },
        description:
          'Populated when a new config has been received, but not registered as successfully applied to a project.',
      },
    ),
  ),
  pending_config: t.Optional(
    t.Object(
      {
        dbAllowedCidrs: t.Optional(t.Array(t.String())),
        dbAllowedCidrsV6: t.Optional(t.Array(t.String())),
      },
      {
        example: { dbAllowedCidrs: ['203.0.113.0/24'], dbAllowedCidrsV6: ['2001:db8::/32'] },
        description:
          'Present when a change that was never applied is waiting for review. `config` is the list the project enforces. Apply or reject the change with `POST /v1/projects/{ref}/network-restrictions/review`; submitting a new config also replaces it.',
      },
    ),
  ),
  pending_requested_at: t.Optional(
    t.Date({
      description:
        'When the change in `pending_config` was requested. Send it as `requested_at` to the review endpoint.',
    }),
  ),
  status: t.UnionEnum(['stored', 'applied'], { default: undefined }),
  updated_at: t.Optional(t.Date()),
  applied_at: t.Optional(t.Date()),
})

export const NetworkRestrictionsRequestSchema = t.Object(
  {
    dbAllowedCidrs: t.Optional(t.Array(t.String())),
    dbAllowedCidrsV6: t.Optional(t.Array(t.String())),
  },
  { example: { dbAllowedCidrs: ['203.0.113.0/24'], dbAllowedCidrsV6: ['2001:db8::/32'] } },
)

export const NetworkRestrictionsPatchRequestSchema = t.Object(
  {
    add: t.Optional(
      t.Object({
        dbAllowedCidrs: t.Optional(t.Array(t.String())),
        dbAllowedCidrsV6: t.Optional(t.Array(t.String())),
      }),
    ),
    remove: t.Optional(
      t.Object({
        dbAllowedCidrs: t.Optional(t.Array(t.String())),
        dbAllowedCidrsV6: t.Optional(t.Array(t.String())),
      }),
    ),
  },
  {
    example: {
      add: { dbAllowedCidrs: ['203.0.113.0/24'] },
      remove: { dbAllowedCidrs: ['198.51.100.0/24'] },
    },
  },
)

export const NetworkRestrictionsV2ResponseOutputSchema = t.Object({
  entitlement: t.UnionEnum(['disallowed', 'allowed'], { default: undefined }),
  config: t.Object(
    {
      dbAllowedCidrs: t.Optional(
        t.Array(
          t.Object({
            address: t.String(),
            type: t.UnionEnum(['v4', 'v6'], { default: undefined }),
          }),
        ),
      ),
    },
    {
      description:
        'At any given point in time, this is the config that the user has requested be applied to their project. The `status` field indicates if it has been applied to the project, or is pending. When an updated config is received, the applied config is moved to `old_config`.',
    },
  ),
  old_config: t.Optional(
    t.Object(
      {
        dbAllowedCidrs: t.Optional(
          t.Array(
            t.Object({
              address: t.String(),
              type: t.UnionEnum(['v4', 'v6'], { default: undefined }),
            }),
          ),
        ),
      },
      {
        description:
          'Populated when a new config has been received, but not registered as successfully applied to a project.',
      },
    ),
  ),
  updated_at: t.Optional(t.Date()),
  applied_at: t.Optional(t.Date()),
  status: t.UnionEnum(['stored', 'applied'], { default: undefined }),
})

export const NetworkRestrictionsReviewRequestSchema = t.Object(
  {
    action: t.UnionEnum(['apply', 'reject'], {
      description:
        '`apply` replaces the enforced list with the pending one and applies it. `reject` discards the pending one and keeps the enforced list.',
      default: undefined,
    }),
    requested_at: t.Date({
      description:
        'The `pending_requested_at` of the change being reviewed. Only that change is resolved: if another one has replaced it, the request gets a 409.',
    }),
  },
  { example: { action: 'apply', requested_at: '2026-10-21T20:31:51.116+00:00' } },
)

export const PgsodiumConfigResponseOutputSchema = t.Object(
  {
    root_key: t.String({
      description: 'The pgsodium root key: 32 bytes, hex-encoded (64 characters).',
    }),
  },
  { example: { root_key: '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef' } },
)

export const UpdatePgsodiumConfigBodySchema = t.Object(
  {
    root_key: t.String({
      description: 'The pgsodium root key: 32 bytes, hex-encoded (64 characters).',
    }),
  },
  { example: { root_key: '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef' } },
)

export const PostgrestConfigWithJWTSecretResponseOutputSchema = t.Object({
  db_schema: t.String(),
  max_rows: t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
  db_extra_search_path: t.String(),
  db_pool: t.Union([
    t.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'If `null`, the value is automatically configured based on compute size.',
    }),
    t.Null(),
  ]),
  db_pool_acquisition_timeout: t.Union([
    t.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'If `null`, the value is automatically configured to 10.',
    }),
    t.Null(),
  ]),
  db_pool_max_lifetime: t.Union([
    t.Integer({
      minimum: 0,
      maximum: 3600,
      description: 'If `null`, the value is automatically configured to 1800.',
    }),
    t.Null(),
  ]),
  db_pool_max_idletime: t.Union([
    t.Integer({
      minimum: 0,
      maximum: 60,
      description: 'If `null`, the value is automatically configured to 30.',
    }),
    t.Null(),
  ]),
  jwt_secret: t.Optional(t.String()),
})

export const V1UpdatePostgrestConfigBodySchema = t.Object(
  {
    db_extra_search_path: t.Optional(t.String()),
    db_schema: t.Optional(t.String()),
    max_rows: t.Optional(t.Integer({ minimum: 0, maximum: 1000000 })),
    db_pool: t.Optional(t.Integer({ minimum: 0, maximum: 1000 })),
    db_pool_acquisition_timeout: t.Optional(t.Integer({ minimum: 0, maximum: 60 })),
    db_pool_max_lifetime: t.Optional(t.Integer({ minimum: 0, maximum: 3600 })),
    db_pool_max_idletime: t.Optional(t.Integer({ minimum: 0, maximum: 60 })),
  },
  { example: { db_schema: 'public,storage', db_pool: 20, max_rows: 1000 } },
)

export const V1PostgrestConfigResponseOutputSchema = t.Object({
  db_schema: t.String(),
  max_rows: t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
  db_extra_search_path: t.String(),
  db_pool: t.Union([
    t.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'If `null`, the value is automatically configured based on compute size.',
    }),
    t.Null(),
  ]),
  db_pool_acquisition_timeout: t.Union([
    t.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
      description: 'If `null`, the value is automatically configured to 10.',
    }),
    t.Null(),
  ]),
  db_pool_max_lifetime: t.Union([
    t.Integer({
      minimum: 0,
      maximum: 3600,
      description: 'If `null`, the value is automatically configured to 1800.',
    }),
    t.Null(),
  ]),
  db_pool_max_idletime: t.Union([
    t.Integer({
      minimum: 0,
      maximum: 60,
      description: 'If `null`, the value is automatically configured to 30.',
    }),
    t.Null(),
  ]),
})

export const V1ProjectRefResponseOutputSchema = t.Object({
  id: t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
  ref: t.String(),
  name: t.String(),
})

export const V1UpdateProjectBodySchema = t.Object(
  { name: t.String({ minLength: 1, maxLength: 256 }) },
  { example: { name: 'Acme Platform' } },
)

export const SecretResponseOutputSchema = t.Object({
  name: t.String(),
  value: t.String(),
  updated_at: t.Optional(t.String()),
})

export const CreateSecretBodySchema = t.Array(
  t.Object({
    name: t.String({
      pattern: '^(?!SUPABASE_).*',
      maxLength: 256,
      description: 'Secret name must not start with the SUPABASE_ prefix.',
    }),
    value: t.String({ maxLength: 24576 }),
  }),
  {
    maxItems: 100,
    example: [
      { name: 'OPENAI_API_KEY', value: 'sk-example-secret' },
      { name: 'STRIPE_WEBHOOK_SECRET', value: 'whsec_example' },
    ],
  },
)

export const DeleteSecretsBodySchema = t.Array(t.String(), { example: ['OPENAI_API_KEY'] })

export const SslEnforcementResponseOutputSchema = t.Object({
  currentConfig: t.Object({ database: t.Boolean() }),
  appliedSuccessfully: t.Boolean(),
})

export const SslEnforcementRequestSchema = t.Object(
  { requestedConfig: t.Object({ database: t.Boolean() }) },
  { example: { requestedConfig: { database: true } } },
)

export const TypescriptResponseOutputSchema = t.Object({ types: t.String() })

export const VanitySubdomainConfigResponseOutputSchema = t.Object({
  status: t.UnionEnum(['not-used', 'custom-domain-used', 'active'], { default: undefined }),
  custom_domain: t.Optional(t.String({ minLength: 1 })),
})

export const VanitySubdomainBodySchema = t.Object(
  { vanity_subdomain: t.String({ maxLength: 63 }) },
  { example: { vanity_subdomain: 'acme-prod' } },
)

export const SubdomainAvailabilityResponseOutputSchema = t.Object({ available: t.Boolean() })

export const ActivateVanitySubdomainResponseOutputSchema = t.Object({ custom_domain: t.String() })

export const UpgradeDatabaseBodySchema = t.Object(
  {
    target_version: t.String(),
    release_channel: t.Optional(
      t.UnionEnum(['internal', 'alpha', 'beta', 'ga', 'withdrawn', 'preview'], {
        default: undefined,
      }),
    ),
  },
  { example: { target_version: '17', release_channel: 'ga' } },
)

export const ProjectUpgradeInitiateResponseOutputSchema = t.Object({ tracking_id: t.String() })

export const ProjectUpgradeEligibilityResponseOutputSchema = t.Object({
  eligible: t.Boolean(),
  current_app_version: t.String(),
  current_app_version_release_channel: t.UnionEnum(
    ['internal', 'alpha', 'beta', 'ga', 'withdrawn', 'preview'],
    { default: undefined },
  ),
  latest_app_version: t.String(),
  target_upgrade_versions: t.Array(
    t.Object({
      postgres_version: t.UnionEnum(['13', '14', '15', '17', '17-oriole'], { default: undefined }),
      release_channel: t.UnionEnum(['internal', 'alpha', 'beta', 'ga', 'withdrawn', 'preview'], {
        default: undefined,
      }),
      app_version: t.String(),
    }),
  ),
  duration_estimate_hours: t.Number(),
  legacy_auth_custom_roles: t.Array(t.String()),
  objects_to_be_dropped: t.Array(t.String(), {
    description: 'Use validation_errors instead.',
    deprecated: true,
  }),
  unsupported_extensions: t.Array(t.String(), {
    description: 'Use validation_errors instead.',
    deprecated: true,
  }),
  user_defined_objects_in_internal_schemas: t.Array(t.String(), {
    description: 'Use validation_errors instead.',
    deprecated: true,
  }),
  validation_errors: t.Array(
    t.Union([
      t.Object({
        type: t.Literal('objects_depending_on_pg_cron'),
        dependents: t.Array(t.String()),
      }),
      t.Object({
        type: t.Literal('indexes_referencing_ll_to_earth'),
        schema_name: t.String(),
        table_name: t.String(),
        index_name: t.String(),
      }),
      t.Object({
        type: t.Literal('function_using_obsolete_lang'),
        schema_name: t.String(),
        function_name: t.String(),
        lang_name: t.String(),
      }),
      t.Object({ type: t.Literal('unsupported_extension'), extension_name: t.String() }),
      t.Object({
        type: t.Literal('unsupported_fdw_handler'),
        fdw_name: t.String(),
        fdw_handler_name: t.String(),
      }),
      t.Object({
        type: t.Literal('unlogged_table_with_persistent_sequence'),
        schema_name: t.String(),
        table_name: t.String(),
        sequence_name: t.String(),
      }),
      t.Object({
        type: t.Literal('user_defined_objects_in_internal_schemas'),
        obj_type: t.Union([t.Literal('table'), t.Literal('function')]),
        schema_name: t.String(),
        obj_name: t.String(),
      }),
      t.Object({ type: t.Literal('active_replication_slot'), slot_name: t.String() }),
      t.Object({
        type: t.Literal('table_using_reg_type'),
        schema_name: t.String(),
        table_name: t.String(),
        column_name: t.String(),
        type_name: t.String(),
      }),
      t.Object({ type: t.Literal('x86_architecture') }),
      t.Object({ type: t.Literal('project_hibernating') }),
    ]),
  ),
  warnings: t.Array(
    t.Union([
      t.Object({ type: t.Literal('pg_graphql_introspection_change') }),
      t.Object({ type: t.Literal('ltree_reindex_required') }),
      t.Object({ type: t.Literal('operator_estimator_gate') }),
      t.Object({ type: t.Literal('btree_gist_nan_reindex') }),
      t.Object({ type: t.Literal('collation_reindex_required') }),
    ]),
  ),
})

export const DatabaseUpgradeStatusResponseOutputSchema = t.Object({
  databaseUpgradeStatus: t.Union([
    t.Object({
      initiated_at: t.String(),
      latest_status_at: t.String(),
      target_version: t.String(),
      error: t.Optional(
        t.UnionEnum(
          [
            '1_upgraded_instance_launch_failed',
            '2_volume_detachchment_from_upgraded_instance_failed',
            '3_volume_attachment_to_original_instance_failed',
            '4_data_upgrade_initiation_failed',
            '5_data_upgrade_completion_failed',
            '6_volume_detachchment_from_original_instance_failed',
            '7_volume_attachment_to_upgraded_instance_failed',
            '8_upgrade_completion_failed',
            '9_post_physical_backup_failed',
          ],
          { default: undefined },
        ),
      ),
      progress: t.Optional(
        t.UnionEnum(
          [
            '0_requested',
            '1_started',
            '2_launched_upgraded_instance',
            '3_detached_volume_from_upgraded_instance',
            '4_attached_volume_to_original_instance',
            '5_initiated_data_upgrade',
            '6_completed_data_upgrade',
            '7_detached_volume_from_original_instance',
            '8_attached_volume_to_upgraded_instance',
            '9_completed_upgrade',
            '10_completed_post_physical_backup',
          ],
          { default: undefined },
        ),
      ),
      status: t.Number(),
    }),
    t.Null(),
  ]),
})

export const ReadOnlyStatusResponseOutputSchema = t.Object({
  enabled: t.Boolean(),
  override_enabled: t.Boolean(),
  override_active_until: t.String(),
})

export const SetUpReadReplicaBodySchema = t.Object(
  {
    read_replica_region: t.UnionEnum(
      [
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
      ],
      { description: 'Region you want your read replica to reside in', default: undefined },
    ),
  },
  { example: { read_replica_region: 'us-west-1' } },
)

export const RemoveReadReplicaBodySchema = t.Object(
  { database_identifier: t.String() },
  { example: { database_identifier: 'abcdefghijklmnopqrst-rr-us-west-1-abcde' } },
)

export const V1ServiceHealthResponseOutputSchema = t.Object({
  name: t.UnionEnum(
    ['auth', 'db', 'db_postgres_user', 'pooler', 'realtime', 'rest', 'storage', 'pg_bouncer'],
    { default: undefined },
  ),
  healthy: t.Boolean({ description: 'Deprecated. Use `status` instead.', deprecated: true }),
  status: t.UnionEnum(['COMING_UP', 'ACTIVE_HEALTHY', 'UNHEALTHY'], { default: undefined }),
  info: t.Optional(
    t.Union([
      t.Object({ name: t.Literal('GoTrue'), version: t.String(), description: t.String() }),
      t.Object({
        healthy: t.Boolean({ description: 'Deprecated. Use `status` instead.', deprecated: true }),
        db_connected: t.Boolean(),
        replication_connected: t.Boolean(),
        connected_cluster: t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      }),
      t.Object({ db_schema: t.String() }),
    ]),
  ),
  error: t.Optional(t.String()),
})

export const SigningKeyResponseOutputSchema = t.Object({
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
  }),
  algorithm: t.UnionEnum(['EdDSA', 'ES256', 'RS256', 'HS256'], { default: undefined }),
  status: t.UnionEnum(['in_use', 'previously_used', 'revoked', 'standby'], { default: undefined }),
  public_jwk: t.Unknown(),
  created_at: t.Date(),
  updated_at: t.Date(),
})

export const CreateSigningKeyBodySchema = t.Object(
  {
    algorithm: t.UnionEnum(['EdDSA', 'ES256', 'RS256', 'HS256'], { default: undefined }),
    status: t.Optional(t.UnionEnum(['in_use', 'standby'], { default: undefined })),
    private_jwk: t.Optional(
      t.Union([
        t.Object(
          {
            kid: t.Optional(
              t.String({
                format: 'uuid',
                pattern:
                  '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
              }),
            ),
            use: t.Optional(t.Literal('sig')),
            key_ops: t.Optional(
              t.Array(t.UnionEnum(['sign', 'verify'], { default: undefined }), {
                minItems: 2,
                maxItems: 2,
              }),
            ),
            ext: t.Optional(t.Literal(true)),
            kty: t.Literal('RSA'),
            alg: t.Optional(t.Literal('RS256')),
            n: t.String(),
            e: t.Literal('AQAB'),
            d: t.String(),
            p: t.String(),
            q: t.String(),
            dp: t.String(),
            dq: t.String(),
            qi: t.String(),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            kid: t.Optional(
              t.String({
                format: 'uuid',
                pattern:
                  '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
              }),
            ),
            use: t.Optional(t.Literal('sig')),
            key_ops: t.Optional(
              t.Array(t.UnionEnum(['sign', 'verify'], { default: undefined }), {
                minItems: 2,
                maxItems: 2,
              }),
            ),
            ext: t.Optional(t.Literal(true)),
            kty: t.Literal('EC'),
            alg: t.Optional(t.Literal('ES256')),
            crv: t.Literal('P-256'),
            x: t.String(),
            y: t.String(),
            d: t.String(),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            kid: t.Optional(
              t.String({
                format: 'uuid',
                pattern:
                  '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
              }),
            ),
            use: t.Optional(t.Literal('sig')),
            key_ops: t.Optional(
              t.Array(t.UnionEnum(['sign', 'verify'], { default: undefined }), {
                minItems: 2,
                maxItems: 2,
              }),
            ),
            ext: t.Optional(t.Literal(true)),
            kty: t.Literal('OKP'),
            alg: t.Optional(t.Literal('EdDSA')),
            crv: t.Literal('Ed25519'),
            x: t.String(),
            d: t.String(),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            kid: t.Optional(
              t.String({
                format: 'uuid',
                pattern:
                  '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
              }),
            ),
            use: t.Optional(t.Literal('sig')),
            key_ops: t.Optional(
              t.Array(t.UnionEnum(['sign', 'verify'], { default: undefined }), {
                minItems: 2,
                maxItems: 2,
              }),
            ),
            ext: t.Optional(t.Literal(true)),
            kty: t.Literal('oct'),
            alg: t.Optional(t.Literal('HS256')),
            k: t.String({ minLength: 16 }),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
  },
  { additionalProperties: false, example: { algorithm: 'RS256', status: 'standby' } },
)

export const SigningKeysResponseOutputSchema = t.Object({
  keys: t.Array(
    t.Object({
      id: t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      }),
      algorithm: t.UnionEnum(['EdDSA', 'ES256', 'RS256', 'HS256'], { default: undefined }),
      status: t.UnionEnum(['in_use', 'previously_used', 'revoked', 'standby'], {
        default: undefined,
      }),
      public_jwk: t.Unknown(),
      created_at: t.Date(),
      updated_at: t.Date(),
    }),
  ),
})

export const UpdateSigningKeyBodySchema = t.Object(
  {
    status: t.UnionEnum(['in_use', 'previously_used', 'revoked', 'standby'], {
      default: undefined,
    }),
  },
  { additionalProperties: false, example: { status: 'standby' } },
)

export const AuthConfigResponseOutputSchema = t.Object({
  api_max_request_duration: t.Union([
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    t.Null(),
  ]),
  db_max_pool_size: t.Union([
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    t.Null(),
  ]),
  db_max_pool_size_unit: t.Union([
    t.Union([t.Literal('connections'), t.Literal('percent'), t.Null()]),
    t.Null(),
  ]),
  disable_signup: t.Union([t.Boolean(), t.Null()]),
  external_anonymous_users_enabled: t.Union([t.Boolean(), t.Null()]),
  external_apple_additional_client_ids: t.Union([t.String(), t.Null()]),
  external_apple_client_id: t.Union([t.String(), t.Null()]),
  external_apple_email_optional: t.Union([t.Boolean(), t.Null()]),
  external_apple_enabled: t.Union([t.Boolean(), t.Null()]),
  external_apple_secret: t.Union([t.String(), t.Null()]),
  external_azure_client_id: t.Union([t.String(), t.Null()]),
  external_azure_email_optional: t.Union([t.Boolean(), t.Null()]),
  external_azure_enabled: t.Union([t.Boolean(), t.Null()]),
  external_azure_secret: t.Union([t.String(), t.Null()]),
  external_azure_url: t.Union([t.String(), t.Null()]),
  external_bitbucket_client_id: t.Union([t.String(), t.Null()]),
  external_bitbucket_email_optional: t.Union([t.Boolean(), t.Null()]),
  external_bitbucket_enabled: t.Union([t.Boolean(), t.Null()]),
  external_bitbucket_secret: t.Union([t.String(), t.Null()]),
  external_discord_client_id: t.Union([t.String(), t.Null()]),
  external_discord_email_optional: t.Union([t.Boolean(), t.Null()]),
  external_discord_enabled: t.Union([t.Boolean(), t.Null()]),
  external_discord_secret: t.Union([t.String(), t.Null()]),
  external_email_enabled: t.Union([t.Boolean(), t.Null()]),
  external_facebook_client_id: t.Union([t.String(), t.Null()]),
  external_facebook_email_optional: t.Union([t.Boolean(), t.Null()]),
  external_facebook_enabled: t.Union([t.Boolean(), t.Null()]),
  external_facebook_secret: t.Union([t.String(), t.Null()]),
  external_figma_client_id: t.Union([t.String(), t.Null()]),
  external_figma_email_optional: t.Union([t.Boolean(), t.Null()]),
  external_figma_enabled: t.Union([t.Boolean(), t.Null()]),
  external_figma_secret: t.Union([t.String(), t.Null()]),
  external_github_client_id: t.Union([t.String(), t.Null()]),
  external_github_email_optional: t.Union([t.Boolean(), t.Null()]),
  external_github_enabled: t.Union([t.Boolean(), t.Null()]),
  external_github_secret: t.Union([t.String(), t.Null()]),
  external_gitlab_client_id: t.Union([t.String(), t.Null()]),
  external_gitlab_email_optional: t.Union([t.Boolean(), t.Null()]),
  external_gitlab_enabled: t.Union([t.Boolean(), t.Null()]),
  external_gitlab_secret: t.Union([t.String(), t.Null()]),
  external_gitlab_url: t.Union([t.String(), t.Null()]),
  external_google_additional_client_ids: t.Union([t.String(), t.Null()]),
  external_google_client_id: t.Union([t.String(), t.Null()]),
  external_google_email_optional: t.Union([t.Boolean(), t.Null()]),
  external_google_enabled: t.Union([t.Boolean(), t.Null()]),
  external_google_secret: t.Union([t.String(), t.Null()]),
  external_google_skip_nonce_check: t.Union([t.Boolean(), t.Null()]),
  external_kakao_client_id: t.Union([t.String(), t.Null()]),
  external_kakao_email_optional: t.Union([t.Boolean(), t.Null()]),
  external_kakao_enabled: t.Union([t.Boolean(), t.Null()]),
  external_kakao_secret: t.Union([t.String(), t.Null()]),
  external_keycloak_client_id: t.Union([t.String(), t.Null()]),
  external_keycloak_email_optional: t.Union([t.Boolean(), t.Null()]),
  external_keycloak_enabled: t.Union([t.Boolean(), t.Null()]),
  external_keycloak_secret: t.Union([t.String(), t.Null()]),
  external_keycloak_url: t.Union([t.String(), t.Null()]),
  external_linkedin_oidc_client_id: t.Union([t.String(), t.Null()]),
  external_linkedin_oidc_email_optional: t.Union([t.Boolean(), t.Null()]),
  external_linkedin_oidc_enabled: t.Union([t.Boolean(), t.Null()]),
  external_linkedin_oidc_secret: t.Union([t.String(), t.Null()]),
  external_slack_oidc_client_id: t.Union([t.String(), t.Null()]),
  external_slack_oidc_email_optional: t.Union([t.Boolean(), t.Null()]),
  external_slack_oidc_enabled: t.Union([t.Boolean(), t.Null()]),
  external_slack_oidc_secret: t.Union([t.String(), t.Null()]),
  external_notion_client_id: t.Union([t.String(), t.Null()]),
  external_notion_email_optional: t.Union([t.Boolean(), t.Null()]),
  external_notion_enabled: t.Union([t.Boolean(), t.Null()]),
  external_notion_secret: t.Union([t.String(), t.Null()]),
  external_phone_enabled: t.Union([t.Boolean(), t.Null()]),
  external_slack_client_id: t.Union([t.String(), t.Null()]),
  external_slack_email_optional: t.Union([t.Boolean(), t.Null()]),
  external_slack_enabled: t.Union([t.Boolean(), t.Null()]),
  external_slack_secret: t.Union([t.String(), t.Null()]),
  external_spotify_client_id: t.Union([t.String(), t.Null()]),
  external_spotify_email_optional: t.Union([t.Boolean(), t.Null()]),
  external_spotify_enabled: t.Union([t.Boolean(), t.Null()]),
  external_spotify_secret: t.Union([t.String(), t.Null()]),
  external_twitch_client_id: t.Union([t.String(), t.Null()]),
  external_twitch_email_optional: t.Union([t.Boolean(), t.Null()]),
  external_twitch_enabled: t.Union([t.Boolean(), t.Null()]),
  external_twitch_secret: t.Union([t.String(), t.Null()]),
  external_twitter_client_id: t.Union([t.String(), t.Null()]),
  external_twitter_email_optional: t.Union([t.Boolean(), t.Null()]),
  external_twitter_enabled: t.Union([t.Boolean(), t.Null()]),
  external_twitter_secret: t.Union([t.String(), t.Null()]),
  external_x_client_id: t.Union([t.String(), t.Null()]),
  external_x_email_optional: t.Union([t.Boolean(), t.Null()]),
  external_x_enabled: t.Union([t.Boolean(), t.Null()]),
  external_x_secret: t.Union([t.String(), t.Null()]),
  external_workos_client_id: t.Union([t.String(), t.Null()]),
  external_workos_enabled: t.Union([t.Boolean(), t.Null()]),
  external_workos_secret: t.Union([t.String(), t.Null()]),
  external_workos_url: t.Union([t.String(), t.Null()]),
  external_web3_solana_enabled: t.Union([t.Boolean(), t.Null()]),
  external_web3_ethereum_enabled: t.Union([t.Boolean(), t.Null()]),
  external_zoom_client_id: t.Union([t.String(), t.Null()]),
  external_zoom_email_optional: t.Union([t.Boolean(), t.Null()]),
  external_zoom_enabled: t.Union([t.Boolean(), t.Null()]),
  external_zoom_secret: t.Union([t.String(), t.Null()]),
  hook_custom_access_token_enabled: t.Union([t.Boolean(), t.Null()]),
  hook_custom_access_token_uri: t.Union([t.String(), t.Null()]),
  hook_custom_access_token_secrets: t.Union([t.String(), t.Null()]),
  hook_mfa_verification_attempt_enabled: t.Union([t.Boolean(), t.Null()]),
  hook_mfa_verification_attempt_uri: t.Union([t.String(), t.Null()]),
  hook_mfa_verification_attempt_secrets: t.Union([t.String(), t.Null()]),
  hook_password_verification_attempt_enabled: t.Union([t.Boolean(), t.Null()]),
  hook_password_verification_attempt_uri: t.Union([t.String(), t.Null()]),
  hook_password_verification_attempt_secrets: t.Union([t.String(), t.Null()]),
  hook_send_sms_enabled: t.Union([t.Boolean(), t.Null()]),
  hook_send_sms_uri: t.Union([t.String(), t.Null()]),
  hook_send_sms_secrets: t.Union([t.String(), t.Null()]),
  hook_send_email_enabled: t.Union([t.Boolean(), t.Null()]),
  hook_send_email_uri: t.Union([t.String(), t.Null()]),
  hook_send_email_secrets: t.Union([t.String(), t.Null()]),
  hook_before_user_created_enabled: t.Union([t.Boolean(), t.Null()]),
  hook_before_user_created_uri: t.Union([t.String(), t.Null()]),
  hook_before_user_created_secrets: t.Union([t.String(), t.Null()]),
  hook_after_user_created_enabled: t.Union([t.Boolean(), t.Null()]),
  hook_after_user_created_uri: t.Union([t.String(), t.Null()]),
  hook_after_user_created_secrets: t.Union([t.String(), t.Null()]),
  jwt_exp: t.Union([
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    t.Null(),
  ]),
  mailer_allow_unverified_email_sign_ins: t.Union([t.Boolean(), t.Null()]),
  mailer_autoconfirm: t.Union([t.Boolean(), t.Null()]),
  mailer_otp_exp: t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
  mailer_otp_length: t.Union([
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    t.Null(),
  ]),
  mailer_secure_email_change_enabled: t.Union([t.Boolean(), t.Null()]),
  mailer_subjects_confirmation: t.Union([t.String(), t.Null()]),
  mailer_subjects_email_change: t.Union([t.String(), t.Null()]),
  mailer_subjects_invite: t.Union([t.String(), t.Null()]),
  mailer_subjects_magic_link: t.Union([t.String(), t.Null()]),
  mailer_subjects_reauthentication: t.Union([t.String(), t.Null()]),
  mailer_subjects_recovery: t.Union([t.String(), t.Null()]),
  mailer_subjects_password_changed_notification: t.Union([t.String(), t.Null()]),
  mailer_subjects_email_changed_notification: t.Union([t.String(), t.Null()]),
  mailer_subjects_phone_changed_notification: t.Union([t.String(), t.Null()]),
  mailer_subjects_mfa_factor_enrolled_notification: t.Union([t.String(), t.Null()]),
  mailer_subjects_mfa_factor_unenrolled_notification: t.Union([t.String(), t.Null()]),
  mailer_subjects_identity_linked_notification: t.Union([t.String(), t.Null()]),
  mailer_subjects_identity_unlinked_notification: t.Union([t.String(), t.Null()]),
  mailer_templates_confirmation_content: t.Union([t.String(), t.Null()]),
  mailer_templates_email_change_content: t.Union([t.String(), t.Null()]),
  mailer_templates_invite_content: t.Union([t.String(), t.Null()]),
  mailer_templates_magic_link_content: t.Union([t.String(), t.Null()]),
  mailer_templates_reauthentication_content: t.Union([t.String(), t.Null()]),
  mailer_templates_recovery_content: t.Union([t.String(), t.Null()]),
  mailer_templates_password_changed_notification_content: t.Union([t.String(), t.Null()]),
  mailer_templates_email_changed_notification_content: t.Union([t.String(), t.Null()]),
  mailer_templates_phone_changed_notification_content: t.Union([t.String(), t.Null()]),
  mailer_templates_mfa_factor_enrolled_notification_content: t.Union([t.String(), t.Null()]),
  mailer_templates_mfa_factor_unenrolled_notification_content: t.Union([t.String(), t.Null()]),
  mailer_templates_identity_linked_notification_content: t.Union([t.String(), t.Null()]),
  mailer_templates_identity_unlinked_notification_content: t.Union([t.String(), t.Null()]),
  mailer_notifications_password_changed_enabled: t.Union([t.Boolean(), t.Null()]),
  mailer_notifications_email_changed_enabled: t.Union([t.Boolean(), t.Null()]),
  mailer_notifications_phone_changed_enabled: t.Union([t.Boolean(), t.Null()]),
  mailer_notifications_mfa_factor_enrolled_enabled: t.Union([t.Boolean(), t.Null()]),
  mailer_notifications_mfa_factor_unenrolled_enabled: t.Union([t.Boolean(), t.Null()]),
  mailer_notifications_identity_linked_enabled: t.Union([t.Boolean(), t.Null()]),
  mailer_notifications_identity_unlinked_enabled: t.Union([t.Boolean(), t.Null()]),
  mfa_max_enrolled_factors: t.Union([
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    t.Null(),
  ]),
  mfa_totp_enroll_enabled: t.Union([t.Boolean(), t.Null()]),
  mfa_totp_verify_enabled: t.Union([t.Boolean(), t.Null()]),
  mfa_phone_enroll_enabled: t.Union([t.Boolean(), t.Null()]),
  mfa_phone_verify_enabled: t.Union([t.Boolean(), t.Null()]),
  mfa_web_authn_enroll_enabled: t.Union([t.Boolean(), t.Null()]),
  mfa_web_authn_verify_enabled: t.Union([t.Boolean(), t.Null()]),
  passkey_enabled: t.Boolean(),
  webauthn_rp_display_name: t.Union([t.String(), t.Null()]),
  webauthn_rp_id: t.Union([t.String(), t.Null()]),
  webauthn_rp_origins: t.Union([t.String(), t.Null()]),
  mfa_phone_otp_length: t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
  mfa_phone_template: t.Union([t.String(), t.Null()]),
  mfa_phone_max_frequency: t.Union([
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    t.Null(),
  ]),
  nimbus_oauth_client_id: t.Union([t.String(), t.Null()]),
  nimbus_oauth_email_optional: t.Union([t.Boolean(), t.Null()]),
  nimbus_oauth_client_secret: t.Union([t.String(), t.Null()]),
  password_hibp_enabled: t.Union([t.Boolean(), t.Null()]),
  password_min_length: t.Union([
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    t.Null(),
  ]),
  password_required_characters: t.Union([
    t.Union([
      t.Literal('abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789'),
      t.Literal('abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789'),
      t.Literal(
        'abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789:!@#$%^&*()_+-=[]{};\'\\\\:"|<>?,./`~',
      ),
      t.Literal(''),
      t.Null(),
    ]),
    t.Null(),
  ]),
  rate_limit_anonymous_users: t.Union([
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    t.Null(),
  ]),
  rate_limit_email_sent: t.Union([
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    t.Null(),
  ]),
  rate_limit_sms_sent: t.Union([
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    t.Null(),
  ]),
  rate_limit_token_refresh: t.Union([
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    t.Null(),
  ]),
  rate_limit_verify: t.Union([
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    t.Null(),
  ]),
  rate_limit_otp: t.Union([
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    t.Null(),
  ]),
  rate_limit_web3: t.Union([
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    t.Null(),
  ]),
  refresh_token_rotation_enabled: t.Union([t.Boolean(), t.Null()]),
  saml_enabled: t.Union([t.Boolean(), t.Null()]),
  saml_external_url: t.Union([t.String(), t.Null()]),
  saml_allow_encrypted_assertions: t.Union([t.Boolean(), t.Null()]),
  security_sb_forwarded_for_enabled: t.Union([t.Boolean(), t.Null()]),
  external_email_magic_link_disabled: t.Union([t.Boolean(), t.Null()]),
  security_captcha_enabled: t.Union([t.Boolean(), t.Null()]),
  security_captcha_provider: t.Union([
    t.Union([t.Literal('turnstile'), t.Literal('hcaptcha'), t.Null()]),
    t.Null(),
  ]),
  security_captcha_secret: t.Union([t.String(), t.Null()]),
  security_manual_linking_enabled: t.Union([t.Boolean(), t.Null()]),
  security_refresh_token_reuse_interval: t.Union([
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    t.Null(),
  ]),
  security_update_password_require_current_password: t.Union([t.Boolean(), t.Null()]),
  security_update_password_require_reauthentication: t.Union([t.Boolean(), t.Null()]),
  sessions_inactivity_timeout: t.Union([t.Number(), t.Null()]),
  sessions_single_per_user: t.Union([t.Boolean(), t.Null()]),
  sessions_tags: t.Union([t.String(), t.Null()]),
  sessions_timebox: t.Union([t.Number(), t.Null()]),
  site_url: t.Union([t.String(), t.Null()]),
  sms_autoconfirm: t.Union([t.Boolean(), t.Null()]),
  sms_max_frequency: t.Union([
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    t.Null(),
  ]),
  sms_messagebird_access_key: t.Union([t.String(), t.Null()]),
  sms_messagebird_originator: t.Union([t.String(), t.Null()]),
  sms_otp_exp: t.Union([
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    t.Null(),
  ]),
  sms_otp_length: t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
  sms_provider: t.Union([
    t.Union([
      t.Literal('messagebird'),
      t.Literal('textlocal'),
      t.Literal('twilio'),
      t.Literal('twilio_verify'),
      t.Literal('vonage'),
      t.Null(),
    ]),
    t.Null(),
  ]),
  sms_template: t.Union([t.String(), t.Null()]),
  sms_test_otp: t.Union([t.String(), t.Null()]),
  sms_test_otp_valid_until: t.Union([t.Date(), t.Null()]),
  sms_textlocal_api_key: t.Union([t.String(), t.Null()]),
  sms_textlocal_sender: t.Union([t.String(), t.Null()]),
  sms_twilio_account_sid: t.Union([t.String(), t.Null()]),
  sms_twilio_auth_token: t.Union([t.String(), t.Null()]),
  sms_twilio_content_sid: t.Union([t.String(), t.Null()]),
  sms_twilio_message_service_sid: t.Union([t.String(), t.Null()]),
  sms_twilio_verify_account_sid: t.Union([t.String(), t.Null()]),
  sms_twilio_verify_auth_token: t.Union([t.String(), t.Null()]),
  sms_twilio_verify_message_service_sid: t.Union([t.String(), t.Null()]),
  sms_vonage_api_key: t.Union([t.String(), t.Null()]),
  sms_vonage_api_secret: t.Union([t.String(), t.Null()]),
  sms_vonage_from: t.Union([t.String(), t.Null()]),
  smtp_admin_email: t.Union([
    t.String({
      format: 'email',
      pattern:
        "^(?:[A-Za-z0-9_'+\\-]+\\.)*[A-Za-z0-9_'+\\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$",
    }),
    t.Null(),
  ]),
  smtp_host: t.Union([t.String(), t.Null()]),
  smtp_max_frequency: t.Union([
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    t.Null(),
  ]),
  smtp_pass: t.Union([t.String(), t.Null()]),
  smtp_port: t.Union([t.String(), t.Null()]),
  smtp_sender_name: t.Union([t.String(), t.Null()]),
  smtp_user: t.Union([t.String(), t.Null()]),
  uri_allow_list: t.Union([t.String(), t.Null()]),
  oauth_server_enabled: t.Boolean(),
  oauth_server_allow_dynamic_registration: t.Boolean(),
  oauth_server_authorization_path: t.Union([t.String(), t.Null()]),
  custom_oauth_enabled: t.Boolean(),
  custom_oauth_max_providers: t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
})

export const UpdateAuthConfigBodySchema = t.Object(
  {
    site_url: t.Optional(t.Union([t.String({ pattern: '^[^,]+$' }), t.Null()])),
    disable_signup: t.Optional(t.Union([t.Boolean(), t.Null()])),
    jwt_exp: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 604800 }), t.Null()])),
    smtp_admin_email: t.Optional(
      t.Union([
        t.String({
          format: 'email',
          pattern:
            "^(?:[A-Za-z0-9_'+\\-]+\\.)*[A-Za-z0-9_'+\\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$",
        }),
        t.Null(),
      ]),
    ),
    smtp_host: t.Optional(t.Union([t.String(), t.Null()])),
    smtp_port: t.Optional(t.Union([t.String(), t.Null()])),
    smtp_user: t.Optional(t.Union([t.String(), t.Null()])),
    smtp_pass: t.Optional(t.Union([t.String(), t.Null()])),
    smtp_max_frequency: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 32767 }), t.Null()])),
    smtp_sender_name: t.Optional(t.Union([t.String(), t.Null()])),
    mailer_allow_unverified_email_sign_ins: t.Optional(t.Union([t.Boolean(), t.Null()])),
    mailer_autoconfirm: t.Optional(t.Union([t.Boolean(), t.Null()])),
    mailer_subjects_invite: t.Optional(t.Union([t.String(), t.Null()])),
    mailer_subjects_confirmation: t.Optional(t.Union([t.String(), t.Null()])),
    mailer_subjects_recovery: t.Optional(t.Union([t.String(), t.Null()])),
    mailer_subjects_email_change: t.Optional(t.Union([t.String(), t.Null()])),
    mailer_subjects_magic_link: t.Optional(t.Union([t.String(), t.Null()])),
    mailer_subjects_reauthentication: t.Optional(t.Union([t.String(), t.Null()])),
    mailer_subjects_password_changed_notification: t.Optional(t.Union([t.String(), t.Null()])),
    mailer_subjects_email_changed_notification: t.Optional(t.Union([t.String(), t.Null()])),
    mailer_subjects_phone_changed_notification: t.Optional(t.Union([t.String(), t.Null()])),
    mailer_subjects_mfa_factor_enrolled_notification: t.Optional(t.Union([t.String(), t.Null()])),
    mailer_subjects_mfa_factor_unenrolled_notification: t.Optional(t.Union([t.String(), t.Null()])),
    mailer_subjects_identity_linked_notification: t.Optional(t.Union([t.String(), t.Null()])),
    mailer_subjects_identity_unlinked_notification: t.Optional(t.Union([t.String(), t.Null()])),
    mailer_templates_invite_content: t.Optional(t.Union([t.String(), t.Null()])),
    mailer_templates_confirmation_content: t.Optional(t.Union([t.String(), t.Null()])),
    mailer_templates_recovery_content: t.Optional(t.Union([t.String(), t.Null()])),
    mailer_templates_email_change_content: t.Optional(t.Union([t.String(), t.Null()])),
    mailer_templates_magic_link_content: t.Optional(t.Union([t.String(), t.Null()])),
    mailer_templates_reauthentication_content: t.Optional(t.Union([t.String(), t.Null()])),
    mailer_templates_password_changed_notification_content: t.Optional(
      t.Union([t.String(), t.Null()]),
    ),
    mailer_templates_email_changed_notification_content: t.Optional(
      t.Union([t.String(), t.Null()]),
    ),
    mailer_templates_phone_changed_notification_content: t.Optional(
      t.Union([t.String(), t.Null()]),
    ),
    mailer_templates_mfa_factor_enrolled_notification_content: t.Optional(
      t.Union([t.String(), t.Null()]),
    ),
    mailer_templates_mfa_factor_unenrolled_notification_content: t.Optional(
      t.Union([t.String(), t.Null()]),
    ),
    mailer_templates_identity_linked_notification_content: t.Optional(
      t.Union([t.String(), t.Null()]),
    ),
    mailer_templates_identity_unlinked_notification_content: t.Optional(
      t.Union([t.String(), t.Null()]),
    ),
    mailer_notifications_password_changed_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    mailer_notifications_email_changed_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    mailer_notifications_phone_changed_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    mailer_notifications_mfa_factor_enrolled_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    mailer_notifications_mfa_factor_unenrolled_enabled: t.Optional(
      t.Union([t.Boolean(), t.Null()]),
    ),
    mailer_notifications_identity_linked_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    mailer_notifications_identity_unlinked_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    mfa_max_enrolled_factors: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 2147483647 }), t.Null()]),
    ),
    uri_allow_list: t.Optional(t.Union([t.String(), t.Null()])),
    external_anonymous_users_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_email_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_phone_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    saml_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    saml_external_url: t.Optional(t.Union([t.String({ pattern: '^[^,]+$' }), t.Null()])),
    security_sb_forwarded_for_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_email_magic_link_disabled: t.Optional(t.Boolean()),
    security_captcha_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    security_captcha_provider: t.Optional(
      t.Union([t.Union([t.Literal('turnstile'), t.Literal('hcaptcha'), t.Null()]), t.Null()]),
    ),
    security_captcha_secret: t.Optional(t.Union([t.String(), t.Null()])),
    sessions_timebox: t.Optional(
      t.Union([
        t.Number({
          minimum: 0,
          description: 'Session timebox in hours. Maximum 8760 hours (1 year).',
        }),
        t.Null(),
      ]),
    ),
    sessions_inactivity_timeout: t.Optional(
      t.Union([
        t.Number({
          minimum: 0,
          description: 'Session inactivity timeout in hours. Maximum 8760 hours (1 year).',
        }),
        t.Null(),
      ]),
    ),
    sessions_single_per_user: t.Optional(t.Union([t.Boolean(), t.Null()])),
    sessions_tags: t.Optional(
      t.Union([t.String({ pattern: '^\\s*([a-zA-Z0-9_-]+(\\s*,+\\s*)?)*\\s*$' }), t.Null()]),
    ),
    rate_limit_anonymous_users: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 2147483647 }), t.Null()]),
    ),
    rate_limit_email_sent: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 2147483647 }), t.Null()]),
    ),
    rate_limit_sms_sent: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 2147483647 }), t.Null()]),
    ),
    rate_limit_verify: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 2147483647 }), t.Null()]),
    ),
    rate_limit_token_refresh: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 2147483647 }), t.Null()]),
    ),
    rate_limit_otp: t.Optional(t.Union([t.Integer({ minimum: 1, maximum: 2147483647 }), t.Null()])),
    rate_limit_web3: t.Optional(
      t.Union([t.Integer({ minimum: 1, maximum: 2147483647 }), t.Null()]),
    ),
    mailer_secure_email_change_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    refresh_token_rotation_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    password_hibp_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    password_min_length: t.Optional(t.Union([t.Integer({ minimum: 6, maximum: 32767 }), t.Null()])),
    password_required_characters: t.Optional(
      t.Union([
        t.Union([
          t.Literal('abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789'),
          t.Literal('abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789'),
          t.Literal(
            'abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789:!@#$%^&*()_+-=[]{};\'\\\\:"|<>?,./`~',
          ),
          t.Literal(''),
          t.Null(),
        ]),
        t.Null(),
      ]),
    ),
    security_manual_linking_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    security_update_password_require_reauthentication: t.Optional(t.Union([t.Boolean(), t.Null()])),
    security_update_password_require_current_password: t.Optional(
      t.Union([
        t.Boolean({
          description: "Require the user's current password when updating their password.",
        }),
        t.Null(),
      ]),
    ),
    security_refresh_token_reuse_interval: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 2147483647,
          description: 'Refresh token reuse interval in seconds. Maximum 300 seconds (5 minutes).',
        }),
        t.Null(),
      ]),
    ),
    mailer_otp_exp: t.Optional(t.Integer({ minimum: 0, maximum: 2147483647 })),
    mailer_otp_length: t.Optional(t.Union([t.Integer({ minimum: 6, maximum: 10 }), t.Null()])),
    sms_autoconfirm: t.Optional(t.Union([t.Boolean(), t.Null()])),
    sms_max_frequency: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 32767 }), t.Null()])),
    sms_otp_exp: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 2147483647 }), t.Null()])),
    sms_otp_length: t.Optional(t.Integer({ minimum: 0, maximum: 32767 })),
    sms_provider: t.Optional(
      t.Union([
        t.Union([
          t.Literal('messagebird'),
          t.Literal('textlocal'),
          t.Literal('twilio'),
          t.Literal('twilio_verify'),
          t.Literal('vonage'),
          t.Null(),
        ]),
        t.Null(),
      ]),
    ),
    sms_messagebird_access_key: t.Optional(t.Union([t.String(), t.Null()])),
    sms_messagebird_originator: t.Optional(t.Union([t.String(), t.Null()])),
    sms_test_otp: t.Optional(
      t.Union([t.String({ pattern: '^([0-9]{1,15}=[0-9]+,?)*$' }), t.Null()]),
    ),
    sms_test_otp_valid_until: t.Optional(t.Union([t.Date(), t.Null()])),
    sms_textlocal_api_key: t.Optional(t.Union([t.String(), t.Null()])),
    sms_textlocal_sender: t.Optional(t.Union([t.String(), t.Null()])),
    sms_twilio_account_sid: t.Optional(t.Union([t.String(), t.Null()])),
    sms_twilio_auth_token: t.Optional(t.Union([t.String(), t.Null()])),
    sms_twilio_content_sid: t.Optional(t.Union([t.String(), t.Null()])),
    sms_twilio_message_service_sid: t.Optional(t.Union([t.String(), t.Null()])),
    sms_twilio_verify_account_sid: t.Optional(t.Union([t.String(), t.Null()])),
    sms_twilio_verify_auth_token: t.Optional(t.Union([t.String(), t.Null()])),
    sms_twilio_verify_message_service_sid: t.Optional(t.Union([t.String(), t.Null()])),
    sms_vonage_api_key: t.Optional(t.Union([t.String(), t.Null()])),
    sms_vonage_api_secret: t.Optional(t.Union([t.String(), t.Null()])),
    sms_vonage_from: t.Optional(t.Union([t.String(), t.Null()])),
    sms_template: t.Optional(t.Union([t.String(), t.Null()])),
    hook_mfa_verification_attempt_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    hook_mfa_verification_attempt_uri: t.Optional(t.Union([t.String(), t.Null()])),
    hook_mfa_verification_attempt_secrets: t.Optional(t.Union([t.String(), t.Null()])),
    hook_password_verification_attempt_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    hook_password_verification_attempt_uri: t.Optional(t.Union([t.String(), t.Null()])),
    hook_password_verification_attempt_secrets: t.Optional(t.Union([t.String(), t.Null()])),
    hook_custom_access_token_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    hook_custom_access_token_uri: t.Optional(t.Union([t.String(), t.Null()])),
    hook_custom_access_token_secrets: t.Optional(t.Union([t.String(), t.Null()])),
    hook_send_sms_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    hook_send_sms_uri: t.Optional(t.Union([t.String(), t.Null()])),
    hook_send_sms_secrets: t.Optional(t.Union([t.String(), t.Null()])),
    hook_send_email_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    hook_send_email_uri: t.Optional(t.Union([t.String(), t.Null()])),
    hook_send_email_secrets: t.Optional(t.Union([t.String(), t.Null()])),
    hook_before_user_created_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    hook_before_user_created_uri: t.Optional(t.Union([t.String(), t.Null()])),
    hook_before_user_created_secrets: t.Optional(t.Union([t.String(), t.Null()])),
    hook_after_user_created_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    hook_after_user_created_uri: t.Optional(t.Union([t.String(), t.Null()])),
    hook_after_user_created_secrets: t.Optional(t.Union([t.String(), t.Null()])),
    external_apple_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_apple_client_id: t.Optional(t.Union([t.String(), t.Null()])),
    external_apple_email_optional: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_apple_secret: t.Optional(t.Union([t.String(), t.Null()])),
    external_apple_additional_client_ids: t.Optional(t.Union([t.String(), t.Null()])),
    external_azure_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_azure_client_id: t.Optional(t.Union([t.String(), t.Null()])),
    external_azure_email_optional: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_azure_secret: t.Optional(t.Union([t.String(), t.Null()])),
    external_azure_url: t.Optional(t.Union([t.String(), t.Null()])),
    external_bitbucket_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_bitbucket_client_id: t.Optional(t.Union([t.String(), t.Null()])),
    external_bitbucket_email_optional: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_bitbucket_secret: t.Optional(t.Union([t.String(), t.Null()])),
    external_discord_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_discord_client_id: t.Optional(t.Union([t.String(), t.Null()])),
    external_discord_email_optional: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_discord_secret: t.Optional(t.Union([t.String(), t.Null()])),
    external_facebook_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_facebook_client_id: t.Optional(t.Union([t.String(), t.Null()])),
    external_facebook_email_optional: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_facebook_secret: t.Optional(t.Union([t.String(), t.Null()])),
    external_figma_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_figma_client_id: t.Optional(t.Union([t.String(), t.Null()])),
    external_figma_email_optional: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_figma_secret: t.Optional(t.Union([t.String(), t.Null()])),
    external_github_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_github_client_id: t.Optional(t.Union([t.String(), t.Null()])),
    external_github_email_optional: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_github_secret: t.Optional(t.Union([t.String(), t.Null()])),
    external_gitlab_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_gitlab_client_id: t.Optional(t.Union([t.String(), t.Null()])),
    external_gitlab_email_optional: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_gitlab_secret: t.Optional(t.Union([t.String(), t.Null()])),
    external_gitlab_url: t.Optional(t.Union([t.String(), t.Null()])),
    external_google_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_google_client_id: t.Optional(t.Union([t.String(), t.Null()])),
    external_google_email_optional: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_google_secret: t.Optional(t.Union([t.String(), t.Null()])),
    external_google_additional_client_ids: t.Optional(t.Union([t.String(), t.Null()])),
    external_google_skip_nonce_check: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_kakao_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_kakao_client_id: t.Optional(t.Union([t.String(), t.Null()])),
    external_kakao_email_optional: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_kakao_secret: t.Optional(t.Union([t.String(), t.Null()])),
    external_keycloak_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_keycloak_client_id: t.Optional(t.Union([t.String(), t.Null()])),
    external_keycloak_email_optional: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_keycloak_secret: t.Optional(t.Union([t.String(), t.Null()])),
    external_keycloak_url: t.Optional(t.Union([t.String(), t.Null()])),
    external_linkedin_oidc_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_linkedin_oidc_client_id: t.Optional(t.Union([t.String(), t.Null()])),
    external_linkedin_oidc_email_optional: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_linkedin_oidc_secret: t.Optional(t.Union([t.String(), t.Null()])),
    external_slack_oidc_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_slack_oidc_client_id: t.Optional(t.Union([t.String(), t.Null()])),
    external_slack_oidc_email_optional: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_slack_oidc_secret: t.Optional(t.Union([t.String(), t.Null()])),
    external_notion_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_notion_client_id: t.Optional(t.Union([t.String(), t.Null()])),
    external_notion_email_optional: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_notion_secret: t.Optional(t.Union([t.String(), t.Null()])),
    external_slack_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_slack_client_id: t.Optional(t.Union([t.String(), t.Null()])),
    external_slack_email_optional: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_slack_secret: t.Optional(t.Union([t.String(), t.Null()])),
    external_spotify_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_spotify_client_id: t.Optional(t.Union([t.String(), t.Null()])),
    external_spotify_email_optional: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_spotify_secret: t.Optional(t.Union([t.String(), t.Null()])),
    external_twitch_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_twitch_client_id: t.Optional(t.Union([t.String(), t.Null()])),
    external_twitch_email_optional: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_twitch_secret: t.Optional(t.Union([t.String(), t.Null()])),
    external_twitter_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_twitter_client_id: t.Optional(t.Union([t.String(), t.Null()])),
    external_twitter_email_optional: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_twitter_secret: t.Optional(t.Union([t.String(), t.Null()])),
    external_x_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_x_client_id: t.Optional(t.Union([t.String(), t.Null()])),
    external_x_email_optional: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_x_secret: t.Optional(t.Union([t.String(), t.Null()])),
    external_workos_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_workos_client_id: t.Optional(t.Union([t.String(), t.Null()])),
    external_workos_secret: t.Optional(t.Union([t.String(), t.Null()])),
    external_workos_url: t.Optional(t.Union([t.String(), t.Null()])),
    external_web3_solana_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_web3_ethereum_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_zoom_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_zoom_client_id: t.Optional(t.Union([t.String(), t.Null()])),
    external_zoom_email_optional: t.Optional(t.Union([t.Boolean(), t.Null()])),
    external_zoom_secret: t.Optional(t.Union([t.String(), t.Null()])),
    db_max_pool_size: t.Optional(
      t.Union([t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }), t.Null()]),
    ),
    db_max_pool_size_unit: t.Optional(
      t.Union([t.Union([t.Literal('connections'), t.Literal('percent'), t.Null()]), t.Null()]),
    ),
    api_max_request_duration: t.Optional(
      t.Union([t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }), t.Null()]),
    ),
    mfa_totp_enroll_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    mfa_totp_verify_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    mfa_web_authn_enroll_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    mfa_web_authn_verify_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    passkey_enabled: t.Optional(t.Boolean()),
    webauthn_rp_display_name: t.Optional(t.Union([t.String(), t.Null()])),
    webauthn_rp_id: t.Optional(t.Union([t.String(), t.Null()])),
    webauthn_rp_origins: t.Optional(t.Union([t.String(), t.Null()])),
    mfa_phone_enroll_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    mfa_phone_verify_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    mfa_phone_max_frequency: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 32767 }), t.Null()]),
    ),
    mfa_phone_otp_length: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 32767 }), t.Null()]),
    ),
    mfa_phone_template: t.Optional(t.Union([t.String(), t.Null()])),
    nimbus_oauth_client_id: t.Optional(t.Union([t.String(), t.Null()])),
    nimbus_oauth_client_secret: t.Optional(t.Union([t.String(), t.Null()])),
    oauth_server_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    oauth_server_allow_dynamic_registration: t.Optional(t.Union([t.Boolean(), t.Null()])),
    oauth_server_authorization_path: t.Optional(t.Union([t.String(), t.Null()])),
    custom_oauth_enabled: t.Optional(t.Boolean()),
  },
  { example: { site_url: 'https://app.example.com', disable_signup: false, jwt_exp: 3600 } },
)

export const CreateThirdPartyAuthBodySchema = t.Object(
  {
    oidc_issuer_url: t.Optional(t.String()),
    jwks_url: t.Optional(t.String()),
    custom_jwks: t.Optional(t.Unknown()),
  },
  {
    example: {
      oidc_issuer_url: 'https://login.acme.com',
      jwks_url: 'https://login.acme.com/.well-known/jwks.json',
    },
  },
)

export const ThirdPartyAuthOutputSchema = t.Object({
  id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
  }),
  type: t.String(),
  oidc_issuer_url: t.Optional(t.Union([t.String(), t.Null()])),
  jwks_url: t.Optional(t.Union([t.String(), t.Null()])),
  custom_jwks: t.Optional(t.Unknown()),
  resolved_jwks: t.Optional(t.Unknown()),
  inserted_at: t.String(),
  updated_at: t.String(),
  resolved_at: t.Optional(t.Union([t.String(), t.Null()])),
})

export const GetProjectAvailableRestoreVersionsResponseOutputSchema = t.Object({
  available_versions: t.Array(
    t.Object({
      version: t.String(),
      release_channel: t.UnionEnum(['internal', 'alpha', 'beta', 'ga', 'withdrawn', 'preview'], {
        default: undefined,
      }),
      postgres_engine: t.UnionEnum(['13', '14', '15', '17', '17-oriole'], { default: undefined }),
    }),
  ),
})

export const ListProjectAddonsResponseOutputSchema = t.Object({
  selected_addons: t.Array(
    t.Object({
      type: t.UnionEnum(
        [
          'custom_domain',
          'compute_instance',
          'pitr',
          'ipv4',
          'auth_mfa_phone',
          'auth_mfa_web_authn',
          'log_drain',
          'etl_pipeline',
        ],
        { default: undefined },
      ),
      variant: t.Object({
        id: t.Union([
          t.UnionEnum(
            [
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
            ],
            { default: undefined },
          ),
          t.Literal('cd_default'),
          t.UnionEnum(['pitr_7', 'pitr_14', 'pitr_28'], { default: undefined }),
          t.Literal('ipv4_default'),
          t.Literal('auth_mfa_phone_default'),
          t.Literal('auth_mfa_web_authn_default'),
          t.Literal('log_drain_default'),
          t.Literal('etl_pipeline_default'),
        ]),
        name: t.String(),
        price: t.Object({
          description: t.String(),
          type: t.UnionEnum(['fixed', 'usage'], { default: undefined }),
          interval: t.UnionEnum(['monthly', 'hourly'], { default: undefined }),
          amount: t.Number(),
        }),
        meta: t.Optional(JsonValueOutputSchema),
      }),
    }),
  ),
  available_addons: t.Array(
    t.Object({
      type: t.UnionEnum(
        [
          'custom_domain',
          'compute_instance',
          'pitr',
          'ipv4',
          'auth_mfa_phone',
          'auth_mfa_web_authn',
          'log_drain',
          'etl_pipeline',
        ],
        { default: undefined },
      ),
      name: t.String(),
      variants: t.Array(
        t.Object({
          id: t.Union([
            t.UnionEnum(
              [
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
              ],
              { default: undefined },
            ),
            t.Literal('cd_default'),
            t.UnionEnum(['pitr_7', 'pitr_14', 'pitr_28'], { default: undefined }),
            t.Literal('ipv4_default'),
            t.Literal('auth_mfa_phone_default'),
            t.Literal('auth_mfa_web_authn_default'),
            t.Literal('log_drain_default'),
            t.Literal('etl_pipeline_default'),
          ]),
          name: t.String(),
          price: t.Object({
            description: t.String(),
            type: t.UnionEnum(['fixed', 'usage'], { default: undefined }),
            interval: t.UnionEnum(['monthly', 'hourly'], { default: undefined }),
            amount: t.Number(),
          }),
          meta: t.Optional(JsonValueOutputSchema),
        }),
      ),
    }),
  ),
})

export const ApplyProjectAddonBodySchema = t.Object(
  {
    addon_variant: t.Union([
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      t.Literal('cd_default'),
      t.UnionEnum(['pitr_7', 'pitr_14', 'pitr_28'], { default: undefined }),
      t.Literal('ipv4_default'),
    ]),
    addon_type: t.UnionEnum(
      [
        'custom_domain',
        'compute_instance',
        'pitr',
        'ipv4',
        'auth_mfa_phone',
        'auth_mfa_web_authn',
        'log_drain',
        'etl_pipeline',
      ],
      { default: undefined },
    ),
  },
  { example: { addon_variant: 'pitr_7', addon_type: 'pitr' } },
)

export const ProjectClaimTokenResponseOutputSchema = t.Object({
  token_alias: t.String(),
  expires_at: t.String(),
  created_at: t.String(),
  created_by: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
  }),
})

export const CreateProjectClaimTokenResponseOutputSchema = t.Object({
  token: t.String(),
  token_alias: t.String(),
  expires_at: t.String(),
  created_at: t.String(),
  created_by: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
  }),
})

export const V1ProjectAdvisorsResponseOutputSchema = t.Object({
  lints: t.Array(
    t.Object({
      name: t.UnionEnum(
        [
          'unindexed_foreign_keys',
          'auth_users_exposed',
          'auth_rls_initplan',
          'no_primary_key',
          'unused_index',
          'multiple_permissive_policies',
          'policy_exists_rls_disabled',
          'rls_enabled_no_policy',
          'duplicate_index',
          'security_definer_view',
          'function_search_path_mutable',
          'rls_disabled_in_public',
          'extension_in_public',
          'rls_references_user_metadata',
          'materialized_view_in_api',
          'foreign_table_in_api',
          'unsupported_reg_types',
          'auth_otp_long_expiry',
          'auth_otp_short_length',
          'ssl_not_enforced',
          'log_connections_not_enabled',
          'network_restrictions_not_set',
          'password_requirements_min_length',
          'pitr_not_enabled',
          'auth_leaked_password_protection',
          'auth_insufficient_mfa_options',
          'auth_password_policy_missing',
          'leaked_service_key',
          'no_backup_admin',
          'vulnerable_postgres_version',
          'db_not_reachable',
          'db_connection_failing',
          'db_connection_limit_reached',
          'instance_telemetry_lost',
          'instance_db_down',
          'instance_alert_firing',
          'log_data_api_error_rate_high',
          'log_auth_error_rate_high',
          'log_storage_error_rate_high',
          'log_edge_function_error_rate_high',
          'realtime_authorization_timeouts',
          'realtime_postgres_changes_spike',
          'realtime_concurrent_users_near_limit',
          'project_not_active',
          'advisor_check_unavailable',
        ],
        { default: undefined },
      ),
      title: t.String(),
      level: t.UnionEnum(['ERROR', 'WARN', 'INFO'], { default: undefined }),
      facing: t.Literal('EXTERNAL'),
      categories: t.Array(
        t.UnionEnum(['PERFORMANCE', 'SECURITY', 'HEALTH'], { default: undefined }),
      ),
      description: t.String(),
      detail: t.String(),
      remediation: t.String(),
      metadata: t.Optional(
        t.Object({
          schema: t.Optional(t.String()),
          name: t.Optional(t.String()),
          entity: t.Optional(t.String()),
          type: t.Optional(
            t.UnionEnum(
              [
                'table',
                'view',
                'materialized view',
                'foreign table',
                'auth',
                'function',
                'extension',
                'compliance',
                'health',
              ],
              { default: undefined },
            ),
          ),
          fkey_name: t.Optional(t.String()),
          fkey_columns: t.Optional(t.Array(t.Number())),
        }),
      ),
      cache_key: t.String(),
      observed_at: t.Optional(t.Date()),
    }),
  ),
})

export const AnalyticsResponseOutputSchema = t.Object({
  result: t.Optional(t.Array(t.Unknown())),
  error: t.Optional(
    t.Union([
      t.String(),
      t.Object({
        code: t.Number(),
        errors: t.Array(
          t.Object({
            domain: t.String(),
            location: t.String(),
            locationType: t.String(),
            message: t.String(),
            reason: t.String(),
          }),
        ),
        message: t.String(),
        status: t.String(),
      }),
    ]),
  ),
})

export const V1PostProjectLogsBodySchema = t.Object(
  {
    sql: t.Optional(
      t.String({
        example: 'select event_message from edge_logs limit 10',
        description:
          'Custom SQL query to execute on the logs. See [querying logs](https://supabase.com/docs/guides/monitoring-and-debugging/logs#querying-with-the-logs-explorer) for more details.',
      }),
    ),
    lql: t.Optional(
      t.String({
        example: 's:event_message',
        description:
          'Custom LQL query to execute on the logs. See [querying logs](https://supabase.com/docs/guides/monitoring-and-debugging/logs#querying-with-the-logs-explorer) for more details.',
      }),
    ),
    iso_timestamp_start: t.Optional(t.Date({ example: '2025-03-01T00:00:00Z' })),
    iso_timestamp_end: t.Optional(t.Date({ example: '2025-03-01T23:59:59Z' })),
  },
  {
    additionalProperties: false,
    example: {
      sql: 'select event_message from edge_logs limit 10',
      iso_timestamp_start: '2025-03-01T00:00:00Z',
      iso_timestamp_end: '2025-03-01T23:59:59Z',
    },
    description: 'Request body for searching project logs with POST body',
  },
)

export const V1GetUsageApiCountResponseOutputSchema = t.Object({
  result: t.Optional(
    t.Array(
      t.Object({
        timestamp: t.String({
          pattern:
            '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z)|(?:[01]\\d|2[0-3]):[0-5]\\d(?::[0-5]\\d(?:\\.\\d+)?)?)$',
        }),
        total_auth_requests: t.Number(),
        total_realtime_requests: t.Number(),
        total_rest_requests: t.Number(),
        total_storage_requests: t.Number(),
      }),
    ),
  ),
  error: t.Optional(
    t.Union([
      t.String(),
      t.Object({
        code: t.Number(),
        errors: t.Array(
          t.Object({
            domain: t.String(),
            location: t.String(),
            locationType: t.String(),
            message: t.String(),
            reason: t.String(),
          }),
        ),
        message: t.String(),
        status: t.String(),
      }),
    ]),
  ),
})

export const V1GetUsageApiRequestsCountResponseOutputSchema = t.Object({
  result: t.Optional(t.Array(t.Object({ count: t.Number() }))),
  error: t.Optional(
    t.Union([
      t.String(),
      t.Object({
        code: t.Number(),
        errors: t.Array(
          t.Object({
            domain: t.String(),
            location: t.String(),
            locationType: t.String(),
            message: t.String(),
            reason: t.String(),
          }),
        ),
        message: t.String(),
        status: t.String(),
      }),
    ]),
  ),
})

export const CreateRoleBodySchema = t.Object(
  { read_only: t.Boolean() },
  { example: { read_only: true } },
)

export const CreateRoleResponseOutputSchema = t.Object({
  role: t.String({ minLength: 1 }),
  password: t.String({ minLength: 1 }),
  ttl_seconds: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
})

export const DeleteRolesResponseOutputSchema = t.Object({ message: t.Literal('ok') })

export const V1ListMigrationsResponseOutputSchema = t.Array(
  t.Object({ version: t.String(), name: t.Optional(t.String()) }),
)

export const V1CreateMigrationBodySchema = t.Object(
  {
    query: t.String({ minLength: 1 }),
    name: t.Optional(t.String()),
    rollback: t.Optional(t.String()),
  },
  {
    example: {
      query: 'create table public.widgets(id bigint primary key);',
      name: 'create_widgets_table',
      rollback: 'drop table if exists public.widgets;',
    },
  },
)

export const V1UpsertMigrationBodySchema = t.Object(
  {
    query: t.String({ minLength: 1 }),
    name: t.Optional(t.String()),
    rollback: t.Optional(t.String()),
  },
  {
    example: {
      query: 'create table public.widgets(id bigint primary key);',
      name: 'create_widgets_table',
      rollback: 'drop table if exists public.widgets;',
    },
  },
)

export const V1GetMigrationResponseOutputSchema = t.Object({
  version: t.String(),
  name: t.Optional(t.String()),
  statements: t.Optional(t.Array(t.String())),
  rollback: t.Optional(t.Array(t.String())),
  created_by: t.Optional(t.String()),
  idempotency_key: t.Optional(t.String()),
})

export const V1PatchMigrationBodySchema = t.Object(
  { name: t.Optional(t.String()), rollback: t.Optional(t.String()) },
  { example: { name: 'create_widgets_table', rollback: 'drop table if exists public.widgets;' } },
)

export const V1RunQueryBodySchema = t.Object(
  {
    query: t.String({ minLength: 1 }),
    parameters: t.Optional(t.Array(t.Unknown())),
    read_only: t.Optional(t.Boolean()),
    disable_statement_timeout: t.Optional(
      t.Boolean({
        description:
          'Disable statement timeout for the query. Role-based or global timeout \n        still apply https://supabase.com/docs/guides/database/postgres/timeouts',
        default: true,
      }),
    ),
  },
  {
    example: {
      query: 'select * from pg_stat_activity limit 1;',
      read_only: true,
      disable_statement_timeout: false,
    },
  },
)

export const V1ReadOnlyQueryBodySchema = t.Object(
  {
    query: t.String({ minLength: 1 }),
    parameters: t.Optional(t.Array(t.Unknown())),
    disable_statement_timeout: t.Optional(
      t.Boolean({
        description:
          'Disable statement timeout for the query. Role-based or global timeout \n        still apply https://supabase.com/docs/guides/database/postgres/timeouts',
        default: true,
      }),
    ),
  },
  {
    example: { query: 'select * from pg_stat_activity limit 1;', disable_statement_timeout: false },
  },
)

export const GetProjectDbMetadataResponseOutputSchema = t.Object({
  databases: t.Array(
    t.Object({ name: t.String(), schemas: t.Array(t.Object({ name: t.String() })) }),
  ),
})

export const V1UpdatePasswordBodySchema = t.Object(
  { password: t.String({ minLength: 4 }) },
  { example: { password: 'correct-horse-battery-staple' } },
)

export const V1UpdatePasswordResponseOutputSchema = t.Object({ message: t.String() })

export const JitAccessResponseOutputSchema = t.Object({
  user_id: t.Optional(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
    }),
  ),
  user_roles: t.Array(
    t.Object({
      role: t.String(),
      expires_at: t.Optional(t.Number()),
      allowed_networks: t.Optional(
        t.Object({
          allowed_cidrs: t.Optional(
            t.Array(
              t.Object({
                cidr: t.String({
                  pattern:
                    '^(?=(?:^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/(?:[0-9]|[1-2][0-9]|3[0-2])$))[\\s\\S]*?(?:^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/([0-9]|[1-2][0-9]|3[0-2])$)',
                }),
              }),
            ),
          ),
          allowed_cidrs_v6: t.Optional(
            t.Array(
              t.Object({
                cidr: t.String({
                  pattern:
                    '^(?=(?:^(?:(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){1,7}:|(?:[0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){1,5}(?::[0-9a-fA-F]{1,4}){1,2}|(?:[0-9a-fA-F]{1,4}:){1,4}(?::[0-9a-fA-F]{1,4}){1,3}|(?:[0-9a-fA-F]{1,4}:){1,3}(?::[0-9a-fA-F]{1,4}){1,4}|(?:[0-9a-fA-F]{1,4}:){1,2}(?::[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:(?::[0-9a-fA-F]{1,4}){1,6}|:(?:(?::[0-9a-fA-F]{1,4}){1,7}|:))\\/(?:12[0-8]|1[01][0-9]|[1-9]?[0-9])$))[\\s\\S]*?(?:^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$)',
                }),
              }),
            ),
          ),
        }),
      ),
      branches_only: t.Optional(t.Boolean()),
    }),
  ),
})

export const AuthorizeJitAccessBodySchema = t.Object(
  {
    role: t.String({ minLength: 1 }),
    rhost: t.Union([
      t.String({
        format: 'ipv4',
        pattern:
          '^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$',
      }),
      t.String({
        format: 'ipv6',
        pattern:
          '^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$',
      }),
    ]),
  },
  { example: { role: 'postgres', rhost: '203.0.113.10' } },
)

export const JitAuthorizeAccessResponseOutputSchema = t.Object({
  user_id: t.Optional(
    t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
    }),
  ),
  act: t.Optional(t.String()),
  user_role: t.Object({
    role: t.String(),
    expires_at: t.Optional(t.Number()),
    allowed_networks: t.Optional(
      t.Object({
        allowed_cidrs: t.Optional(
          t.Array(
            t.Object({
              cidr: t.String({
                pattern:
                  '^(?=(?:^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/(?:[0-9]|[1-2][0-9]|3[0-2])$))[\\s\\S]*?(?:^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/([0-9]|[1-2][0-9]|3[0-2])$)',
              }),
            }),
          ),
        ),
        allowed_cidrs_v6: t.Optional(
          t.Array(
            t.Object({
              cidr: t.String({
                pattern:
                  '^(?=(?:^(?:(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){1,7}:|(?:[0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){1,5}(?::[0-9a-fA-F]{1,4}){1,2}|(?:[0-9a-fA-F]{1,4}:){1,4}(?::[0-9a-fA-F]{1,4}){1,3}|(?:[0-9a-fA-F]{1,4}:){1,3}(?::[0-9a-fA-F]{1,4}){1,4}|(?:[0-9a-fA-F]{1,4}:){1,2}(?::[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:(?::[0-9a-fA-F]{1,4}){1,6}|:(?:(?::[0-9a-fA-F]{1,4}){1,7}|:))\\/(?:12[0-8]|1[01][0-9]|[1-9]?[0-9])$))[\\s\\S]*?(?:^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$)',
              }),
            }),
          ),
        ),
      }),
    ),
    branches_only: t.Optional(t.Boolean()),
  }),
})

export const JitListAccessResponseOutputSchema = t.Object({
  items: t.Array(
    t.Union([
      t.Object({
        user_id: t.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
        }),
        primary_email: t.Union([t.String(), t.Null()]),
        invite_id: t.Null(),
        expires_at: t.Null(),
        user_roles: t.Array(
          t.Object({
            role: t.String(),
            expires_at: t.Optional(t.Number()),
            allowed_networks: t.Optional(
              t.Object({
                allowed_cidrs: t.Optional(
                  t.Array(
                    t.Object({
                      cidr: t.String({
                        pattern:
                          '^(?=(?:^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/(?:[0-9]|[1-2][0-9]|3[0-2])$))[\\s\\S]*?(?:^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/([0-9]|[1-2][0-9]|3[0-2])$)',
                      }),
                    }),
                  ),
                ),
                allowed_cidrs_v6: t.Optional(
                  t.Array(
                    t.Object({
                      cidr: t.String({
                        pattern:
                          '^(?=(?:^(?:(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){1,7}:|(?:[0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){1,5}(?::[0-9a-fA-F]{1,4}){1,2}|(?:[0-9a-fA-F]{1,4}:){1,4}(?::[0-9a-fA-F]{1,4}){1,3}|(?:[0-9a-fA-F]{1,4}:){1,3}(?::[0-9a-fA-F]{1,4}){1,4}|(?:[0-9a-fA-F]{1,4}:){1,2}(?::[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:(?::[0-9a-fA-F]{1,4}){1,6}|:(?:(?::[0-9a-fA-F]{1,4}){1,7}|:))\\/(?:12[0-8]|1[01][0-9]|[1-9]?[0-9])$))[\\s\\S]*?(?:^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$)',
                      }),
                    }),
                  ),
                ),
              }),
            ),
            branches_only: t.Optional(t.Boolean()),
          }),
        ),
      }),
      t.Object({
        user_id: t.Null(),
        primary_email: t.String(),
        invite_id: t.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
        }),
        expires_at: t.String(),
        user_roles: t.Array(
          t.Object({
            role: t.String(),
            expires_at: t.Optional(t.Number()),
            allowed_networks: t.Optional(
              t.Object({
                allowed_cidrs: t.Optional(
                  t.Array(
                    t.Object({
                      cidr: t.String({
                        pattern:
                          '^(?=(?:^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/(?:[0-9]|[1-2][0-9]|3[0-2])$))[\\s\\S]*?(?:^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/([0-9]|[1-2][0-9]|3[0-2])$)',
                      }),
                    }),
                  ),
                ),
                allowed_cidrs_v6: t.Optional(
                  t.Array(
                    t.Object({
                      cidr: t.String({
                        pattern:
                          '^(?=(?:^(?:(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){1,7}:|(?:[0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){1,5}(?::[0-9a-fA-F]{1,4}){1,2}|(?:[0-9a-fA-F]{1,4}:){1,4}(?::[0-9a-fA-F]{1,4}){1,3}|(?:[0-9a-fA-F]{1,4}:){1,3}(?::[0-9a-fA-F]{1,4}){1,4}|(?:[0-9a-fA-F]{1,4}:){1,2}(?::[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:(?::[0-9a-fA-F]{1,4}){1,6}|:(?:(?::[0-9a-fA-F]{1,4}){1,7}|:))\\/(?:12[0-8]|1[01][0-9]|[1-9]?[0-9])$))[\\s\\S]*?(?:^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$)',
                      }),
                    }),
                  ),
                ),
              }),
            ),
            branches_only: t.Optional(t.Boolean()),
          }),
        ),
      }),
    ]),
  ),
})

export const UpdateJitAccessBodySchema = t.Object(
  {
    user_id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      minLength: 1,
    }),
    roles: t.Array(
      t.Object({
        role: t.String({ minLength: 1 }),
        expires_at: t.Optional(t.Number()),
        allowed_networks: t.Optional(
          t.Object({
            allowed_cidrs: t.Optional(
              t.Array(
                t.Object({
                  cidr: t.String({
                    pattern:
                      '^(?=(?:^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/(?:[0-9]|[1-2][0-9]|3[0-2])$))[\\s\\S]*?(?:^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/([0-9]|[1-2][0-9]|3[0-2])$)',
                  }),
                }),
              ),
            ),
            allowed_cidrs_v6: t.Optional(
              t.Array(
                t.Object({
                  cidr: t.String({
                    pattern:
                      '^(?=(?:^(?:(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){1,7}:|(?:[0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){1,5}(?::[0-9a-fA-F]{1,4}){1,2}|(?:[0-9a-fA-F]{1,4}:){1,4}(?::[0-9a-fA-F]{1,4}){1,3}|(?:[0-9a-fA-F]{1,4}:){1,3}(?::[0-9a-fA-F]{1,4}){1,4}|(?:[0-9a-fA-F]{1,4}:){1,2}(?::[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:(?::[0-9a-fA-F]{1,4}){1,6}|:(?:(?::[0-9a-fA-F]{1,4}){1,7}|:))\\/(?:12[0-8]|1[01][0-9]|[1-9]?[0-9])$))[\\s\\S]*?(?:^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$)',
                  }),
                }),
              ),
            ),
          }),
        ),
        branches_only: t.Optional(t.Boolean()),
      }),
    ),
  },
  {
    example: {
      user_id: '55555555-5555-4555-8555-555555555555',
      roles: [
        {
          role: 'postgres',
          expires_at: 1740787200,
          allowed_networks: { allowed_cidrs: [{ cidr: '203.0.113.0/24' }] },
          branches_only: false,
        },
      ],
    },
  },
)

export const InviteExternalUserJitAccessBodySchema = t.Object(
  {
    email: t.String({
      format: 'email',
      pattern:
        "^(?:[A-Za-z0-9_'+\\-]+\\.)*[A-Za-z0-9_'+\\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$",
      minLength: 1,
    }),
    roles: t.Array(
      t.Object({
        role: t.String({ minLength: 1 }),
        expires_at: t.Optional(t.Number()),
        allowed_networks: t.Optional(
          t.Object({
            allowed_cidrs: t.Optional(
              t.Array(
                t.Object({
                  cidr: t.String({
                    pattern:
                      '^(?=(?:^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/(?:[0-9]|[1-2][0-9]|3[0-2])$))[\\s\\S]*?(?:^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/([0-9]|[1-2][0-9]|3[0-2])$)',
                  }),
                }),
              ),
            ),
            allowed_cidrs_v6: t.Optional(
              t.Array(
                t.Object({
                  cidr: t.String({
                    pattern:
                      '^(?=(?:^(?:(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){1,7}:|(?:[0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){1,5}(?::[0-9a-fA-F]{1,4}){1,2}|(?:[0-9a-fA-F]{1,4}:){1,4}(?::[0-9a-fA-F]{1,4}){1,3}|(?:[0-9a-fA-F]{1,4}:){1,3}(?::[0-9a-fA-F]{1,4}){1,4}|(?:[0-9a-fA-F]{1,4}:){1,2}(?::[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:(?::[0-9a-fA-F]{1,4}){1,6}|:(?:(?::[0-9a-fA-F]{1,4}){1,7}|:))\\/(?:12[0-8]|1[01][0-9]|[1-9]?[0-9])$))[\\s\\S]*?(?:^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$)',
                  }),
                }),
              ),
            ),
          }),
        ),
        branches_only: t.Optional(t.Boolean()),
      }),
    ),
  },
  {
    example: {
      email: 'external-user@somedomain.xyz',
      roles: [
        {
          role: 'postgres',
          expires_at: 1740787200,
          allowed_networks: { allowed_cidrs: [{ cidr: '203.0.113.0/24' }] },
          branches_only: false,
        },
      ],
    },
  },
)

export const InviteExternalUserJitResponseOutputSchema = t.Object({
  email: t.String({
    format: 'email',
    pattern:
      "^(?:[A-Za-z0-9_'+\\-]+\\.)*[A-Za-z0-9_'+\\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$",
  }),
  invite_id: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
  }),
  user_roles: t.Array(
    t.Object({
      role: t.String(),
      expires_at: t.Optional(t.Number()),
      allowed_networks: t.Optional(
        t.Object({
          allowed_cidrs: t.Optional(
            t.Array(
              t.Object({
                cidr: t.String({
                  pattern:
                    '^(?=(?:^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/(?:[0-9]|[1-2][0-9]|3[0-2])$))[\\s\\S]*?(?:^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/([0-9]|[1-2][0-9]|3[0-2])$)',
                }),
              }),
            ),
          ),
          allowed_cidrs_v6: t.Optional(
            t.Array(
              t.Object({
                cidr: t.String({
                  pattern:
                    '^(?=(?:^(?:(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){1,7}:|(?:[0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|(?:[0-9a-fA-F]{1,4}:){1,5}(?::[0-9a-fA-F]{1,4}){1,2}|(?:[0-9a-fA-F]{1,4}:){1,4}(?::[0-9a-fA-F]{1,4}){1,3}|(?:[0-9a-fA-F]{1,4}:){1,3}(?::[0-9a-fA-F]{1,4}){1,4}|(?:[0-9a-fA-F]{1,4}:){1,2}(?::[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:(?::[0-9a-fA-F]{1,4}){1,6}|:(?:(?::[0-9a-fA-F]{1,4}){1,7}|:))\\/(?:12[0-8]|1[01][0-9]|[1-9]?[0-9])$))[\\s\\S]*?(?:^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$)',
                }),
              }),
            ),
          ),
        }),
      ),
      branches_only: t.Optional(t.Boolean()),
    }),
  ),
})

export const AcceptInviteExternalUserJitAccessBodySchema = t.Object(
  {
    email: t.String({
      format: 'email',
      pattern:
        "^(?:[A-Za-z0-9_'+\\-]+\\.)*[A-Za-z0-9_'+\\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$",
      minLength: 1,
    }),
    token: t.String({ minLength: 1 }),
  },
  { example: { email: 'external-user@somedomain.xyz', token: '' } },
)

export const FunctionResponseOutputSchema = t.Object({
  id: t.String(),
  slug: t.String(),
  name: t.String(),
  status: t.UnionEnum(['ACTIVE', 'REMOVED', 'THROTTLED'], { default: undefined }),
  version: t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
  created_at: t.Integer({ format: 'int64', minimum: -9007199254740991, maximum: 9007199254740991 }),
  updated_at: t.Integer({ format: 'int64', minimum: -9007199254740991, maximum: 9007199254740991 }),
  verify_jwt: t.Optional(t.Boolean()),
  import_map: t.Optional(t.Boolean()),
  entrypoint_path: t.Optional(t.String()),
  import_map_path: t.Optional(t.String()),
  ezbr_sha256: t.Optional(t.String()),
})

export const V1CreateFunctionBodySchema = t.Object(
  {
    slug: t.String({ pattern: '^[A-Za-z][A-Za-z0-9_-]*$' }),
    name: t.String(),
    body: t.String(),
    verify_jwt: t.Optional(t.Boolean()),
  },
  {
    example: {
      slug: 'hello-world',
      name: 'Hello World',
      body: "Deno.serve(() => new Response('Hello, world!'))",
      verify_jwt: true,
    },
  },
)

export const BulkUpdateFunctionBodySchema = t.Array(
  t.Object({
    id: t.String(),
    slug: t.String({ pattern: '^[A-Za-z][A-Za-z0-9_-]*$' }),
    name: t.String(),
    status: t.UnionEnum(['ACTIVE', 'REMOVED', 'THROTTLED'], { default: undefined }),
    version: t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    created_at: t.Optional(
      t.Integer({ format: 'int64', minimum: -9007199254740991, maximum: 9007199254740991 }),
    ),
    verify_jwt: t.Optional(t.Boolean()),
    import_map: t.Optional(t.Boolean()),
    entrypoint_path: t.Optional(t.String()),
    import_map_path: t.Optional(t.String()),
    ezbr_sha256: t.Optional(t.String()),
  }),
  {
    example: [
      {
        id: '3c078cce-ad70-4148-9f37-4da362789053',
        slug: 'hello-world',
        name: 'Hello World',
        status: 'ACTIVE',
        version: 2,
        verify_jwt: true,
        entrypoint_path: 'index.ts',
      },
    ],
  },
)

export const BulkUpdateFunctionResponseOutputSchema = t.Object({
  functions: t.Array(
    t.Object({
      id: t.String(),
      slug: t.String(),
      name: t.String(),
      status: t.UnionEnum(['ACTIVE', 'REMOVED', 'THROTTLED'], { default: undefined }),
      version: t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      created_at: t.Integer({
        format: 'int64',
        minimum: -9007199254740991,
        maximum: 9007199254740991,
      }),
      updated_at: t.Integer({
        format: 'int64',
        minimum: -9007199254740991,
        maximum: 9007199254740991,
      }),
      verify_jwt: t.Optional(t.Boolean()),
      import_map: t.Optional(t.Boolean()),
      entrypoint_path: t.Optional(t.String()),
      import_map_path: t.Optional(t.String()),
      ezbr_sha256: t.Optional(t.String()),
    }),
  ),
})

export const FunctionDeployBodySchema = t.Object(
  {
    file: t.Array(t.File()),
    metadata: t.Object({
      entrypoint_path: t.String(),
      import_map_path: t.Optional(t.String()),
      static_patterns: t.Optional(t.Array(t.String())),
      verify_jwt: t.Optional(t.Boolean()),
      name: t.Optional(t.String()),
    }),
  },
  {
    example: {
      file: ['./supabase/functions/hello-world/index.ts'],
      metadata: { entrypoint_path: 'index.ts', verify_jwt: true, name: 'Hello World' },
    },
  },
)

export const DeployFunctionResponseOutputSchema = t.Object({
  id: t.String(),
  slug: t.String(),
  name: t.String(),
  status: t.UnionEnum(['ACTIVE', 'REMOVED', 'THROTTLED'], { default: undefined }),
  version: t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
  created_at: t.Optional(
    t.Integer({ format: 'int64', minimum: -9007199254740991, maximum: 9007199254740991 }),
  ),
  updated_at: t.Optional(
    t.Integer({ format: 'int64', minimum: -9007199254740991, maximum: 9007199254740991 }),
  ),
  verify_jwt: t.Optional(t.Boolean()),
  import_map: t.Optional(t.Boolean()),
  entrypoint_path: t.Optional(t.String()),
  import_map_path: t.Optional(t.String()),
  ezbr_sha256: t.Optional(t.String()),
})

export const FunctionSlugResponseOutputSchema = t.Object({
  id: t.String(),
  slug: t.String(),
  name: t.String(),
  status: t.UnionEnum(['ACTIVE', 'REMOVED', 'THROTTLED'], { default: undefined }),
  version: t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
  created_at: t.Integer({ format: 'int64', minimum: -9007199254740991, maximum: 9007199254740991 }),
  updated_at: t.Integer({ format: 'int64', minimum: -9007199254740991, maximum: 9007199254740991 }),
  verify_jwt: t.Optional(t.Boolean()),
  import_map: t.Optional(t.Boolean()),
  entrypoint_path: t.Optional(t.String()),
  import_map_path: t.Optional(t.String()),
  ezbr_sha256: t.Optional(t.String()),
})

export const StreamableFileSchema = t.Object({})

export const V1UpdateFunctionBodyJsonSchema = t.Object(
  {
    name: t.Optional(t.String()),
    body: t.Optional(t.String()),
    verify_jwt: t.Optional(t.Boolean()),
  },
  {
    example: {
      name: 'Hello World',
      body: "Deno.serve(() => new Response('Hello again!'))",
      verify_jwt: true,
    },
  },
)

export const V1UpdateFunctionBodyEszipSchema = t.File({
  examples: ['Binary Brotli-compressed ESZIP file'],
  description:
    "Raw Brotli-compressed ESZIP binary file.\n\n**Validation requirements** - The file must start with the four magic bytes `EZBR` (hex: `45 5A 42 52`).\n- The `ezbr_sha256` query parameter must contain the SHA-256 hash of the uploaded ESZIP payload.\n\n**Example**\n```javascript\nimport { readFile } from 'node:fs/promises';\nimport { brotliCompress } from 'node:zlib';\nimport { promisify } from 'node:util';\nimport { createHash } from 'node:crypto';\n\nconst compress = promisify(brotliCompress);\nconst marker = Buffer.from('EZBR', 'ascii');\n\nconst file = await readFile('./function.eszip');\nconst compressed = await compress(file);\n\nconst payload = Buffer.concat([marker, compressed]);\n\nconst ezbr_sha256 = createHash('sha256')\n  .update(payload)\n  .digest('hex');\n\nconsole.log(ezbr_sha256);\n```\n\n",
})

export const V1StorageBucketResponseOutputSchema = t.Object({
  id: t.String(),
  name: t.String(),
  owner: t.String(),
  created_at: t.String(),
  updated_at: t.String(),
  public: t.Boolean(),
})

export const DiskResponseOutputSchema = t.Object({
  attributes: t.Union([
    t.Object({
      iops: t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }),
      size_gb: t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }),
      throughput_mibps: t.Optional(t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 })),
      type: t.Literal('gp3'),
    }),
    t.Object({
      iops: t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }),
      size_gb: t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }),
      type: t.Literal('io2'),
    }),
  ]),
  last_modified_at: t.Optional(t.String()),
})

export const DiskRequestBodySchema = t.Object(
  {
    attributes: t.Union([
      t.Object({
        iops: t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }),
        size_gb: t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }),
        throughput_mibps: t.Optional(t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 })),
        type: t.Literal('gp3'),
      }),
      t.Object({
        iops: t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }),
        size_gb: t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }),
        type: t.Literal('io2'),
      }),
    ]),
  },
  { example: { attributes: { type: 'gp3', size_gb: 100, iops: 3000, throughput_mibps: 125 } } },
)

export const DiskUtilMetricsResponseOutputSchema = t.Object({
  timestamp: t.String(),
  metrics: t.Object({
    fs_size_bytes: t.Number(),
    fs_avail_bytes: t.Number(),
    fs_used_bytes: t.Number(),
  }),
})

export const DiskAutoscaleConfigOutputSchema = t.Object({
  growth_percent: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      exclusiveMinimum: 0,
      description: 'Growth percentage for disk autoscaling',
    }),
    t.Null(),
  ]),
  min_increment_gb: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      exclusiveMinimum: 0,
      description: 'Minimum increment size for disk autoscaling in GB',
    }),
    t.Null(),
  ]),
  max_size_gb: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      exclusiveMinimum: 0,
      description: 'Maximum limit the disk size will grow to in GB',
    }),
    t.Null(),
  ]),
})

export const StorageConfigResponseOutputSchema = t.Object({
  fileSizeLimit: t.Integer({
    format: 'int64',
    minimum: -9007199254740991,
    maximum: 9007199254740991,
  }),
  features: t.Object({
    imageTransformation: t.Object({ enabled: t.Boolean() }),
    s3Protocol: t.Object({ enabled: t.Boolean() }),
    purgeCache: t.Object({ enabled: t.Boolean() }),
    icebergCatalog: t.Object({
      enabled: t.Boolean(),
      maxNamespaces: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
      maxTables: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
      maxCatalogs: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    }),
    vectorBuckets: t.Object({
      enabled: t.Boolean(),
      maxBuckets: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
      maxIndexes: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    }),
  }),
  capabilities: t.Object({
    list_v2: t.Boolean(),
    iceberg_catalog: t.Boolean(),
    object_versioning: t.Boolean(),
  }),
  external: t.Object({ upstreamTarget: t.UnionEnum(['main', 'canary'], { default: undefined }) }),
  migrationVersion: t.Union([t.String(), t.Null()]),
})

export const UpdateStorageConfigBodySchema = t.Object(
  {
    fileSizeLimit: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 536870912000 })),
    features: t.Optional(
      t.Object({
        imageTransformation: t.Optional(t.Object({ enabled: t.Boolean() })),
        s3Protocol: t.Optional(t.Object({ enabled: t.Boolean() })),
        purgeCache: t.Optional(t.Object({ enabled: t.Boolean() })),
        icebergCatalog: t.Optional(
          t.Object({
            enabled: t.Boolean(),
            maxNamespaces: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
            maxTables: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
            maxCatalogs: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          }),
        ),
        vectorBuckets: t.Optional(
          t.Object({
            enabled: t.Boolean(),
            maxBuckets: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
            maxIndexes: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
          }),
        ),
      }),
    ),
    external: t.Optional(
      t.Object({ upstreamTarget: t.UnionEnum(['main', 'canary'], { default: undefined }) }),
    ),
  },
  {
    additionalProperties: false,
    example: { fileSizeLimit: 10485760, features: { imageTransformation: { enabled: true } } },
  },
)

export const V1PgbouncerConfigResponseOutputSchema = t.Object({
  default_pool_size: t.Optional(
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
  ),
  ignore_startup_parameters: t.Optional(t.String()),
  max_client_conn: t.Optional(t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 })),
  pool_mode: t.Optional(
    t.UnionEnum(['transaction', 'session', 'statement'], { default: undefined }),
  ),
  connection_string: t.Optional(t.String()),
  server_idle_timeout: t.Optional(
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
  ),
  server_lifetime: t.Optional(t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 })),
  query_wait_timeout: t.Optional(
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
  ),
  reserve_pool_size: t.Optional(
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
  ),
})

export const SupavisorConfigResponseOutputSchema = t.Object({
  identifier: t.String(),
  database_type: t.UnionEnum(['PRIMARY', 'READ_REPLICA'], { default: undefined }),
  is_using_scram_auth: t.Boolean(),
  db_user: t.String(),
  db_host: t.String(),
  db_port: t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
  db_name: t.String(),
  connection_string: t.String(),
  connectionString: t.String({ description: 'Use connection_string instead' }),
  default_pool_size: t.Union([
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    t.Null(),
  ]),
  max_client_conn: t.Union([
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    t.Null(),
  ]),
  pool_mode: t.UnionEnum(['transaction', 'session'], { default: undefined }),
})

export const UpdateSupavisorConfigBodySchema = t.Object(
  {
    default_pool_size: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 3000 }), t.Null()])),
    pool_mode: t.Optional(
      t.UnionEnum(['transaction', 'session'], {
        description: 'Dedicated pooler mode for the project',
        default: undefined,
      }),
    ),
  },
  { example: { default_pool_size: 25, pool_mode: 'transaction' } },
)

export const UpdateSupavisorConfigResponseOutputSchema = t.Object({
  default_pool_size: t.Union([
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    t.Null(),
  ]),
  pool_mode: t.String(),
})

export const PostgresConfigResponseOutputSchema = t.Object({
  effective_cache_size: t.Optional(t.String()),
  logical_decoding_work_mem: t.Optional(t.String()),
  'pg_stat_statements.max': t.Optional(t.Integer({ minimum: 100, maximum: 45000 })),
  'pg_net.batch_size': t.Optional(t.Integer({ minimum: 0, maximum: 32767 })),
  autovacuum_max_workers: t.Optional(t.Integer({ minimum: 1, maximum: 262143 })),
  autovacuum_work_mem: t.Optional(t.String()),
  'cron.log_statement': t.Optional(t.Boolean()),
  log_autovacuum_min_duration: t.Optional(
    t.String({
      pattern: '^(-?[0-9]+(?:\\.[0-9]+)?)(us|ms|s|min|h|d)?$',
      description: 'Default unit: ms',
    }),
  ),
  log_checkpoints: t.Optional(t.Boolean()),
  log_connections: t.Optional(t.Boolean()),
  log_disconnections: t.Optional(t.Boolean()),
  log_duration: t.Optional(t.Boolean()),
  log_lock_waits: t.Optional(t.Boolean()),
  log_recovery_conflict_waits: t.Optional(t.Boolean()),
  log_replication_commands: t.Optional(t.Boolean()),
  log_startup_progress_interval: t.Optional(
    t.String({
      pattern: '^(-?[0-9]+(?:\\.[0-9]+)?)(us|ms|s|min|h|d)?$',
      description: 'Default unit: ms',
    }),
  ),
  log_temp_files: t.Optional(t.String()),
  maintenance_work_mem: t.Optional(t.String()),
  track_activity_query_size: t.Optional(t.String()),
  max_connections: t.Optional(t.Integer({ minimum: 1, maximum: 262143 })),
  max_locks_per_transaction: t.Optional(t.Integer({ minimum: 10, maximum: 2147483640 })),
  max_logical_replication_workers: t.Optional(t.Integer({ minimum: 0, maximum: 262143 })),
  max_parallel_maintenance_workers: t.Optional(t.Integer({ minimum: 0, maximum: 1024 })),
  max_parallel_workers: t.Optional(t.Integer({ minimum: 0, maximum: 1024 })),
  max_parallel_workers_per_gather: t.Optional(t.Integer({ minimum: 0, maximum: 1024 })),
  max_replication_slots: t.Optional(
    t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
  ),
  max_slot_wal_keep_size: t.Optional(t.String()),
  max_standby_archive_delay: t.Optional(t.String()),
  max_standby_streaming_delay: t.Optional(t.String()),
  max_sync_workers_per_subscription: t.Optional(t.Integer({ minimum: 0, maximum: 262143 })),
  max_wal_size: t.Optional(t.String()),
  max_wal_senders: t.Optional(t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 })),
  max_worker_processes: t.Optional(t.Integer({ minimum: 0, maximum: 262143 })),
  session_replication_role: t.Optional(
    t.UnionEnum(['origin', 'replica', 'local'], { default: undefined }),
  ),
  shared_buffers: t.Optional(t.String()),
  statement_timeout: t.Optional(
    t.String({
      pattern: '^(-?[0-9]+(?:\\.[0-9]+)?)(us|ms|s|min|h|d)?$',
      description: 'Default unit: ms',
    }),
  ),
  track_commit_timestamp: t.Optional(t.Boolean()),
  wal_keep_size: t.Optional(t.String()),
  wal_sender_timeout: t.Optional(
    t.String({
      pattern: '^(-?[0-9]+(?:\\.[0-9]+)?)(us|ms|s|min|h|d)?$',
      description: 'Default unit: ms',
    }),
  ),
  work_mem: t.Optional(t.String()),
  checkpoint_timeout: t.Optional(
    t.String({
      pattern: '^(-?[0-9]+(?:\\.[0-9]+)?)(us|ms|s|min|h|d)?$',
      description: 'Default unit: s',
    }),
  ),
  hot_standby_feedback: t.Optional(t.Boolean()),
})

export const UpdatePostgresConfigBodySchema = t.Object(
  {
    effective_cache_size: t.Optional(t.String()),
    logical_decoding_work_mem: t.Optional(t.String()),
    'pg_stat_statements.max': t.Optional(t.Integer({ minimum: 100, maximum: 45000 })),
    'pg_net.batch_size': t.Optional(t.Integer({ minimum: 0, maximum: 32767 })),
    autovacuum_max_workers: t.Optional(t.Integer({ minimum: 1, maximum: 262143 })),
    autovacuum_work_mem: t.Optional(t.String()),
    'cron.log_statement': t.Optional(t.Boolean()),
    log_autovacuum_min_duration: t.Optional(
      t.String({
        pattern: '^(-?[0-9]+(?:\\.[0-9]+)?)(us|ms|s|min|h|d)?$',
        description: 'Default unit: ms',
      }),
    ),
    log_checkpoints: t.Optional(t.Boolean()),
    log_connections: t.Optional(t.Boolean()),
    log_disconnections: t.Optional(t.Boolean()),
    log_duration: t.Optional(t.Boolean()),
    log_lock_waits: t.Optional(t.Boolean()),
    log_recovery_conflict_waits: t.Optional(t.Boolean()),
    log_replication_commands: t.Optional(t.Boolean()),
    log_startup_progress_interval: t.Optional(
      t.String({
        pattern: '^(-?[0-9]+(?:\\.[0-9]+)?)(us|ms|s|min|h|d)?$',
        description: 'Default unit: ms',
      }),
    ),
    log_temp_files: t.Optional(t.String()),
    maintenance_work_mem: t.Optional(t.String()),
    track_activity_query_size: t.Optional(t.String()),
    max_connections: t.Optional(t.Integer({ minimum: 1, maximum: 262143 })),
    max_locks_per_transaction: t.Optional(t.Integer({ minimum: 10, maximum: 2147483640 })),
    max_logical_replication_workers: t.Optional(t.Integer({ minimum: 0, maximum: 262143 })),
    max_parallel_maintenance_workers: t.Optional(t.Integer({ minimum: 0, maximum: 1024 })),
    max_parallel_workers: t.Optional(t.Integer({ minimum: 0, maximum: 1024 })),
    max_parallel_workers_per_gather: t.Optional(t.Integer({ minimum: 0, maximum: 1024 })),
    max_replication_slots: t.Optional(
      t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    ),
    max_slot_wal_keep_size: t.Optional(t.String()),
    max_standby_archive_delay: t.Optional(t.String()),
    max_standby_streaming_delay: t.Optional(t.String()),
    max_sync_workers_per_subscription: t.Optional(t.Integer({ minimum: 0, maximum: 262143 })),
    max_wal_size: t.Optional(t.String()),
    max_wal_senders: t.Optional(
      t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    ),
    max_worker_processes: t.Optional(t.Integer({ minimum: 0, maximum: 262143 })),
    session_replication_role: t.Optional(
      t.UnionEnum(['origin', 'replica', 'local'], { default: undefined }),
    ),
    shared_buffers: t.Optional(t.String()),
    statement_timeout: t.Optional(
      t.String({
        pattern: '^(-?[0-9]+(?:\\.[0-9]+)?)(us|ms|s|min|h|d)?$',
        description: 'Default unit: ms',
      }),
    ),
    track_commit_timestamp: t.Optional(t.Boolean()),
    wal_keep_size: t.Optional(t.String()),
    wal_sender_timeout: t.Optional(
      t.String({
        pattern: '^(-?[0-9]+(?:\\.[0-9]+)?)(us|ms|s|min|h|d)?$',
        description: 'Default unit: ms',
      }),
    ),
    work_mem: t.Optional(t.String()),
    checkpoint_timeout: t.Optional(
      t.String({
        pattern: '^(-?[0-9]+(?:\\.[0-9]+)?)(us|ms|s|min|h|d)?$',
        description: 'Default unit: s',
      }),
    ),
    hot_standby_feedback: t.Optional(t.Boolean()),
    restart_database: t.Optional(t.Boolean()),
  },
  {
    additionalProperties: false,
    example: {
      max_connections: 120,
      shared_buffers: '256MB',
      work_mem: '4MB',
      statement_timeout: '60000ms',
    },
  },
)

export const RealtimeConfigResponseOutputSchema = t.Object({
  private_only: t.Union([
    t.Boolean({ description: 'Whether to only allow private channels' }),
    t.Null(),
  ]),
  connection_pool: t.Union([
    t.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Sets connection pool size for Realtime Authorization',
    }),
    t.Null(),
  ]),
  postgres_changes_pool: t.Union([
    t.Integer({
      minimum: 1,
      maximum: 100,
      description: 'Sets connection pool size used to create Postgres Changes subscriptions',
    }),
    t.Null(),
  ]),
  max_concurrent_users: t.Union([
    t.Integer({
      minimum: 1,
      maximum: 300000,
      description: 'Sets maximum number of concurrent users rate limit',
    }),
    t.Null(),
  ]),
  max_events_per_second: t.Union([
    t.Integer({
      minimum: 1,
      maximum: 50000,
      description: 'Sets maximum number of events per second rate per channel limit',
    }),
    t.Null(),
  ]),
  max_bytes_per_second: t.Union([
    t.Integer({
      minimum: 1,
      maximum: 10000000,
      description: 'Sets maximum number of bytes per second rate per channel limit',
    }),
    t.Null(),
  ]),
  max_channels_per_client: t.Union([
    t.Integer({
      minimum: 1,
      maximum: 10000,
      description: 'Sets maximum number of channels per client rate limit',
    }),
    t.Null(),
  ]),
  max_joins_per_second: t.Union([
    t.Integer({
      minimum: 1,
      maximum: 5000,
      description: 'Sets maximum number of joins per second rate limit',
    }),
    t.Null(),
  ]),
  max_presence_events_per_second: t.Union([
    t.Integer({
      minimum: 1,
      maximum: 5000,
      description: 'Sets maximum number of presence events per second rate limit',
    }),
    t.Null(),
  ]),
  max_payload_size_in_kb: t.Union([
    t.Integer({
      minimum: 1,
      maximum: 10000,
      description: 'Sets maximum number of payload size in KB rate limit',
    }),
    t.Null(),
  ]),
  suspend: t.Union([
    t.Boolean({
      description:
        'Disables the Realtime service for this project when true. Set to false to re-enable it.',
    }),
    t.Null(),
  ]),
  presence_enabled: t.Boolean({ description: 'Whether to enable presence' }),
  admin_suspended_at: t.Union([
    t.Date({ description: 'If set, the Realtime service has been suspended by an admin.' }),
    t.Null(),
  ]),
})

export const UpdateRealtimeConfigBodySchema = t.Object(
  {
    private_only: t.Optional(t.Boolean({ description: 'Whether to only allow private channels' })),
    connection_pool: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Sets connection pool size for Realtime Authorization',
      }),
    ),
    postgres_changes_pool: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Sets connection pool size used to create Postgres Changes subscriptions',
      }),
    ),
    max_concurrent_users: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 300000,
        description: 'Sets maximum number of concurrent users rate limit',
      }),
    ),
    max_events_per_second: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 50000,
        description: 'Sets maximum number of events per second rate per channel limit',
      }),
    ),
    max_bytes_per_second: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 10000000,
        description: 'Sets maximum number of bytes per second rate per channel limit',
      }),
    ),
    max_channels_per_client: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 10000,
        description: 'Sets maximum number of channels per client rate limit',
      }),
    ),
    max_joins_per_second: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 5000,
        description: 'Sets maximum number of joins per second rate limit',
      }),
    ),
    max_presence_events_per_second: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 5000,
        description: 'Sets maximum number of presence events per second rate limit',
      }),
    ),
    max_payload_size_in_kb: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 10000,
        description: 'Sets maximum number of payload size in KB rate limit',
      }),
    ),
    suspend: t.Optional(
      t.Boolean({
        description:
          'Disables the Realtime service for this project when true. Set to false to re-enable it.',
      }),
    ),
    presence_enabled: t.Optional(t.Boolean({ description: 'Whether to enable presence' })),
  },
  {
    additionalProperties: false,
    example: { private_only: false, max_concurrent_users: 1000, max_channels_per_client: 100 },
  },
)

export const CreateProviderBodySchema = t.Object(
  {
    type: t.Literal('saml', { description: 'What type of provider will be created' }),
    metadata_xml: t.Optional(t.String()),
    metadata_url: t.Optional(t.String()),
    domains: t.Optional(t.Array(t.String())),
    attribute_mapping: t.Optional(
      t.Object({
        keys: t.Record(
          t.String(),
          t.Object({
            name: t.Optional(t.String()),
            names: t.Optional(t.Array(t.String())),
            array: t.Optional(t.Boolean()),
            default: t.Optional(t.Union([t.Object({}), t.Number(), t.String(), t.Boolean()])),
          }),
        ),
      }),
    ),
    name_id_format: t.Optional(
      t.UnionEnum(
        [
          'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
          'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
          'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
          'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
        ],
        { default: undefined },
      ),
    ),
    dedicated_scope: t.Optional(
      t.Boolean({
        description:
          "When `true`, the provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in the project. The same signing key is still used. This cannot be changed once the provider is created.",
      }),
    ),
  },
  {
    example: {
      type: 'saml',
      metadata_url: 'https://sso.acme.com/metadata.xml',
      domains: ['acme.com'],
      attribute_mapping: {
        keys: {
          email: { name: 'email' },
          first_name: { name: 'first_name' },
          last_name: { name: 'last_name' },
        },
      },
    },
  },
)

export const CreateProviderResponseOutputSchema = t.Object({
  id: t.String(),
  domains: t.Optional(
    t.Array(
      t.Object({
        domain: t.Optional(t.String()),
        created_at: t.Optional(t.String()),
        updated_at: t.Optional(t.String()),
      }),
    ),
  ),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
  saml: t.Optional(
    t.Object({
      entity_id: t.String(),
      metadata_url: t.Optional(t.String()),
      metadata_xml: t.Optional(t.String()),
      attribute_mapping: t.Optional(
        t.Object({
          keys: t.Record(
            t.String(),
            t.Object({
              name: t.Optional(t.String()),
              names: t.Optional(t.Array(t.String())),
              array: t.Optional(t.Boolean()),
              default: t.Optional(t.Union([t.Object({}), t.Number(), t.String(), t.Boolean()])),
            }),
          ),
        }),
      ),
      name_id_format: t.Optional(
        t.UnionEnum(
          [
            'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
            'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
            'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
            'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
          ],
          { default: undefined },
        ),
      ),
      dedicated_scope: t.Optional(t.Union([t.Boolean(), t.Null()])),
    }),
  ),
})

export const ListProvidersResponseOutputSchema = t.Object({
  items: t.Array(
    t.Object({
      id: t.String(),
      domains: t.Optional(
        t.Array(
          t.Object({
            domain: t.Optional(t.String()),
            created_at: t.Optional(t.String()),
            updated_at: t.Optional(t.String()),
          }),
        ),
      ),
      created_at: t.Optional(t.String()),
      updated_at: t.Optional(t.String()),
      saml: t.Optional(
        t.Object({
          entity_id: t.String(),
          metadata_url: t.Optional(t.String()),
          metadata_xml: t.Optional(t.String()),
          attribute_mapping: t.Optional(
            t.Object({
              keys: t.Record(
                t.String(),
                t.Object({
                  name: t.Optional(t.String()),
                  names: t.Optional(t.Array(t.String())),
                  array: t.Optional(t.Boolean()),
                  default: t.Optional(t.Union([t.Object({}), t.Number(), t.String(), t.Boolean()])),
                }),
              ),
            }),
          ),
          name_id_format: t.Optional(
            t.UnionEnum(
              [
                'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
                'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
                'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
                'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
              ],
              { default: undefined },
            ),
          ),
          dedicated_scope: t.Optional(t.Union([t.Boolean(), t.Null()])),
        }),
      ),
    }),
  ),
})

export const GetProviderResponseOutputSchema = t.Object({
  id: t.String(),
  domains: t.Optional(
    t.Array(
      t.Object({
        domain: t.Optional(t.String()),
        created_at: t.Optional(t.String()),
        updated_at: t.Optional(t.String()),
      }),
    ),
  ),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
  saml: t.Optional(
    t.Object({
      entity_id: t.String(),
      metadata_url: t.Optional(t.String()),
      metadata_xml: t.Optional(t.String()),
      attribute_mapping: t.Optional(
        t.Object({
          keys: t.Record(
            t.String(),
            t.Object({
              name: t.Optional(t.String()),
              names: t.Optional(t.Array(t.String())),
              array: t.Optional(t.Boolean()),
              default: t.Optional(t.Union([t.Object({}), t.Number(), t.String(), t.Boolean()])),
            }),
          ),
        }),
      ),
      name_id_format: t.Optional(
        t.UnionEnum(
          [
            'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
            'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
            'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
            'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
          ],
          { default: undefined },
        ),
      ),
      dedicated_scope: t.Optional(t.Union([t.Boolean(), t.Null()])),
    }),
  ),
})

export const UpdateProviderBodySchema = t.Object(
  {
    metadata_xml: t.Optional(t.String()),
    metadata_url: t.Optional(t.String()),
    domains: t.Optional(t.Array(t.String())),
    attribute_mapping: t.Optional(
      t.Object({
        keys: t.Record(
          t.String(),
          t.Object({
            name: t.Optional(t.String()),
            names: t.Optional(t.Array(t.String())),
            array: t.Optional(t.Boolean()),
            default: t.Optional(t.Union([t.Object({}), t.Number(), t.String(), t.Boolean()])),
          }),
        ),
      }),
    ),
    name_id_format: t.Optional(
      t.UnionEnum(
        [
          'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
          'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
          'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
          'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
        ],
        { default: undefined },
      ),
    ),
  },
  {
    example: {
      metadata_url: 'https://sso.acme.com/metadata.xml',
      domains: ['acme.com', 'contractors.acme.com'],
    },
  },
)

export const UpdateProviderResponseOutputSchema = t.Object({
  id: t.String(),
  domains: t.Optional(
    t.Array(
      t.Object({
        domain: t.Optional(t.String()),
        created_at: t.Optional(t.String()),
        updated_at: t.Optional(t.String()),
      }),
    ),
  ),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
  saml: t.Optional(
    t.Object({
      entity_id: t.String(),
      metadata_url: t.Optional(t.String()),
      metadata_xml: t.Optional(t.String()),
      attribute_mapping: t.Optional(
        t.Object({
          keys: t.Record(
            t.String(),
            t.Object({
              name: t.Optional(t.String()),
              names: t.Optional(t.Array(t.String())),
              array: t.Optional(t.Boolean()),
              default: t.Optional(t.Union([t.Object({}), t.Number(), t.String(), t.Boolean()])),
            }),
          ),
        }),
      ),
      name_id_format: t.Optional(
        t.UnionEnum(
          [
            'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
            'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
            'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
            'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
          ],
          { default: undefined },
        ),
      ),
    }),
  ),
})

export const DeleteProviderResponseOutputSchema = t.Object({
  id: t.String(),
  domains: t.Optional(
    t.Array(
      t.Object({
        domain: t.Optional(t.String()),
        created_at: t.Optional(t.String()),
        updated_at: t.Optional(t.String()),
      }),
    ),
  ),
  created_at: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
  saml: t.Optional(
    t.Object({
      entity_id: t.String(),
      metadata_url: t.Optional(t.String()),
      metadata_xml: t.Optional(t.String()),
      attribute_mapping: t.Optional(
        t.Object({
          keys: t.Record(
            t.String(),
            t.Object({
              name: t.Optional(t.String()),
              names: t.Optional(t.Array(t.String())),
              array: t.Optional(t.Boolean()),
              default: t.Optional(t.Union([t.Object({}), t.Number(), t.String(), t.Boolean()])),
            }),
          ),
        }),
      ),
      name_id_format: t.Optional(
        t.UnionEnum(
          [
            'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
            'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
            'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
            'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
          ],
          { default: undefined },
        ),
      ),
      dedicated_scope: t.Optional(t.Union([t.Boolean(), t.Null()])),
    }),
  ),
})

export const V1BackupsResponseOutputSchema = t.Object({
  region: t.String(),
  walg_enabled: t.Boolean(),
  pitr_enabled: t.Boolean(),
  backups: t.Array(
    t.Object({
      id: t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      is_physical_backup: t.Boolean(),
      status: t.UnionEnum(['COMPLETED', 'FAILED', 'PENDING', 'REMOVED', 'ARCHIVED', 'CANCELLED'], {
        default: undefined,
      }),
      inserted_at: t.String(),
    }),
  ),
  physical_backup_data: t.Object({
    earliest_physical_backup_date_unix: t.Optional(
      t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    ),
    latest_physical_backup_date_unix: t.Optional(
      t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    ),
  }),
})

export const V1RestorePitrBodySchema = t.Object(
  {
    recovery_time_target_unix: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
    }),
  },
  { example: { recovery_time_target_unix: 1740787200 } },
)

export const V1RestorePointPostBodySchema = t.Object(
  { name: t.String({ maxLength: 20 }) },
  { example: { name: 'before-upgrade' } },
)

export const V1RestorePointResponseSchema = t.Object({
  name: t.String(),
  status: t.UnionEnum(['AVAILABLE', 'PENDING', 'REMOVED', 'FAILED'], { default: undefined }),
  completed_on: t.Union([t.Date(), t.Null()]),
})

export const V1RestoreBackupBodySchema = t.Object(
  { id: t.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }) },
  { example: { id: 12345 } },
)

export const V1BackupScheduleResponseOutputSchema = t.Object({
  schedule_for: t.String({
    pattern: '^(?:[01]\\d|2[0-3]):[0-5]\\d(?::[0-5]\\d(?:\\.\\d+)?)?$',
    example: '04:00:00',
    description: 'Time of day to schedule daily backups, in UTC. Format: HH:MM:SS.',
  }),
  updated_at: t.Date({
    example: '2026-05-04T14:40:44+00:00',
    description: 'Timestamp of when the backup schedule was last updated.',
  }),
})

export const V1UpdateBackupScheduleBodySchema = t.Object(
  {
    schedule_for: t.String({
      pattern: '^(?:[01]\\d|2[0-3]):[0-5]\\d(?::[0-5]\\d(?:\\.\\d+)?)?$',
      example: '04:00:00',
      description: 'Time of day to schedule daily backups, in UTC. Format: HH:MM:SS.',
    }),
  },
  { example: { schedule_for: '04:00:00' } },
)

export const V1UndoBodySchema = t.Object(
  { name: t.String({ maxLength: 20 }) },
  { example: { name: 'before-upgrade' } },
)

export const V1ListEntitlementsResponseOutputSchema = t.Object({
  entitlements: t.Array(
    t.Object({
      feature: t.Object({
        key: t.UnionEnum(
          [
            'instances.compute_update_available_sizes',
            'instances.read_replicas',
            'instances.disk_modifications',
            'instances.high_availability',
            'instances.orioledb',
            'replication.etl',
            'storage.max_file_size',
            'storage.max_file_size.configurable',
            'storage.image_transformations',
            'storage.vector_buckets',
            'storage.iceberg_catalog',
            'storage.purge_cache',
            'security.audit_logs_days',
            'security.questionnaire',
            'security.soc2_report',
            'security.iso27001_certificate',
            'security.private_link',
            'security.enforce_mfa',
            'log.retention_days',
            'custom_domain',
            'vanity_subdomain',
            'ipv4',
            'pitr.available_variants',
            'log_drains',
            'audit_log_drains',
            'branching_limit',
            'branching_persistent',
            'auth.mfa_phone',
            'auth.mfa_web_authn',
            'auth.mfa_enhanced_security',
            'auth.hooks',
            'auth.platform.sso',
            'auth.custom_jwt_template',
            'auth.saml_2',
            'auth.user_sessions',
            'auth.leaked_password_protection',
            'auth.advanced_auth_settings',
            'auth.performance_settings',
            'auth.password_hibp',
            'auth.custom_oauth.max_providers',
            'backup.retention_days',
            'backup.restore_to_new_project',
            'backup.schedule',
            'function.max_count',
            'function.size_limit_mb',
            'realtime.max_concurrent_users',
            'realtime.max_events_per_second',
            'realtime.max_joins_per_second',
            'realtime.max_channels_per_client',
            'realtime.max_bytes_per_second',
            'realtime.max_presence_events_per_second',
            'realtime.max_payload_size_in_kb',
            'project_scoped_roles',
            'security.member_roles',
            'project_pausing',
            'project_cloning',
            'project_restore_after_expiry',
            'assistant.advance_model',
            'integrations.github_connections',
            'integrations.github_push_webhooks_limit',
            'dedicated_pooler',
            'observability.dashboard_advanced_metrics',
            'api.members.invitations',
            'api.members.roles',
          ],
          { default: undefined },
        ),
        type: t.UnionEnum(['boolean', 'numeric', 'set'], { default: undefined }),
      }),
      hasAccess: t.Boolean(),
      type: t.UnionEnum(['boolean', 'numeric', 'set'], { default: undefined }),
      config: t.Union([
        t.Object({ enabled: t.Boolean() }),
        t.Object({
          enabled: t.Boolean(),
          value: t.Number(),
          unlimited: t.Boolean(),
          unit: t.String(),
        }),
        t.Object({ enabled: t.Boolean(), set: t.Array(t.String()) }),
      ]),
    }),
  ),
})

export const V1OrganizationMemberResponseOutputSchema = t.Object({
  user_id: t.String(),
  user_name: t.String(),
  email: t.Optional(t.String()),
  role_name: t.Optional(t.String()),
  mfa_enabled: t.Boolean(),
  avatar_url: t.Union([t.String(), t.Null()]),
})

export const V1OrganizationSlugResponseOutputSchema = t.Object({
  id: t.String(),
  name: t.String(),
  plan: t.Optional(
    t.UnionEnum(['free', 'pro', 'team', 'enterprise', 'platform'], { default: undefined }),
  ),
  opt_in_tags: t.Array(
    t.UnionEnum(
      ['AI_SQL_GENERATOR_OPT_IN', 'AI_DATA_GENERATOR_OPT_IN', 'AI_LOG_GENERATOR_OPT_IN'],
      { default: undefined },
    ),
  ),
  allowed_release_channels: t.Array(
    t.UnionEnum(['internal', 'alpha', 'beta', 'ga', 'withdrawn', 'preview'], {
      default: undefined,
    }),
  ),
})

export const OrganizationProjectClaimResponseOutputSchema = t.Object({
  project: t.Object({ ref: t.String(), name: t.String() }),
  preview: t.Object({
    valid: t.Boolean(),
    warnings: t.Array(t.Object({ key: t.String(), message: t.String() })),
    errors: t.Array(t.Object({ key: t.String(), message: t.String() })),
    info: t.Array(t.Object({ key: t.String(), message: t.String() })),
    members_exceeding_free_project_limit: t.Array(
      t.Object({ name: t.String(), limit: t.Number() }),
    ),
    source_subscription_plan: t.UnionEnum(['free', 'pro', 'team', 'enterprise', 'platform'], {
      default: undefined,
    }),
    target_subscription_plan: t.Union([
      t.Union([
        t.Literal('free'),
        t.Literal('pro'),
        t.Literal('team'),
        t.Literal('enterprise'),
        t.Literal('platform'),
        t.Null(),
      ]),
      t.Null(),
    ]),
  }),
  expires_at: t.String(),
  created_at: t.String(),
  created_by: t.String({
    format: 'uuid',
    pattern:
      '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
  }),
})

export const OrganizationProjectsResponseOutputSchema = t.Object({
  projects: t.Array(
    t.Object({
      ref: t.String(),
      name: t.String(),
      cloud_provider: t.String(),
      region: t.String(),
      is_branch: t.Boolean(),
      status: t.UnionEnum(
        [
          'INACTIVE',
          'ACTIVE_HEALTHY',
          'ACTIVE_UNHEALTHY',
          'COMING_UP',
          'UNKNOWN',
          'GOING_DOWN',
          'INIT_FAILED',
          'REMOVED',
          'RESTORING',
          'UPGRADING',
          'PAUSING',
          'RESTORE_FAILED',
          'RESTARTING',
          'PAUSE_FAILED',
          'RESIZING',
          'PROMOTING',
          'RIGHTSIZING',
        ],
        { default: undefined },
      ),
      inserted_at: t.String(),
      databases: t.Array(
        t.Object({
          infra_compute_size: t.Optional(
            t.UnionEnum(
              [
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
              ],
              { default: undefined },
            ),
          ),
          region: t.String(),
          status: t.UnionEnum(
            [
              'ACTIVE_HEALTHY',
              'ACTIVE_UNHEALTHY',
              'COMING_UP',
              'GOING_DOWN',
              'INIT_FAILED',
              'REMOVED',
              'RESTORING',
              'UNKNOWN',
              'INIT_READ_REPLICA',
              'INIT_READ_REPLICA_FAILED',
              'RESTARTING',
              'RESIZING',
            ],
            { default: undefined },
          ),
          cloud_provider: t.String(),
          identifier: t.String(),
          type: t.UnionEnum(['PRIMARY', 'READ_REPLICA'], { default: undefined }),
          disk_volume_size_gb: t.Optional(t.Number()),
          disk_type: t.Optional(t.UnionEnum(['gp3', 'io2'], { default: undefined })),
          disk_throughput_mbps: t.Optional(t.Number()),
          disk_last_modified_at: t.Optional(t.String()),
        }),
      ),
    }),
  ),
  pagination: t.Object({
    count: t.Number({
      description: 'Total number of projects. Use this to calculate the total number of pages.',
    }),
    limit: t.Number({ description: 'Maximum number of projects per page' }),
    offset: t.Number({ description: 'Number of projects skipped in this response' }),
  }),
})
