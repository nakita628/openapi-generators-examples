import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const BranchDetailResponseOutputSchema = type({
  ref: 'string',
  postgres_version: 'string',
  postgres_engine: 'string',
  release_channel: 'string',
  status: type.enumerated(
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
  ),
  db_host: 'string',
  db_port: 'number.integer > 0 & number.integer <= 9007199254740991',
  'db_user?': 'string',
  'db_pass?': 'string',
  'jwt_secret?': 'string',
}).configure({ ref: 'BranchDetailResponse_Output' })

export type BranchDetailResponseOutput = typeof BranchDetailResponseOutputSchema.infer

export const UpdateBranchBodySchema = type({
  'branch_name?': 'string',
  'git_branch?': 'string',
  'reset_on_push?': type('boolean').describe(
    'This field is deprecated and will be ignored. Use v1-reset-a-branch endpoint directly instead.',
  ),
  'persistent?': 'boolean',
  'status?':
    "'CREATING_PROJECT' | 'RUNNING_MIGRATIONS' | 'MIGRATIONS_PASSED' | 'MIGRATIONS_FAILED' | 'FUNCTIONS_DEPLOYED' | 'FUNCTIONS_FAILED'",
  'request_review?': 'boolean',
  'notify_url?': type('string.url').describe('HTTP endpoint to receive branch status updates.'),
}).configure({ ref: 'UpdateBranchBody' })

export type UpdateBranchBody = typeof UpdateBranchBodySchema.infer

export const BranchResponseOutputSchema = type({
  id: type('string.uuid').and(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
  name: 'string',
  project_ref: 'string',
  parent_project_ref: 'string',
  is_default: 'boolean',
  'git_branch?': 'string',
  'pr_number?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  'latest_check_run_id?': type('number').describe(
    'This field is deprecated and will not be populated.',
  ),
  persistent: 'boolean',
  status: type(
    "'CREATING_PROJECT' | 'RUNNING_MIGRATIONS' | 'MIGRATIONS_PASSED' | 'MIGRATIONS_FAILED' | 'FUNCTIONS_DEPLOYED' | 'FUNCTIONS_FAILED'",
  ).describe('This field is deprecated. List action runs to get branch status instead.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'review_requested_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  with_data: 'boolean',
  'notify_url?': 'string.url',
  'deletion_scheduled_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'preview_project_status?': type.enumerated(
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
  ),
}).configure({ ref: 'BranchResponse_Output' })

export type BranchResponseOutput = typeof BranchResponseOutputSchema.infer

export const PlanGateErrorBodySchema = type({
  message: type('string').describe('Human-readable explanation of the plan gate'),
  'error?': type({
    code: type("'entitlement_required'").describe('Machine-readable marker for plan-gated denials'),
    feature: type('string').describe('Entitlement feature key that failed the check'),
    'upgrade_url?': type('string').describe(
      'Dashboard URL where the feature can be unlocked: the organization billing page, or the project add-ons page when a per-project add-on is missing. Present when the organization or project is resolvable',
    ),
  }).describe(
    'Present on entitlement denials. Other errors with this status code (validation, billing state) carry only message.',
  ),
}).configure({ ref: 'PlanGateErrorBody' })

export type PlanGateErrorBody = typeof PlanGateErrorBodySchema.infer

export const BranchDeleteResponseOutputSchema = type({ message: "'ok'" }).configure({
  ref: 'BranchDeleteResponse_Output',
})

export type BranchDeleteResponseOutput = typeof BranchDeleteResponseOutputSchema.infer

export const BranchActionBodySchema = type({ 'migration_version?': 'string' }).configure({
  ref: 'BranchActionBody',
})

export type BranchActionBody = typeof BranchActionBodySchema.infer

export const BranchUpdateResponseOutputSchema = type({
  workflow_run_id: 'string',
  message: "'ok'",
}).configure({ ref: 'BranchUpdateResponse_Output' })

export type BranchUpdateResponseOutput = typeof BranchUpdateResponseOutputSchema.infer

export const BranchRestoreResponseOutputSchema = type({
  message: "'Branch restoration initiated'",
}).configure({ ref: 'BranchRestoreResponse_Output' })

export type BranchRestoreResponseOutput = typeof BranchRestoreResponseOutputSchema.infer

export const V1ProjectWithDatabaseResponseOutputSchema = type({
  id: type('string').describe('Deprecated: Use `ref` instead.'),
  ref: type('string')
    .and(/^[a-z]+$/)
    .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
    .describe('Project ref'),
  organization_id: type('string').describe('Deprecated: Use `organization_slug` instead.'),
  organization_slug: type('string')
    .and(/^[\w-]+$/)
    .describe('Organization slug'),
  name: type('string').describe('Name of your project'),
  region: type('string').describe('Region of your project'),
  created_at: type('string').describe('Creation timestamp'),
  status: type.enumerated(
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
  ),
  database: type({
    host: type('string').describe('Database host'),
    version: type('string').describe('Database version'),
    postgres_engine: type('string').describe('Database engine'),
    release_channel: type('string').describe('Release channel'),
  }),
}).configure({ ref: 'V1ProjectWithDatabaseResponse_Output' })

export type V1ProjectWithDatabaseResponseOutput =
  typeof V1ProjectWithDatabaseResponseOutputSchema.infer

export const V1CreateProjectBodySchema = type({
  db_pass: type('string').describe('Database password'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Name of your project'),
  'organization_id?': type('string').describe('Deprecated: Use `organization_slug` instead.'),
  organization_slug: type('string')
    .and(/^[\w-]+$/)
    .describe('Organization slug'),
  'plan?': type("'free' | 'pro'").describe(
    'Subscription Plan is now set on organization level and is ignored in this request',
  ),
  'region?': type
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
    .describe('Region you want your server to reside in. Use region_selection instead.'),
  'region_selection?': type(
    type({
      type: "'specific'",
      code: type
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
        .describe(
          'Specific region code. The codes supported are not a stable API, and should be retrieved from the /available-regions endpoint.',
        ),
    }),
  )
    .or(
      type({
        type: "'smartGroup'",
        code: type("'americas' | 'emea' | 'apac'").describe(
          "The Smart Region Group's code. The codes supported are not a stable API, and should be retrieved from the /available-regions endpoint.",
        ),
      }),
    )
    .describe('Region selection. Only one of region or region_selection can be specified.'),
  'kps_enabled?': type('boolean').describe(
    'This field is deprecated and is ignored in this request',
  ),
  'desired_instance_size?': type
    .enumerated(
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
    )
    .describe(
      'Desired instance size. Omit this field to always default to the smallest possible size.',
    ),
  'template_url?': type('string.url').describe(
    'Template URL used to create the project from the CLI.',
  ),
  'release_channel?': 'null',
  'postgres_engine?': 'null',
  'high_availability?': type('boolean').describe(
    '[Experimental] Whether to enable high availability for the project.',
  ),
  'db_sql?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      'Initial SQL to run on the database. Limited to 1024 characters (1 KiB). For complex database changes, please use migrations https://supabase.com/docs/guides/deployment/database-migrations',
    ),
  'auth_site_url?': type('string.url').describe('URL of the authentication site.'),
  'data_api_exposed_schemas?': type('string[]').describe('Schemas exposed by the data API.'),
  'data_api_use_api_schema?': type('boolean').describe(
    'Whether to use the API schema for the data API.',
  ),
  'data_api_revoke_default_privileges?': type('boolean').describe(
    'Force revoke default privileges for the data API. This flag will be ignored if the organization enforces `true` by default, and cannot be overridden.',
  ),
  'github_installation_id?': type(
    'number.integer > 0 & number.integer <= 9007199254740991',
  ).describe(
    'GitHub installation ID for linkage. Must first grant access to the repository on the Dashboard.',
  ),
  'github_repository_id?': type('number.integer > 0 & number.integer <= 9007199254740991').describe(
    'GitHub repository ID for linkage. Must first grant access to the repository on the Dashboard.',
  ),
  '+': 'reject',
}).configure({ ref: 'V1CreateProjectBody' })

export type V1CreateProjectBody = typeof V1CreateProjectBodySchema.infer

export const V1ProjectResponseOutputSchema = type({
  id: type('string').describe('Deprecated: Use `ref` instead.'),
  ref: type('string')
    .and(/^[a-z]+$/)
    .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
    .describe('Project ref'),
  organization_id: type('string').describe('Deprecated: Use `organization_slug` instead.'),
  organization_slug: type('string')
    .and(/^[\w-]+$/)
    .describe('Organization slug'),
  name: type('string').describe('Name of your project'),
  region: type('string').describe('Region of your project'),
  created_at: type('string').describe('Creation timestamp'),
  status: type.enumerated(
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
  ),
}).configure({ ref: 'V1ProjectResponse_Output' })

export type V1ProjectResponseOutput = typeof V1ProjectResponseOutputSchema.infer

export const RegionsInfoV1OutputSchema = type({
  recommendations: type({
    smartGroup: type({
      name: 'string',
      code: "'americas' | 'emea' | 'apac'",
      type: "'smartGroup'",
    }),
    specific: type(
      type({
        name: 'string',
        code: type.enumerated(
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
        ),
        type: "'specific'",
        provider: "'AWS' | 'AWS_K8S' | 'AWS_NIMBUS'",
        'status?': "'capacity' | 'other'",
      }),
    ).array(),
  }),
  all: type({
    smartGroup: type(
      type({ name: 'string', code: "'americas' | 'emea' | 'apac'", type: "'smartGroup'" }),
    ).array(),
    specific: type(
      type({
        name: 'string',
        code: type.enumerated(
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
        ),
        type: "'specific'",
        provider: "'AWS' | 'AWS_K8S' | 'AWS_NIMBUS'",
        'status?': "'capacity' | 'other'",
      }),
    ).array(),
  }),
}).configure({ ref: 'RegionsInfoV1_Output' })

export type RegionsInfoV1Output = typeof RegionsInfoV1OutputSchema.infer

export const OrganizationResponseV1OutputSchema = type({
  id: type('string').describe('Deprecated: Use `slug` instead.'),
  slug: type('string')
    .and(/^[\w-]+$/)
    .describe('Organization slug'),
  name: 'string',
}).configure({ ref: 'OrganizationResponseV1_Output' })

export type OrganizationResponseV1Output = typeof OrganizationResponseV1OutputSchema.infer

export const CreateOrganizationV1Schema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
  ),
  '+': 'reject',
}).configure({ ref: 'CreateOrganizationV1' })

export type CreateOrganizationV1 = typeof CreateOrganizationV1Schema.infer

export const OAuthTokenBodySchema = type({
  'grant_type?':
    "'authorization_code' | 'refresh_token' | 'urn:ietf:params:oauth:grant-type:jwt-bearer'",
  'client_id?': type('string.uuid').and(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
  'client_secret?': 'string',
  'code?': 'string',
  'code_verifier?': 'string',
  'redirect_uri?': 'string',
  'refresh_token?': 'string',
  'assertion?': type('string').describe(
    'IDJAG assertion JWT for grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer. Beta - available on Team and Enterprise plans only.',
  ),
  'resource?': type('string.url').describe(
    'Resource indicator for MCP (Model Context Protocol) clients',
  ),
  'scope?': 'string',
  '+': 'reject',
}).configure({ ref: 'OAuthTokenBody' })

export type OAuthTokenBody = typeof OAuthTokenBodySchema.infer

export const OAuthTokenResponseOutputSchema = type({
  access_token: 'string',
  'refresh_token?': type('string').describe(
    'The `urn:ietf:params:oauth:grant-type:jwt-bearer` grant type issues access tokens only, no refresh token is returned and the token cannot be revoked via `/v1/oauth/revoke`.',
  ),
  expires_in: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  token_type: "'Bearer'",
  'scope?': type('string').describe(
    'Space-delimited scopes granted to the token. Omitted when no scopes were granted.',
  ),
  project_refs: type('string[] | null').describe(
    'Project refs the token is limited to. `null` means all projects.',
  ),
}).configure({ ref: 'OAuthTokenResponse_Output' })

export type OAuthTokenResponseOutput = typeof OAuthTokenResponseOutputSchema.infer

export const OAuthRevokeTokenBodySchema = type({
  client_id: type('string.uuid').and(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
  client_secret: 'string',
  refresh_token: 'string',
  '+': 'reject',
}).configure({ ref: 'OAuthRevokeTokenBody' })

export type OAuthRevokeTokenBody = typeof OAuthRevokeTokenBodySchema.infer

export const SnippetListOutputSchema = type({
  data: type(
    type({
      id: 'string',
      inserted_at: 'string',
      updated_at: 'string',
      type: "'sql'",
      visibility: "'user' | 'project' | 'org' | 'public'",
      name: 'string',
      description: 'string | null',
      project: type({ id: 'number', name: 'string' }),
      owner: type({ id: 'number', username: 'string' }),
      updated_by: type({ id: 'number', username: 'string' }),
      favorite: 'boolean',
    }),
  ).array(),
  'cursor?': 'string',
}).configure({ ref: 'SnippetList_Output' })

export type SnippetListOutput = typeof SnippetListOutputSchema.infer

export const SnippetResponseOutputSchema = type({
  id: 'string',
  inserted_at: 'string',
  updated_at: 'string',
  type: "'sql'",
  visibility: "'user' | 'project' | 'org' | 'public'",
  name: 'string',
  description: 'string | null',
  project: type({ id: 'number', name: 'string' }),
  owner: type({ id: 'number', username: 'string' }),
  updated_by: type({ id: 'number', username: 'string' }),
  favorite: 'boolean',
  content: type({
    'favorite?': type('boolean').describe(
      'Deprecated: Rely on root-level favorite property instead.',
    ),
    'schema_version?': 'string',
    sql: 'string',
  }),
}).configure({ ref: 'SnippetResponse_Output' })

export type SnippetResponseOutput = typeof SnippetResponseOutputSchema.infer

export const V1ProfileResponseOutputSchema = type({
  gotrue_id: 'string',
  primary_email: 'string',
  username: 'string',
}).configure({ ref: 'V1ProfileResponse_Output' })

export type V1ProfileResponseOutput = typeof V1ProfileResponseOutputSchema.infer

export const ListActionRunResponseOutputSchema = type(
  type({
    id: 'string',
    branch_id: 'string',
    run_steps: type(
      type({
        name: "'clone' | 'pull' | 'health' | 'configure' | 'migrate' | 'seed' | 'deploy'",
        status: "'CREATED' | 'DEAD' | 'EXITED' | 'PAUSED' | 'REMOVING' | 'RESTARTING' | 'RUNNING'",
        created_at: 'string',
        updated_at: 'string',
      }),
    ).array(),
    'git_config?': 'unknown | null',
    workdir: 'string | null',
    check_run_id: 'number | null',
    created_at: 'string',
    updated_at: 'string',
  }),
)
  .array()
  .configure({ ref: 'ListActionRunResponse_Output' })

export type ListActionRunResponseOutput = typeof ListActionRunResponseOutputSchema.infer

export const ActionRunResponseOutputSchema = type({
  id: 'string',
  branch_id: 'string',
  run_steps: type(
    type({
      name: "'clone' | 'pull' | 'health' | 'configure' | 'migrate' | 'seed' | 'deploy'",
      status: "'CREATED' | 'DEAD' | 'EXITED' | 'PAUSED' | 'REMOVING' | 'RESTARTING' | 'RUNNING'",
      created_at: 'string',
      updated_at: 'string',
    }),
  ).array(),
  'git_config?': 'unknown | null',
  workdir: 'string | null',
  check_run_id: 'number | null',
  created_at: 'string',
  updated_at: 'string',
}).configure({ ref: 'ActionRunResponse_Output' })

export type ActionRunResponseOutput = typeof ActionRunResponseOutputSchema.infer

export const UpdateRunStatusBodySchema = type({
  'clone?': "'CREATED' | 'DEAD' | 'EXITED' | 'PAUSED' | 'REMOVING' | 'RESTARTING' | 'RUNNING'",
  'pull?': "'CREATED' | 'DEAD' | 'EXITED' | 'PAUSED' | 'REMOVING' | 'RESTARTING' | 'RUNNING'",
  'health?': "'CREATED' | 'DEAD' | 'EXITED' | 'PAUSED' | 'REMOVING' | 'RESTARTING' | 'RUNNING'",
  'configure?': "'CREATED' | 'DEAD' | 'EXITED' | 'PAUSED' | 'REMOVING' | 'RESTARTING' | 'RUNNING'",
  'migrate?': "'CREATED' | 'DEAD' | 'EXITED' | 'PAUSED' | 'REMOVING' | 'RESTARTING' | 'RUNNING'",
  'seed?': "'CREATED' | 'DEAD' | 'EXITED' | 'PAUSED' | 'REMOVING' | 'RESTARTING' | 'RUNNING'",
  'deploy?': "'CREATED' | 'DEAD' | 'EXITED' | 'PAUSED' | 'REMOVING' | 'RESTARTING' | 'RUNNING'",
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
}).configure({ ref: 'UpdateRunStatusBody' })

export type UpdateRunStatusBody = typeof UpdateRunStatusBodySchema.infer

export const UpdateRunStatusResponseOutputSchema = type({ message: "'ok'" }).configure({
  ref: 'UpdateRunStatusResponse_Output',
})

export type UpdateRunStatusResponseOutput = typeof UpdateRunStatusResponseOutputSchema.infer

export const ApiKeyResponseOutputSchema = type({
  'api_key?': 'string | null',
  'id?': 'string | null',
  'type?': "'legacy' | 'publishable' | 'secret' | null",
  'prefix?': 'string | null',
  name: 'string',
  'description?': 'string | null',
  'hash?': 'string | null',
  'secret_jwt_template?': type(type({ '[string]': 'unknown' })).or('null'),
  'inserted_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'updated_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
}).configure({ ref: 'ApiKeyResponse_Output' })

export type ApiKeyResponseOutput = typeof ApiKeyResponseOutputSchema.infer

export const LegacyApiKeysResponseOutputSchema = type({ enabled: 'boolean' }).configure({
  ref: 'LegacyApiKeysResponse_Output',
})

export type LegacyApiKeysResponseOutput = typeof LegacyApiKeysResponseOutputSchema.infer

export const CreateApiKeyBodySchema = type({
  type: "'publishable' | 'secret'",
  name: type('string')
    .and(/^[a-z_][a-z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'description?': 'string | null',
  'secret_jwt_template?': type(type({ '[string]': 'unknown' })).or('null'),
}).configure({ ref: 'CreateApiKeyBody' })

export type CreateApiKeyBody = typeof CreateApiKeyBodySchema.infer

export const UpdateApiKeyBodySchema = type({
  'name?': type('string')
    .and(/^[a-z_][a-z0-9_]+$/)
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
  'description?': 'string | null',
  'secret_jwt_template?': type(type({ '[string]': 'unknown' })).or('null'),
}).configure({ ref: 'UpdateApiKeyBody' })

export type UpdateApiKeyBody = typeof UpdateApiKeyBodySchema.infer

export const CreateBranchBodySchema = type({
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
  'notify_url?': type('string.url').describe('HTTP endpoint to receive branch status updates.'),
}).configure({ ref: 'CreateBranchBody' })

export type CreateBranchBody = typeof CreateBranchBodySchema.infer

export const JsonValueOutputSchema = scope({
  JsonValueOutputSchema: [
    [
      ['string | number | boolean | null', '|', 'JsonValueOutputSchema[]'],
      '|',
      { '[string]': 'JsonValueOutputSchema' },
    ],
    '@',
    'Any JSON-serializable value',
  ],
})
  .export()
  .JsonValueOutputSchema.configure({ ref: 'JsonValue_Output' })

export type JsonValueOutput = typeof JsonValueOutputSchema.infer

export const UpdateCustomHostnameResponseOutputSchema = type({
  status:
    "'1_not_started' | '2_initiated' | '3_challenge_verified' | '4_origin_setup_completed' | '5_services_reconfigured'",
  'custom_hostname?': 'string',
  data: type({
    success: 'boolean',
    errors: type(JsonValueOutputSchema).array(),
    messages: type(JsonValueOutputSchema).array(),
    result: type({
      id: 'string',
      hostname: 'string',
      'ssl?': type({
        'status?': 'string',
        'validation_records?': type(
          type({ 'txt_name?': 'string', 'txt_value?': 'string' }),
        ).array(),
        'validation_errors?': type(type({ message: 'string' })).array(),
      }),
      'ownership_verification?': type({ 'type?': 'string', 'name?': 'string', 'value?': 'string' }),
      'custom_origin_server?': 'string',
      'verification_errors?': 'string[]',
      'status?': 'string',
    }),
  }),
}).configure({ ref: 'UpdateCustomHostnameResponse_Output' })

export type UpdateCustomHostnameResponseOutput =
  typeof UpdateCustomHostnameResponseOutputSchema.infer

export const UpdateCustomHostnameBodySchema = type({
  custom_hostname: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters')),
}).configure({ ref: 'UpdateCustomHostnameBody' })

export type UpdateCustomHostnameBody = typeof UpdateCustomHostnameBodySchema.infer

export const JitAccessRequestRequestSchema = type({ state: "'enabled' | 'disabled'" }).configure({
  ref: 'JitAccessRequestRequest',
})

export type JitAccessRequestRequest = typeof JitAccessRequestRequestSchema.infer

export const NetworkBanResponseOutputSchema = type({ banned_ipv4_addresses: 'string[]' }).configure(
  { ref: 'NetworkBanResponse_Output' },
)

export type NetworkBanResponseOutput = typeof NetworkBanResponseOutputSchema.infer

export const NetworkBanResponseEnrichedOutputSchema = type({
  banned_ipv4_addresses: type(
    type({ banned_address: 'string', identifier: 'string', type: 'string' }),
  ).array(),
}).configure({ ref: 'NetworkBanResponseEnriched_Output' })

export type NetworkBanResponseEnrichedOutput = typeof NetworkBanResponseEnrichedOutputSchema.infer

export const RemoveNetworkBanRequestSchema = type({
  ipv4_addresses: type('string[]').describe('List of IP addresses to unban.'),
  'requester_ip?': type('boolean').describe(
    "Include requester's public IP in the list of addresses to unban.",
  ),
  'identifier?': 'string',
}).configure({ ref: 'RemoveNetworkBanRequest' })

export type RemoveNetworkBanRequest = typeof RemoveNetworkBanRequestSchema.infer

export const NetworkRestrictionsResponseOutputSchema = type({
  entitlement: "'disallowed' | 'allowed'",
  config: type({ 'dbAllowedCidrs?': 'string[]', 'dbAllowedCidrsV6?': 'string[]' }).describe(
    'At any given point in time, this is the config that the user has requested be applied to their project. The `status` field indicates if it has been applied to the project, or is pending. When an updated config is received, the applied config is moved to `old_config`.',
  ),
  'old_config?': type({ 'dbAllowedCidrs?': 'string[]', 'dbAllowedCidrsV6?': 'string[]' }).describe(
    'Populated when a new config has been received, but not registered as successfully applied to a project.',
  ),
  'pending_config?': type({
    'dbAllowedCidrs?': 'string[]',
    'dbAllowedCidrsV6?': 'string[]',
  }).describe(
    'Present when a change that was never applied is waiting for review. `config` is the list the project enforces. Apply or reject the change with `POST /v1/projects/{ref}/network-restrictions/review`; submitting a new config also replaces it.',
  ),
  'pending_requested_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe(
      'When the change in `pending_config` was requested. Send it as `requested_at` to the review endpoint.',
    ),
  status: "'stored' | 'applied'",
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'applied_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'NetworkRestrictionsResponse_Output' })

export type NetworkRestrictionsResponseOutput = typeof NetworkRestrictionsResponseOutputSchema.infer

export const NetworkRestrictionsRequestSchema = type({
  'dbAllowedCidrs?': 'string[]',
  'dbAllowedCidrsV6?': 'string[]',
}).configure({ ref: 'NetworkRestrictionsRequest' })

export type NetworkRestrictionsRequest = typeof NetworkRestrictionsRequestSchema.infer

export const NetworkRestrictionsPatchRequestSchema = type({
  'add?': type({ 'dbAllowedCidrs?': 'string[]', 'dbAllowedCidrsV6?': 'string[]' }),
  'remove?': type({ 'dbAllowedCidrs?': 'string[]', 'dbAllowedCidrsV6?': 'string[]' }),
}).configure({ ref: 'NetworkRestrictionsPatchRequest' })

export type NetworkRestrictionsPatchRequest = typeof NetworkRestrictionsPatchRequestSchema.infer

export const NetworkRestrictionsV2ResponseOutputSchema = type({
  entitlement: "'disallowed' | 'allowed'",
  config: type({
    'dbAllowedCidrs?': type(type({ address: 'string', type: "'v4' | 'v6'" })).array(),
  }).describe(
    'At any given point in time, this is the config that the user has requested be applied to their project. The `status` field indicates if it has been applied to the project, or is pending. When an updated config is received, the applied config is moved to `old_config`.',
  ),
  'old_config?': type({
    'dbAllowedCidrs?': type(type({ address: 'string', type: "'v4' | 'v6'" })).array(),
  }).describe(
    'Populated when a new config has been received, but not registered as successfully applied to a project.',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'applied_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  status: "'stored' | 'applied'",
}).configure({ ref: 'NetworkRestrictionsV2Response_Output' })

export type NetworkRestrictionsV2ResponseOutput =
  typeof NetworkRestrictionsV2ResponseOutputSchema.infer

export const NetworkRestrictionsReviewRequestSchema = type({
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
}).configure({ ref: 'NetworkRestrictionsReviewRequest' })

export type NetworkRestrictionsReviewRequest = typeof NetworkRestrictionsReviewRequestSchema.infer

export const PgsodiumConfigResponseOutputSchema = type({
  root_key: type('string').describe(
    'The pgsodium root key: 32 bytes, hex-encoded (64 characters).',
  ),
}).configure({ ref: 'PgsodiumConfigResponse_Output' })

export type PgsodiumConfigResponseOutput = typeof PgsodiumConfigResponseOutputSchema.infer

export const UpdatePgsodiumConfigBodySchema = type({
  root_key: type('string').describe(
    'The pgsodium root key: 32 bytes, hex-encoded (64 characters).',
  ),
}).configure({ ref: 'UpdatePgsodiumConfigBody' })

export type UpdatePgsodiumConfigBody = typeof UpdatePgsodiumConfigBodySchema.infer

export const PostgrestConfigWithJWTSecretResponseOutputSchema = type({
  db_schema: 'string',
  max_rows: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  db_extra_search_path: 'string',
  db_pool: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  ).describe('If `null`, the value is automatically configured based on compute size.'),
  db_pool_acquisition_timeout: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  ).describe('If `null`, the value is automatically configured to 10.'),
  db_pool_max_lifetime: type('number.integer >= 0 & number.integer <= 3600 | null').describe(
    'If `null`, the value is automatically configured to 1800.',
  ),
  db_pool_max_idletime: type('number.integer >= 0 & number.integer <= 60 | null').describe(
    'If `null`, the value is automatically configured to 30.',
  ),
  'jwt_secret?': 'string',
}).configure({ ref: 'PostgrestConfigWithJWTSecretResponse_Output' })

export type PostgrestConfigWithJWTSecretResponseOutput =
  typeof PostgrestConfigWithJWTSecretResponseOutputSchema.infer

export const V1UpdatePostgrestConfigBodySchema = type({
  'db_extra_search_path?': 'string',
  'db_schema?': 'string',
  'max_rows?': 'number.integer >= 0 & number.integer <= 1000000',
  'db_pool?': 'number.integer >= 0 & number.integer <= 1000',
  'db_pool_acquisition_timeout?': 'number.integer >= 0 & number.integer <= 60',
  'db_pool_max_lifetime?': 'number.integer >= 0 & number.integer <= 3600',
  'db_pool_max_idletime?': 'number.integer >= 0 & number.integer <= 60',
}).configure({ ref: 'V1UpdatePostgrestConfigBody' })

export type V1UpdatePostgrestConfigBody = typeof V1UpdatePostgrestConfigBodySchema.infer

export const V1PostgrestConfigResponseOutputSchema = type({
  db_schema: 'string',
  max_rows: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  db_extra_search_path: 'string',
  db_pool: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  ).describe('If `null`, the value is automatically configured based on compute size.'),
  db_pool_acquisition_timeout: type(
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  ).describe('If `null`, the value is automatically configured to 10.'),
  db_pool_max_lifetime: type('number.integer >= 0 & number.integer <= 3600 | null').describe(
    'If `null`, the value is automatically configured to 1800.',
  ),
  db_pool_max_idletime: type('number.integer >= 0 & number.integer <= 60 | null').describe(
    'If `null`, the value is automatically configured to 30.',
  ),
}).configure({ ref: 'V1PostgrestConfigResponse_Output' })

export type V1PostgrestConfigResponseOutput = typeof V1PostgrestConfigResponseOutputSchema.infer

export const V1ProjectRefResponseOutputSchema = type({
  id: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  ref: 'string',
  name: 'string',
}).configure({ ref: 'V1ProjectRefResponse_Output' })

export type V1ProjectRefResponseOutput = typeof V1ProjectRefResponseOutputSchema.infer

export const V1UpdateProjectBodySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
}).configure({ ref: 'V1UpdateProjectBody' })

export type V1UpdateProjectBody = typeof V1UpdateProjectBodySchema.infer

export const SecretResponseOutputSchema = type({
  name: 'string',
  value: 'string',
  'updated_at?': 'string',
}).configure({ ref: 'SecretResponse_Output' })

export type SecretResponseOutput = typeof SecretResponseOutputSchema.infer

export const CreateSecretBodySchema = type(
  type(
    type({
      name: type('string')
        .and(/^(?!SUPABASE_).*/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Secret name must not start with the SUPABASE_ prefix.'),
      value: type('string').narrow(
        (data, ctx) => [...data].length <= 24576 || ctx.mustBe('at most 24576 characters'),
      ),
    }),
  ).array(),
)
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'CreateSecretBody' })

export type CreateSecretBody = typeof CreateSecretBodySchema.infer

export const DeleteSecretsBodySchema = type('string[]').configure({ ref: 'DeleteSecretsBody' })

export type DeleteSecretsBody = typeof DeleteSecretsBodySchema.infer

export const SslEnforcementResponseOutputSchema = type({
  currentConfig: type({ database: 'boolean' }),
  appliedSuccessfully: 'boolean',
}).configure({ ref: 'SslEnforcementResponse_Output' })

export type SslEnforcementResponseOutput = typeof SslEnforcementResponseOutputSchema.infer

export const SslEnforcementRequestSchema = type({
  requestedConfig: type({ database: 'boolean' }),
}).configure({ ref: 'SslEnforcementRequest' })

export type SslEnforcementRequest = typeof SslEnforcementRequestSchema.infer

export const TypescriptResponseOutputSchema = type({ types: 'string' }).configure({
  ref: 'TypescriptResponse_Output',
})

export type TypescriptResponseOutput = typeof TypescriptResponseOutputSchema.infer

export const VanitySubdomainConfigResponseOutputSchema = type({
  status: "'not-used' | 'custom-domain-used' | 'active'",
  'custom_domain?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'VanitySubdomainConfigResponse_Output' })

export type VanitySubdomainConfigResponseOutput =
  typeof VanitySubdomainConfigResponseOutputSchema.infer

export const VanitySubdomainBodySchema = type({
  vanity_subdomain: type('string').narrow(
    (data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'),
  ),
}).configure({ ref: 'VanitySubdomainBody' })

export type VanitySubdomainBody = typeof VanitySubdomainBodySchema.infer

export const SubdomainAvailabilityResponseOutputSchema = type({ available: 'boolean' }).configure({
  ref: 'SubdomainAvailabilityResponse_Output',
})

export type SubdomainAvailabilityResponseOutput =
  typeof SubdomainAvailabilityResponseOutputSchema.infer

export const ActivateVanitySubdomainResponseOutputSchema = type({
  custom_domain: 'string',
}).configure({ ref: 'ActivateVanitySubdomainResponse_Output' })

export type ActivateVanitySubdomainResponseOutput =
  typeof ActivateVanitySubdomainResponseOutputSchema.infer

export const UpgradeDatabaseBodySchema = type({
  target_version: 'string',
  'release_channel?': "'internal' | 'alpha' | 'beta' | 'ga' | 'withdrawn' | 'preview'",
}).configure({ ref: 'UpgradeDatabaseBody' })

export type UpgradeDatabaseBody = typeof UpgradeDatabaseBodySchema.infer

export const ProjectUpgradeInitiateResponseOutputSchema = type({ tracking_id: 'string' }).configure(
  { ref: 'ProjectUpgradeInitiateResponse_Output' },
)

export type ProjectUpgradeInitiateResponseOutput =
  typeof ProjectUpgradeInitiateResponseOutputSchema.infer

export const ProjectUpgradeEligibilityResponseOutputSchema = type({
  eligible: 'boolean',
  current_app_version: 'string',
  current_app_version_release_channel:
    "'internal' | 'alpha' | 'beta' | 'ga' | 'withdrawn' | 'preview'",
  latest_app_version: 'string',
  target_upgrade_versions: type(
    type({
      postgres_version: "'13' | '14' | '15' | '17' | '17-oriole'",
      release_channel: "'internal' | 'alpha' | 'beta' | 'ga' | 'withdrawn' | 'preview'",
      app_version: 'string',
    }),
  ).array(),
  duration_estimate_hours: 'number',
  legacy_auth_custom_roles: 'string[]',
  objects_to_be_dropped: type('string[]').describe('Use validation_errors instead.'),
  unsupported_extensions: type('string[]').describe('Use validation_errors instead.'),
  user_defined_objects_in_internal_schemas: type('string[]').describe(
    'Use validation_errors instead.',
  ),
  validation_errors: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type({ type: "'objects_depending_on_pg_cron'", dependents: 'string[]' }),
                      ).or(
                        type({
                          type: "'indexes_referencing_ll_to_earth'",
                          schema_name: 'string',
                          table_name: 'string',
                          index_name: 'string',
                        }),
                      ),
                    ).or(
                      type({
                        type: "'function_using_obsolete_lang'",
                        schema_name: 'string',
                        function_name: 'string',
                        lang_name: 'string',
                      }),
                    ),
                  ).or(type({ type: "'unsupported_extension'", extension_name: 'string' })),
                ).or(
                  type({
                    type: "'unsupported_fdw_handler'",
                    fdw_name: 'string',
                    fdw_handler_name: 'string',
                  }),
                ),
              ).or(
                type({
                  type: "'unlogged_table_with_persistent_sequence'",
                  schema_name: 'string',
                  table_name: 'string',
                  sequence_name: 'string',
                }),
              ),
            ).or(
              type({
                type: "'user_defined_objects_in_internal_schemas'",
                obj_type: "'table' | 'function'",
                schema_name: 'string',
                obj_name: 'string',
              }),
            ),
          ).or(type({ type: "'active_replication_slot'", slot_name: 'string' })),
        ).or(
          type({
            type: "'table_using_reg_type'",
            schema_name: 'string',
            table_name: 'string',
            column_name: 'string',
            type_name: 'string',
          }),
        ),
      ).or(type({ type: "'x86_architecture'" })),
    ).or(type({ type: "'project_hibernating'" })),
  ).array(),
  warnings: type(
    type(
      type(
        type(
          type(type({ type: "'pg_graphql_introspection_change'" })).or(
            type({ type: "'ltree_reindex_required'" }),
          ),
        ).or(type({ type: "'operator_estimator_gate'" })),
      ).or(type({ type: "'btree_gist_nan_reindex'" })),
    ).or(type({ type: "'collation_reindex_required'" })),
  ).array(),
}).configure({ ref: 'ProjectUpgradeEligibilityResponse_Output' })

export type ProjectUpgradeEligibilityResponseOutput =
  typeof ProjectUpgradeEligibilityResponseOutputSchema.infer

export const DatabaseUpgradeStatusResponseOutputSchema = type({
  databaseUpgradeStatus: type(
    type({
      initiated_at: 'string',
      latest_status_at: 'string',
      target_version: 'string',
      'error?':
        "'1_upgraded_instance_launch_failed' | '2_volume_detachchment_from_upgraded_instance_failed' | '3_volume_attachment_to_original_instance_failed' | '4_data_upgrade_initiation_failed' | '5_data_upgrade_completion_failed' | '6_volume_detachchment_from_original_instance_failed' | '7_volume_attachment_to_upgraded_instance_failed' | '8_upgrade_completion_failed' | '9_post_physical_backup_failed'",
      'progress?':
        "'0_requested' | '1_started' | '2_launched_upgraded_instance' | '3_detached_volume_from_upgraded_instance' | '4_attached_volume_to_original_instance' | '5_initiated_data_upgrade' | '6_completed_data_upgrade' | '7_detached_volume_from_original_instance' | '8_attached_volume_to_upgraded_instance' | '9_completed_upgrade' | '10_completed_post_physical_backup'",
      status: 'number',
    }),
  ).or('null'),
}).configure({ ref: 'DatabaseUpgradeStatusResponse_Output' })

export type DatabaseUpgradeStatusResponseOutput =
  typeof DatabaseUpgradeStatusResponseOutputSchema.infer

export const ReadOnlyStatusResponseOutputSchema = type({
  enabled: 'boolean',
  override_enabled: 'boolean',
  override_active_until: 'string',
}).configure({ ref: 'ReadOnlyStatusResponse_Output' })

export type ReadOnlyStatusResponseOutput = typeof ReadOnlyStatusResponseOutputSchema.infer

export const SetUpReadReplicaBodySchema = type({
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
}).configure({ ref: 'SetUpReadReplicaBody' })

export type SetUpReadReplicaBody = typeof SetUpReadReplicaBodySchema.infer

export const RemoveReadReplicaBodySchema = type({ database_identifier: 'string' }).configure({
  ref: 'RemoveReadReplicaBody',
})

export type RemoveReadReplicaBody = typeof RemoveReadReplicaBodySchema.infer

export const V1ServiceHealthResponseOutputSchema = type({
  name: "'auth' | 'db' | 'db_postgres_user' | 'pooler' | 'realtime' | 'rest' | 'storage' | 'pg_bouncer'",
  healthy: type('boolean').describe('Deprecated. Use `status` instead.'),
  status: "'COMING_UP' | 'ACTIVE_HEALTHY' | 'UNHEALTHY'",
  'info?': type(
    type(type({ name: "'GoTrue'", version: 'string', description: 'string' })).or(
      type({
        healthy: type('boolean').describe('Deprecated. Use `status` instead.'),
        db_connected: 'boolean',
        replication_connected: 'boolean',
        connected_cluster:
          'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
      }),
    ),
  ).or(type({ db_schema: 'string' })),
  'error?': 'string',
}).configure({ ref: 'V1ServiceHealthResponse_Output' })

export type V1ServiceHealthResponseOutput = typeof V1ServiceHealthResponseOutputSchema.infer

export const SigningKeyResponseOutputSchema = type({
  id: type('string.uuid').and(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
  algorithm: "'EdDSA' | 'ES256' | 'RS256' | 'HS256'",
  status: "'in_use' | 'previously_used' | 'revoked' | 'standby'",
  public_jwk: 'unknown | null',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'SigningKeyResponse_Output' })

export type SigningKeyResponseOutput = typeof SigningKeyResponseOutputSchema.infer

export const CreateSigningKeyBodySchema = type({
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
  '+': 'reject',
}).configure({ ref: 'CreateSigningKeyBody' })

export type CreateSigningKeyBody = typeof CreateSigningKeyBodySchema.infer

export const SigningKeysResponseOutputSchema = type({
  keys: type(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      algorithm: "'EdDSA' | 'ES256' | 'RS256' | 'HS256'",
      status: "'in_use' | 'previously_used' | 'revoked' | 'standby'",
      public_jwk: 'unknown | null',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  ).array(),
}).configure({ ref: 'SigningKeysResponse_Output' })

export type SigningKeysResponseOutput = typeof SigningKeysResponseOutputSchema.infer

export const UpdateSigningKeyBodySchema = type({
  status: "'in_use' | 'previously_used' | 'revoked' | 'standby'",
  '+': 'reject',
}).configure({ ref: 'UpdateSigningKeyBody' })

export type UpdateSigningKeyBody = typeof UpdateSigningKeyBodySchema.infer

export const AuthConfigResponseOutputSchema = type({
  api_max_request_duration:
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  db_max_pool_size:
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  db_max_pool_size_unit: "'connections' | 'percent' | null",
  disable_signup: 'boolean | null',
  external_anonymous_users_enabled: 'boolean | null',
  external_apple_additional_client_ids: 'string | null',
  external_apple_client_id: 'string | null',
  external_apple_email_optional: 'boolean | null',
  external_apple_enabled: 'boolean | null',
  external_apple_secret: 'string | null',
  external_azure_client_id: 'string | null',
  external_azure_email_optional: 'boolean | null',
  external_azure_enabled: 'boolean | null',
  external_azure_secret: 'string | null',
  external_azure_url: 'string | null',
  external_bitbucket_client_id: 'string | null',
  external_bitbucket_email_optional: 'boolean | null',
  external_bitbucket_enabled: 'boolean | null',
  external_bitbucket_secret: 'string | null',
  external_discord_client_id: 'string | null',
  external_discord_email_optional: 'boolean | null',
  external_discord_enabled: 'boolean | null',
  external_discord_secret: 'string | null',
  external_email_enabled: 'boolean | null',
  external_facebook_client_id: 'string | null',
  external_facebook_email_optional: 'boolean | null',
  external_facebook_enabled: 'boolean | null',
  external_facebook_secret: 'string | null',
  external_figma_client_id: 'string | null',
  external_figma_email_optional: 'boolean | null',
  external_figma_enabled: 'boolean | null',
  external_figma_secret: 'string | null',
  external_github_client_id: 'string | null',
  external_github_email_optional: 'boolean | null',
  external_github_enabled: 'boolean | null',
  external_github_secret: 'string | null',
  external_gitlab_client_id: 'string | null',
  external_gitlab_email_optional: 'boolean | null',
  external_gitlab_enabled: 'boolean | null',
  external_gitlab_secret: 'string | null',
  external_gitlab_url: 'string | null',
  external_google_additional_client_ids: 'string | null',
  external_google_client_id: 'string | null',
  external_google_email_optional: 'boolean | null',
  external_google_enabled: 'boolean | null',
  external_google_secret: 'string | null',
  external_google_skip_nonce_check: 'boolean | null',
  external_kakao_client_id: 'string | null',
  external_kakao_email_optional: 'boolean | null',
  external_kakao_enabled: 'boolean | null',
  external_kakao_secret: 'string | null',
  external_keycloak_client_id: 'string | null',
  external_keycloak_email_optional: 'boolean | null',
  external_keycloak_enabled: 'boolean | null',
  external_keycloak_secret: 'string | null',
  external_keycloak_url: 'string | null',
  external_linkedin_oidc_client_id: 'string | null',
  external_linkedin_oidc_email_optional: 'boolean | null',
  external_linkedin_oidc_enabled: 'boolean | null',
  external_linkedin_oidc_secret: 'string | null',
  external_slack_oidc_client_id: 'string | null',
  external_slack_oidc_email_optional: 'boolean | null',
  external_slack_oidc_enabled: 'boolean | null',
  external_slack_oidc_secret: 'string | null',
  external_notion_client_id: 'string | null',
  external_notion_email_optional: 'boolean | null',
  external_notion_enabled: 'boolean | null',
  external_notion_secret: 'string | null',
  external_phone_enabled: 'boolean | null',
  external_slack_client_id: 'string | null',
  external_slack_email_optional: 'boolean | null',
  external_slack_enabled: 'boolean | null',
  external_slack_secret: 'string | null',
  external_spotify_client_id: 'string | null',
  external_spotify_email_optional: 'boolean | null',
  external_spotify_enabled: 'boolean | null',
  external_spotify_secret: 'string | null',
  external_twitch_client_id: 'string | null',
  external_twitch_email_optional: 'boolean | null',
  external_twitch_enabled: 'boolean | null',
  external_twitch_secret: 'string | null',
  external_twitter_client_id: 'string | null',
  external_twitter_email_optional: 'boolean | null',
  external_twitter_enabled: 'boolean | null',
  external_twitter_secret: 'string | null',
  external_x_client_id: 'string | null',
  external_x_email_optional: 'boolean | null',
  external_x_enabled: 'boolean | null',
  external_x_secret: 'string | null',
  external_workos_client_id: 'string | null',
  external_workos_enabled: 'boolean | null',
  external_workos_secret: 'string | null',
  external_workos_url: 'string | null',
  external_web3_solana_enabled: 'boolean | null',
  external_web3_ethereum_enabled: 'boolean | null',
  external_zoom_client_id: 'string | null',
  external_zoom_email_optional: 'boolean | null',
  external_zoom_enabled: 'boolean | null',
  external_zoom_secret: 'string | null',
  hook_custom_access_token_enabled: 'boolean | null',
  hook_custom_access_token_uri: 'string | null',
  hook_custom_access_token_secrets: 'string | null',
  hook_mfa_verification_attempt_enabled: 'boolean | null',
  hook_mfa_verification_attempt_uri: 'string | null',
  hook_mfa_verification_attempt_secrets: 'string | null',
  hook_password_verification_attempt_enabled: 'boolean | null',
  hook_password_verification_attempt_uri: 'string | null',
  hook_password_verification_attempt_secrets: 'string | null',
  hook_send_sms_enabled: 'boolean | null',
  hook_send_sms_uri: 'string | null',
  hook_send_sms_secrets: 'string | null',
  hook_send_email_enabled: 'boolean | null',
  hook_send_email_uri: 'string | null',
  hook_send_email_secrets: 'string | null',
  hook_before_user_created_enabled: 'boolean | null',
  hook_before_user_created_uri: 'string | null',
  hook_before_user_created_secrets: 'string | null',
  hook_after_user_created_enabled: 'boolean | null',
  hook_after_user_created_uri: 'string | null',
  hook_after_user_created_secrets: 'string | null',
  jwt_exp: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  mailer_allow_unverified_email_sign_ins: 'boolean | null',
  mailer_autoconfirm: 'boolean | null',
  mailer_otp_exp: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  mailer_otp_length:
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  mailer_secure_email_change_enabled: 'boolean | null',
  mailer_subjects_confirmation: 'string | null',
  mailer_subjects_email_change: 'string | null',
  mailer_subjects_invite: 'string | null',
  mailer_subjects_magic_link: 'string | null',
  mailer_subjects_reauthentication: 'string | null',
  mailer_subjects_recovery: 'string | null',
  mailer_subjects_password_changed_notification: 'string | null',
  mailer_subjects_email_changed_notification: 'string | null',
  mailer_subjects_phone_changed_notification: 'string | null',
  mailer_subjects_mfa_factor_enrolled_notification: 'string | null',
  mailer_subjects_mfa_factor_unenrolled_notification: 'string | null',
  mailer_subjects_identity_linked_notification: 'string | null',
  mailer_subjects_identity_unlinked_notification: 'string | null',
  mailer_templates_confirmation_content: 'string | null',
  mailer_templates_email_change_content: 'string | null',
  mailer_templates_invite_content: 'string | null',
  mailer_templates_magic_link_content: 'string | null',
  mailer_templates_reauthentication_content: 'string | null',
  mailer_templates_recovery_content: 'string | null',
  mailer_templates_password_changed_notification_content: 'string | null',
  mailer_templates_email_changed_notification_content: 'string | null',
  mailer_templates_phone_changed_notification_content: 'string | null',
  mailer_templates_mfa_factor_enrolled_notification_content: 'string | null',
  mailer_templates_mfa_factor_unenrolled_notification_content: 'string | null',
  mailer_templates_identity_linked_notification_content: 'string | null',
  mailer_templates_identity_unlinked_notification_content: 'string | null',
  mailer_notifications_password_changed_enabled: 'boolean | null',
  mailer_notifications_email_changed_enabled: 'boolean | null',
  mailer_notifications_phone_changed_enabled: 'boolean | null',
  mailer_notifications_mfa_factor_enrolled_enabled: 'boolean | null',
  mailer_notifications_mfa_factor_unenrolled_enabled: 'boolean | null',
  mailer_notifications_identity_linked_enabled: 'boolean | null',
  mailer_notifications_identity_unlinked_enabled: 'boolean | null',
  mfa_max_enrolled_factors:
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  mfa_totp_enroll_enabled: 'boolean | null',
  mfa_totp_verify_enabled: 'boolean | null',
  mfa_phone_enroll_enabled: 'boolean | null',
  mfa_phone_verify_enabled: 'boolean | null',
  mfa_web_authn_enroll_enabled: 'boolean | null',
  mfa_web_authn_verify_enabled: 'boolean | null',
  passkey_enabled: 'boolean',
  webauthn_rp_display_name: 'string | null',
  webauthn_rp_id: 'string | null',
  webauthn_rp_origins: 'string | null',
  mfa_phone_otp_length: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  mfa_phone_template: 'string | null',
  mfa_phone_max_frequency:
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  nimbus_oauth_client_id: 'string | null',
  nimbus_oauth_email_optional: 'boolean | null',
  nimbus_oauth_client_secret: 'string | null',
  password_hibp_enabled: 'boolean | null',
  password_min_length:
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  password_required_characters: type(
    type.enumerated(
      'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789',
      'abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789',
      'abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789:!@#$%^&*()_+-=[]{};\'\\\\:"|<>?,./`~',
      '',
    ),
  ).or('null'),
  rate_limit_anonymous_users:
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  rate_limit_email_sent:
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  rate_limit_sms_sent:
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  rate_limit_token_refresh:
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  rate_limit_verify:
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  rate_limit_otp: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  rate_limit_web3:
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  refresh_token_rotation_enabled: 'boolean | null',
  saml_enabled: 'boolean | null',
  saml_external_url: 'string | null',
  saml_allow_encrypted_assertions: 'boolean | null',
  security_sb_forwarded_for_enabled: 'boolean | null',
  external_email_magic_link_disabled: 'boolean | null',
  security_captcha_enabled: 'boolean | null',
  security_captcha_provider: "'turnstile' | 'hcaptcha' | null",
  security_captcha_secret: 'string | null',
  security_manual_linking_enabled: 'boolean | null',
  security_refresh_token_reuse_interval:
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  security_update_password_require_current_password: 'boolean | null',
  security_update_password_require_reauthentication: 'boolean | null',
  sessions_inactivity_timeout: 'number | null',
  sessions_single_per_user: 'boolean | null',
  sessions_tags: 'string | null',
  sessions_timebox: 'number | null',
  site_url: 'string | null',
  sms_autoconfirm: 'boolean | null',
  sms_max_frequency:
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  sms_messagebird_access_key: 'string | null',
  sms_messagebird_originator: 'string | null',
  sms_otp_exp: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  sms_otp_length: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  sms_provider: "'messagebird' | 'textlocal' | 'twilio' | 'twilio_verify' | 'vonage' | null",
  sms_template: 'string | null',
  sms_test_otp: 'string | null',
  sms_test_otp_valid_until: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  sms_textlocal_api_key: 'string | null',
  sms_textlocal_sender: 'string | null',
  sms_twilio_account_sid: 'string | null',
  sms_twilio_auth_token: 'string | null',
  sms_twilio_content_sid: 'string | null',
  sms_twilio_message_service_sid: 'string | null',
  sms_twilio_verify_account_sid: 'string | null',
  sms_twilio_verify_auth_token: 'string | null',
  sms_twilio_verify_message_service_sid: 'string | null',
  sms_vonage_api_key: 'string | null',
  sms_vonage_api_secret: 'string | null',
  sms_vonage_from: 'string | null',
  smtp_admin_email: type(
    type('string.email').and(
      /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
    ),
  ).or('null'),
  smtp_host: 'string | null',
  smtp_max_frequency:
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  smtp_pass: 'string | null',
  smtp_port: 'string | null',
  smtp_sender_name: 'string | null',
  smtp_user: 'string | null',
  uri_allow_list: 'string | null',
  oauth_server_enabled: 'boolean',
  oauth_server_allow_dynamic_registration: 'boolean',
  oauth_server_authorization_path: 'string | null',
  custom_oauth_enabled: 'boolean',
  custom_oauth_max_providers:
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
}).configure({ ref: 'AuthConfigResponse_Output' })

export type AuthConfigResponseOutput = typeof AuthConfigResponseOutputSchema.infer

export const UpdateAuthConfigBodySchema = type({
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
  'sessions_tags?': type(type('string').and(/^\s*([a-zA-Z0-9_-]+(\s*,+\s*)?)*\s*$/)).or('null'),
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
  'sms_provider?': "'messagebird' | 'textlocal' | 'twilio' | 'twilio_verify' | 'vonage' | null",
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
}).configure({ ref: 'UpdateAuthConfigBody' })

export type UpdateAuthConfigBody = typeof UpdateAuthConfigBodySchema.infer

export const CreateThirdPartyAuthBodySchema = type({
  'oidc_issuer_url?': 'string',
  'jwks_url?': 'string',
  'custom_jwks?': 'unknown',
}).configure({ ref: 'CreateThirdPartyAuthBody' })

export type CreateThirdPartyAuthBody = typeof CreateThirdPartyAuthBodySchema.infer

export const ThirdPartyAuthOutputSchema = type({
  id: type('string.uuid').and(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
  type: 'string',
  'oidc_issuer_url?': 'string | null',
  'jwks_url?': 'string | null',
  'custom_jwks?': 'unknown | null',
  'resolved_jwks?': 'unknown | null',
  inserted_at: 'string',
  updated_at: 'string',
  'resolved_at?': 'string | null',
}).configure({ ref: 'ThirdPartyAuth_Output' })

export type ThirdPartyAuthOutput = typeof ThirdPartyAuthOutputSchema.infer

export const GetProjectAvailableRestoreVersionsResponseOutputSchema = type({
  available_versions: type(
    type({
      version: 'string',
      release_channel: "'internal' | 'alpha' | 'beta' | 'ga' | 'withdrawn' | 'preview'",
      postgres_engine: "'13' | '14' | '15' | '17' | '17-oriole'",
    }),
  ).array(),
}).configure({ ref: 'GetProjectAvailableRestoreVersionsResponse_Output' })

export type GetProjectAvailableRestoreVersionsResponseOutput =
  typeof GetProjectAvailableRestoreVersionsResponseOutputSchema.infer

export const ListProjectAddonsResponseOutputSchema = type({
  selected_addons: type(
    type({
      type: "'custom_domain' | 'compute_instance' | 'pitr' | 'ipv4' | 'auth_mfa_phone' | 'auth_mfa_web_authn' | 'log_drain' | 'etl_pipeline'",
      variant: type({
        id: type(
          type(
            type(
              type(
                type(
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
              ).or("'auth_mfa_phone_default'"),
            ).or("'auth_mfa_web_authn_default'"),
          ).or("'log_drain_default'"),
        ).or("'etl_pipeline_default'"),
        name: 'string',
        price: type({
          description: 'string',
          type: "'fixed' | 'usage'",
          interval: "'monthly' | 'hourly'",
          amount: 'number',
        }),
        'meta?': JsonValueOutputSchema,
      }),
    }),
  ).array(),
  available_addons: type(
    type({
      type: "'custom_domain' | 'compute_instance' | 'pitr' | 'ipv4' | 'auth_mfa_phone' | 'auth_mfa_web_authn' | 'log_drain' | 'etl_pipeline'",
      name: 'string',
      variants: type(
        type({
          id: type(
            type(
              type(
                type(
                  type(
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
                ).or("'auth_mfa_phone_default'"),
              ).or("'auth_mfa_web_authn_default'"),
            ).or("'log_drain_default'"),
          ).or("'etl_pipeline_default'"),
          name: 'string',
          price: type({
            description: 'string',
            type: "'fixed' | 'usage'",
            interval: "'monthly' | 'hourly'",
            amount: 'number',
          }),
          'meta?': JsonValueOutputSchema,
        }),
      ).array(),
    }),
  ).array(),
}).configure({ ref: 'ListProjectAddonsResponse_Output' })

export type ListProjectAddonsResponseOutput = typeof ListProjectAddonsResponseOutputSchema.infer

export const ApplyProjectAddonBodySchema = type({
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
}).configure({ ref: 'ApplyProjectAddonBody' })

export type ApplyProjectAddonBody = typeof ApplyProjectAddonBodySchema.infer

export const ProjectClaimTokenResponseOutputSchema = type({
  token_alias: 'string',
  expires_at: 'string',
  created_at: 'string',
  created_by: type('string.uuid').and(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
}).configure({ ref: 'ProjectClaimTokenResponse_Output' })

export type ProjectClaimTokenResponseOutput = typeof ProjectClaimTokenResponseOutputSchema.infer

export const CreateProjectClaimTokenResponseOutputSchema = type({
  token: 'string',
  token_alias: 'string',
  expires_at: 'string',
  created_at: 'string',
  created_by: type('string.uuid').and(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
}).configure({ ref: 'CreateProjectClaimTokenResponse_Output' })

export type CreateProjectClaimTokenResponseOutput =
  typeof CreateProjectClaimTokenResponseOutputSchema.infer

export const V1ProjectAdvisorsResponseOutputSchema = type({
  lints: type(
    type({
      name: type.enumerated(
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
      ),
      title: 'string',
      level: "'ERROR' | 'WARN' | 'INFO'",
      facing: "'EXTERNAL'",
      categories: type("'PERFORMANCE' | 'SECURITY' | 'HEALTH'").array(),
      description: 'string',
      detail: 'string',
      remediation: 'string',
      'metadata?': type({
        'schema?': 'string',
        'name?': 'string',
        'entity?': 'string',
        'type?':
          "'table' | 'view' | 'materialized view' | 'foreign table' | 'auth' | 'function' | 'extension' | 'compliance' | 'health'",
        'fkey_name?': 'string',
        'fkey_columns?': 'number[]',
      }),
      cache_key: 'string',
      'observed_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
      ),
    }),
  ).array(),
}).configure({ ref: 'V1ProjectAdvisorsResponse_Output' })

export type V1ProjectAdvisorsResponseOutput = typeof V1ProjectAdvisorsResponseOutputSchema.infer

export const AnalyticsResponseOutputSchema = type({
  'result?': 'unknown[]',
  'error?': type('string').or(
    type({
      code: 'number',
      errors: type(
        type({
          domain: 'string',
          location: 'string',
          locationType: 'string',
          message: 'string',
          reason: 'string',
        }),
      ).array(),
      message: 'string',
      status: 'string',
    }),
  ),
}).configure({ ref: 'AnalyticsResponse_Output' })

export type AnalyticsResponseOutput = typeof AnalyticsResponseOutputSchema.infer

export const V1PostProjectLogsBodySchema = type({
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
  '+': 'reject',
})
  .describe('Request body for searching project logs with POST body')
  .configure({ ref: 'V1PostProjectLogsBody' })

export type V1PostProjectLogsBody = typeof V1PostProjectLogsBodySchema.infer

export const V1GetUsageApiCountResponseOutputSchema = type({
  'result?': type(
    type({
      timestamp: type('string').and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z)|(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?)$/,
      ),
      total_auth_requests: 'number',
      total_realtime_requests: 'number',
      total_rest_requests: 'number',
      total_storage_requests: 'number',
    }),
  ).array(),
  'error?': type('string').or(
    type({
      code: 'number',
      errors: type(
        type({
          domain: 'string',
          location: 'string',
          locationType: 'string',
          message: 'string',
          reason: 'string',
        }),
      ).array(),
      message: 'string',
      status: 'string',
    }),
  ),
}).configure({ ref: 'V1GetUsageApiCountResponse_Output' })

export type V1GetUsageApiCountResponseOutput = typeof V1GetUsageApiCountResponseOutputSchema.infer

export const V1GetUsageApiRequestsCountResponseOutputSchema = type({
  'result?': type(type({ count: 'number' })).array(),
  'error?': type('string').or(
    type({
      code: 'number',
      errors: type(
        type({
          domain: 'string',
          location: 'string',
          locationType: 'string',
          message: 'string',
          reason: 'string',
        }),
      ).array(),
      message: 'string',
      status: 'string',
    }),
  ),
}).configure({ ref: 'V1GetUsageApiRequestsCountResponse_Output' })

export type V1GetUsageApiRequestsCountResponseOutput =
  typeof V1GetUsageApiRequestsCountResponseOutputSchema.infer

export const CreateRoleBodySchema = type({ read_only: 'boolean' }).configure({
  ref: 'CreateRoleBody',
})

export type CreateRoleBody = typeof CreateRoleBodySchema.infer

export const CreateRoleResponseOutputSchema = type({
  role: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  password: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  ttl_seconds: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 9007199254740991n || ctx.mustBe('at most 9007199254740991')),
}).configure({ ref: 'CreateRoleResponse_Output' })

export type CreateRoleResponseOutput = typeof CreateRoleResponseOutputSchema.infer

export const DeleteRolesResponseOutputSchema = type({ message: "'ok'" }).configure({
  ref: 'DeleteRolesResponse_Output',
})

export type DeleteRolesResponseOutput = typeof DeleteRolesResponseOutputSchema.infer

export const V1ListMigrationsResponseOutputSchema = type(
  type({ version: 'string', 'name?': 'string' }),
)
  .array()
  .configure({ ref: 'V1ListMigrationsResponse_Output' })

export type V1ListMigrationsResponseOutput = typeof V1ListMigrationsResponseOutputSchema.infer

export const V1CreateMigrationBodySchema = type({
  query: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'name?': 'string',
  'rollback?': 'string',
}).configure({ ref: 'V1CreateMigrationBody' })

export type V1CreateMigrationBody = typeof V1CreateMigrationBodySchema.infer

export const V1UpsertMigrationBodySchema = type({
  query: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'name?': 'string',
  'rollback?': 'string',
}).configure({ ref: 'V1UpsertMigrationBody' })

export type V1UpsertMigrationBody = typeof V1UpsertMigrationBodySchema.infer

export const V1GetMigrationResponseOutputSchema = type({
  version: 'string',
  'name?': 'string',
  'statements?': 'string[]',
  'rollback?': 'string[]',
  'created_by?': 'string',
  'idempotency_key?': 'string',
}).configure({ ref: 'V1GetMigrationResponse_Output' })

export type V1GetMigrationResponseOutput = typeof V1GetMigrationResponseOutputSchema.infer

export const V1PatchMigrationBodySchema = type({
  'name?': 'string',
  'rollback?': 'string',
}).configure({ ref: 'V1PatchMigrationBody' })

export type V1PatchMigrationBody = typeof V1PatchMigrationBodySchema.infer

export const V1RunQueryBodySchema = type({
  query: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'parameters?': 'unknown[]',
  'read_only?': 'boolean',
  'disable_statement_timeout?': type('boolean').describe(
    'Disable statement timeout for the query. Role-based or global timeout \n        still apply https://supabase.com/docs/guides/database/postgres/timeouts',
  ),
}).configure({ ref: 'V1RunQueryBody' })

export type V1RunQueryBody = typeof V1RunQueryBodySchema.infer

export const V1ReadOnlyQueryBodySchema = type({
  query: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'parameters?': 'unknown[]',
  'disable_statement_timeout?': type('boolean').describe(
    'Disable statement timeout for the query. Role-based or global timeout \n        still apply https://supabase.com/docs/guides/database/postgres/timeouts',
  ),
}).configure({ ref: 'V1ReadOnlyQueryBody' })

export type V1ReadOnlyQueryBody = typeof V1ReadOnlyQueryBodySchema.infer

export const GetProjectDbMetadataResponseOutputSchema = type({
  databases: type(
    type({ name: 'string', schemas: type(type({ name: 'string' })).array() }),
  ).array(),
}).configure({ ref: 'GetProjectDbMetadataResponse_Output' })

export type GetProjectDbMetadataResponseOutput =
  typeof GetProjectDbMetadataResponseOutputSchema.infer

export const V1UpdatePasswordBodySchema = type({
  password: type('string').narrow(
    (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
  ),
}).configure({ ref: 'V1UpdatePasswordBody' })

export type V1UpdatePasswordBody = typeof V1UpdatePasswordBodySchema.infer

export const V1UpdatePasswordResponseOutputSchema = type({ message: 'string' }).configure({
  ref: 'V1UpdatePasswordResponse_Output',
})

export type V1UpdatePasswordResponseOutput = typeof V1UpdatePasswordResponseOutputSchema.infer

export const JitAccessResponseOutputSchema = type({
  'user_id?': type('string.uuid').and(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
  user_roles: type(
    type({
      role: 'string',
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
}).configure({ ref: 'JitAccessResponse_Output' })

export type JitAccessResponseOutput = typeof JitAccessResponseOutputSchema.infer

export const AuthorizeJitAccessBodySchema = type({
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
}).configure({ ref: 'AuthorizeJitAccessBody' })

export type AuthorizeJitAccessBody = typeof AuthorizeJitAccessBodySchema.infer

export const JitAuthorizeAccessResponseOutputSchema = type({
  'user_id?': type('string.uuid').and(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
  'act?': 'string',
  user_role: type({
    role: 'string',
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
}).configure({ ref: 'JitAuthorizeAccessResponse_Output' })

export type JitAuthorizeAccessResponseOutput = typeof JitAuthorizeAccessResponseOutputSchema.infer

export const JitListAccessResponseOutputSchema = type({
  items: type(
    type(
      type({
        user_id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        primary_email: 'string | null',
        invite_id: 'null',
        expires_at: 'null',
        user_roles: type(
          type({
            role: 'string',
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
    ).or(
      type({
        user_id: 'null',
        primary_email: 'string',
        invite_id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        expires_at: 'string',
        user_roles: type(
          type({
            role: 'string',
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
    ),
  ).array(),
}).configure({ ref: 'JitListAccessResponse_Output' })

export type JitListAccessResponseOutput = typeof JitListAccessResponseOutputSchema.infer

export const UpdateJitAccessBodySchema = type({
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
}).configure({ ref: 'UpdateJitAccessBody' })

export type UpdateJitAccessBody = typeof UpdateJitAccessBodySchema.infer

export const InviteExternalUserJitAccessBodySchema = type({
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
}).configure({ ref: 'InviteExternalUserJitAccessBody' })

export type InviteExternalUserJitAccessBody = typeof InviteExternalUserJitAccessBodySchema.infer

export const InviteExternalUserJitResponseOutputSchema = type({
  email: type('string.email').and(
    /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
  ),
  invite_id: type('string.uuid').and(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
  user_roles: type(
    type({
      role: 'string',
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
}).configure({ ref: 'InviteExternalUserJitResponse_Output' })

export type InviteExternalUserJitResponseOutput =
  typeof InviteExternalUserJitResponseOutputSchema.infer

export const AcceptInviteExternalUserJitAccessBodySchema = type({
  email: type('string.email')
    .and(
      /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
    )
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
  token: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).configure({ ref: 'AcceptInviteExternalUserJitAccessBody' })

export type AcceptInviteExternalUserJitAccessBody =
  typeof AcceptInviteExternalUserJitAccessBodySchema.infer

export const FunctionResponseOutputSchema = type({
  id: 'string',
  slug: 'string',
  name: 'string',
  status: "'ACTIVE' | 'REMOVED' | 'THROTTLED'",
  version: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= -9007199254740991n || ctx.mustBe('at least -9007199254740991'))
    .narrow((data, ctx) => data <= 9007199254740991n || ctx.mustBe('at most 9007199254740991')),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= -9007199254740991n || ctx.mustBe('at least -9007199254740991'))
    .narrow((data, ctx) => data <= 9007199254740991n || ctx.mustBe('at most 9007199254740991')),
  'verify_jwt?': 'boolean',
  'import_map?': 'boolean',
  'entrypoint_path?': 'string',
  'import_map_path?': 'string',
  'ezbr_sha256?': 'string',
}).configure({ ref: 'FunctionResponse_Output' })

export type FunctionResponseOutput = typeof FunctionResponseOutputSchema.infer

export const V1CreateFunctionBodySchema = type({
  slug: type('string').and(/^[A-Za-z][A-Za-z0-9_-]*$/),
  name: 'string',
  body: 'string',
  'verify_jwt?': 'boolean',
}).configure({ ref: 'V1CreateFunctionBody' })

export type V1CreateFunctionBody = typeof V1CreateFunctionBodySchema.infer

export const BulkUpdateFunctionBodySchema = type(
  type({
    id: 'string',
    slug: type('string').and(/^[A-Za-z][A-Za-z0-9_-]*$/),
    name: 'string',
    status: "'ACTIVE' | 'REMOVED' | 'THROTTLED'",
    version: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
    'created_at?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= -9007199254740991n || ctx.mustBe('at least -9007199254740991'))
      .narrow((data, ctx) => data <= 9007199254740991n || ctx.mustBe('at most 9007199254740991')),
    'verify_jwt?': 'boolean',
    'import_map?': 'boolean',
    'entrypoint_path?': 'string',
    'import_map_path?': 'string',
    'ezbr_sha256?': 'string',
  }),
)
  .array()
  .configure({ ref: 'BulkUpdateFunctionBody' })

export type BulkUpdateFunctionBody = typeof BulkUpdateFunctionBodySchema.infer

export const BulkUpdateFunctionResponseOutputSchema = type({
  functions: type(
    type({
      id: 'string',
      slug: 'string',
      name: 'string',
      status: "'ACTIVE' | 'REMOVED' | 'THROTTLED'",
      version: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
      created_at: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data >= -9007199254740991n || ctx.mustBe('at least -9007199254740991'),
        )
        .narrow((data, ctx) => data <= 9007199254740991n || ctx.mustBe('at most 9007199254740991')),
      updated_at: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow(
          (data, ctx) => data >= -9007199254740991n || ctx.mustBe('at least -9007199254740991'),
        )
        .narrow((data, ctx) => data <= 9007199254740991n || ctx.mustBe('at most 9007199254740991')),
      'verify_jwt?': 'boolean',
      'import_map?': 'boolean',
      'entrypoint_path?': 'string',
      'import_map_path?': 'string',
      'ezbr_sha256?': 'string',
    }),
  ).array(),
}).configure({ ref: 'BulkUpdateFunctionResponse_Output' })

export type BulkUpdateFunctionResponseOutput = typeof BulkUpdateFunctionResponseOutputSchema.infer

export const FunctionDeployBodySchema = type({
  file: 'File[]',
  metadata: type({
    entrypoint_path: 'string',
    'import_map_path?': 'string',
    'static_patterns?': 'string[]',
    'verify_jwt?': 'boolean',
    'name?': 'string',
  }),
}).configure({ ref: 'FunctionDeployBody' })

export type FunctionDeployBody = typeof FunctionDeployBodySchema.infer

export const DeployFunctionResponseOutputSchema = type({
  id: 'string',
  slug: 'string',
  name: 'string',
  status: "'ACTIVE' | 'REMOVED' | 'THROTTLED'",
  version: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= -9007199254740991n || ctx.mustBe('at least -9007199254740991'))
    .narrow((data, ctx) => data <= 9007199254740991n || ctx.mustBe('at most 9007199254740991')),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= -9007199254740991n || ctx.mustBe('at least -9007199254740991'))
    .narrow((data, ctx) => data <= 9007199254740991n || ctx.mustBe('at most 9007199254740991')),
  'verify_jwt?': 'boolean',
  'import_map?': 'boolean',
  'entrypoint_path?': 'string',
  'import_map_path?': 'string',
  'ezbr_sha256?': 'string',
}).configure({ ref: 'DeployFunctionResponse_Output' })

export type DeployFunctionResponseOutput = typeof DeployFunctionResponseOutputSchema.infer

export const FunctionSlugResponseOutputSchema = type({
  id: 'string',
  slug: 'string',
  name: 'string',
  status: "'ACTIVE' | 'REMOVED' | 'THROTTLED'",
  version: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= -9007199254740991n || ctx.mustBe('at least -9007199254740991'))
    .narrow((data, ctx) => data <= 9007199254740991n || ctx.mustBe('at most 9007199254740991')),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= -9007199254740991n || ctx.mustBe('at least -9007199254740991'))
    .narrow((data, ctx) => data <= 9007199254740991n || ctx.mustBe('at most 9007199254740991')),
  'verify_jwt?': 'boolean',
  'import_map?': 'boolean',
  'entrypoint_path?': 'string',
  'import_map_path?': 'string',
  'ezbr_sha256?': 'string',
}).configure({ ref: 'FunctionSlugResponse_Output' })

export type FunctionSlugResponseOutput = typeof FunctionSlugResponseOutputSchema.infer

export const StreamableFileSchema = type({}).configure({ ref: 'StreamableFile' })

export type StreamableFile = typeof StreamableFileSchema.infer

export const V1UpdateFunctionBodyJsonSchema = type({
  'name?': 'string',
  'body?': 'string',
  'verify_jwt?': 'boolean',
}).configure({ ref: 'V1UpdateFunctionBodyJson' })

export type V1UpdateFunctionBodyJson = typeof V1UpdateFunctionBodyJsonSchema.infer

export const V1UpdateFunctionBodyEszipSchema = type('File')
  .describe(
    "Raw Brotli-compressed ESZIP binary file.\n\n**Validation requirements** - The file must start with the four magic bytes `EZBR` (hex: `45 5A 42 52`).\n- The `ezbr_sha256` query parameter must contain the SHA-256 hash of the uploaded ESZIP payload.\n\n**Example**\n```javascript\nimport { readFile } from 'node:fs/promises';\nimport { brotliCompress } from 'node:zlib';\nimport { promisify } from 'node:util';\nimport { createHash } from 'node:crypto';\n\nconst compress = promisify(brotliCompress);\nconst marker = Buffer.from('EZBR', 'ascii');\n\nconst file = await readFile('./function.eszip');\nconst compressed = await compress(file);\n\nconst payload = Buffer.concat([marker, compressed]);\n\nconst ezbr_sha256 = createHash('sha256')\n  .update(payload)\n  .digest('hex');\n\nconsole.log(ezbr_sha256);\n```\n\n",
  )
  .configure({ ref: 'V1UpdateFunctionBodyEszip' })

export type V1UpdateFunctionBodyEszip = typeof V1UpdateFunctionBodyEszipSchema.infer

export const V1StorageBucketResponseOutputSchema = type({
  id: 'string',
  name: 'string',
  owner: 'string',
  created_at: 'string',
  updated_at: 'string',
  public: 'boolean',
}).configure({ ref: 'V1StorageBucketResponse_Output' })

export type V1StorageBucketResponseOutput = typeof V1StorageBucketResponseOutputSchema.infer

export const DiskResponseOutputSchema = type({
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
  'last_modified_at?': 'string',
}).configure({ ref: 'DiskResponse_Output' })

export type DiskResponseOutput = typeof DiskResponseOutputSchema.infer

export const DiskRequestBodySchema = type({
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
}).configure({ ref: 'DiskRequestBody' })

export type DiskRequestBody = typeof DiskRequestBodySchema.infer

export const DiskUtilMetricsResponseOutputSchema = type({
  timestamp: 'string',
  metrics: type({ fs_size_bytes: 'number', fs_avail_bytes: 'number', fs_used_bytes: 'number' }),
}).configure({ ref: 'DiskUtilMetricsResponse_Output' })

export type DiskUtilMetricsResponseOutput = typeof DiskUtilMetricsResponseOutputSchema.infer

export const DiskAutoscaleConfigOutputSchema = type({
  growth_percent: type('number.integer > 0 & number.integer <= 9007199254740991 | null').describe(
    'Growth percentage for disk autoscaling',
  ),
  min_increment_gb: type('number.integer > 0 & number.integer <= 9007199254740991 | null').describe(
    'Minimum increment size for disk autoscaling in GB',
  ),
  max_size_gb: type('number.integer > 0 & number.integer <= 9007199254740991 | null').describe(
    'Maximum limit the disk size will grow to in GB',
  ),
}).configure({ ref: 'DiskAutoscaleConfig_Output' })

export type DiskAutoscaleConfigOutput = typeof DiskAutoscaleConfigOutputSchema.infer

export const StorageConfigResponseOutputSchema = type({
  fileSizeLimit: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= -9007199254740991n || ctx.mustBe('at least -9007199254740991'))
    .narrow((data, ctx) => data <= 9007199254740991n || ctx.mustBe('at most 9007199254740991')),
  features: type({
    imageTransformation: type({ enabled: 'boolean' }),
    s3Protocol: type({ enabled: 'boolean' }),
    purgeCache: type({ enabled: 'boolean' }),
    icebergCatalog: type({
      enabled: 'boolean',
      maxNamespaces: 'number.integer >= 0 & number.integer <= 9007199254740991',
      maxTables: 'number.integer >= 0 & number.integer <= 9007199254740991',
      maxCatalogs: 'number.integer >= 0 & number.integer <= 9007199254740991',
    }),
    vectorBuckets: type({
      enabled: 'boolean',
      maxBuckets: 'number.integer >= 0 & number.integer <= 9007199254740991',
      maxIndexes: 'number.integer >= 0 & number.integer <= 9007199254740991',
    }),
  }),
  capabilities: type({
    list_v2: 'boolean',
    iceberg_catalog: 'boolean',
    object_versioning: 'boolean',
  }),
  external: type({ upstreamTarget: "'main' | 'canary'" }),
  migrationVersion: 'string | null',
}).configure({ ref: 'StorageConfigResponse_Output' })

export type StorageConfigResponseOutput = typeof StorageConfigResponseOutputSchema.infer

export const UpdateStorageConfigBodySchema = type({
  'fileSizeLimit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
  '+': 'reject',
}).configure({ ref: 'UpdateStorageConfigBody' })

export type UpdateStorageConfigBody = typeof UpdateStorageConfigBodySchema.infer

export const V1PgbouncerConfigResponseOutputSchema = type({
  'default_pool_size?': 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  'ignore_startup_parameters?': 'string',
  'max_client_conn?': 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  'pool_mode?': "'transaction' | 'session' | 'statement'",
  'connection_string?': 'string',
  'server_idle_timeout?':
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  'server_lifetime?': 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  'query_wait_timeout?': 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  'reserve_pool_size?': 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
}).configure({ ref: 'V1PgbouncerConfigResponse_Output' })

export type V1PgbouncerConfigResponseOutput = typeof V1PgbouncerConfigResponseOutputSchema.infer

export const SupavisorConfigResponseOutputSchema = type({
  identifier: 'string',
  database_type: "'PRIMARY' | 'READ_REPLICA'",
  is_using_scram_auth: 'boolean',
  db_user: 'string',
  db_host: 'string',
  db_port: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  db_name: 'string',
  connection_string: 'string',
  connectionString: type('string').describe('Use connection_string instead'),
  default_pool_size:
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  max_client_conn:
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  pool_mode: "'transaction' | 'session'",
}).configure({ ref: 'SupavisorConfigResponse_Output' })

export type SupavisorConfigResponseOutput = typeof SupavisorConfigResponseOutputSchema.infer

export const UpdateSupavisorConfigBodySchema = type({
  'default_pool_size?': 'number.integer >= 0 & number.integer <= 3000 | null',
  'pool_mode?': type("'transaction' | 'session'").describe('Dedicated pooler mode for the project'),
}).configure({ ref: 'UpdateSupavisorConfigBody' })

export type UpdateSupavisorConfigBody = typeof UpdateSupavisorConfigBodySchema.infer

export const UpdateSupavisorConfigResponseOutputSchema = type({
  default_pool_size:
    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
  pool_mode: 'string',
}).configure({ ref: 'UpdateSupavisorConfigResponse_Output' })

export type UpdateSupavisorConfigResponseOutput =
  typeof UpdateSupavisorConfigResponseOutputSchema.infer

export const PostgresConfigResponseOutputSchema = type({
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
  'max_wal_senders?': 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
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
}).configure({ ref: 'PostgresConfigResponse_Output' })

export type PostgresConfigResponseOutput = typeof PostgresConfigResponseOutputSchema.infer

export const UpdatePostgresConfigBodySchema = type({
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
  'max_wal_senders?': 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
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
  '+': 'reject',
}).configure({ ref: 'UpdatePostgresConfigBody' })

export type UpdatePostgresConfigBody = typeof UpdatePostgresConfigBodySchema.infer

export const RealtimeConfigResponseOutputSchema = type({
  private_only: type('boolean | null').describe('Whether to only allow private channels'),
  connection_pool: type('number.integer >= 1 & number.integer <= 100 | null').describe(
    'Sets connection pool size for Realtime Authorization',
  ),
  postgres_changes_pool: type('number.integer >= 1 & number.integer <= 100 | null').describe(
    'Sets connection pool size used to create Postgres Changes subscriptions',
  ),
  max_concurrent_users: type('number.integer >= 1 & number.integer <= 300000 | null').describe(
    'Sets maximum number of concurrent users rate limit',
  ),
  max_events_per_second: type('number.integer >= 1 & number.integer <= 50000 | null').describe(
    'Sets maximum number of events per second rate per channel limit',
  ),
  max_bytes_per_second: type('number.integer >= 1 & number.integer <= 10000000 | null').describe(
    'Sets maximum number of bytes per second rate per channel limit',
  ),
  max_channels_per_client: type('number.integer >= 1 & number.integer <= 10000 | null').describe(
    'Sets maximum number of channels per client rate limit',
  ),
  max_joins_per_second: type('number.integer >= 1 & number.integer <= 5000 | null').describe(
    'Sets maximum number of joins per second rate limit',
  ),
  max_presence_events_per_second: type(
    'number.integer >= 1 & number.integer <= 5000 | null',
  ).describe('Sets maximum number of presence events per second rate limit'),
  max_payload_size_in_kb: type('number.integer >= 1 & number.integer <= 10000 | null').describe(
    'Sets maximum number of payload size in KB rate limit',
  ),
  suspend: type('boolean | null').describe(
    'Disables the Realtime service for this project when true. Set to false to re-enable it.',
  ),
  presence_enabled: type('boolean').describe('Whether to enable presence'),
  admin_suspended_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('If set, the Realtime service has been suspended by an admin.'),
}).configure({ ref: 'RealtimeConfigResponse_Output' })

export type RealtimeConfigResponseOutput = typeof RealtimeConfigResponseOutputSchema.infer

export const UpdateRealtimeConfigBodySchema = type({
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
  'max_presence_events_per_second?': type('number.integer >= 1 & number.integer <= 5000').describe(
    'Sets maximum number of presence events per second rate limit',
  ),
  'max_payload_size_in_kb?': type('number.integer >= 1 & number.integer <= 10000').describe(
    'Sets maximum number of payload size in KB rate limit',
  ),
  'suspend?': type('boolean').describe(
    'Disables the Realtime service for this project when true. Set to false to re-enable it.',
  ),
  'presence_enabled?': type('boolean').describe('Whether to enable presence'),
  '+': 'reject',
}).configure({ ref: 'UpdateRealtimeConfigBody' })

export type UpdateRealtimeConfigBody = typeof UpdateRealtimeConfigBodySchema.infer

export const CreateProviderBodySchema = type({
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
}).configure({ ref: 'CreateProviderBody' })

export type CreateProviderBody = typeof CreateProviderBodySchema.infer

export const CreateProviderResponseOutputSchema = type({
  id: 'string',
  'domains?': type(
    type({ 'domain?': 'string', 'created_at?': 'string', 'updated_at?': 'string' }),
  ).array(),
  'created_at?': 'string',
  'updated_at?': 'string',
  'saml?': type({
    entity_id: 'string',
    'metadata_url?': 'string',
    'metadata_xml?': 'string',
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
    'dedicated_scope?': 'boolean | null',
  }),
}).configure({ ref: 'CreateProviderResponse_Output' })

export type CreateProviderResponseOutput = typeof CreateProviderResponseOutputSchema.infer

export const ListProvidersResponseOutputSchema = type({
  items: type(
    type({
      id: 'string',
      'domains?': type(
        type({ 'domain?': 'string', 'created_at?': 'string', 'updated_at?': 'string' }),
      ).array(),
      'created_at?': 'string',
      'updated_at?': 'string',
      'saml?': type({
        entity_id: 'string',
        'metadata_url?': 'string',
        'metadata_xml?': 'string',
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
        'dedicated_scope?': 'boolean | null',
      }),
    }),
  ).array(),
}).configure({ ref: 'ListProvidersResponse_Output' })

export type ListProvidersResponseOutput = typeof ListProvidersResponseOutputSchema.infer

export const GetProviderResponseOutputSchema = type({
  id: 'string',
  'domains?': type(
    type({ 'domain?': 'string', 'created_at?': 'string', 'updated_at?': 'string' }),
  ).array(),
  'created_at?': 'string',
  'updated_at?': 'string',
  'saml?': type({
    entity_id: 'string',
    'metadata_url?': 'string',
    'metadata_xml?': 'string',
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
    'dedicated_scope?': 'boolean | null',
  }),
}).configure({ ref: 'GetProviderResponse_Output' })

export type GetProviderResponseOutput = typeof GetProviderResponseOutputSchema.infer

export const UpdateProviderBodySchema = type({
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
}).configure({ ref: 'UpdateProviderBody' })

export type UpdateProviderBody = typeof UpdateProviderBodySchema.infer

export const UpdateProviderResponseOutputSchema = type({
  id: 'string',
  'domains?': type(
    type({ 'domain?': 'string', 'created_at?': 'string', 'updated_at?': 'string' }),
  ).array(),
  'created_at?': 'string',
  'updated_at?': 'string',
  'saml?': type({
    entity_id: 'string',
    'metadata_url?': 'string',
    'metadata_xml?': 'string',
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
}).configure({ ref: 'UpdateProviderResponse_Output' })

export type UpdateProviderResponseOutput = typeof UpdateProviderResponseOutputSchema.infer

export const DeleteProviderResponseOutputSchema = type({
  id: 'string',
  'domains?': type(
    type({ 'domain?': 'string', 'created_at?': 'string', 'updated_at?': 'string' }),
  ).array(),
  'created_at?': 'string',
  'updated_at?': 'string',
  'saml?': type({
    entity_id: 'string',
    'metadata_url?': 'string',
    'metadata_xml?': 'string',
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
    'dedicated_scope?': 'boolean | null',
  }),
}).configure({ ref: 'DeleteProviderResponse_Output' })

export type DeleteProviderResponseOutput = typeof DeleteProviderResponseOutputSchema.infer

export const V1BackupsResponseOutputSchema = type({
  region: 'string',
  walg_enabled: 'boolean',
  pitr_enabled: 'boolean',
  backups: type(
    type({
      id: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
      is_physical_backup: 'boolean',
      status: "'COMPLETED' | 'FAILED' | 'PENDING' | 'REMOVED' | 'ARCHIVED' | 'CANCELLED'",
      inserted_at: 'string',
    }),
  ).array(),
  physical_backup_data: type({
    'earliest_physical_backup_date_unix?':
      'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
    'latest_physical_backup_date_unix?':
      'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
  }),
}).configure({ ref: 'V1BackupsResponse_Output' })

export type V1BackupsResponseOutput = typeof V1BackupsResponseOutputSchema.infer

export const V1RestorePitrBodySchema = type({
  recovery_time_target_unix: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
    .narrow((data, ctx) => data <= 9007199254740991n || ctx.mustBe('at most 9007199254740991')),
}).configure({ ref: 'V1RestorePitrBody' })

export type V1RestorePitrBody = typeof V1RestorePitrBodySchema.infer

export const V1RestorePointPostBodySchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
}).configure({ ref: 'V1RestorePointPostBody' })

export type V1RestorePointPostBody = typeof V1RestorePointPostBodySchema.infer

export const V1RestorePointResponseSchema = type({
  name: 'string',
  status: "'AVAILABLE' | 'PENDING' | 'REMOVED' | 'FAILED'",
  completed_on: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
}).configure({ ref: 'V1RestorePointResponse' })

export type V1RestorePointResponse = typeof V1RestorePointResponseSchema.infer

export const V1RestoreBackupBodySchema = type({
  id: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
}).configure({ ref: 'V1RestoreBackupBody' })

export type V1RestoreBackupBody = typeof V1RestoreBackupBodySchema.infer

export const V1BackupScheduleResponseOutputSchema = type({
  schedule_for: type('string')
    .and(/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?$/)
    .describe('Time of day to schedule daily backups, in UTC. Format: HH:MM:SS.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .and(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
    .describe('Timestamp of when the backup schedule was last updated.'),
}).configure({ ref: 'V1BackupScheduleResponse_Output' })

export type V1BackupScheduleResponseOutput = typeof V1BackupScheduleResponseOutputSchema.infer

export const V1UpdateBackupScheduleBodySchema = type({
  schedule_for: type('string')
    .and(/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?$/)
    .describe('Time of day to schedule daily backups, in UTC. Format: HH:MM:SS.'),
}).configure({ ref: 'V1UpdateBackupScheduleBody' })

export type V1UpdateBackupScheduleBody = typeof V1UpdateBackupScheduleBodySchema.infer

export const V1UndoBodySchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
}).configure({ ref: 'V1UndoBody' })

export type V1UndoBody = typeof V1UndoBodySchema.infer

export const V1ListEntitlementsResponseOutputSchema = type({
  entitlements: type(
    type({
      feature: type({
        key: type.enumerated(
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
        ),
        type: "'boolean' | 'numeric' | 'set'",
      }),
      hasAccess: 'boolean',
      type: "'boolean' | 'numeric' | 'set'",
      config: type(
        type(type({ enabled: 'boolean' })).or(
          type({ enabled: 'boolean', value: 'number', unlimited: 'boolean', unit: 'string' }),
        ),
      ).or(type({ enabled: 'boolean', set: 'string[]' })),
    }),
  ).array(),
}).configure({ ref: 'V1ListEntitlementsResponse_Output' })

export type V1ListEntitlementsResponseOutput = typeof V1ListEntitlementsResponseOutputSchema.infer

export const V1OrganizationMemberResponseOutputSchema = type({
  user_id: 'string',
  user_name: 'string',
  'email?': 'string',
  'role_name?': 'string',
  mfa_enabled: 'boolean',
  avatar_url: 'string | null',
}).configure({ ref: 'V1OrganizationMemberResponse_Output' })

export type V1OrganizationMemberResponseOutput =
  typeof V1OrganizationMemberResponseOutputSchema.infer

export const V1OrganizationSlugResponseOutputSchema = type({
  id: 'string',
  name: 'string',
  'plan?': "'free' | 'pro' | 'team' | 'enterprise' | 'platform'",
  opt_in_tags: type(
    "'AI_SQL_GENERATOR_OPT_IN' | 'AI_DATA_GENERATOR_OPT_IN' | 'AI_LOG_GENERATOR_OPT_IN'",
  ).array(),
  allowed_release_channels: type(
    "'internal' | 'alpha' | 'beta' | 'ga' | 'withdrawn' | 'preview'",
  ).array(),
}).configure({ ref: 'V1OrganizationSlugResponse_Output' })

export type V1OrganizationSlugResponseOutput = typeof V1OrganizationSlugResponseOutputSchema.infer

export const OrganizationProjectClaimResponseOutputSchema = type({
  project: type({ ref: 'string', name: 'string' }),
  preview: type({
    valid: 'boolean',
    warnings: type(type({ key: 'string', message: 'string' })).array(),
    errors: type(type({ key: 'string', message: 'string' })).array(),
    info: type(type({ key: 'string', message: 'string' })).array(),
    members_exceeding_free_project_limit: type(type({ name: 'string', limit: 'number' })).array(),
    source_subscription_plan: "'free' | 'pro' | 'team' | 'enterprise' | 'platform'",
    target_subscription_plan: "'free' | 'pro' | 'team' | 'enterprise' | 'platform' | null",
  }),
  expires_at: 'string',
  created_at: 'string',
  created_by: type('string.uuid').and(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
}).configure({ ref: 'OrganizationProjectClaimResponse_Output' })

export type OrganizationProjectClaimResponseOutput =
  typeof OrganizationProjectClaimResponseOutputSchema.infer

export const OrganizationProjectsResponseOutputSchema = type({
  projects: type(
    type({
      ref: 'string',
      name: 'string',
      cloud_provider: 'string',
      region: 'string',
      is_branch: 'boolean',
      status: type.enumerated(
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
      ),
      inserted_at: 'string',
      databases: type(
        type({
          'infra_compute_size?': type.enumerated(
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
          region: 'string',
          status:
            "'ACTIVE_HEALTHY' | 'ACTIVE_UNHEALTHY' | 'COMING_UP' | 'GOING_DOWN' | 'INIT_FAILED' | 'REMOVED' | 'RESTORING' | 'UNKNOWN' | 'INIT_READ_REPLICA' | 'INIT_READ_REPLICA_FAILED' | 'RESTARTING' | 'RESIZING'",
          cloud_provider: 'string',
          identifier: 'string',
          type: "'PRIMARY' | 'READ_REPLICA'",
          'disk_volume_size_gb?': 'number',
          'disk_type?': "'gp3' | 'io2'",
          'disk_throughput_mbps?': 'number',
          'disk_last_modified_at?': 'string',
        }),
      ).array(),
    }),
  ).array(),
  pagination: type({
    count: type('number').describe(
      'Total number of projects. Use this to calculate the total number of pages.',
    ),
    limit: type('number').describe('Maximum number of projects per page'),
    offset: type('number').describe('Number of projects skipped in this response'),
  }),
}).configure({ ref: 'OrganizationProjectsResponse_Output' })

export type OrganizationProjectsResponseOutput =
  typeof OrganizationProjectsResponseOutputSchema.infer

export const BearerSecurityScheme = { scheme: 'bearer', bearerFormat: 'JWT', type: 'http' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://api.supabase.com/v1/oauth/authorize',
      tokenUrl: 'https://api.supabase.com/v1/oauth/token',
      scopes: {
        'analytics:read': 'Read access to analytics',
        'analytics:write': 'Write access to analytics',
        'analytics_config:read': 'Read access to analytics config',
        'analytics_config:write': 'Write access to analytics config',
        'auth:read': 'Read access to auth',
        'auth:write': 'Write access to auth',
        'database:read': 'Read access to database',
        'database:write': 'Write access to database',
        'database_token_access:read': 'Read access to database token access',
        'database_token_access:write': 'Write access to database token access',
        'domains:read': 'Read access to domains',
        'domains:write': 'Write access to domains',
        'edge_functions:read': 'Read access to edge functions',
        'edge_functions:write': 'Write access to edge functions',
        'environment:read': 'Read access to environment',
        'environment:write': 'Write access to environment',
        'organizations:read': 'Read access to organizations',
        'organizations:write': 'Write access to organizations',
        'projects:read': 'Read access to projects',
        'projects:write': 'Write access to projects',
        'rest:read': 'Read access to rest',
        'rest:write': 'Write access to rest',
        'secrets:read': 'Read access to secrets',
        'secrets:write': 'Write access to secrets',
        'storage:read': 'Read access to storage',
        'storage:write': 'Write access to storage',
      },
    },
  },
  description:
    'OAuth 2.0 authorization code flow for Supabase OAuth apps. Tokens carry the scopes approved for the app by the organization.',
}
