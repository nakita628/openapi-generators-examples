import { Type, type Static } from 'typebox'

export const BranchDetailResponseOutputSchema = Type.Object(
  {
    ref: Type.String(),
    postgres_version: Type.String(),
    postgres_engine: Type.String(),
    release_channel: Type.String(),
    status: Type.Union([
      Type.Literal('INACTIVE'),
      Type.Literal('ACTIVE_HEALTHY'),
      Type.Literal('ACTIVE_UNHEALTHY'),
      Type.Literal('COMING_UP'),
      Type.Literal('UNKNOWN'),
      Type.Literal('GOING_DOWN'),
      Type.Literal('INIT_FAILED'),
      Type.Literal('REMOVED'),
      Type.Literal('RESTORING'),
      Type.Literal('UPGRADING'),
      Type.Literal('PAUSING'),
      Type.Literal('RESTORE_FAILED'),
      Type.Literal('RESTARTING'),
      Type.Literal('PAUSE_FAILED'),
      Type.Literal('RESIZING'),
      Type.Literal('PROMOTING'),
      Type.Literal('RIGHTSIZING'),
    ]),
    db_host: Type.String(),
    db_port: Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }),
    db_user: Type.Optional(Type.String()),
    db_pass: Type.Optional(Type.String()),
    jwt_secret: Type.Optional(Type.String()),
  },
  { ref: 'BranchDetailResponse_Output' },
)

export type BranchDetailResponseOutput = Static<typeof BranchDetailResponseOutputSchema>

export const UpdateBranchBodySchema = Type.Object(
  {
    branch_name: Type.Optional(Type.String()),
    git_branch: Type.Optional(Type.String()),
    reset_on_push: Type.Optional(
      Type.Boolean({
        description:
          'This field is deprecated and will be ignored. Use v1-reset-a-branch endpoint directly instead.',
        deprecated: true,
      }),
    ),
    persistent: Type.Optional(Type.Boolean()),
    status: Type.Optional(
      Type.Union([
        Type.Literal('CREATING_PROJECT'),
        Type.Literal('RUNNING_MIGRATIONS'),
        Type.Literal('MIGRATIONS_PASSED'),
        Type.Literal('MIGRATIONS_FAILED'),
        Type.Literal('FUNCTIONS_DEPLOYED'),
        Type.Literal('FUNCTIONS_FAILED'),
      ]),
    ),
    request_review: Type.Optional(Type.Boolean()),
    notify_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'HTTP endpoint to receive branch status updates.',
      }),
    ),
  },
  {
    ref: 'UpdateBranchBody',
    examples: [
      {
        branch_name: 'preview-login-page',
        git_branch: 'feature/login-page',
        persistent: true,
        request_review: true,
        notify_url: 'https://example.com/webhooks/branches',
      },
    ],
  },
)

export type UpdateBranchBody = Static<typeof UpdateBranchBodySchema>

export const BranchResponseOutputSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
    }),
    name: Type.String(),
    project_ref: Type.String(),
    parent_project_ref: Type.String(),
    is_default: Type.Boolean(),
    git_branch: Type.Optional(Type.String()),
    pr_number: Type.Optional(
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    ),
    latest_check_run_id: Type.Optional(
      Type.Number({
        description: 'This field is deprecated and will not be populated.',
        deprecated: true,
      }),
    ),
    persistent: Type.Boolean(),
    status: Type.Union(
      [
        Type.Literal('CREATING_PROJECT'),
        Type.Literal('RUNNING_MIGRATIONS'),
        Type.Literal('MIGRATIONS_PASSED'),
        Type.Literal('MIGRATIONS_FAILED'),
        Type.Literal('FUNCTIONS_DEPLOYED'),
        Type.Literal('FUNCTIONS_FAILED'),
      ],
      {
        description: 'This field is deprecated. List action runs to get branch status instead.',
        deprecated: true,
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
    }),
    updated_at: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
    }),
    review_requested_at: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      }),
    ),
    with_data: Type.Boolean(),
    notify_url: Type.Optional(Type.String({ format: 'uri' })),
    deletion_scheduled_at: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      }),
    ),
    preview_project_status: Type.Optional(
      Type.Union([
        Type.Literal('INACTIVE'),
        Type.Literal('ACTIVE_HEALTHY'),
        Type.Literal('ACTIVE_UNHEALTHY'),
        Type.Literal('COMING_UP'),
        Type.Literal('UNKNOWN'),
        Type.Literal('GOING_DOWN'),
        Type.Literal('INIT_FAILED'),
        Type.Literal('REMOVED'),
        Type.Literal('RESTORING'),
        Type.Literal('UPGRADING'),
        Type.Literal('PAUSING'),
        Type.Literal('RESTORE_FAILED'),
        Type.Literal('RESTARTING'),
        Type.Literal('PAUSE_FAILED'),
        Type.Literal('RESIZING'),
        Type.Literal('PROMOTING'),
        Type.Literal('RIGHTSIZING'),
      ]),
    ),
  },
  { ref: 'BranchResponse_Output' },
)

export type BranchResponseOutput = Static<typeof BranchResponseOutputSchema>

export const PlanGateErrorBodySchema = Type.Object(
  {
    message: Type.String({ description: 'Human-readable explanation of the plan gate' }),
    error: Type.Optional(
      Type.Object(
        {
          code: Type.Literal('entitlement_required', {
            description: 'Machine-readable marker for plan-gated denials',
          }),
          feature: Type.String({ description: 'Entitlement feature key that failed the check' }),
          upgrade_url: Type.Optional(
            Type.String({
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
  },
  { ref: 'PlanGateErrorBody' },
)

export type PlanGateErrorBody = Static<typeof PlanGateErrorBodySchema>

export const BranchDeleteResponseOutputSchema = Type.Object(
  { message: Type.Literal('ok') },
  { ref: 'BranchDeleteResponse_Output' },
)

export type BranchDeleteResponseOutput = Static<typeof BranchDeleteResponseOutputSchema>

export const BranchActionBodySchema = Type.Object(
  { migration_version: Type.Optional(Type.String()) },
  { ref: 'BranchActionBody', examples: [{ migration_version: '20250312000000' }] },
)

export type BranchActionBody = Static<typeof BranchActionBodySchema>

export const BranchUpdateResponseOutputSchema = Type.Object(
  { workflow_run_id: Type.String(), message: Type.Literal('ok') },
  { ref: 'BranchUpdateResponse_Output' },
)

export type BranchUpdateResponseOutput = Static<typeof BranchUpdateResponseOutputSchema>

export const BranchRestoreResponseOutputSchema = Type.Object(
  { message: Type.Literal('Branch restoration initiated') },
  { ref: 'BranchRestoreResponse_Output' },
)

export type BranchRestoreResponseOutput = Static<typeof BranchRestoreResponseOutputSchema>

export const V1ProjectWithDatabaseResponseOutputSchema = Type.Object(
  {
    id: Type.String({ description: 'Deprecated: Use `ref` instead.', deprecated: true }),
    ref: Type.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      description: 'Project ref',
      examples: ['abcdefghijklmnopqrst'],
    }),
    organization_id: Type.String({
      description: 'Deprecated: Use `organization_slug` instead.',
      deprecated: true,
    }),
    organization_slug: Type.String({
      pattern: '^[\\w-]+$',
      description: 'Organization slug',
      examples: ['tsrqponmlkjihgfedcba'],
    }),
    name: Type.String({ description: 'Name of your project' }),
    region: Type.String({ description: 'Region of your project' }),
    created_at: Type.String({ description: 'Creation timestamp' }),
    status: Type.Union([
      Type.Literal('INACTIVE'),
      Type.Literal('ACTIVE_HEALTHY'),
      Type.Literal('ACTIVE_UNHEALTHY'),
      Type.Literal('COMING_UP'),
      Type.Literal('UNKNOWN'),
      Type.Literal('GOING_DOWN'),
      Type.Literal('INIT_FAILED'),
      Type.Literal('REMOVED'),
      Type.Literal('RESTORING'),
      Type.Literal('UPGRADING'),
      Type.Literal('PAUSING'),
      Type.Literal('RESTORE_FAILED'),
      Type.Literal('RESTARTING'),
      Type.Literal('PAUSE_FAILED'),
      Type.Literal('RESIZING'),
      Type.Literal('PROMOTING'),
      Type.Literal('RIGHTSIZING'),
    ]),
    database: Type.Object({
      host: Type.String({ description: 'Database host' }),
      version: Type.String({ description: 'Database version' }),
      postgres_engine: Type.String({ description: 'Database engine' }),
      release_channel: Type.String({ description: 'Release channel' }),
    }),
  },
  { ref: 'V1ProjectWithDatabaseResponse_Output' },
)

export type V1ProjectWithDatabaseResponseOutput = Static<
  typeof V1ProjectWithDatabaseResponseOutputSchema
>

export const V1CreateProjectBodySchema = Type.Object(
  {
    db_pass: Type.String({ description: 'Database password' }),
    name: Type.String({ maxLength: 256, description: 'Name of your project' }),
    organization_id: Type.Optional(
      Type.String({
        description: 'Deprecated: Use `organization_slug` instead.',
        deprecated: true,
      }),
    ),
    organization_slug: Type.String({
      pattern: '^[\\w-]+$',
      description: 'Organization slug',
      examples: ['tsrqponmlkjihgfedcba'],
    }),
    plan: Type.Optional(
      Type.Union([Type.Literal('free'), Type.Literal('pro')], {
        description:
          'Subscription Plan is now set on organization level and is ignored in this request',
        deprecated: true,
      }),
    ),
    region: Type.Optional(
      Type.Union(
        [
          Type.Literal('us-east-1'),
          Type.Literal('us-east-2'),
          Type.Literal('us-west-1'),
          Type.Literal('us-west-2'),
          Type.Literal('ap-east-1'),
          Type.Literal('ap-southeast-1'),
          Type.Literal('ap-northeast-1'),
          Type.Literal('ap-northeast-2'),
          Type.Literal('ap-southeast-2'),
          Type.Literal('eu-west-1'),
          Type.Literal('eu-west-2'),
          Type.Literal('eu-west-3'),
          Type.Literal('eu-north-1'),
          Type.Literal('eu-central-1'),
          Type.Literal('eu-central-2'),
          Type.Literal('ca-central-1'),
          Type.Literal('ap-south-1'),
          Type.Literal('sa-east-1'),
        ],
        {
          description: 'Region you want your server to reside in. Use region_selection instead.',
          deprecated: true,
        },
      ),
    ),
    region_selection: Type.Optional(
      Type.Union(
        [
          Type.Object({
            type: Type.Literal('specific'),
            code: Type.Union(
              [
                Type.Literal('us-east-1'),
                Type.Literal('us-east-2'),
                Type.Literal('us-west-1'),
                Type.Literal('us-west-2'),
                Type.Literal('ap-east-1'),
                Type.Literal('ap-southeast-1'),
                Type.Literal('ap-northeast-1'),
                Type.Literal('ap-northeast-2'),
                Type.Literal('ap-southeast-2'),
                Type.Literal('eu-west-1'),
                Type.Literal('eu-west-2'),
                Type.Literal('eu-west-3'),
                Type.Literal('eu-north-1'),
                Type.Literal('eu-central-1'),
                Type.Literal('eu-central-2'),
                Type.Literal('ca-central-1'),
                Type.Literal('ap-south-1'),
                Type.Literal('sa-east-1'),
              ],
              {
                description:
                  'Specific region code. The codes supported are not a stable API, and should be retrieved from the /available-regions endpoint.',
              },
            ),
          }),
          Type.Object({
            type: Type.Literal('smartGroup'),
            code: Type.Union(
              [Type.Literal('americas'), Type.Literal('emea'), Type.Literal('apac')],
              {
                description:
                  "The Smart Region Group's code. The codes supported are not a stable API, and should be retrieved from the /available-regions endpoint.",
              },
            ),
          }),
        ],
        {
          description: 'Region selection. Only one of region or region_selection can be specified.',
        },
      ),
    ),
    kps_enabled: Type.Optional(
      Type.Boolean({
        description: 'This field is deprecated and is ignored in this request',
        deprecated: true,
      }),
    ),
    desired_instance_size: Type.Optional(
      Type.Union(
        [
          Type.Literal('nano'),
          Type.Literal('micro'),
          Type.Literal('small'),
          Type.Literal('medium'),
          Type.Literal('large'),
          Type.Literal('xlarge'),
          Type.Literal('2xlarge'),
          Type.Literal('4xlarge'),
          Type.Literal('8xlarge'),
          Type.Literal('12xlarge'),
          Type.Literal('16xlarge'),
          Type.Literal('24xlarge'),
          Type.Literal('24xlarge_optimized_memory'),
          Type.Literal('24xlarge_optimized_cpu'),
          Type.Literal('24xlarge_high_memory'),
          Type.Literal('48xlarge'),
          Type.Literal('48xlarge_optimized_memory'),
          Type.Literal('48xlarge_optimized_cpu'),
          Type.Literal('48xlarge_high_memory'),
        ],
        {
          description:
            'Desired instance size. Omit this field to always default to the smallest possible size.',
        },
      ),
    ),
    template_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Template URL used to create the project from the CLI.',
      }),
    ),
    release_channel: Type.Optional(Type.Null({ deprecated: true })),
    postgres_engine: Type.Optional(Type.Null({ deprecated: true })),
    high_availability: Type.Optional(
      Type.Boolean({
        description: '[Experimental] Whether to enable high availability for the project.',
      }),
    ),
    db_sql: Type.Optional(
      Type.String({
        maxLength: 1024,
        description:
          'Initial SQL to run on the database. Limited to 1024 characters (1 KiB). For complex database changes, please use migrations https://supabase.com/docs/guides/deployment/database-migrations',
      }),
    ),
    auth_site_url: Type.Optional(
      Type.String({ format: 'uri', description: 'URL of the authentication site.' }),
    ),
    data_api_exposed_schemas: Type.Optional(
      Type.Array(Type.String(), { description: 'Schemas exposed by the data API.' }),
    ),
    data_api_use_api_schema: Type.Optional(
      Type.Boolean({ description: 'Whether to use the API schema for the data API.' }),
    ),
    data_api_revoke_default_privileges: Type.Optional(
      Type.Boolean({
        description:
          'Force revoke default privileges for the data API. This flag will be ignored if the organization enforces `true` by default, and cannot be overridden.',
      }),
    ),
    github_installation_id: Type.Optional(
      Type.Integer({
        exclusiveMinimum: 0,
        maximum: 9007199254740991,
        description:
          'GitHub installation ID for linkage. Must first grant access to the repository on the Dashboard.',
      }),
    ),
    github_repository_id: Type.Optional(
      Type.Integer({
        exclusiveMinimum: 0,
        maximum: 9007199254740991,
        description:
          'GitHub repository ID for linkage. Must first grant access to the repository on the Dashboard.',
      }),
    ),
  },
  {
    ref: 'V1CreateProjectBody',
    additionalProperties: false,
    examples: [
      {
        db_pass: 'correct-horse-battery-staple',
        name: 'acme-prod',
        organization_slug: 'tsrqponmlkjihgfedcba',
        region: 'us-east-1',
      },
    ],
  },
)

export type V1CreateProjectBody = Static<typeof V1CreateProjectBodySchema>

export const V1ProjectResponseOutputSchema = Type.Object(
  {
    id: Type.String({ description: 'Deprecated: Use `ref` instead.', deprecated: true }),
    ref: Type.String({
      pattern: '^[a-z]+$',
      minLength: 20,
      maxLength: 20,
      description: 'Project ref',
      examples: ['abcdefghijklmnopqrst'],
    }),
    organization_id: Type.String({
      description: 'Deprecated: Use `organization_slug` instead.',
      deprecated: true,
    }),
    organization_slug: Type.String({
      pattern: '^[\\w-]+$',
      description: 'Organization slug',
      examples: ['tsrqponmlkjihgfedcba'],
    }),
    name: Type.String({ description: 'Name of your project' }),
    region: Type.String({ description: 'Region of your project' }),
    created_at: Type.String({ description: 'Creation timestamp' }),
    status: Type.Union([
      Type.Literal('INACTIVE'),
      Type.Literal('ACTIVE_HEALTHY'),
      Type.Literal('ACTIVE_UNHEALTHY'),
      Type.Literal('COMING_UP'),
      Type.Literal('UNKNOWN'),
      Type.Literal('GOING_DOWN'),
      Type.Literal('INIT_FAILED'),
      Type.Literal('REMOVED'),
      Type.Literal('RESTORING'),
      Type.Literal('UPGRADING'),
      Type.Literal('PAUSING'),
      Type.Literal('RESTORE_FAILED'),
      Type.Literal('RESTARTING'),
      Type.Literal('PAUSE_FAILED'),
      Type.Literal('RESIZING'),
      Type.Literal('PROMOTING'),
      Type.Literal('RIGHTSIZING'),
    ]),
  },
  { ref: 'V1ProjectResponse_Output' },
)

export type V1ProjectResponseOutput = Static<typeof V1ProjectResponseOutputSchema>

export const RegionsInfoV1OutputSchema = Type.Object(
  {
    recommendations: Type.Object({
      smartGroup: Type.Object({
        name: Type.String(),
        code: Type.Union([Type.Literal('americas'), Type.Literal('emea'), Type.Literal('apac')]),
        type: Type.Literal('smartGroup'),
      }),
      specific: Type.Array(
        Type.Object({
          name: Type.String(),
          code: Type.Union([
            Type.Literal('us-east-1'),
            Type.Literal('us-east-2'),
            Type.Literal('us-west-1'),
            Type.Literal('us-west-2'),
            Type.Literal('ap-southeast-1'),
            Type.Literal('ap-northeast-1'),
            Type.Literal('ap-northeast-2'),
            Type.Literal('ap-east-1'),
            Type.Literal('ap-southeast-2'),
            Type.Literal('eu-west-1'),
            Type.Literal('eu-west-2'),
            Type.Literal('eu-west-3'),
            Type.Literal('eu-north-1'),
            Type.Literal('eu-central-1'),
            Type.Literal('eu-central-2'),
            Type.Literal('ca-central-1'),
            Type.Literal('ap-south-1'),
            Type.Literal('sa-east-1'),
          ]),
          type: Type.Literal('specific'),
          provider: Type.Union([
            Type.Literal('AWS'),
            Type.Literal('AWS_K8S'),
            Type.Literal('AWS_NIMBUS'),
          ]),
          status: Type.Optional(Type.Union([Type.Literal('capacity'), Type.Literal('other')])),
        }),
      ),
    }),
    all: Type.Object({
      smartGroup: Type.Array(
        Type.Object({
          name: Type.String(),
          code: Type.Union([Type.Literal('americas'), Type.Literal('emea'), Type.Literal('apac')]),
          type: Type.Literal('smartGroup'),
        }),
      ),
      specific: Type.Array(
        Type.Object({
          name: Type.String(),
          code: Type.Union([
            Type.Literal('us-east-1'),
            Type.Literal('us-east-2'),
            Type.Literal('us-west-1'),
            Type.Literal('us-west-2'),
            Type.Literal('ap-southeast-1'),
            Type.Literal('ap-northeast-1'),
            Type.Literal('ap-northeast-2'),
            Type.Literal('ap-east-1'),
            Type.Literal('ap-southeast-2'),
            Type.Literal('eu-west-1'),
            Type.Literal('eu-west-2'),
            Type.Literal('eu-west-3'),
            Type.Literal('eu-north-1'),
            Type.Literal('eu-central-1'),
            Type.Literal('eu-central-2'),
            Type.Literal('ca-central-1'),
            Type.Literal('ap-south-1'),
            Type.Literal('sa-east-1'),
          ]),
          type: Type.Literal('specific'),
          provider: Type.Union([
            Type.Literal('AWS'),
            Type.Literal('AWS_K8S'),
            Type.Literal('AWS_NIMBUS'),
          ]),
          status: Type.Optional(Type.Union([Type.Literal('capacity'), Type.Literal('other')])),
        }),
      ),
    }),
  },
  { ref: 'RegionsInfoV1_Output' },
)

export type RegionsInfoV1Output = Static<typeof RegionsInfoV1OutputSchema>

export const OrganizationResponseV1OutputSchema = Type.Object(
  {
    id: Type.String({ description: 'Deprecated: Use `slug` instead.', deprecated: true }),
    slug: Type.String({
      pattern: '^[\\w-]+$',
      description: 'Organization slug',
      examples: ['tsrqponmlkjihgfedcba'],
    }),
    name: Type.String(),
  },
  { ref: 'OrganizationResponseV1_Output' },
)

export type OrganizationResponseV1Output = Static<typeof OrganizationResponseV1OutputSchema>

export const CreateOrganizationV1Schema = Type.Object(
  { name: Type.String({ maxLength: 256 }) },
  { ref: 'CreateOrganizationV1', additionalProperties: false, examples: [{ name: 'Acme' }] },
)

export type CreateOrganizationV1 = Static<typeof CreateOrganizationV1Schema>

export const OAuthTokenBodySchema = Type.Object(
  {
    grant_type: Type.Optional(
      Type.Union([
        Type.Literal('authorization_code'),
        Type.Literal('refresh_token'),
        Type.Literal('urn:ietf:params:oauth:grant-type:jwt-bearer'),
      ]),
    ),
    client_id: Type.Optional(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      }),
    ),
    client_secret: Type.Optional(Type.String()),
    code: Type.Optional(Type.String()),
    code_verifier: Type.Optional(Type.String()),
    redirect_uri: Type.Optional(Type.String()),
    refresh_token: Type.Optional(Type.String()),
    assertion: Type.Optional(
      Type.String({
        description:
          'IDJAG assertion JWT for grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer. Beta - available on Team and Enterprise plans only.',
      }),
    ),
    resource: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Resource indicator for MCP (Model Context Protocol) clients',
      }),
    ),
    scope: Type.Optional(Type.String()),
  },
  {
    ref: 'OAuthTokenBody',
    additionalProperties: false,
    examples: [
      {
        grant_type: 'authorization_code',
        client_id: '66666666-6666-4666-8666-666666666666',
        client_secret: 'sb_secret_live_example_9f4d3a206b2e4a7e8c91',
        code: 'oauth_code_9f4d3a206b2e4a7e8c91',
        code_verifier: 'qW0Z6d9pQnW0mL1dK1q9wFq6Yz2nV5rA8jT3mP7sH4c',
        redirect_uri: 'https://app.acme.com/auth/callback',
        scope: 'projects:read projects:write',
      },
    ],
  },
)

export type OAuthTokenBody = Static<typeof OAuthTokenBodySchema>

export const OAuthTokenResponseOutputSchema = Type.Object(
  {
    access_token: Type.String(),
    refresh_token: Type.Optional(
      Type.String({
        description:
          'The `urn:ietf:params:oauth:grant-type:jwt-bearer` grant type issues access tokens only, no refresh token is returned and the token cannot be revoked via `/v1/oauth/revoke`.',
      }),
    ),
    expires_in: Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    token_type: Type.Literal('Bearer'),
    scope: Type.Optional(
      Type.String({
        description:
          'Space-delimited scopes granted to the token. Omitted when no scopes were granted.',
        examples: ['projects:read projects:write'],
      }),
    ),
    project_refs: Type.Union([
      Type.Array(Type.String(), {
        description: 'Project refs the token is limited to. `null` means all projects.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'OAuthTokenResponse_Output' },
)

export type OAuthTokenResponseOutput = Static<typeof OAuthTokenResponseOutputSchema>

export const OAuthRevokeTokenBodySchema = Type.Object(
  {
    client_id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
    }),
    client_secret: Type.String(),
    refresh_token: Type.String(),
  },
  {
    ref: 'OAuthRevokeTokenBody',
    additionalProperties: false,
    examples: [
      {
        client_id: '66666666-6666-4666-8666-666666666666',
        client_secret: 'sb_secret_live_example_9f4d3a206b2e4a7e8c91',
        refresh_token: 'oauth_refresh_9f4d3a206b2e4a7e8c91',
      },
    ],
  },
)

export type OAuthRevokeTokenBody = Static<typeof OAuthRevokeTokenBodySchema>

export const SnippetListOutputSchema = Type.Object(
  {
    data: Type.Array(
      Type.Object({
        id: Type.String(),
        inserted_at: Type.String(),
        updated_at: Type.String(),
        type: Type.Literal('sql'),
        visibility: Type.Union([
          Type.Literal('user'),
          Type.Literal('project'),
          Type.Literal('org'),
          Type.Literal('public'),
        ]),
        name: Type.String(),
        description: Type.Union([Type.String(), Type.Null()]),
        project: Type.Object({ id: Type.Number(), name: Type.String() }),
        owner: Type.Object({ id: Type.Number(), username: Type.String() }),
        updated_by: Type.Object({ id: Type.Number(), username: Type.String() }),
        favorite: Type.Boolean(),
      }),
    ),
    cursor: Type.Optional(Type.String()),
  },
  { ref: 'SnippetList_Output' },
)

export type SnippetListOutput = Static<typeof SnippetListOutputSchema>

export const SnippetResponseOutputSchema = Type.Object(
  {
    id: Type.String(),
    inserted_at: Type.String(),
    updated_at: Type.String(),
    type: Type.Literal('sql'),
    visibility: Type.Union([
      Type.Literal('user'),
      Type.Literal('project'),
      Type.Literal('org'),
      Type.Literal('public'),
    ]),
    name: Type.String(),
    description: Type.Union([Type.String(), Type.Null()]),
    project: Type.Object({ id: Type.Number(), name: Type.String() }),
    owner: Type.Object({ id: Type.Number(), username: Type.String() }),
    updated_by: Type.Object({ id: Type.Number(), username: Type.String() }),
    favorite: Type.Boolean(),
    content: Type.Object({
      favorite: Type.Optional(
        Type.Boolean({
          description: 'Deprecated: Rely on root-level favorite property instead.',
          deprecated: true,
        }),
      ),
      schema_version: Type.Optional(Type.String()),
      sql: Type.String(),
    }),
  },
  { ref: 'SnippetResponse_Output' },
)

export type SnippetResponseOutput = Static<typeof SnippetResponseOutputSchema>

export const V1ProfileResponseOutputSchema = Type.Object(
  { gotrue_id: Type.String(), primary_email: Type.String(), username: Type.String() },
  { ref: 'V1ProfileResponse_Output' },
)

export type V1ProfileResponseOutput = Static<typeof V1ProfileResponseOutputSchema>

export const ListActionRunResponseOutputSchema = Type.Array(
  Type.Object({
    id: Type.String(),
    branch_id: Type.String(),
    run_steps: Type.Array(
      Type.Object({
        name: Type.Union([
          Type.Literal('clone'),
          Type.Literal('pull'),
          Type.Literal('health'),
          Type.Literal('configure'),
          Type.Literal('migrate'),
          Type.Literal('seed'),
          Type.Literal('deploy'),
        ]),
        status: Type.Union([
          Type.Literal('CREATED'),
          Type.Literal('DEAD'),
          Type.Literal('EXITED'),
          Type.Literal('PAUSED'),
          Type.Literal('REMOVING'),
          Type.Literal('RESTARTING'),
          Type.Literal('RUNNING'),
        ]),
        created_at: Type.String(),
        updated_at: Type.String(),
      }),
    ),
    git_config: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    workdir: Type.Union([Type.String(), Type.Null()]),
    check_run_id: Type.Union([Type.Number(), Type.Null()]),
    created_at: Type.String(),
    updated_at: Type.String(),
  }),
  { ref: 'ListActionRunResponse_Output' },
)

export type ListActionRunResponseOutput = Static<typeof ListActionRunResponseOutputSchema>

export const ActionRunResponseOutputSchema = Type.Object(
  {
    id: Type.String(),
    branch_id: Type.String(),
    run_steps: Type.Array(
      Type.Object({
        name: Type.Union([
          Type.Literal('clone'),
          Type.Literal('pull'),
          Type.Literal('health'),
          Type.Literal('configure'),
          Type.Literal('migrate'),
          Type.Literal('seed'),
          Type.Literal('deploy'),
        ]),
        status: Type.Union([
          Type.Literal('CREATED'),
          Type.Literal('DEAD'),
          Type.Literal('EXITED'),
          Type.Literal('PAUSED'),
          Type.Literal('REMOVING'),
          Type.Literal('RESTARTING'),
          Type.Literal('RUNNING'),
        ]),
        created_at: Type.String(),
        updated_at: Type.String(),
      }),
    ),
    git_config: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    workdir: Type.Union([Type.String(), Type.Null()]),
    check_run_id: Type.Union([Type.Number(), Type.Null()]),
    created_at: Type.String(),
    updated_at: Type.String(),
  },
  { ref: 'ActionRunResponse_Output' },
)

export type ActionRunResponseOutput = Static<typeof ActionRunResponseOutputSchema>

export const UpdateRunStatusBodySchema = Type.Object(
  {
    clone: Type.Optional(
      Type.Union([
        Type.Literal('CREATED'),
        Type.Literal('DEAD'),
        Type.Literal('EXITED'),
        Type.Literal('PAUSED'),
        Type.Literal('REMOVING'),
        Type.Literal('RESTARTING'),
        Type.Literal('RUNNING'),
      ]),
    ),
    pull: Type.Optional(
      Type.Union([
        Type.Literal('CREATED'),
        Type.Literal('DEAD'),
        Type.Literal('EXITED'),
        Type.Literal('PAUSED'),
        Type.Literal('REMOVING'),
        Type.Literal('RESTARTING'),
        Type.Literal('RUNNING'),
      ]),
    ),
    health: Type.Optional(
      Type.Union([
        Type.Literal('CREATED'),
        Type.Literal('DEAD'),
        Type.Literal('EXITED'),
        Type.Literal('PAUSED'),
        Type.Literal('REMOVING'),
        Type.Literal('RESTARTING'),
        Type.Literal('RUNNING'),
      ]),
    ),
    configure: Type.Optional(
      Type.Union([
        Type.Literal('CREATED'),
        Type.Literal('DEAD'),
        Type.Literal('EXITED'),
        Type.Literal('PAUSED'),
        Type.Literal('REMOVING'),
        Type.Literal('RESTARTING'),
        Type.Literal('RUNNING'),
      ]),
    ),
    migrate: Type.Optional(
      Type.Union([
        Type.Literal('CREATED'),
        Type.Literal('DEAD'),
        Type.Literal('EXITED'),
        Type.Literal('PAUSED'),
        Type.Literal('REMOVING'),
        Type.Literal('RESTARTING'),
        Type.Literal('RUNNING'),
      ]),
    ),
    seed: Type.Optional(
      Type.Union([
        Type.Literal('CREATED'),
        Type.Literal('DEAD'),
        Type.Literal('EXITED'),
        Type.Literal('PAUSED'),
        Type.Literal('REMOVING'),
        Type.Literal('RESTARTING'),
        Type.Literal('RUNNING'),
      ]),
    ),
    deploy: Type.Optional(
      Type.Union([
        Type.Literal('CREATED'),
        Type.Literal('DEAD'),
        Type.Literal('EXITED'),
        Type.Literal('PAUSED'),
        Type.Literal('REMOVING'),
        Type.Literal('RESTARTING'),
        Type.Literal('RUNNING'),
      ]),
    ),
    api_errors: Type.Optional(
      Type.Array(
        Type.Object({
          step: Type.Union([
            Type.Literal('clone'),
            Type.Literal('pull'),
            Type.Literal('health'),
            Type.Literal('configure'),
            Type.Literal('migrate'),
            Type.Literal('seed'),
            Type.Literal('deploy'),
          ]),
          method: Type.String({ maxLength: 16 }),
          path: Type.String({ maxLength: 512 }),
          status_code: Type.Integer({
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
    ref: 'UpdateRunStatusBody',
    examples: [
      {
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
    ],
  },
)

export type UpdateRunStatusBody = Static<typeof UpdateRunStatusBodySchema>

export const UpdateRunStatusResponseOutputSchema = Type.Object(
  { message: Type.Literal('ok') },
  { ref: 'UpdateRunStatusResponse_Output' },
)

export type UpdateRunStatusResponseOutput = Static<typeof UpdateRunStatusResponseOutputSchema>

export const ApiKeyResponseOutputSchema = Type.Object(
  {
    api_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('legacy'), Type.Literal('publishable'), Type.Literal('secret')]),
        Type.Null(),
      ]),
    ),
    prefix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    secret_jwt_template: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        Type.Null(),
      ]),
    ),
    inserted_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          pattern:
            '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        }),
        Type.Null(),
      ]),
    ),
    updated_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          pattern:
            '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ApiKeyResponse_Output' },
)

export type ApiKeyResponseOutput = Static<typeof ApiKeyResponseOutputSchema>

export const LegacyApiKeysResponseOutputSchema = Type.Object(
  { enabled: Type.Boolean() },
  { ref: 'LegacyApiKeysResponse_Output' },
)

export type LegacyApiKeysResponseOutput = Static<typeof LegacyApiKeysResponseOutputSchema>

export const CreateApiKeyBodySchema = Type.Object(
  {
    type: Type.Union([Type.Literal('publishable'), Type.Literal('secret')]),
    name: Type.String({ pattern: '^[a-z_][a-z0-9_]+$', minLength: 4, maxLength: 64 }),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    secret_jwt_template: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CreateApiKeyBody',
    examples: [{ type: 'secret', name: 'ci_secret_key', description: 'CI deploy key' }],
  },
)

export type CreateApiKeyBody = Static<typeof CreateApiKeyBodySchema>

export const UpdateApiKeyBodySchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ pattern: '^[a-z_][a-z0-9_]+$', minLength: 4, maxLength: 64 }),
    ),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    secret_jwt_template: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'UpdateApiKeyBody',
    examples: [{ name: 'ci_secret_key_rotated', description: 'Rotated after March release' }],
  },
)

export type UpdateApiKeyBody = Static<typeof UpdateApiKeyBodySchema>

export const CreateBranchBodySchema = Type.Object(
  {
    branch_name: Type.String({ minLength: 1 }),
    git_branch: Type.Optional(Type.String()),
    is_default: Type.Optional(Type.Boolean()),
    persistent: Type.Optional(Type.Boolean()),
    region: Type.Optional(Type.String()),
    desired_instance_size: Type.Optional(
      Type.Union([
        Type.Literal('pico'),
        Type.Literal('nano'),
        Type.Literal('micro'),
        Type.Literal('small'),
        Type.Literal('medium'),
        Type.Literal('large'),
        Type.Literal('xlarge'),
        Type.Literal('2xlarge'),
        Type.Literal('4xlarge'),
        Type.Literal('8xlarge'),
        Type.Literal('12xlarge'),
        Type.Literal('16xlarge'),
        Type.Literal('24xlarge'),
        Type.Literal('24xlarge_optimized_memory'),
        Type.Literal('24xlarge_optimized_cpu'),
        Type.Literal('24xlarge_high_memory'),
        Type.Literal('48xlarge'),
        Type.Literal('48xlarge_optimized_memory'),
        Type.Literal('48xlarge_optimized_cpu'),
        Type.Literal('48xlarge_high_memory'),
      ]),
    ),
    release_channel: Type.Optional(
      Type.Union(
        [
          Type.Literal('internal'),
          Type.Literal('alpha'),
          Type.Literal('beta'),
          Type.Literal('ga'),
          Type.Literal('withdrawn'),
          Type.Literal('preview'),
        ],
        { description: 'Release channel. If not provided, GA will be used.' },
      ),
    ),
    postgres_engine: Type.Optional(
      Type.Union([Type.Literal('15'), Type.Literal('17'), Type.Literal('17-oriole')], {
        description: 'Postgres engine version. If not provided, the latest version will be used.',
      }),
    ),
    secrets: Type.Optional(Type.Record(Type.String(), Type.String())),
    with_data: Type.Optional(Type.Boolean()),
    notify_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'HTTP endpoint to receive branch status updates.',
      }),
    ),
  },
  {
    ref: 'CreateBranchBody',
    examples: [
      {
        branch_name: 'preview-login-page',
        git_branch: 'feature/login-page',
        persistent: true,
        with_data: false,
        notify_url: 'https://example.com/webhooks/branches',
      },
    ],
  },
)

export type CreateBranchBody = Static<typeof CreateBranchBodySchema>

export const JsonValueOutputSchema = Type.Cyclic(
  {
    JsonValueOutputSchema: Type.Union(
      [
        Type.Union([Type.Union([Type.String(), Type.Number(), Type.Boolean()]), Type.Null()]),
        Type.Array(Type.Ref('JsonValueOutputSchema')),
        Type.Record(Type.String(), Type.Ref('JsonValueOutputSchema')),
      ],
      { description: 'Any JSON-serializable value' },
    ),
  },
  'JsonValueOutputSchema',
  { ref: 'JsonValue_Output' },
)

export type JsonValueOutput = Static<typeof JsonValueOutputSchema>

export const UpdateCustomHostnameResponseOutputSchema = Type.Object(
  {
    status: Type.Union([
      Type.Literal('1_not_started'),
      Type.Literal('2_initiated'),
      Type.Literal('3_challenge_verified'),
      Type.Literal('4_origin_setup_completed'),
      Type.Literal('5_services_reconfigured'),
    ]),
    custom_hostname: Type.Optional(Type.String()),
    data: Type.Object({
      success: Type.Boolean(),
      errors: Type.Array(JsonValueOutputSchema),
      messages: Type.Array(JsonValueOutputSchema),
      result: Type.Object({
        id: Type.String(),
        hostname: Type.String(),
        ssl: Type.Optional(
          Type.Object({
            status: Type.Optional(Type.String()),
            validation_records: Type.Optional(
              Type.Array(
                Type.Object({
                  txt_name: Type.Optional(Type.String()),
                  txt_value: Type.Optional(Type.String()),
                }),
              ),
            ),
            validation_errors: Type.Optional(Type.Array(Type.Object({ message: Type.String() }))),
          }),
        ),
        ownership_verification: Type.Optional(
          Type.Object({
            type: Type.Optional(Type.String()),
            name: Type.Optional(Type.String()),
            value: Type.Optional(Type.String()),
          }),
        ),
        custom_origin_server: Type.Optional(Type.String()),
        verification_errors: Type.Optional(Type.Array(Type.String())),
        status: Type.Optional(Type.String()),
      }),
    }),
  },
  { ref: 'UpdateCustomHostnameResponse_Output' },
)

export type UpdateCustomHostnameResponseOutput = Static<
  typeof UpdateCustomHostnameResponseOutputSchema
>

export const UpdateCustomHostnameBodySchema = Type.Object(
  { custom_hostname: Type.String({ minLength: 1, maxLength: 253 }) },
  { ref: 'UpdateCustomHostnameBody', examples: [{ custom_hostname: 'docs.example.com' }] },
)

export type UpdateCustomHostnameBody = Static<typeof UpdateCustomHostnameBodySchema>

export const JitAccessRequestRequestSchema = Type.Object(
  { state: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')]) },
  { ref: 'JitAccessRequestRequest', examples: [{ state: 'enabled' }] },
)

export type JitAccessRequestRequest = Static<typeof JitAccessRequestRequestSchema>

export const NetworkBanResponseOutputSchema = Type.Object(
  { banned_ipv4_addresses: Type.Array(Type.String()) },
  { ref: 'NetworkBanResponse_Output' },
)

export type NetworkBanResponseOutput = Static<typeof NetworkBanResponseOutputSchema>

export const NetworkBanResponseEnrichedOutputSchema = Type.Object(
  {
    banned_ipv4_addresses: Type.Array(
      Type.Object({
        banned_address: Type.String(),
        identifier: Type.String(),
        type: Type.String(),
      }),
    ),
  },
  { ref: 'NetworkBanResponseEnriched_Output' },
)

export type NetworkBanResponseEnrichedOutput = Static<typeof NetworkBanResponseEnrichedOutputSchema>

export const RemoveNetworkBanRequestSchema = Type.Object(
  {
    ipv4_addresses: Type.Array(Type.String(), { description: 'List of IP addresses to unban.' }),
    requester_ip: Type.Optional(
      Type.Boolean({
        description: "Include requester's public IP in the list of addresses to unban.",
        default: false,
      }),
    ),
    identifier: Type.Optional(Type.String()),
  },
  {
    ref: 'RemoveNetworkBanRequest',
    examples: [{ ipv4_addresses: ['203.0.113.10'], requester_ip: false }],
  },
)

export type RemoveNetworkBanRequest = Static<typeof RemoveNetworkBanRequestSchema>

export const NetworkRestrictionsResponseOutputSchema = Type.Object(
  {
    entitlement: Type.Union([Type.Literal('disallowed'), Type.Literal('allowed')]),
    config: Type.Object(
      {
        dbAllowedCidrs: Type.Optional(Type.Array(Type.String())),
        dbAllowedCidrsV6: Type.Optional(Type.Array(Type.String())),
      },
      {
        description:
          'At any given point in time, this is the config that the user has requested be applied to their project. The `status` field indicates if it has been applied to the project, or is pending. When an updated config is received, the applied config is moved to `old_config`.',
        examples: [{ dbAllowedCidrs: ['203.0.113.0/24'], dbAllowedCidrsV6: ['2001:db8::/32'] }],
      },
    ),
    old_config: Type.Optional(
      Type.Object(
        {
          dbAllowedCidrs: Type.Optional(Type.Array(Type.String())),
          dbAllowedCidrsV6: Type.Optional(Type.Array(Type.String())),
        },
        {
          description:
            'Populated when a new config has been received, but not registered as successfully applied to a project.',
          examples: [{ dbAllowedCidrs: ['203.0.113.0/24'], dbAllowedCidrsV6: ['2001:db8::/32'] }],
        },
      ),
    ),
    pending_config: Type.Optional(
      Type.Object(
        {
          dbAllowedCidrs: Type.Optional(Type.Array(Type.String())),
          dbAllowedCidrsV6: Type.Optional(Type.Array(Type.String())),
        },
        {
          description:
            'Present when a change that was never applied is waiting for review. `config` is the list the project enforces. Apply or reject the change with `POST /v1/projects/{ref}/network-restrictions/review`; submitting a new config also replaces it.',
          examples: [{ dbAllowedCidrs: ['203.0.113.0/24'], dbAllowedCidrsV6: ['2001:db8::/32'] }],
        },
      ),
    ),
    pending_requested_at: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description:
          'When the change in `pending_config` was requested. Send it as `requested_at` to the review endpoint.',
      }),
    ),
    status: Type.Union([Type.Literal('stored'), Type.Literal('applied')]),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      }),
    ),
    applied_at: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      }),
    ),
  },
  { ref: 'NetworkRestrictionsResponse_Output' },
)

export type NetworkRestrictionsResponseOutput = Static<
  typeof NetworkRestrictionsResponseOutputSchema
>

export const NetworkRestrictionsRequestSchema = Type.Object(
  {
    dbAllowedCidrs: Type.Optional(Type.Array(Type.String())),
    dbAllowedCidrsV6: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'NetworkRestrictionsRequest',
    examples: [{ dbAllowedCidrs: ['203.0.113.0/24'], dbAllowedCidrsV6: ['2001:db8::/32'] }],
  },
)

export type NetworkRestrictionsRequest = Static<typeof NetworkRestrictionsRequestSchema>

export const NetworkRestrictionsPatchRequestSchema = Type.Object(
  {
    add: Type.Optional(
      Type.Object({
        dbAllowedCidrs: Type.Optional(Type.Array(Type.String())),
        dbAllowedCidrsV6: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    remove: Type.Optional(
      Type.Object({
        dbAllowedCidrs: Type.Optional(Type.Array(Type.String())),
        dbAllowedCidrsV6: Type.Optional(Type.Array(Type.String())),
      }),
    ),
  },
  {
    ref: 'NetworkRestrictionsPatchRequest',
    examples: [
      {
        add: { dbAllowedCidrs: ['203.0.113.0/24'] },
        remove: { dbAllowedCidrs: ['198.51.100.0/24'] },
      },
    ],
  },
)

export type NetworkRestrictionsPatchRequest = Static<typeof NetworkRestrictionsPatchRequestSchema>

export const NetworkRestrictionsV2ResponseOutputSchema = Type.Object(
  {
    entitlement: Type.Union([Type.Literal('disallowed'), Type.Literal('allowed')]),
    config: Type.Object(
      {
        dbAllowedCidrs: Type.Optional(
          Type.Array(
            Type.Object({
              address: Type.String(),
              type: Type.Union([Type.Literal('v4'), Type.Literal('v6')]),
            }),
          ),
        ),
      },
      {
        description:
          'At any given point in time, this is the config that the user has requested be applied to their project. The `status` field indicates if it has been applied to the project, or is pending. When an updated config is received, the applied config is moved to `old_config`.',
      },
    ),
    old_config: Type.Optional(
      Type.Object(
        {
          dbAllowedCidrs: Type.Optional(
            Type.Array(
              Type.Object({
                address: Type.String(),
                type: Type.Union([Type.Literal('v4'), Type.Literal('v6')]),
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
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      }),
    ),
    applied_at: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      }),
    ),
    status: Type.Union([Type.Literal('stored'), Type.Literal('applied')]),
  },
  { ref: 'NetworkRestrictionsV2Response_Output' },
)

export type NetworkRestrictionsV2ResponseOutput = Static<
  typeof NetworkRestrictionsV2ResponseOutputSchema
>

export const NetworkRestrictionsReviewRequestSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('apply'), Type.Literal('reject')], {
      description:
        '`apply` replaces the enforced list with the pending one and applies it. `reject` discards the pending one and keeps the enforced list.',
    }),
    requested_at: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description:
        'The `pending_requested_at` of the change being reviewed. Only that change is resolved: if another one has replaced it, the request gets a 409.',
    }),
  },
  {
    ref: 'NetworkRestrictionsReviewRequest',
    examples: [{ action: 'apply', requested_at: '2026-10-21T20:31:51.116+00:00' }],
  },
)

export type NetworkRestrictionsReviewRequest = Static<typeof NetworkRestrictionsReviewRequestSchema>

export const PgsodiumConfigResponseOutputSchema = Type.Object(
  {
    root_key: Type.String({
      description: 'The pgsodium root key: 32 bytes, hex-encoded (64 characters).',
    }),
  },
  {
    ref: 'PgsodiumConfigResponse_Output',
    examples: [{ root_key: '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef' }],
  },
)

export type PgsodiumConfigResponseOutput = Static<typeof PgsodiumConfigResponseOutputSchema>

export const UpdatePgsodiumConfigBodySchema = Type.Object(
  {
    root_key: Type.String({
      description: 'The pgsodium root key: 32 bytes, hex-encoded (64 characters).',
    }),
  },
  {
    ref: 'UpdatePgsodiumConfigBody',
    examples: [{ root_key: '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef' }],
  },
)

export type UpdatePgsodiumConfigBody = Static<typeof UpdatePgsodiumConfigBodySchema>

export const PostgrestConfigWithJWTSecretResponseOutputSchema = Type.Object(
  {
    db_schema: Type.String(),
    max_rows: Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    db_extra_search_path: Type.String(),
    db_pool: Type.Union([
      Type.Integer({
        minimum: -9007199254740991,
        maximum: 9007199254740991,
        description: 'If `null`, the value is automatically configured based on compute size.',
      }),
      Type.Null(),
    ]),
    db_pool_acquisition_timeout: Type.Union([
      Type.Integer({
        minimum: -9007199254740991,
        maximum: 9007199254740991,
        description: 'If `null`, the value is automatically configured to 10.',
      }),
      Type.Null(),
    ]),
    db_pool_max_lifetime: Type.Union([
      Type.Integer({
        minimum: 0,
        maximum: 3600,
        description: 'If `null`, the value is automatically configured to 1800.',
      }),
      Type.Null(),
    ]),
    db_pool_max_idletime: Type.Union([
      Type.Integer({
        minimum: 0,
        maximum: 60,
        description: 'If `null`, the value is automatically configured to 30.',
      }),
      Type.Null(),
    ]),
    jwt_secret: Type.Optional(Type.String()),
  },
  { ref: 'PostgrestConfigWithJWTSecretResponse_Output' },
)

export type PostgrestConfigWithJWTSecretResponseOutput = Static<
  typeof PostgrestConfigWithJWTSecretResponseOutputSchema
>

export const V1UpdatePostgrestConfigBodySchema = Type.Object(
  {
    db_extra_search_path: Type.Optional(Type.String()),
    db_schema: Type.Optional(Type.String()),
    max_rows: Type.Optional(Type.Integer({ minimum: 0, maximum: 1000000 })),
    db_pool: Type.Optional(Type.Integer({ minimum: 0, maximum: 1000 })),
    db_pool_acquisition_timeout: Type.Optional(Type.Integer({ minimum: 0, maximum: 60 })),
    db_pool_max_lifetime: Type.Optional(Type.Integer({ minimum: 0, maximum: 3600 })),
    db_pool_max_idletime: Type.Optional(Type.Integer({ minimum: 0, maximum: 60 })),
  },
  {
    ref: 'V1UpdatePostgrestConfigBody',
    examples: [{ db_schema: 'public,storage', db_pool: 20, max_rows: 1000 }],
  },
)

export type V1UpdatePostgrestConfigBody = Static<typeof V1UpdatePostgrestConfigBodySchema>

export const V1PostgrestConfigResponseOutputSchema = Type.Object(
  {
    db_schema: Type.String(),
    max_rows: Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    db_extra_search_path: Type.String(),
    db_pool: Type.Union([
      Type.Integer({
        minimum: -9007199254740991,
        maximum: 9007199254740991,
        description: 'If `null`, the value is automatically configured based on compute size.',
      }),
      Type.Null(),
    ]),
    db_pool_acquisition_timeout: Type.Union([
      Type.Integer({
        minimum: -9007199254740991,
        maximum: 9007199254740991,
        description: 'If `null`, the value is automatically configured to 10.',
      }),
      Type.Null(),
    ]),
    db_pool_max_lifetime: Type.Union([
      Type.Integer({
        minimum: 0,
        maximum: 3600,
        description: 'If `null`, the value is automatically configured to 1800.',
      }),
      Type.Null(),
    ]),
    db_pool_max_idletime: Type.Union([
      Type.Integer({
        minimum: 0,
        maximum: 60,
        description: 'If `null`, the value is automatically configured to 30.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'V1PostgrestConfigResponse_Output' },
)

export type V1PostgrestConfigResponseOutput = Static<typeof V1PostgrestConfigResponseOutputSchema>

export const V1ProjectRefResponseOutputSchema = Type.Object(
  {
    id: Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    ref: Type.String(),
    name: Type.String(),
  },
  { ref: 'V1ProjectRefResponse_Output' },
)

export type V1ProjectRefResponseOutput = Static<typeof V1ProjectRefResponseOutputSchema>

export const V1UpdateProjectBodySchema = Type.Object(
  { name: Type.String({ minLength: 1, maxLength: 256 }) },
  { ref: 'V1UpdateProjectBody', examples: [{ name: 'Acme Platform' }] },
)

export type V1UpdateProjectBody = Static<typeof V1UpdateProjectBodySchema>

export const SecretResponseOutputSchema = Type.Object(
  { name: Type.String(), value: Type.String(), updated_at: Type.Optional(Type.String()) },
  { ref: 'SecretResponse_Output' },
)

export type SecretResponseOutput = Static<typeof SecretResponseOutputSchema>

export const CreateSecretBodySchema = Type.Array(
  Type.Object({
    name: Type.String({
      pattern: '^(?!SUPABASE_).*',
      maxLength: 256,
      description: 'Secret name must not start with the SUPABASE_ prefix.',
    }),
    value: Type.String({ maxLength: 24576 }),
  }),
  {
    ref: 'CreateSecretBody',
    maxItems: 100,
    examples: [
      [
        { name: 'OPENAI_API_KEY', value: 'sk-example-secret' },
        { name: 'STRIPE_WEBHOOK_SECRET', value: 'whsec_example' },
      ],
    ],
  },
)

export type CreateSecretBody = Static<typeof CreateSecretBodySchema>

export const DeleteSecretsBodySchema = Type.Array(Type.String(), {
  ref: 'DeleteSecretsBody',
  examples: [['OPENAI_API_KEY']],
})

export type DeleteSecretsBody = Static<typeof DeleteSecretsBodySchema>

export const SslEnforcementResponseOutputSchema = Type.Object(
  { currentConfig: Type.Object({ database: Type.Boolean() }), appliedSuccessfully: Type.Boolean() },
  { ref: 'SslEnforcementResponse_Output' },
)

export type SslEnforcementResponseOutput = Static<typeof SslEnforcementResponseOutputSchema>

export const SslEnforcementRequestSchema = Type.Object(
  { requestedConfig: Type.Object({ database: Type.Boolean() }) },
  { ref: 'SslEnforcementRequest', examples: [{ requestedConfig: { database: true } }] },
)

export type SslEnforcementRequest = Static<typeof SslEnforcementRequestSchema>

export const TypescriptResponseOutputSchema = Type.Object(
  { types: Type.String() },
  { ref: 'TypescriptResponse_Output' },
)

export type TypescriptResponseOutput = Static<typeof TypescriptResponseOutputSchema>

export const VanitySubdomainConfigResponseOutputSchema = Type.Object(
  {
    status: Type.Union([
      Type.Literal('not-used'),
      Type.Literal('custom-domain-used'),
      Type.Literal('active'),
    ]),
    custom_domain: Type.Optional(Type.String({ minLength: 1 })),
  },
  { ref: 'VanitySubdomainConfigResponse_Output' },
)

export type VanitySubdomainConfigResponseOutput = Static<
  typeof VanitySubdomainConfigResponseOutputSchema
>

export const VanitySubdomainBodySchema = Type.Object(
  { vanity_subdomain: Type.String({ maxLength: 63 }) },
  { ref: 'VanitySubdomainBody', examples: [{ vanity_subdomain: 'acme-prod' }] },
)

export type VanitySubdomainBody = Static<typeof VanitySubdomainBodySchema>

export const SubdomainAvailabilityResponseOutputSchema = Type.Object(
  { available: Type.Boolean() },
  { ref: 'SubdomainAvailabilityResponse_Output' },
)

export type SubdomainAvailabilityResponseOutput = Static<
  typeof SubdomainAvailabilityResponseOutputSchema
>

export const ActivateVanitySubdomainResponseOutputSchema = Type.Object(
  { custom_domain: Type.String() },
  { ref: 'ActivateVanitySubdomainResponse_Output' },
)

export type ActivateVanitySubdomainResponseOutput = Static<
  typeof ActivateVanitySubdomainResponseOutputSchema
>

export const UpgradeDatabaseBodySchema = Type.Object(
  {
    target_version: Type.String(),
    release_channel: Type.Optional(
      Type.Union([
        Type.Literal('internal'),
        Type.Literal('alpha'),
        Type.Literal('beta'),
        Type.Literal('ga'),
        Type.Literal('withdrawn'),
        Type.Literal('preview'),
      ]),
    ),
  },
  { ref: 'UpgradeDatabaseBody', examples: [{ target_version: '17', release_channel: 'ga' }] },
)

export type UpgradeDatabaseBody = Static<typeof UpgradeDatabaseBodySchema>

export const ProjectUpgradeInitiateResponseOutputSchema = Type.Object(
  { tracking_id: Type.String() },
  { ref: 'ProjectUpgradeInitiateResponse_Output' },
)

export type ProjectUpgradeInitiateResponseOutput = Static<
  typeof ProjectUpgradeInitiateResponseOutputSchema
>

export const ProjectUpgradeEligibilityResponseOutputSchema = Type.Object(
  {
    eligible: Type.Boolean(),
    current_app_version: Type.String(),
    current_app_version_release_channel: Type.Union([
      Type.Literal('internal'),
      Type.Literal('alpha'),
      Type.Literal('beta'),
      Type.Literal('ga'),
      Type.Literal('withdrawn'),
      Type.Literal('preview'),
    ]),
    latest_app_version: Type.String(),
    target_upgrade_versions: Type.Array(
      Type.Object({
        postgres_version: Type.Union([
          Type.Literal('13'),
          Type.Literal('14'),
          Type.Literal('15'),
          Type.Literal('17'),
          Type.Literal('17-oriole'),
        ]),
        release_channel: Type.Union([
          Type.Literal('internal'),
          Type.Literal('alpha'),
          Type.Literal('beta'),
          Type.Literal('ga'),
          Type.Literal('withdrawn'),
          Type.Literal('preview'),
        ]),
        app_version: Type.String(),
      }),
    ),
    duration_estimate_hours: Type.Number(),
    legacy_auth_custom_roles: Type.Array(Type.String()),
    objects_to_be_dropped: Type.Array(Type.String(), {
      description: 'Use validation_errors instead.',
      deprecated: true,
    }),
    unsupported_extensions: Type.Array(Type.String(), {
      description: 'Use validation_errors instead.',
      deprecated: true,
    }),
    user_defined_objects_in_internal_schemas: Type.Array(Type.String(), {
      description: 'Use validation_errors instead.',
      deprecated: true,
    }),
    validation_errors: Type.Array(
      Type.Union([
        Type.Object({
          type: Type.Literal('objects_depending_on_pg_cron'),
          dependents: Type.Array(Type.String()),
        }),
        Type.Object({
          type: Type.Literal('indexes_referencing_ll_to_earth'),
          schema_name: Type.String(),
          table_name: Type.String(),
          index_name: Type.String(),
        }),
        Type.Object({
          type: Type.Literal('function_using_obsolete_lang'),
          schema_name: Type.String(),
          function_name: Type.String(),
          lang_name: Type.String(),
        }),
        Type.Object({ type: Type.Literal('unsupported_extension'), extension_name: Type.String() }),
        Type.Object({
          type: Type.Literal('unsupported_fdw_handler'),
          fdw_name: Type.String(),
          fdw_handler_name: Type.String(),
        }),
        Type.Object({
          type: Type.Literal('unlogged_table_with_persistent_sequence'),
          schema_name: Type.String(),
          table_name: Type.String(),
          sequence_name: Type.String(),
        }),
        Type.Object({
          type: Type.Literal('user_defined_objects_in_internal_schemas'),
          obj_type: Type.Union([Type.Literal('table'), Type.Literal('function')]),
          schema_name: Type.String(),
          obj_name: Type.String(),
        }),
        Type.Object({ type: Type.Literal('active_replication_slot'), slot_name: Type.String() }),
        Type.Object({
          type: Type.Literal('table_using_reg_type'),
          schema_name: Type.String(),
          table_name: Type.String(),
          column_name: Type.String(),
          type_name: Type.String(),
        }),
        Type.Object({ type: Type.Literal('x86_architecture') }),
        Type.Object({ type: Type.Literal('project_hibernating') }),
      ]),
    ),
    warnings: Type.Array(
      Type.Union([
        Type.Object({ type: Type.Literal('pg_graphql_introspection_change') }),
        Type.Object({ type: Type.Literal('ltree_reindex_required') }),
        Type.Object({ type: Type.Literal('operator_estimator_gate') }),
        Type.Object({ type: Type.Literal('btree_gist_nan_reindex') }),
        Type.Object({ type: Type.Literal('collation_reindex_required') }),
      ]),
    ),
  },
  { ref: 'ProjectUpgradeEligibilityResponse_Output' },
)

export type ProjectUpgradeEligibilityResponseOutput = Static<
  typeof ProjectUpgradeEligibilityResponseOutputSchema
>

export const DatabaseUpgradeStatusResponseOutputSchema = Type.Object(
  {
    databaseUpgradeStatus: Type.Union([
      Type.Object({
        initiated_at: Type.String(),
        latest_status_at: Type.String(),
        target_version: Type.String(),
        error: Type.Optional(
          Type.Union([
            Type.Literal('1_upgraded_instance_launch_failed'),
            Type.Literal('2_volume_detachchment_from_upgraded_instance_failed'),
            Type.Literal('3_volume_attachment_to_original_instance_failed'),
            Type.Literal('4_data_upgrade_initiation_failed'),
            Type.Literal('5_data_upgrade_completion_failed'),
            Type.Literal('6_volume_detachchment_from_original_instance_failed'),
            Type.Literal('7_volume_attachment_to_upgraded_instance_failed'),
            Type.Literal('8_upgrade_completion_failed'),
            Type.Literal('9_post_physical_backup_failed'),
          ]),
        ),
        progress: Type.Optional(
          Type.Union([
            Type.Literal('0_requested'),
            Type.Literal('1_started'),
            Type.Literal('2_launched_upgraded_instance'),
            Type.Literal('3_detached_volume_from_upgraded_instance'),
            Type.Literal('4_attached_volume_to_original_instance'),
            Type.Literal('5_initiated_data_upgrade'),
            Type.Literal('6_completed_data_upgrade'),
            Type.Literal('7_detached_volume_from_original_instance'),
            Type.Literal('8_attached_volume_to_upgraded_instance'),
            Type.Literal('9_completed_upgrade'),
            Type.Literal('10_completed_post_physical_backup'),
          ]),
        ),
        status: Type.Number(),
      }),
      Type.Null(),
    ]),
  },
  { ref: 'DatabaseUpgradeStatusResponse_Output' },
)

export type DatabaseUpgradeStatusResponseOutput = Static<
  typeof DatabaseUpgradeStatusResponseOutputSchema
>

export const ReadOnlyStatusResponseOutputSchema = Type.Object(
  {
    enabled: Type.Boolean(),
    override_enabled: Type.Boolean(),
    override_active_until: Type.String(),
  },
  { ref: 'ReadOnlyStatusResponse_Output' },
)

export type ReadOnlyStatusResponseOutput = Static<typeof ReadOnlyStatusResponseOutputSchema>

export const SetUpReadReplicaBodySchema = Type.Object(
  {
    read_replica_region: Type.Union(
      [
        Type.Literal('us-east-1'),
        Type.Literal('us-east-2'),
        Type.Literal('us-west-1'),
        Type.Literal('us-west-2'),
        Type.Literal('ap-east-1'),
        Type.Literal('ap-southeast-1'),
        Type.Literal('ap-northeast-1'),
        Type.Literal('ap-northeast-2'),
        Type.Literal('ap-southeast-2'),
        Type.Literal('eu-west-1'),
        Type.Literal('eu-west-2'),
        Type.Literal('eu-west-3'),
        Type.Literal('eu-north-1'),
        Type.Literal('eu-central-1'),
        Type.Literal('eu-central-2'),
        Type.Literal('ca-central-1'),
        Type.Literal('ap-south-1'),
        Type.Literal('sa-east-1'),
      ],
      { description: 'Region you want your read replica to reside in' },
    ),
  },
  { ref: 'SetUpReadReplicaBody', examples: [{ read_replica_region: 'us-west-1' }] },
)

export type SetUpReadReplicaBody = Static<typeof SetUpReadReplicaBodySchema>

export const RemoveReadReplicaBodySchema = Type.Object(
  { database_identifier: Type.String() },
  {
    ref: 'RemoveReadReplicaBody',
    examples: [{ database_identifier: 'abcdefghijklmnopqrst-rr-us-west-1-abcde' }],
  },
)

export type RemoveReadReplicaBody = Static<typeof RemoveReadReplicaBodySchema>

export const V1ServiceHealthResponseOutputSchema = Type.Object(
  {
    name: Type.Union([
      Type.Literal('auth'),
      Type.Literal('db'),
      Type.Literal('db_postgres_user'),
      Type.Literal('pooler'),
      Type.Literal('realtime'),
      Type.Literal('rest'),
      Type.Literal('storage'),
      Type.Literal('pg_bouncer'),
    ]),
    healthy: Type.Boolean({ description: 'Deprecated. Use `status` instead.', deprecated: true }),
    status: Type.Union([
      Type.Literal('COMING_UP'),
      Type.Literal('ACTIVE_HEALTHY'),
      Type.Literal('UNHEALTHY'),
    ]),
    info: Type.Optional(
      Type.Union([
        Type.Object({
          name: Type.Literal('GoTrue'),
          version: Type.String(),
          description: Type.String(),
        }),
        Type.Object({
          healthy: Type.Boolean({
            description: 'Deprecated. Use `status` instead.',
            deprecated: true,
          }),
          db_connected: Type.Boolean(),
          replication_connected: Type.Boolean(),
          connected_cluster: Type.Integer({
            minimum: -9007199254740991,
            maximum: 9007199254740991,
          }),
        }),
        Type.Object({ db_schema: Type.String() }),
      ]),
    ),
    error: Type.Optional(Type.String()),
  },
  { ref: 'V1ServiceHealthResponse_Output' },
)

export type V1ServiceHealthResponseOutput = Static<typeof V1ServiceHealthResponseOutputSchema>

export const SigningKeyResponseOutputSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
    }),
    algorithm: Type.Union([
      Type.Literal('EdDSA'),
      Type.Literal('ES256'),
      Type.Literal('RS256'),
      Type.Literal('HS256'),
    ]),
    status: Type.Union([
      Type.Literal('in_use'),
      Type.Literal('previously_used'),
      Type.Literal('revoked'),
      Type.Literal('standby'),
    ]),
    public_jwk: Type.Union([Type.Any(), Type.Null()]),
    created_at: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
    }),
    updated_at: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
    }),
  },
  { ref: 'SigningKeyResponse_Output' },
)

export type SigningKeyResponseOutput = Static<typeof SigningKeyResponseOutputSchema>

export const CreateSigningKeyBodySchema = Type.Object(
  {
    algorithm: Type.Union([
      Type.Literal('EdDSA'),
      Type.Literal('ES256'),
      Type.Literal('RS256'),
      Type.Literal('HS256'),
    ]),
    status: Type.Optional(Type.Union([Type.Literal('in_use'), Type.Literal('standby')])),
    private_jwk: Type.Optional(
      Type.Union([
        Type.Object(
          {
            kid: Type.Optional(
              Type.String({
                format: 'uuid',
                pattern:
                  '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
              }),
            ),
            use: Type.Optional(Type.Literal('sig')),
            key_ops: Type.Optional(
              Type.Array(Type.Union([Type.Literal('sign'), Type.Literal('verify')]), {
                minItems: 2,
                maxItems: 2,
              }),
            ),
            ext: Type.Optional(Type.Literal(true)),
            kty: Type.Literal('RSA'),
            alg: Type.Optional(Type.Literal('RS256')),
            n: Type.String(),
            e: Type.Literal('AQAB'),
            d: Type.String(),
            p: Type.String(),
            q: Type.String(),
            dp: Type.String(),
            dq: Type.String(),
            qi: Type.String(),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            kid: Type.Optional(
              Type.String({
                format: 'uuid',
                pattern:
                  '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
              }),
            ),
            use: Type.Optional(Type.Literal('sig')),
            key_ops: Type.Optional(
              Type.Array(Type.Union([Type.Literal('sign'), Type.Literal('verify')]), {
                minItems: 2,
                maxItems: 2,
              }),
            ),
            ext: Type.Optional(Type.Literal(true)),
            kty: Type.Literal('EC'),
            alg: Type.Optional(Type.Literal('ES256')),
            crv: Type.Literal('P-256'),
            x: Type.String(),
            y: Type.String(),
            d: Type.String(),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            kid: Type.Optional(
              Type.String({
                format: 'uuid',
                pattern:
                  '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
              }),
            ),
            use: Type.Optional(Type.Literal('sig')),
            key_ops: Type.Optional(
              Type.Array(Type.Union([Type.Literal('sign'), Type.Literal('verify')]), {
                minItems: 2,
                maxItems: 2,
              }),
            ),
            ext: Type.Optional(Type.Literal(true)),
            kty: Type.Literal('OKP'),
            alg: Type.Optional(Type.Literal('EdDSA')),
            crv: Type.Literal('Ed25519'),
            x: Type.String(),
            d: Type.String(),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            kid: Type.Optional(
              Type.String({
                format: 'uuid',
                pattern:
                  '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
              }),
            ),
            use: Type.Optional(Type.Literal('sig')),
            key_ops: Type.Optional(
              Type.Array(Type.Union([Type.Literal('sign'), Type.Literal('verify')]), {
                minItems: 2,
                maxItems: 2,
              }),
            ),
            ext: Type.Optional(Type.Literal(true)),
            kty: Type.Literal('oct'),
            alg: Type.Optional(Type.Literal('HS256')),
            k: Type.String({ minLength: 16 }),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
  },
  {
    ref: 'CreateSigningKeyBody',
    additionalProperties: false,
    examples: [{ algorithm: 'RS256', status: 'standby' }],
  },
)

export type CreateSigningKeyBody = Static<typeof CreateSigningKeyBodySchema>

export const SigningKeysResponseOutputSchema = Type.Object(
  {
    keys: Type.Array(
      Type.Object({
        id: Type.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
        }),
        algorithm: Type.Union([
          Type.Literal('EdDSA'),
          Type.Literal('ES256'),
          Type.Literal('RS256'),
          Type.Literal('HS256'),
        ]),
        status: Type.Union([
          Type.Literal('in_use'),
          Type.Literal('previously_used'),
          Type.Literal('revoked'),
          Type.Literal('standby'),
        ]),
        public_jwk: Type.Union([Type.Any(), Type.Null()]),
        created_at: Type.String({
          format: 'date-time',
          pattern:
            '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        }),
        updated_at: Type.String({
          format: 'date-time',
          pattern:
            '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        }),
      }),
    ),
  },
  { ref: 'SigningKeysResponse_Output' },
)

export type SigningKeysResponseOutput = Static<typeof SigningKeysResponseOutputSchema>

export const UpdateSigningKeyBodySchema = Type.Object(
  {
    status: Type.Union([
      Type.Literal('in_use'),
      Type.Literal('previously_used'),
      Type.Literal('revoked'),
      Type.Literal('standby'),
    ]),
  },
  { ref: 'UpdateSigningKeyBody', additionalProperties: false, examples: [{ status: 'standby' }] },
)

export type UpdateSigningKeyBody = Static<typeof UpdateSigningKeyBodySchema>

export const AuthConfigResponseOutputSchema = Type.Object(
  {
    api_max_request_duration: Type.Union([
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      Type.Null(),
    ]),
    db_max_pool_size: Type.Union([
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      Type.Null(),
    ]),
    db_max_pool_size_unit: Type.Union([
      Type.Union([Type.Literal('connections'), Type.Literal('percent')]),
      Type.Null(),
    ]),
    disable_signup: Type.Union([Type.Boolean(), Type.Null()]),
    external_anonymous_users_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_apple_additional_client_ids: Type.Union([Type.String(), Type.Null()]),
    external_apple_client_id: Type.Union([Type.String(), Type.Null()]),
    external_apple_email_optional: Type.Union([Type.Boolean(), Type.Null()]),
    external_apple_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_apple_secret: Type.Union([Type.String(), Type.Null()]),
    external_azure_client_id: Type.Union([Type.String(), Type.Null()]),
    external_azure_email_optional: Type.Union([Type.Boolean(), Type.Null()]),
    external_azure_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_azure_secret: Type.Union([Type.String(), Type.Null()]),
    external_azure_url: Type.Union([Type.String(), Type.Null()]),
    external_bitbucket_client_id: Type.Union([Type.String(), Type.Null()]),
    external_bitbucket_email_optional: Type.Union([Type.Boolean(), Type.Null()]),
    external_bitbucket_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_bitbucket_secret: Type.Union([Type.String(), Type.Null()]),
    external_discord_client_id: Type.Union([Type.String(), Type.Null()]),
    external_discord_email_optional: Type.Union([Type.Boolean(), Type.Null()]),
    external_discord_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_discord_secret: Type.Union([Type.String(), Type.Null()]),
    external_email_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_facebook_client_id: Type.Union([Type.String(), Type.Null()]),
    external_facebook_email_optional: Type.Union([Type.Boolean(), Type.Null()]),
    external_facebook_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_facebook_secret: Type.Union([Type.String(), Type.Null()]),
    external_figma_client_id: Type.Union([Type.String(), Type.Null()]),
    external_figma_email_optional: Type.Union([Type.Boolean(), Type.Null()]),
    external_figma_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_figma_secret: Type.Union([Type.String(), Type.Null()]),
    external_github_client_id: Type.Union([Type.String(), Type.Null()]),
    external_github_email_optional: Type.Union([Type.Boolean(), Type.Null()]),
    external_github_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_github_secret: Type.Union([Type.String(), Type.Null()]),
    external_gitlab_client_id: Type.Union([Type.String(), Type.Null()]),
    external_gitlab_email_optional: Type.Union([Type.Boolean(), Type.Null()]),
    external_gitlab_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_gitlab_secret: Type.Union([Type.String(), Type.Null()]),
    external_gitlab_url: Type.Union([Type.String(), Type.Null()]),
    external_google_additional_client_ids: Type.Union([Type.String(), Type.Null()]),
    external_google_client_id: Type.Union([Type.String(), Type.Null()]),
    external_google_email_optional: Type.Union([Type.Boolean(), Type.Null()]),
    external_google_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_google_secret: Type.Union([Type.String(), Type.Null()]),
    external_google_skip_nonce_check: Type.Union([Type.Boolean(), Type.Null()]),
    external_kakao_client_id: Type.Union([Type.String(), Type.Null()]),
    external_kakao_email_optional: Type.Union([Type.Boolean(), Type.Null()]),
    external_kakao_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_kakao_secret: Type.Union([Type.String(), Type.Null()]),
    external_keycloak_client_id: Type.Union([Type.String(), Type.Null()]),
    external_keycloak_email_optional: Type.Union([Type.Boolean(), Type.Null()]),
    external_keycloak_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_keycloak_secret: Type.Union([Type.String(), Type.Null()]),
    external_keycloak_url: Type.Union([Type.String(), Type.Null()]),
    external_linkedin_oidc_client_id: Type.Union([Type.String(), Type.Null()]),
    external_linkedin_oidc_email_optional: Type.Union([Type.Boolean(), Type.Null()]),
    external_linkedin_oidc_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_linkedin_oidc_secret: Type.Union([Type.String(), Type.Null()]),
    external_slack_oidc_client_id: Type.Union([Type.String(), Type.Null()]),
    external_slack_oidc_email_optional: Type.Union([Type.Boolean(), Type.Null()]),
    external_slack_oidc_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_slack_oidc_secret: Type.Union([Type.String(), Type.Null()]),
    external_notion_client_id: Type.Union([Type.String(), Type.Null()]),
    external_notion_email_optional: Type.Union([Type.Boolean(), Type.Null()]),
    external_notion_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_notion_secret: Type.Union([Type.String(), Type.Null()]),
    external_phone_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_slack_client_id: Type.Union([Type.String(), Type.Null()]),
    external_slack_email_optional: Type.Union([Type.Boolean(), Type.Null()]),
    external_slack_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_slack_secret: Type.Union([Type.String(), Type.Null()]),
    external_spotify_client_id: Type.Union([Type.String(), Type.Null()]),
    external_spotify_email_optional: Type.Union([Type.Boolean(), Type.Null()]),
    external_spotify_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_spotify_secret: Type.Union([Type.String(), Type.Null()]),
    external_twitch_client_id: Type.Union([Type.String(), Type.Null()]),
    external_twitch_email_optional: Type.Union([Type.Boolean(), Type.Null()]),
    external_twitch_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_twitch_secret: Type.Union([Type.String(), Type.Null()]),
    external_twitter_client_id: Type.Union([Type.String(), Type.Null()]),
    external_twitter_email_optional: Type.Union([Type.Boolean(), Type.Null()]),
    external_twitter_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_twitter_secret: Type.Union([Type.String(), Type.Null()]),
    external_x_client_id: Type.Union([Type.String(), Type.Null()]),
    external_x_email_optional: Type.Union([Type.Boolean(), Type.Null()]),
    external_x_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_x_secret: Type.Union([Type.String(), Type.Null()]),
    external_workos_client_id: Type.Union([Type.String(), Type.Null()]),
    external_workos_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_workos_secret: Type.Union([Type.String(), Type.Null()]),
    external_workos_url: Type.Union([Type.String(), Type.Null()]),
    external_web3_solana_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_web3_ethereum_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_zoom_client_id: Type.Union([Type.String(), Type.Null()]),
    external_zoom_email_optional: Type.Union([Type.Boolean(), Type.Null()]),
    external_zoom_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_zoom_secret: Type.Union([Type.String(), Type.Null()]),
    hook_custom_access_token_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    hook_custom_access_token_uri: Type.Union([Type.String(), Type.Null()]),
    hook_custom_access_token_secrets: Type.Union([Type.String(), Type.Null()]),
    hook_mfa_verification_attempt_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    hook_mfa_verification_attempt_uri: Type.Union([Type.String(), Type.Null()]),
    hook_mfa_verification_attempt_secrets: Type.Union([Type.String(), Type.Null()]),
    hook_password_verification_attempt_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    hook_password_verification_attempt_uri: Type.Union([Type.String(), Type.Null()]),
    hook_password_verification_attempt_secrets: Type.Union([Type.String(), Type.Null()]),
    hook_send_sms_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    hook_send_sms_uri: Type.Union([Type.String(), Type.Null()]),
    hook_send_sms_secrets: Type.Union([Type.String(), Type.Null()]),
    hook_send_email_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    hook_send_email_uri: Type.Union([Type.String(), Type.Null()]),
    hook_send_email_secrets: Type.Union([Type.String(), Type.Null()]),
    hook_before_user_created_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    hook_before_user_created_uri: Type.Union([Type.String(), Type.Null()]),
    hook_before_user_created_secrets: Type.Union([Type.String(), Type.Null()]),
    hook_after_user_created_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    hook_after_user_created_uri: Type.Union([Type.String(), Type.Null()]),
    hook_after_user_created_secrets: Type.Union([Type.String(), Type.Null()]),
    jwt_exp: Type.Union([
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      Type.Null(),
    ]),
    mailer_allow_unverified_email_sign_ins: Type.Union([Type.Boolean(), Type.Null()]),
    mailer_autoconfirm: Type.Union([Type.Boolean(), Type.Null()]),
    mailer_otp_exp: Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    mailer_otp_length: Type.Union([
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      Type.Null(),
    ]),
    mailer_secure_email_change_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    mailer_subjects_confirmation: Type.Union([Type.String(), Type.Null()]),
    mailer_subjects_email_change: Type.Union([Type.String(), Type.Null()]),
    mailer_subjects_invite: Type.Union([Type.String(), Type.Null()]),
    mailer_subjects_magic_link: Type.Union([Type.String(), Type.Null()]),
    mailer_subjects_reauthentication: Type.Union([Type.String(), Type.Null()]),
    mailer_subjects_recovery: Type.Union([Type.String(), Type.Null()]),
    mailer_subjects_password_changed_notification: Type.Union([Type.String(), Type.Null()]),
    mailer_subjects_email_changed_notification: Type.Union([Type.String(), Type.Null()]),
    mailer_subjects_phone_changed_notification: Type.Union([Type.String(), Type.Null()]),
    mailer_subjects_mfa_factor_enrolled_notification: Type.Union([Type.String(), Type.Null()]),
    mailer_subjects_mfa_factor_unenrolled_notification: Type.Union([Type.String(), Type.Null()]),
    mailer_subjects_identity_linked_notification: Type.Union([Type.String(), Type.Null()]),
    mailer_subjects_identity_unlinked_notification: Type.Union([Type.String(), Type.Null()]),
    mailer_templates_confirmation_content: Type.Union([Type.String(), Type.Null()]),
    mailer_templates_email_change_content: Type.Union([Type.String(), Type.Null()]),
    mailer_templates_invite_content: Type.Union([Type.String(), Type.Null()]),
    mailer_templates_magic_link_content: Type.Union([Type.String(), Type.Null()]),
    mailer_templates_reauthentication_content: Type.Union([Type.String(), Type.Null()]),
    mailer_templates_recovery_content: Type.Union([Type.String(), Type.Null()]),
    mailer_templates_password_changed_notification_content: Type.Union([
      Type.String(),
      Type.Null(),
    ]),
    mailer_templates_email_changed_notification_content: Type.Union([Type.String(), Type.Null()]),
    mailer_templates_phone_changed_notification_content: Type.Union([Type.String(), Type.Null()]),
    mailer_templates_mfa_factor_enrolled_notification_content: Type.Union([
      Type.String(),
      Type.Null(),
    ]),
    mailer_templates_mfa_factor_unenrolled_notification_content: Type.Union([
      Type.String(),
      Type.Null(),
    ]),
    mailer_templates_identity_linked_notification_content: Type.Union([Type.String(), Type.Null()]),
    mailer_templates_identity_unlinked_notification_content: Type.Union([
      Type.String(),
      Type.Null(),
    ]),
    mailer_notifications_password_changed_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    mailer_notifications_email_changed_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    mailer_notifications_phone_changed_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    mailer_notifications_mfa_factor_enrolled_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    mailer_notifications_mfa_factor_unenrolled_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    mailer_notifications_identity_linked_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    mailer_notifications_identity_unlinked_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    mfa_max_enrolled_factors: Type.Union([
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      Type.Null(),
    ]),
    mfa_totp_enroll_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    mfa_totp_verify_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    mfa_phone_enroll_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    mfa_phone_verify_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    mfa_web_authn_enroll_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    mfa_web_authn_verify_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    passkey_enabled: Type.Boolean(),
    webauthn_rp_display_name: Type.Union([Type.String(), Type.Null()]),
    webauthn_rp_id: Type.Union([Type.String(), Type.Null()]),
    webauthn_rp_origins: Type.Union([Type.String(), Type.Null()]),
    mfa_phone_otp_length: Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    mfa_phone_template: Type.Union([Type.String(), Type.Null()]),
    mfa_phone_max_frequency: Type.Union([
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      Type.Null(),
    ]),
    nimbus_oauth_client_id: Type.Union([Type.String(), Type.Null()]),
    nimbus_oauth_email_optional: Type.Union([Type.Boolean(), Type.Null()]),
    nimbus_oauth_client_secret: Type.Union([Type.String(), Type.Null()]),
    password_hibp_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    password_min_length: Type.Union([
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      Type.Null(),
    ]),
    password_required_characters: Type.Union([
      Type.Union([
        Type.Literal('abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789'),
        Type.Literal('abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789'),
        Type.Literal(
          'abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789:!@#$%^&*()_+-=[]{};\'\\\\:"|<>?,./`~',
        ),
        Type.Literal(''),
      ]),
      Type.Null(),
    ]),
    rate_limit_anonymous_users: Type.Union([
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      Type.Null(),
    ]),
    rate_limit_email_sent: Type.Union([
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      Type.Null(),
    ]),
    rate_limit_sms_sent: Type.Union([
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      Type.Null(),
    ]),
    rate_limit_token_refresh: Type.Union([
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      Type.Null(),
    ]),
    rate_limit_verify: Type.Union([
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      Type.Null(),
    ]),
    rate_limit_otp: Type.Union([
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      Type.Null(),
    ]),
    rate_limit_web3: Type.Union([
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      Type.Null(),
    ]),
    refresh_token_rotation_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    saml_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    saml_external_url: Type.Union([Type.String(), Type.Null()]),
    saml_allow_encrypted_assertions: Type.Union([Type.Boolean(), Type.Null()]),
    security_sb_forwarded_for_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    external_email_magic_link_disabled: Type.Union([Type.Boolean(), Type.Null()]),
    security_captcha_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    security_captcha_provider: Type.Union([
      Type.Union([Type.Literal('turnstile'), Type.Literal('hcaptcha')]),
      Type.Null(),
    ]),
    security_captcha_secret: Type.Union([Type.String(), Type.Null()]),
    security_manual_linking_enabled: Type.Union([Type.Boolean(), Type.Null()]),
    security_refresh_token_reuse_interval: Type.Union([
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      Type.Null(),
    ]),
    security_update_password_require_current_password: Type.Union([Type.Boolean(), Type.Null()]),
    security_update_password_require_reauthentication: Type.Union([Type.Boolean(), Type.Null()]),
    sessions_inactivity_timeout: Type.Union([Type.Number(), Type.Null()]),
    sessions_single_per_user: Type.Union([Type.Boolean(), Type.Null()]),
    sessions_tags: Type.Union([Type.String(), Type.Null()]),
    sessions_timebox: Type.Union([Type.Number(), Type.Null()]),
    site_url: Type.Union([Type.String(), Type.Null()]),
    sms_autoconfirm: Type.Union([Type.Boolean(), Type.Null()]),
    sms_max_frequency: Type.Union([
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      Type.Null(),
    ]),
    sms_messagebird_access_key: Type.Union([Type.String(), Type.Null()]),
    sms_messagebird_originator: Type.Union([Type.String(), Type.Null()]),
    sms_otp_exp: Type.Union([
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      Type.Null(),
    ]),
    sms_otp_length: Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    sms_provider: Type.Union([
      Type.Union([
        Type.Literal('messagebird'),
        Type.Literal('textlocal'),
        Type.Literal('twilio'),
        Type.Literal('twilio_verify'),
        Type.Literal('vonage'),
      ]),
      Type.Null(),
    ]),
    sms_template: Type.Union([Type.String(), Type.Null()]),
    sms_test_otp: Type.Union([Type.String(), Type.Null()]),
    sms_test_otp_valid_until: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      }),
      Type.Null(),
    ]),
    sms_textlocal_api_key: Type.Union([Type.String(), Type.Null()]),
    sms_textlocal_sender: Type.Union([Type.String(), Type.Null()]),
    sms_twilio_account_sid: Type.Union([Type.String(), Type.Null()]),
    sms_twilio_auth_token: Type.Union([Type.String(), Type.Null()]),
    sms_twilio_content_sid: Type.Union([Type.String(), Type.Null()]),
    sms_twilio_message_service_sid: Type.Union([Type.String(), Type.Null()]),
    sms_twilio_verify_account_sid: Type.Union([Type.String(), Type.Null()]),
    sms_twilio_verify_auth_token: Type.Union([Type.String(), Type.Null()]),
    sms_twilio_verify_message_service_sid: Type.Union([Type.String(), Type.Null()]),
    sms_vonage_api_key: Type.Union([Type.String(), Type.Null()]),
    sms_vonage_api_secret: Type.Union([Type.String(), Type.Null()]),
    sms_vonage_from: Type.Union([Type.String(), Type.Null()]),
    smtp_admin_email: Type.Union([
      Type.String({
        format: 'email',
        pattern:
          "^(?:[A-Za-z0-9_'+\\-]+\\.)*[A-Za-z0-9_'+\\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$",
      }),
      Type.Null(),
    ]),
    smtp_host: Type.Union([Type.String(), Type.Null()]),
    smtp_max_frequency: Type.Union([
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      Type.Null(),
    ]),
    smtp_pass: Type.Union([Type.String(), Type.Null()]),
    smtp_port: Type.Union([Type.String(), Type.Null()]),
    smtp_sender_name: Type.Union([Type.String(), Type.Null()]),
    smtp_user: Type.Union([Type.String(), Type.Null()]),
    uri_allow_list: Type.Union([Type.String(), Type.Null()]),
    oauth_server_enabled: Type.Boolean(),
    oauth_server_allow_dynamic_registration: Type.Boolean(),
    oauth_server_authorization_path: Type.Union([Type.String(), Type.Null()]),
    custom_oauth_enabled: Type.Boolean(),
    custom_oauth_max_providers: Type.Integer({
      minimum: -9007199254740991,
      maximum: 9007199254740991,
    }),
  },
  { ref: 'AuthConfigResponse_Output' },
)

export type AuthConfigResponseOutput = Static<typeof AuthConfigResponseOutputSchema>

export const UpdateAuthConfigBodySchema = Type.Object(
  {
    site_url: Type.Optional(Type.Union([Type.String({ pattern: '^[^,]+$' }), Type.Null()])),
    disable_signup: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    jwt_exp: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 604800 }), Type.Null()]),
    ),
    smtp_admin_email: Type.Optional(
      Type.Union([
        Type.String({
          format: 'email',
          pattern:
            "^(?:[A-Za-z0-9_'+\\-]+\\.)*[A-Za-z0-9_'+\\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$",
        }),
        Type.Null(),
      ]),
    ),
    smtp_host: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    smtp_port: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    smtp_user: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    smtp_pass: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    smtp_max_frequency: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 32767 }), Type.Null()]),
    ),
    smtp_sender_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mailer_allow_unverified_email_sign_ins: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()]),
    ),
    mailer_autoconfirm: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    mailer_subjects_invite: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mailer_subjects_confirmation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mailer_subjects_recovery: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mailer_subjects_email_change: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mailer_subjects_magic_link: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mailer_subjects_reauthentication: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mailer_subjects_password_changed_notification: Type.Optional(
      Type.Union([Type.String(), Type.Null()]),
    ),
    mailer_subjects_email_changed_notification: Type.Optional(
      Type.Union([Type.String(), Type.Null()]),
    ),
    mailer_subjects_phone_changed_notification: Type.Optional(
      Type.Union([Type.String(), Type.Null()]),
    ),
    mailer_subjects_mfa_factor_enrolled_notification: Type.Optional(
      Type.Union([Type.String(), Type.Null()]),
    ),
    mailer_subjects_mfa_factor_unenrolled_notification: Type.Optional(
      Type.Union([Type.String(), Type.Null()]),
    ),
    mailer_subjects_identity_linked_notification: Type.Optional(
      Type.Union([Type.String(), Type.Null()]),
    ),
    mailer_subjects_identity_unlinked_notification: Type.Optional(
      Type.Union([Type.String(), Type.Null()]),
    ),
    mailer_templates_invite_content: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mailer_templates_confirmation_content: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mailer_templates_recovery_content: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mailer_templates_email_change_content: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mailer_templates_magic_link_content: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mailer_templates_reauthentication_content: Type.Optional(
      Type.Union([Type.String(), Type.Null()]),
    ),
    mailer_templates_password_changed_notification_content: Type.Optional(
      Type.Union([Type.String(), Type.Null()]),
    ),
    mailer_templates_email_changed_notification_content: Type.Optional(
      Type.Union([Type.String(), Type.Null()]),
    ),
    mailer_templates_phone_changed_notification_content: Type.Optional(
      Type.Union([Type.String(), Type.Null()]),
    ),
    mailer_templates_mfa_factor_enrolled_notification_content: Type.Optional(
      Type.Union([Type.String(), Type.Null()]),
    ),
    mailer_templates_mfa_factor_unenrolled_notification_content: Type.Optional(
      Type.Union([Type.String(), Type.Null()]),
    ),
    mailer_templates_identity_linked_notification_content: Type.Optional(
      Type.Union([Type.String(), Type.Null()]),
    ),
    mailer_templates_identity_unlinked_notification_content: Type.Optional(
      Type.Union([Type.String(), Type.Null()]),
    ),
    mailer_notifications_password_changed_enabled: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()]),
    ),
    mailer_notifications_email_changed_enabled: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()]),
    ),
    mailer_notifications_phone_changed_enabled: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()]),
    ),
    mailer_notifications_mfa_factor_enrolled_enabled: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()]),
    ),
    mailer_notifications_mfa_factor_unenrolled_enabled: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()]),
    ),
    mailer_notifications_identity_linked_enabled: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()]),
    ),
    mailer_notifications_identity_unlinked_enabled: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()]),
    ),
    mfa_max_enrolled_factors: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
    uri_allow_list: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_anonymous_users_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_email_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_phone_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    saml_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    saml_external_url: Type.Optional(
      Type.Union([Type.String({ pattern: '^[^,]+$' }), Type.Null()]),
    ),
    security_sb_forwarded_for_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_email_magic_link_disabled: Type.Optional(Type.Boolean()),
    security_captcha_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    security_captcha_provider: Type.Optional(
      Type.Union([Type.Union([Type.Literal('turnstile'), Type.Literal('hcaptcha')]), Type.Null()]),
    ),
    security_captcha_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sessions_timebox: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          description: 'Session timebox in hours. Maximum 8760 hours (1 year).',
        }),
        Type.Null(),
      ]),
    ),
    sessions_inactivity_timeout: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          description: 'Session inactivity timeout in hours. Maximum 8760 hours (1 year).',
        }),
        Type.Null(),
      ]),
    ),
    sessions_single_per_user: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    sessions_tags: Type.Optional(
      Type.Union([
        Type.String({ pattern: '^\\s*([a-zA-Z0-9_-]+(\\s*,+\\s*)?)*\\s*$' }),
        Type.Null(),
      ]),
    ),
    rate_limit_anonymous_users: Type.Optional(
      Type.Union([Type.Integer({ minimum: 1, maximum: 2147483647 }), Type.Null()]),
    ),
    rate_limit_email_sent: Type.Optional(
      Type.Union([Type.Integer({ minimum: 1, maximum: 2147483647 }), Type.Null()]),
    ),
    rate_limit_sms_sent: Type.Optional(
      Type.Union([Type.Integer({ minimum: 1, maximum: 2147483647 }), Type.Null()]),
    ),
    rate_limit_verify: Type.Optional(
      Type.Union([Type.Integer({ minimum: 1, maximum: 2147483647 }), Type.Null()]),
    ),
    rate_limit_token_refresh: Type.Optional(
      Type.Union([Type.Integer({ minimum: 1, maximum: 2147483647 }), Type.Null()]),
    ),
    rate_limit_otp: Type.Optional(
      Type.Union([Type.Integer({ minimum: 1, maximum: 2147483647 }), Type.Null()]),
    ),
    rate_limit_web3: Type.Optional(
      Type.Union([Type.Integer({ minimum: 1, maximum: 2147483647 }), Type.Null()]),
    ),
    mailer_secure_email_change_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    refresh_token_rotation_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    password_hibp_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    password_min_length: Type.Optional(
      Type.Union([Type.Integer({ minimum: 6, maximum: 32767 }), Type.Null()]),
    ),
    password_required_characters: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Literal('abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789'),
          Type.Literal('abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789'),
          Type.Literal(
            'abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789:!@#$%^&*()_+-=[]{};\'\\\\:"|<>?,./`~',
          ),
          Type.Literal(''),
        ]),
        Type.Null(),
      ]),
    ),
    security_manual_linking_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    security_update_password_require_reauthentication: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()]),
    ),
    security_update_password_require_current_password: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: "Require the user's current password when updating their password.",
        }),
        Type.Null(),
      ]),
    ),
    security_refresh_token_reuse_interval: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 2147483647,
          description: 'Refresh token reuse interval in seconds. Maximum 300 seconds (5 minutes).',
        }),
        Type.Null(),
      ]),
    ),
    mailer_otp_exp: Type.Optional(Type.Integer({ minimum: 0, maximum: 2147483647 })),
    mailer_otp_length: Type.Optional(
      Type.Union([Type.Integer({ minimum: 6, maximum: 10 }), Type.Null()]),
    ),
    sms_autoconfirm: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    sms_max_frequency: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 32767 }), Type.Null()]),
    ),
    sms_otp_exp: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 2147483647 }), Type.Null()]),
    ),
    sms_otp_length: Type.Optional(Type.Integer({ minimum: 0, maximum: 32767 })),
    sms_provider: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Literal('messagebird'),
          Type.Literal('textlocal'),
          Type.Literal('twilio'),
          Type.Literal('twilio_verify'),
          Type.Literal('vonage'),
        ]),
        Type.Null(),
      ]),
    ),
    sms_messagebird_access_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sms_messagebird_originator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sms_test_otp: Type.Optional(
      Type.Union([Type.String({ pattern: '^([0-9]{1,15}=[0-9]+,?)*$' }), Type.Null()]),
    ),
    sms_test_otp_valid_until: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          pattern:
            '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        }),
        Type.Null(),
      ]),
    ),
    sms_textlocal_api_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sms_textlocal_sender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sms_twilio_account_sid: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sms_twilio_auth_token: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sms_twilio_content_sid: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sms_twilio_message_service_sid: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sms_twilio_verify_account_sid: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sms_twilio_verify_auth_token: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sms_twilio_verify_message_service_sid: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sms_vonage_api_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sms_vonage_api_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sms_vonage_from: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sms_template: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hook_mfa_verification_attempt_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    hook_mfa_verification_attempt_uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hook_mfa_verification_attempt_secrets: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hook_password_verification_attempt_enabled: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()]),
    ),
    hook_password_verification_attempt_uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hook_password_verification_attempt_secrets: Type.Optional(
      Type.Union([Type.String(), Type.Null()]),
    ),
    hook_custom_access_token_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    hook_custom_access_token_uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hook_custom_access_token_secrets: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hook_send_sms_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    hook_send_sms_uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hook_send_sms_secrets: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hook_send_email_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    hook_send_email_uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hook_send_email_secrets: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hook_before_user_created_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    hook_before_user_created_uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hook_before_user_created_secrets: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hook_after_user_created_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    hook_after_user_created_uri: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hook_after_user_created_secrets: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_apple_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_apple_client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_apple_email_optional: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_apple_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_apple_additional_client_ids: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_azure_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_azure_client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_azure_email_optional: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_azure_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_azure_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_bitbucket_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_bitbucket_client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_bitbucket_email_optional: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_bitbucket_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_discord_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_discord_client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_discord_email_optional: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_discord_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_facebook_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_facebook_client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_facebook_email_optional: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_facebook_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_figma_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_figma_client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_figma_email_optional: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_figma_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_github_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_github_client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_github_email_optional: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_github_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_gitlab_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_gitlab_client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_gitlab_email_optional: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_gitlab_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_gitlab_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_google_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_google_client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_google_email_optional: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_google_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_google_additional_client_ids: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_google_skip_nonce_check: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_kakao_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_kakao_client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_kakao_email_optional: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_kakao_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_keycloak_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_keycloak_client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_keycloak_email_optional: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_keycloak_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_keycloak_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_linkedin_oidc_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_linkedin_oidc_client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_linkedin_oidc_email_optional: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_linkedin_oidc_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_slack_oidc_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_slack_oidc_client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_slack_oidc_email_optional: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_slack_oidc_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_notion_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_notion_client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_notion_email_optional: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_notion_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_slack_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_slack_client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_slack_email_optional: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_slack_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_spotify_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_spotify_client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_spotify_email_optional: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_spotify_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_twitch_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_twitch_client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_twitch_email_optional: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_twitch_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_twitter_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_twitter_client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_twitter_email_optional: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_twitter_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_x_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_x_client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_x_email_optional: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_x_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_workos_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_workos_client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_workos_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_workos_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_web3_solana_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_web3_ethereum_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_zoom_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_zoom_client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    external_zoom_email_optional: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    external_zoom_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    db_max_pool_size: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
        Type.Null(),
      ]),
    ),
    db_max_pool_size_unit: Type.Optional(
      Type.Union([Type.Union([Type.Literal('connections'), Type.Literal('percent')]), Type.Null()]),
    ),
    api_max_request_duration: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
        Type.Null(),
      ]),
    ),
    mfa_totp_enroll_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    mfa_totp_verify_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    mfa_web_authn_enroll_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    mfa_web_authn_verify_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    passkey_enabled: Type.Optional(Type.Boolean()),
    webauthn_rp_display_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    webauthn_rp_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    webauthn_rp_origins: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mfa_phone_enroll_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    mfa_phone_verify_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    mfa_phone_max_frequency: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 32767 }), Type.Null()]),
    ),
    mfa_phone_otp_length: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 32767 }), Type.Null()]),
    ),
    mfa_phone_template: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nimbus_oauth_client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nimbus_oauth_client_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    oauth_server_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    oauth_server_allow_dynamic_registration: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()]),
    ),
    oauth_server_authorization_path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    custom_oauth_enabled: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'UpdateAuthConfigBody',
    examples: [{ site_url: 'https://app.example.com', disable_signup: false, jwt_exp: 3600 }],
  },
)

export type UpdateAuthConfigBody = Static<typeof UpdateAuthConfigBodySchema>

export const CreateThirdPartyAuthBodySchema = Type.Object(
  {
    oidc_issuer_url: Type.Optional(Type.String()),
    jwks_url: Type.Optional(Type.String()),
    custom_jwks: Type.Optional(Type.Any()),
  },
  {
    ref: 'CreateThirdPartyAuthBody',
    examples: [
      {
        oidc_issuer_url: 'https://login.acme.com',
        jwks_url: 'https://login.acme.com/.well-known/jwks.json',
      },
    ],
  },
)

export type CreateThirdPartyAuthBody = Static<typeof CreateThirdPartyAuthBodySchema>

export const ThirdPartyAuthOutputSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
    }),
    type: Type.String(),
    oidc_issuer_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    jwks_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    custom_jwks: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    resolved_jwks: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    inserted_at: Type.String(),
    updated_at: Type.String(),
    resolved_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ThirdPartyAuth_Output' },
)

export type ThirdPartyAuthOutput = Static<typeof ThirdPartyAuthOutputSchema>

export const GetProjectAvailableRestoreVersionsResponseOutputSchema = Type.Object(
  {
    available_versions: Type.Array(
      Type.Object({
        version: Type.String(),
        release_channel: Type.Union([
          Type.Literal('internal'),
          Type.Literal('alpha'),
          Type.Literal('beta'),
          Type.Literal('ga'),
          Type.Literal('withdrawn'),
          Type.Literal('preview'),
        ]),
        postgres_engine: Type.Union([
          Type.Literal('13'),
          Type.Literal('14'),
          Type.Literal('15'),
          Type.Literal('17'),
          Type.Literal('17-oriole'),
        ]),
      }),
    ),
  },
  { ref: 'GetProjectAvailableRestoreVersionsResponse_Output' },
)

export type GetProjectAvailableRestoreVersionsResponseOutput = Static<
  typeof GetProjectAvailableRestoreVersionsResponseOutputSchema
>

export const ListProjectAddonsResponseOutputSchema = Type.Object(
  {
    selected_addons: Type.Array(
      Type.Object({
        type: Type.Union([
          Type.Literal('custom_domain'),
          Type.Literal('compute_instance'),
          Type.Literal('pitr'),
          Type.Literal('ipv4'),
          Type.Literal('auth_mfa_phone'),
          Type.Literal('auth_mfa_web_authn'),
          Type.Literal('log_drain'),
          Type.Literal('etl_pipeline'),
        ]),
        variant: Type.Object({
          id: Type.Union([
            Type.Union([
              Type.Literal('ci_micro'),
              Type.Literal('ci_small'),
              Type.Literal('ci_medium'),
              Type.Literal('ci_large'),
              Type.Literal('ci_xlarge'),
              Type.Literal('ci_2xlarge'),
              Type.Literal('ci_4xlarge'),
              Type.Literal('ci_8xlarge'),
              Type.Literal('ci_12xlarge'),
              Type.Literal('ci_16xlarge'),
              Type.Literal('ci_24xlarge'),
              Type.Literal('ci_24xlarge_optimized_cpu'),
              Type.Literal('ci_24xlarge_optimized_memory'),
              Type.Literal('ci_24xlarge_high_memory'),
              Type.Literal('ci_48xlarge'),
              Type.Literal('ci_48xlarge_optimized_cpu'),
              Type.Literal('ci_48xlarge_optimized_memory'),
              Type.Literal('ci_48xlarge_high_memory'),
            ]),
            Type.Literal('cd_default'),
            Type.Union([Type.Literal('pitr_7'), Type.Literal('pitr_14'), Type.Literal('pitr_28')]),
            Type.Literal('ipv4_default'),
            Type.Literal('auth_mfa_phone_default'),
            Type.Literal('auth_mfa_web_authn_default'),
            Type.Literal('log_drain_default'),
            Type.Literal('etl_pipeline_default'),
          ]),
          name: Type.String(),
          price: Type.Object({
            description: Type.String(),
            type: Type.Union([Type.Literal('fixed'), Type.Literal('usage')]),
            interval: Type.Union([Type.Literal('monthly'), Type.Literal('hourly')]),
            amount: Type.Number(),
          }),
          meta: Type.Optional(JsonValueOutputSchema),
        }),
      }),
    ),
    available_addons: Type.Array(
      Type.Object({
        type: Type.Union([
          Type.Literal('custom_domain'),
          Type.Literal('compute_instance'),
          Type.Literal('pitr'),
          Type.Literal('ipv4'),
          Type.Literal('auth_mfa_phone'),
          Type.Literal('auth_mfa_web_authn'),
          Type.Literal('log_drain'),
          Type.Literal('etl_pipeline'),
        ]),
        name: Type.String(),
        variants: Type.Array(
          Type.Object({
            id: Type.Union([
              Type.Union([
                Type.Literal('ci_micro'),
                Type.Literal('ci_small'),
                Type.Literal('ci_medium'),
                Type.Literal('ci_large'),
                Type.Literal('ci_xlarge'),
                Type.Literal('ci_2xlarge'),
                Type.Literal('ci_4xlarge'),
                Type.Literal('ci_8xlarge'),
                Type.Literal('ci_12xlarge'),
                Type.Literal('ci_16xlarge'),
                Type.Literal('ci_24xlarge'),
                Type.Literal('ci_24xlarge_optimized_cpu'),
                Type.Literal('ci_24xlarge_optimized_memory'),
                Type.Literal('ci_24xlarge_high_memory'),
                Type.Literal('ci_48xlarge'),
                Type.Literal('ci_48xlarge_optimized_cpu'),
                Type.Literal('ci_48xlarge_optimized_memory'),
                Type.Literal('ci_48xlarge_high_memory'),
              ]),
              Type.Literal('cd_default'),
              Type.Union([
                Type.Literal('pitr_7'),
                Type.Literal('pitr_14'),
                Type.Literal('pitr_28'),
              ]),
              Type.Literal('ipv4_default'),
              Type.Literal('auth_mfa_phone_default'),
              Type.Literal('auth_mfa_web_authn_default'),
              Type.Literal('log_drain_default'),
              Type.Literal('etl_pipeline_default'),
            ]),
            name: Type.String(),
            price: Type.Object({
              description: Type.String(),
              type: Type.Union([Type.Literal('fixed'), Type.Literal('usage')]),
              interval: Type.Union([Type.Literal('monthly'), Type.Literal('hourly')]),
              amount: Type.Number(),
            }),
            meta: Type.Optional(JsonValueOutputSchema),
          }),
        ),
      }),
    ),
  },
  { ref: 'ListProjectAddonsResponse_Output' },
)

export type ListProjectAddonsResponseOutput = Static<typeof ListProjectAddonsResponseOutputSchema>

export const ApplyProjectAddonBodySchema = Type.Object(
  {
    addon_variant: Type.Union([
      Type.Union([
        Type.Literal('ci_micro'),
        Type.Literal('ci_small'),
        Type.Literal('ci_medium'),
        Type.Literal('ci_large'),
        Type.Literal('ci_xlarge'),
        Type.Literal('ci_2xlarge'),
        Type.Literal('ci_4xlarge'),
        Type.Literal('ci_8xlarge'),
        Type.Literal('ci_12xlarge'),
        Type.Literal('ci_16xlarge'),
        Type.Literal('ci_24xlarge'),
        Type.Literal('ci_24xlarge_optimized_cpu'),
        Type.Literal('ci_24xlarge_optimized_memory'),
        Type.Literal('ci_24xlarge_high_memory'),
        Type.Literal('ci_48xlarge'),
        Type.Literal('ci_48xlarge_optimized_cpu'),
        Type.Literal('ci_48xlarge_optimized_memory'),
        Type.Literal('ci_48xlarge_high_memory'),
      ]),
      Type.Literal('cd_default'),
      Type.Union([Type.Literal('pitr_7'), Type.Literal('pitr_14'), Type.Literal('pitr_28')]),
      Type.Literal('ipv4_default'),
    ]),
    addon_type: Type.Union([
      Type.Literal('custom_domain'),
      Type.Literal('compute_instance'),
      Type.Literal('pitr'),
      Type.Literal('ipv4'),
      Type.Literal('auth_mfa_phone'),
      Type.Literal('auth_mfa_web_authn'),
      Type.Literal('log_drain'),
      Type.Literal('etl_pipeline'),
    ]),
  },
  { ref: 'ApplyProjectAddonBody', examples: [{ addon_variant: 'pitr_7', addon_type: 'pitr' }] },
)

export type ApplyProjectAddonBody = Static<typeof ApplyProjectAddonBodySchema>

export const ProjectClaimTokenResponseOutputSchema = Type.Object(
  {
    token_alias: Type.String(),
    expires_at: Type.String(),
    created_at: Type.String(),
    created_by: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
    }),
  },
  { ref: 'ProjectClaimTokenResponse_Output' },
)

export type ProjectClaimTokenResponseOutput = Static<typeof ProjectClaimTokenResponseOutputSchema>

export const CreateProjectClaimTokenResponseOutputSchema = Type.Object(
  {
    token: Type.String(),
    token_alias: Type.String(),
    expires_at: Type.String(),
    created_at: Type.String(),
    created_by: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
    }),
  },
  { ref: 'CreateProjectClaimTokenResponse_Output' },
)

export type CreateProjectClaimTokenResponseOutput = Static<
  typeof CreateProjectClaimTokenResponseOutputSchema
>

export const V1ProjectAdvisorsResponseOutputSchema = Type.Object(
  {
    lints: Type.Array(
      Type.Object({
        name: Type.Union([
          Type.Literal('unindexed_foreign_keys'),
          Type.Literal('auth_users_exposed'),
          Type.Literal('auth_rls_initplan'),
          Type.Literal('no_primary_key'),
          Type.Literal('unused_index'),
          Type.Literal('multiple_permissive_policies'),
          Type.Literal('policy_exists_rls_disabled'),
          Type.Literal('rls_enabled_no_policy'),
          Type.Literal('duplicate_index'),
          Type.Literal('security_definer_view'),
          Type.Literal('function_search_path_mutable'),
          Type.Literal('rls_disabled_in_public'),
          Type.Literal('extension_in_public'),
          Type.Literal('rls_references_user_metadata'),
          Type.Literal('materialized_view_in_api'),
          Type.Literal('foreign_table_in_api'),
          Type.Literal('unsupported_reg_types'),
          Type.Literal('auth_otp_long_expiry'),
          Type.Literal('auth_otp_short_length'),
          Type.Literal('ssl_not_enforced'),
          Type.Literal('log_connections_not_enabled'),
          Type.Literal('network_restrictions_not_set'),
          Type.Literal('password_requirements_min_length'),
          Type.Literal('pitr_not_enabled'),
          Type.Literal('auth_leaked_password_protection'),
          Type.Literal('auth_insufficient_mfa_options'),
          Type.Literal('auth_password_policy_missing'),
          Type.Literal('leaked_service_key'),
          Type.Literal('no_backup_admin'),
          Type.Literal('vulnerable_postgres_version'),
          Type.Literal('db_not_reachable'),
          Type.Literal('db_connection_failing'),
          Type.Literal('db_connection_limit_reached'),
          Type.Literal('instance_telemetry_lost'),
          Type.Literal('instance_db_down'),
          Type.Literal('instance_alert_firing'),
          Type.Literal('log_data_api_error_rate_high'),
          Type.Literal('log_auth_error_rate_high'),
          Type.Literal('log_storage_error_rate_high'),
          Type.Literal('log_edge_function_error_rate_high'),
          Type.Literal('realtime_authorization_timeouts'),
          Type.Literal('realtime_postgres_changes_spike'),
          Type.Literal('realtime_concurrent_users_near_limit'),
          Type.Literal('project_not_active'),
          Type.Literal('advisor_check_unavailable'),
        ]),
        title: Type.String(),
        level: Type.Union([Type.Literal('ERROR'), Type.Literal('WARN'), Type.Literal('INFO')]),
        facing: Type.Literal('EXTERNAL'),
        categories: Type.Array(
          Type.Union([
            Type.Literal('PERFORMANCE'),
            Type.Literal('SECURITY'),
            Type.Literal('HEALTH'),
          ]),
        ),
        description: Type.String(),
        detail: Type.String(),
        remediation: Type.String(),
        metadata: Type.Optional(
          Type.Object({
            schema: Type.Optional(Type.String()),
            name: Type.Optional(Type.String()),
            entity: Type.Optional(Type.String()),
            type: Type.Optional(
              Type.Union([
                Type.Literal('table'),
                Type.Literal('view'),
                Type.Literal('materialized view'),
                Type.Literal('foreign table'),
                Type.Literal('auth'),
                Type.Literal('function'),
                Type.Literal('extension'),
                Type.Literal('compliance'),
                Type.Literal('health'),
              ]),
            ),
            fkey_name: Type.Optional(Type.String()),
            fkey_columns: Type.Optional(Type.Array(Type.Number())),
          }),
        ),
        cache_key: Type.String(),
        observed_at: Type.Optional(
          Type.String({
            format: 'date-time',
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
          }),
        ),
      }),
    ),
  },
  { ref: 'V1ProjectAdvisorsResponse_Output' },
)

export type V1ProjectAdvisorsResponseOutput = Static<typeof V1ProjectAdvisorsResponseOutputSchema>

export const AnalyticsResponseOutputSchema = Type.Object(
  {
    result: Type.Optional(Type.Array(Type.Any())),
    error: Type.Optional(
      Type.Union([
        Type.String(),
        Type.Object({
          code: Type.Number(),
          errors: Type.Array(
            Type.Object({
              domain: Type.String(),
              location: Type.String(),
              locationType: Type.String(),
              message: Type.String(),
              reason: Type.String(),
            }),
          ),
          message: Type.String(),
          status: Type.String(),
        }),
      ]),
    ),
  },
  { ref: 'AnalyticsResponse_Output' },
)

export type AnalyticsResponseOutput = Static<typeof AnalyticsResponseOutputSchema>

export const V1PostProjectLogsBodySchema = Type.Object(
  {
    sql: Type.Optional(
      Type.String({
        description:
          'Custom SQL query to execute on the logs. See [querying logs](https://supabase.com/docs/guides/monitoring-and-debugging/logs#querying-with-the-logs-explorer) for more details.',
        examples: ['select event_message from edge_logs limit 10'],
      }),
    ),
    lql: Type.Optional(
      Type.String({
        description:
          'Custom LQL query to execute on the logs. See [querying logs](https://supabase.com/docs/guides/monitoring-and-debugging/logs#querying-with-the-logs-explorer) for more details.',
        examples: ['s:event_message'],
      }),
    ),
    iso_timestamp_start: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
        examples: ['2025-03-01T00:00:00Z'],
      }),
    ),
    iso_timestamp_end: Type.Optional(
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z))$',
        examples: ['2025-03-01T23:59:59Z'],
      }),
    ),
  },
  {
    ref: 'V1PostProjectLogsBody',
    additionalProperties: false,
    description: 'Request body for searching project logs with POST body',
    examples: [
      {
        sql: 'select event_message from edge_logs limit 10',
        iso_timestamp_start: '2025-03-01T00:00:00Z',
        iso_timestamp_end: '2025-03-01T23:59:59Z',
      },
    ],
  },
)

export type V1PostProjectLogsBody = Static<typeof V1PostProjectLogsBodySchema>

export const V1GetUsageApiCountResponseOutputSchema = Type.Object(
  {
    result: Type.Optional(
      Type.Array(
        Type.Object({
          timestamp: Type.String({
            pattern:
              '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z)|(?:[01]\\d|2[0-3]):[0-5]\\d(?::[0-5]\\d(?:\\.\\d+)?)?)$',
          }),
          total_auth_requests: Type.Number(),
          total_realtime_requests: Type.Number(),
          total_rest_requests: Type.Number(),
          total_storage_requests: Type.Number(),
        }),
      ),
    ),
    error: Type.Optional(
      Type.Union([
        Type.String(),
        Type.Object({
          code: Type.Number(),
          errors: Type.Array(
            Type.Object({
              domain: Type.String(),
              location: Type.String(),
              locationType: Type.String(),
              message: Type.String(),
              reason: Type.String(),
            }),
          ),
          message: Type.String(),
          status: Type.String(),
        }),
      ]),
    ),
  },
  { ref: 'V1GetUsageApiCountResponse_Output' },
)

export type V1GetUsageApiCountResponseOutput = Static<typeof V1GetUsageApiCountResponseOutputSchema>

export const V1GetUsageApiRequestsCountResponseOutputSchema = Type.Object(
  {
    result: Type.Optional(Type.Array(Type.Object({ count: Type.Number() }))),
    error: Type.Optional(
      Type.Union([
        Type.String(),
        Type.Object({
          code: Type.Number(),
          errors: Type.Array(
            Type.Object({
              domain: Type.String(),
              location: Type.String(),
              locationType: Type.String(),
              message: Type.String(),
              reason: Type.String(),
            }),
          ),
          message: Type.String(),
          status: Type.String(),
        }),
      ]),
    ),
  },
  { ref: 'V1GetUsageApiRequestsCountResponse_Output' },
)

export type V1GetUsageApiRequestsCountResponseOutput = Static<
  typeof V1GetUsageApiRequestsCountResponseOutputSchema
>

export const CreateRoleBodySchema = Type.Object(
  { read_only: Type.Boolean() },
  { ref: 'CreateRoleBody', examples: [{ read_only: true }] },
)

export type CreateRoleBody = Static<typeof CreateRoleBodySchema>

export const CreateRoleResponseOutputSchema = Type.Object(
  {
    role: Type.String({ minLength: 1 }),
    password: Type.String({ minLength: 1 }),
    ttl_seconds: Type.Integer({ minimum: 1, maximum: 9007199254740991 }),
  },
  { ref: 'CreateRoleResponse_Output' },
)

export type CreateRoleResponseOutput = Static<typeof CreateRoleResponseOutputSchema>

export const DeleteRolesResponseOutputSchema = Type.Object(
  { message: Type.Literal('ok') },
  { ref: 'DeleteRolesResponse_Output' },
)

export type DeleteRolesResponseOutput = Static<typeof DeleteRolesResponseOutputSchema>

export const V1ListMigrationsResponseOutputSchema = Type.Array(
  Type.Object({ version: Type.String(), name: Type.Optional(Type.String()) }),
  { ref: 'V1ListMigrationsResponse_Output' },
)

export type V1ListMigrationsResponseOutput = Static<typeof V1ListMigrationsResponseOutputSchema>

export const V1CreateMigrationBodySchema = Type.Object(
  {
    query: Type.String({ minLength: 1 }),
    name: Type.Optional(Type.String()),
    rollback: Type.Optional(Type.String()),
  },
  {
    ref: 'V1CreateMigrationBody',
    examples: [
      {
        query: 'create table public.widgets(id bigint primary key);',
        name: 'create_widgets_table',
        rollback: 'drop table if exists public.widgets;',
      },
    ],
  },
)

export type V1CreateMigrationBody = Static<typeof V1CreateMigrationBodySchema>

export const V1UpsertMigrationBodySchema = Type.Object(
  {
    query: Type.String({ minLength: 1 }),
    name: Type.Optional(Type.String()),
    rollback: Type.Optional(Type.String()),
  },
  {
    ref: 'V1UpsertMigrationBody',
    examples: [
      {
        query: 'create table public.widgets(id bigint primary key);',
        name: 'create_widgets_table',
        rollback: 'drop table if exists public.widgets;',
      },
    ],
  },
)

export type V1UpsertMigrationBody = Static<typeof V1UpsertMigrationBodySchema>

export const V1GetMigrationResponseOutputSchema = Type.Object(
  {
    version: Type.String(),
    name: Type.Optional(Type.String()),
    statements: Type.Optional(Type.Array(Type.String())),
    rollback: Type.Optional(Type.Array(Type.String())),
    created_by: Type.Optional(Type.String()),
    idempotency_key: Type.Optional(Type.String()),
  },
  { ref: 'V1GetMigrationResponse_Output' },
)

export type V1GetMigrationResponseOutput = Static<typeof V1GetMigrationResponseOutputSchema>

export const V1PatchMigrationBodySchema = Type.Object(
  { name: Type.Optional(Type.String()), rollback: Type.Optional(Type.String()) },
  {
    ref: 'V1PatchMigrationBody',
    examples: [{ name: 'create_widgets_table', rollback: 'drop table if exists public.widgets;' }],
  },
)

export type V1PatchMigrationBody = Static<typeof V1PatchMigrationBodySchema>

export const V1RunQueryBodySchema = Type.Object(
  {
    query: Type.String({ minLength: 1 }),
    parameters: Type.Optional(Type.Array(Type.Any())),
    read_only: Type.Optional(Type.Boolean()),
    disable_statement_timeout: Type.Optional(
      Type.Boolean({
        description:
          'Disable statement timeout for the query. Role-based or global timeout \n        still apply https://supabase.com/docs/guides/database/postgres/timeouts',
        default: true,
      }),
    ),
  },
  {
    ref: 'V1RunQueryBody',
    examples: [
      {
        query: 'select * from pg_stat_activity limit 1;',
        read_only: true,
        disable_statement_timeout: false,
      },
    ],
  },
)

export type V1RunQueryBody = Static<typeof V1RunQueryBodySchema>

export const V1ReadOnlyQueryBodySchema = Type.Object(
  {
    query: Type.String({ minLength: 1 }),
    parameters: Type.Optional(Type.Array(Type.Any())),
    disable_statement_timeout: Type.Optional(
      Type.Boolean({
        description:
          'Disable statement timeout for the query. Role-based or global timeout \n        still apply https://supabase.com/docs/guides/database/postgres/timeouts',
        default: true,
      }),
    ),
  },
  {
    ref: 'V1ReadOnlyQueryBody',
    examples: [
      { query: 'select * from pg_stat_activity limit 1;', disable_statement_timeout: false },
    ],
  },
)

export type V1ReadOnlyQueryBody = Static<typeof V1ReadOnlyQueryBodySchema>

export const GetProjectDbMetadataResponseOutputSchema = Type.Object(
  {
    databases: Type.Array(
      Type.Object({
        name: Type.String(),
        schemas: Type.Array(Type.Object({ name: Type.String() })),
      }),
    ),
  },
  { ref: 'GetProjectDbMetadataResponse_Output' },
)

export type GetProjectDbMetadataResponseOutput = Static<
  typeof GetProjectDbMetadataResponseOutputSchema
>

export const V1UpdatePasswordBodySchema = Type.Object(
  { password: Type.String({ minLength: 4 }) },
  { ref: 'V1UpdatePasswordBody', examples: [{ password: 'correct-horse-battery-staple' }] },
)

export type V1UpdatePasswordBody = Static<typeof V1UpdatePasswordBodySchema>

export const V1UpdatePasswordResponseOutputSchema = Type.Object(
  { message: Type.String() },
  { ref: 'V1UpdatePasswordResponse_Output' },
)

export type V1UpdatePasswordResponseOutput = Static<typeof V1UpdatePasswordResponseOutputSchema>

export const JitAccessResponseOutputSchema = Type.Object(
  {
    user_id: Type.Optional(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      }),
    ),
    user_roles: Type.Array(
      Type.Object({
        role: Type.String(),
        expires_at: Type.Optional(Type.Number()),
        allowed_networks: Type.Optional(
          Type.Object({
            allowed_cidrs: Type.Optional(
              Type.Array(
                Type.Object({
                  cidr: Type.String({
                    pattern:
                      '^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/([0-9]|[1-2][0-9]|3[0-2])$',
                  }),
                }),
              ),
            ),
            allowed_cidrs_v6: Type.Optional(
              Type.Array(
                Type.Object({
                  cidr: Type.String({
                    pattern:
                      '^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$',
                  }),
                }),
              ),
            ),
          }),
        ),
        branches_only: Type.Optional(Type.Boolean()),
      }),
    ),
  },
  { ref: 'JitAccessResponse_Output' },
)

export type JitAccessResponseOutput = Static<typeof JitAccessResponseOutputSchema>

export const AuthorizeJitAccessBodySchema = Type.Object(
  {
    role: Type.String({ minLength: 1 }),
    rhost: Type.Union([
      Type.String({
        format: 'ipv4',
        pattern:
          '^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$',
      }),
      Type.String({
        format: 'ipv6',
        pattern:
          '^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$',
      }),
    ]),
  },
  { ref: 'AuthorizeJitAccessBody', examples: [{ role: 'postgres', rhost: '203.0.113.10' }] },
)

export type AuthorizeJitAccessBody = Static<typeof AuthorizeJitAccessBodySchema>

export const JitAuthorizeAccessResponseOutputSchema = Type.Object(
  {
    user_id: Type.Optional(
      Type.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      }),
    ),
    act: Type.Optional(Type.String()),
    user_role: Type.Object({
      role: Type.String(),
      expires_at: Type.Optional(Type.Number()),
      allowed_networks: Type.Optional(
        Type.Object({
          allowed_cidrs: Type.Optional(
            Type.Array(
              Type.Object({
                cidr: Type.String({
                  pattern:
                    '^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/([0-9]|[1-2][0-9]|3[0-2])$',
                }),
              }),
            ),
          ),
          allowed_cidrs_v6: Type.Optional(
            Type.Array(
              Type.Object({
                cidr: Type.String({
                  pattern:
                    '^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$',
                }),
              }),
            ),
          ),
        }),
      ),
      branches_only: Type.Optional(Type.Boolean()),
    }),
  },
  { ref: 'JitAuthorizeAccessResponse_Output' },
)

export type JitAuthorizeAccessResponseOutput = Static<typeof JitAuthorizeAccessResponseOutputSchema>

export const JitListAccessResponseOutputSchema = Type.Object(
  {
    items: Type.Array(
      Type.Union([
        Type.Object({
          user_id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          }),
          primary_email: Type.Union([Type.String(), Type.Null()]),
          invite_id: Type.Null(),
          expires_at: Type.Null(),
          user_roles: Type.Array(
            Type.Object({
              role: Type.String(),
              expires_at: Type.Optional(Type.Number()),
              allowed_networks: Type.Optional(
                Type.Object({
                  allowed_cidrs: Type.Optional(
                    Type.Array(
                      Type.Object({
                        cidr: Type.String({
                          pattern:
                            '^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/([0-9]|[1-2][0-9]|3[0-2])$',
                        }),
                      }),
                    ),
                  ),
                  allowed_cidrs_v6: Type.Optional(
                    Type.Array(
                      Type.Object({
                        cidr: Type.String({
                          pattern:
                            '^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$',
                        }),
                      }),
                    ),
                  ),
                }),
              ),
              branches_only: Type.Optional(Type.Boolean()),
            }),
          ),
        }),
        Type.Object({
          user_id: Type.Null(),
          primary_email: Type.String(),
          invite_id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
          }),
          expires_at: Type.String(),
          user_roles: Type.Array(
            Type.Object({
              role: Type.String(),
              expires_at: Type.Optional(Type.Number()),
              allowed_networks: Type.Optional(
                Type.Object({
                  allowed_cidrs: Type.Optional(
                    Type.Array(
                      Type.Object({
                        cidr: Type.String({
                          pattern:
                            '^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/([0-9]|[1-2][0-9]|3[0-2])$',
                        }),
                      }),
                    ),
                  ),
                  allowed_cidrs_v6: Type.Optional(
                    Type.Array(
                      Type.Object({
                        cidr: Type.String({
                          pattern:
                            '^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$',
                        }),
                      }),
                    ),
                  ),
                }),
              ),
              branches_only: Type.Optional(Type.Boolean()),
            }),
          ),
        }),
      ]),
    ),
  },
  { ref: 'JitListAccessResponse_Output' },
)

export type JitListAccessResponseOutput = Static<typeof JitListAccessResponseOutputSchema>

export const UpdateJitAccessBodySchema = Type.Object(
  {
    user_id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
      minLength: 1,
    }),
    roles: Type.Array(
      Type.Object({
        role: Type.String({ minLength: 1 }),
        expires_at: Type.Optional(Type.Number()),
        allowed_networks: Type.Optional(
          Type.Object({
            allowed_cidrs: Type.Optional(
              Type.Array(
                Type.Object({
                  cidr: Type.String({
                    pattern:
                      '^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/([0-9]|[1-2][0-9]|3[0-2])$',
                  }),
                }),
              ),
            ),
            allowed_cidrs_v6: Type.Optional(
              Type.Array(
                Type.Object({
                  cidr: Type.String({
                    pattern:
                      '^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$',
                  }),
                }),
              ),
            ),
          }),
        ),
        branches_only: Type.Optional(Type.Boolean()),
      }),
    ),
  },
  {
    ref: 'UpdateJitAccessBody',
    examples: [
      {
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
    ],
  },
)

export type UpdateJitAccessBody = Static<typeof UpdateJitAccessBodySchema>

export const InviteExternalUserJitAccessBodySchema = Type.Object(
  {
    email: Type.String({
      format: 'email',
      pattern:
        "^(?:[A-Za-z0-9_'+\\-]+\\.)*[A-Za-z0-9_'+\\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$",
      minLength: 1,
    }),
    roles: Type.Array(
      Type.Object({
        role: Type.String({ minLength: 1 }),
        expires_at: Type.Optional(Type.Number()),
        allowed_networks: Type.Optional(
          Type.Object({
            allowed_cidrs: Type.Optional(
              Type.Array(
                Type.Object({
                  cidr: Type.String({
                    pattern:
                      '^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/([0-9]|[1-2][0-9]|3[0-2])$',
                  }),
                }),
              ),
            ),
            allowed_cidrs_v6: Type.Optional(
              Type.Array(
                Type.Object({
                  cidr: Type.String({
                    pattern:
                      '^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$',
                  }),
                }),
              ),
            ),
          }),
        ),
        branches_only: Type.Optional(Type.Boolean()),
      }),
    ),
  },
  {
    ref: 'InviteExternalUserJitAccessBody',
    examples: [
      {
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
    ],
  },
)

export type InviteExternalUserJitAccessBody = Static<typeof InviteExternalUserJitAccessBodySchema>

export const InviteExternalUserJitResponseOutputSchema = Type.Object(
  {
    email: Type.String({
      format: 'email',
      pattern:
        "^(?:[A-Za-z0-9_'+\\-]+\\.)*[A-Za-z0-9_'+\\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$",
    }),
    invite_id: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
    }),
    user_roles: Type.Array(
      Type.Object({
        role: Type.String(),
        expires_at: Type.Optional(Type.Number()),
        allowed_networks: Type.Optional(
          Type.Object({
            allowed_cidrs: Type.Optional(
              Type.Array(
                Type.Object({
                  cidr: Type.String({
                    pattern:
                      '^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/([0-9]|[1-2][0-9]|3[0-2])$',
                  }),
                }),
              ),
            ),
            allowed_cidrs_v6: Type.Optional(
              Type.Array(
                Type.Object({
                  cidr: Type.String({
                    pattern:
                      '^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$',
                  }),
                }),
              ),
            ),
          }),
        ),
        branches_only: Type.Optional(Type.Boolean()),
      }),
    ),
  },
  { ref: 'InviteExternalUserJitResponse_Output' },
)

export type InviteExternalUserJitResponseOutput = Static<
  typeof InviteExternalUserJitResponseOutputSchema
>

export const AcceptInviteExternalUserJitAccessBodySchema = Type.Object(
  {
    email: Type.String({
      format: 'email',
      pattern:
        "^(?:[A-Za-z0-9_'+\\-]+\\.)*[A-Za-z0-9_'+\\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$",
      minLength: 1,
    }),
    token: Type.String({ minLength: 1 }),
  },
  {
    ref: 'AcceptInviteExternalUserJitAccessBody',
    examples: [{ email: 'external-user@somedomain.xyz', token: '' }],
  },
)

export type AcceptInviteExternalUserJitAccessBody = Static<
  typeof AcceptInviteExternalUserJitAccessBodySchema
>

export const FunctionResponseOutputSchema = Type.Object(
  {
    id: Type.String(),
    slug: Type.String(),
    name: Type.String(),
    status: Type.Union([
      Type.Literal('ACTIVE'),
      Type.Literal('REMOVED'),
      Type.Literal('THROTTLED'),
    ]),
    version: Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    created_at: Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    updated_at: Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    verify_jwt: Type.Optional(Type.Boolean()),
    import_map: Type.Optional(Type.Boolean()),
    entrypoint_path: Type.Optional(Type.String()),
    import_map_path: Type.Optional(Type.String()),
    ezbr_sha256: Type.Optional(Type.String()),
  },
  { ref: 'FunctionResponse_Output' },
)

export type FunctionResponseOutput = Static<typeof FunctionResponseOutputSchema>

export const V1CreateFunctionBodySchema = Type.Object(
  {
    slug: Type.String({ pattern: '^[A-Za-z][A-Za-z0-9_-]*$' }),
    name: Type.String(),
    body: Type.String(),
    verify_jwt: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'V1CreateFunctionBody',
    examples: [
      {
        slug: 'hello-world',
        name: 'Hello World',
        body: "Deno.serve(() => new Response('Hello, world!'))",
        verify_jwt: true,
      },
    ],
  },
)

export type V1CreateFunctionBody = Static<typeof V1CreateFunctionBodySchema>

export const BulkUpdateFunctionBodySchema = Type.Array(
  Type.Object({
    id: Type.String(),
    slug: Type.String({ pattern: '^[A-Za-z][A-Za-z0-9_-]*$' }),
    name: Type.String(),
    status: Type.Union([
      Type.Literal('ACTIVE'),
      Type.Literal('REMOVED'),
      Type.Literal('THROTTLED'),
    ]),
    version: Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    created_at: Type.Optional(
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    ),
    verify_jwt: Type.Optional(Type.Boolean()),
    import_map: Type.Optional(Type.Boolean()),
    entrypoint_path: Type.Optional(Type.String()),
    import_map_path: Type.Optional(Type.String()),
    ezbr_sha256: Type.Optional(Type.String()),
  }),
  {
    ref: 'BulkUpdateFunctionBody',
    examples: [
      [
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
    ],
  },
)

export type BulkUpdateFunctionBody = Static<typeof BulkUpdateFunctionBodySchema>

export const BulkUpdateFunctionResponseOutputSchema = Type.Object(
  {
    functions: Type.Array(
      Type.Object({
        id: Type.String(),
        slug: Type.String(),
        name: Type.String(),
        status: Type.Union([
          Type.Literal('ACTIVE'),
          Type.Literal('REMOVED'),
          Type.Literal('THROTTLED'),
        ]),
        version: Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
        created_at: Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
        updated_at: Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
        verify_jwt: Type.Optional(Type.Boolean()),
        import_map: Type.Optional(Type.Boolean()),
        entrypoint_path: Type.Optional(Type.String()),
        import_map_path: Type.Optional(Type.String()),
        ezbr_sha256: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'BulkUpdateFunctionResponse_Output' },
)

export type BulkUpdateFunctionResponseOutput = Static<typeof BulkUpdateFunctionResponseOutputSchema>

export const FunctionDeployBodySchema = Type.Object(
  {
    file: Type.Array(Type.String()),
    metadata: Type.Object({
      entrypoint_path: Type.String(),
      import_map_path: Type.Optional(Type.String()),
      static_patterns: Type.Optional(Type.Array(Type.String())),
      verify_jwt: Type.Optional(Type.Boolean()),
      name: Type.Optional(Type.String()),
    }),
  },
  {
    ref: 'FunctionDeployBody',
    examples: [
      {
        file: ['./supabase/functions/hello-world/index.ts'],
        metadata: { entrypoint_path: 'index.ts', verify_jwt: true, name: 'Hello World' },
      },
    ],
  },
)

export type FunctionDeployBody = Static<typeof FunctionDeployBodySchema>

export const DeployFunctionResponseOutputSchema = Type.Object(
  {
    id: Type.String(),
    slug: Type.String(),
    name: Type.String(),
    status: Type.Union([
      Type.Literal('ACTIVE'),
      Type.Literal('REMOVED'),
      Type.Literal('THROTTLED'),
    ]),
    version: Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    created_at: Type.Optional(
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    ),
    verify_jwt: Type.Optional(Type.Boolean()),
    import_map: Type.Optional(Type.Boolean()),
    entrypoint_path: Type.Optional(Type.String()),
    import_map_path: Type.Optional(Type.String()),
    ezbr_sha256: Type.Optional(Type.String()),
  },
  { ref: 'DeployFunctionResponse_Output' },
)

export type DeployFunctionResponseOutput = Static<typeof DeployFunctionResponseOutputSchema>

export const FunctionSlugResponseOutputSchema = Type.Object(
  {
    id: Type.String(),
    slug: Type.String(),
    name: Type.String(),
    status: Type.Union([
      Type.Literal('ACTIVE'),
      Type.Literal('REMOVED'),
      Type.Literal('THROTTLED'),
    ]),
    version: Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    created_at: Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    updated_at: Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    verify_jwt: Type.Optional(Type.Boolean()),
    import_map: Type.Optional(Type.Boolean()),
    entrypoint_path: Type.Optional(Type.String()),
    import_map_path: Type.Optional(Type.String()),
    ezbr_sha256: Type.Optional(Type.String()),
  },
  { ref: 'FunctionSlugResponse_Output' },
)

export type FunctionSlugResponseOutput = Static<typeof FunctionSlugResponseOutputSchema>

export const StreamableFileSchema = Type.Object({}, { ref: 'StreamableFile' })

export type StreamableFile = Static<typeof StreamableFileSchema>

export const V1UpdateFunctionBodyJsonSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    body: Type.Optional(Type.String()),
    verify_jwt: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'V1UpdateFunctionBodyJson',
    examples: [
      {
        name: 'Hello World',
        body: "Deno.serve(() => new Response('Hello again!'))",
        verify_jwt: true,
      },
    ],
  },
)

export type V1UpdateFunctionBodyJson = Static<typeof V1UpdateFunctionBodyJsonSchema>

export const V1UpdateFunctionBodyEszipSchema = Type.String({
  ref: 'V1UpdateFunctionBodyEszip',
  description:
    "Raw Brotli-compressed ESZIP binary file.\n\n**Validation requirements** - The file must start with the four magic bytes `EZBR` (hex: `45 5A 42 52`).\n- The `ezbr_sha256` query parameter must contain the SHA-256 hash of the uploaded ESZIP payload.\n\n**Example**\n```javascript\nimport { readFile } from 'node:fs/promises';\nimport { brotliCompress } from 'node:zlib';\nimport { promisify } from 'node:util';\nimport { createHash } from 'node:crypto';\n\nconst compress = promisify(brotliCompress);\nconst marker = Buffer.from('EZBR', 'ascii');\n\nconst file = await readFile('./function.eszip');\nconst compressed = await compress(file);\n\nconst payload = Buffer.concat([marker, compressed]);\n\nconst ezbr_sha256 = createHash('sha256')\n  .update(payload)\n  .digest('hex');\n\nconsole.log(ezbr_sha256);\n```\n\n",
  examples: ['Binary Brotli-compressed ESZIP file'],
})

export type V1UpdateFunctionBodyEszip = Static<typeof V1UpdateFunctionBodyEszipSchema>

export const V1StorageBucketResponseOutputSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    owner: Type.String(),
    created_at: Type.String(),
    updated_at: Type.String(),
    public: Type.Boolean(),
  },
  { ref: 'V1StorageBucketResponse_Output' },
)

export type V1StorageBucketResponseOutput = Static<typeof V1StorageBucketResponseOutputSchema>

export const DiskResponseOutputSchema = Type.Object(
  {
    attributes: Type.Union([
      Type.Object({
        iops: Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }),
        size_gb: Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }),
        throughput_mibps: Type.Optional(
          Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }),
        ),
        type: Type.Literal('gp3'),
      }),
      Type.Object({
        iops: Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }),
        size_gb: Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }),
        type: Type.Literal('io2'),
      }),
    ]),
    last_modified_at: Type.Optional(Type.String()),
  },
  { ref: 'DiskResponse_Output' },
)

export type DiskResponseOutput = Static<typeof DiskResponseOutputSchema>

export const DiskRequestBodySchema = Type.Object(
  {
    attributes: Type.Union([
      Type.Object({
        iops: Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }),
        size_gb: Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }),
        throughput_mibps: Type.Optional(
          Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }),
        ),
        type: Type.Literal('gp3'),
      }),
      Type.Object({
        iops: Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }),
        size_gb: Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }),
        type: Type.Literal('io2'),
      }),
    ]),
  },
  {
    ref: 'DiskRequestBody',
    examples: [{ attributes: { type: 'gp3', size_gb: 100, iops: 3000, throughput_mibps: 125 } }],
  },
)

export type DiskRequestBody = Static<typeof DiskRequestBodySchema>

export const DiskUtilMetricsResponseOutputSchema = Type.Object(
  {
    timestamp: Type.String(),
    metrics: Type.Object({
      fs_size_bytes: Type.Number(),
      fs_avail_bytes: Type.Number(),
      fs_used_bytes: Type.Number(),
    }),
  },
  { ref: 'DiskUtilMetricsResponse_Output' },
)

export type DiskUtilMetricsResponseOutput = Static<typeof DiskUtilMetricsResponseOutputSchema>

export const DiskAutoscaleConfigOutputSchema = Type.Object(
  {
    growth_percent: Type.Union([
      Type.Integer({
        exclusiveMinimum: 0,
        maximum: 9007199254740991,
        description: 'Growth percentage for disk autoscaling',
      }),
      Type.Null(),
    ]),
    min_increment_gb: Type.Union([
      Type.Integer({
        exclusiveMinimum: 0,
        maximum: 9007199254740991,
        description: 'Minimum increment size for disk autoscaling in GB',
      }),
      Type.Null(),
    ]),
    max_size_gb: Type.Union([
      Type.Integer({
        exclusiveMinimum: 0,
        maximum: 9007199254740991,
        description: 'Maximum limit the disk size will grow to in GB',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'DiskAutoscaleConfig_Output' },
)

export type DiskAutoscaleConfigOutput = Static<typeof DiskAutoscaleConfigOutputSchema>

export const StorageConfigResponseOutputSchema = Type.Object(
  {
    fileSizeLimit: Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    features: Type.Object({
      imageTransformation: Type.Object({ enabled: Type.Boolean() }),
      s3Protocol: Type.Object({ enabled: Type.Boolean() }),
      purgeCache: Type.Object({ enabled: Type.Boolean() }),
      icebergCatalog: Type.Object({
        enabled: Type.Boolean(),
        maxNamespaces: Type.Integer({ minimum: 0, maximum: 9007199254740991 }),
        maxTables: Type.Integer({ minimum: 0, maximum: 9007199254740991 }),
        maxCatalogs: Type.Integer({ minimum: 0, maximum: 9007199254740991 }),
      }),
      vectorBuckets: Type.Object({
        enabled: Type.Boolean(),
        maxBuckets: Type.Integer({ minimum: 0, maximum: 9007199254740991 }),
        maxIndexes: Type.Integer({ minimum: 0, maximum: 9007199254740991 }),
      }),
    }),
    capabilities: Type.Object({
      list_v2: Type.Boolean(),
      iceberg_catalog: Type.Boolean(),
      object_versioning: Type.Boolean(),
    }),
    external: Type.Object({
      upstreamTarget: Type.Union([Type.Literal('main'), Type.Literal('canary')]),
    }),
    migrationVersion: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'StorageConfigResponse_Output' },
)

export type StorageConfigResponseOutput = Static<typeof StorageConfigResponseOutputSchema>

export const UpdateStorageConfigBodySchema = Type.Object(
  {
    fileSizeLimit: Type.Optional(Type.Integer({ minimum: 0, maximum: 536870912000 })),
    features: Type.Optional(
      Type.Object({
        imageTransformation: Type.Optional(Type.Object({ enabled: Type.Boolean() })),
        s3Protocol: Type.Optional(Type.Object({ enabled: Type.Boolean() })),
        purgeCache: Type.Optional(Type.Object({ enabled: Type.Boolean() })),
        icebergCatalog: Type.Optional(
          Type.Object({
            enabled: Type.Boolean(),
            maxNamespaces: Type.Integer({ minimum: 0, maximum: 9007199254740991 }),
            maxTables: Type.Integer({ minimum: 0, maximum: 9007199254740991 }),
            maxCatalogs: Type.Integer({ minimum: 0, maximum: 9007199254740991 }),
          }),
        ),
        vectorBuckets: Type.Optional(
          Type.Object({
            enabled: Type.Boolean(),
            maxBuckets: Type.Integer({ minimum: 0, maximum: 9007199254740991 }),
            maxIndexes: Type.Integer({ minimum: 0, maximum: 9007199254740991 }),
          }),
        ),
      }),
    ),
    external: Type.Optional(
      Type.Object({ upstreamTarget: Type.Union([Type.Literal('main'), Type.Literal('canary')]) }),
    ),
  },
  {
    ref: 'UpdateStorageConfigBody',
    additionalProperties: false,
    examples: [{ fileSizeLimit: 10485760, features: { imageTransformation: { enabled: true } } }],
  },
)

export type UpdateStorageConfigBody = Static<typeof UpdateStorageConfigBodySchema>

export const V1PgbouncerConfigResponseOutputSchema = Type.Object(
  {
    default_pool_size: Type.Optional(
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    ),
    ignore_startup_parameters: Type.Optional(Type.String()),
    max_client_conn: Type.Optional(
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    ),
    pool_mode: Type.Optional(
      Type.Union([Type.Literal('transaction'), Type.Literal('session'), Type.Literal('statement')]),
    ),
    connection_string: Type.Optional(Type.String()),
    server_idle_timeout: Type.Optional(
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    ),
    server_lifetime: Type.Optional(
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    ),
    query_wait_timeout: Type.Optional(
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    ),
    reserve_pool_size: Type.Optional(
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    ),
  },
  { ref: 'V1PgbouncerConfigResponse_Output' },
)

export type V1PgbouncerConfigResponseOutput = Static<typeof V1PgbouncerConfigResponseOutputSchema>

export const SupavisorConfigResponseOutputSchema = Type.Object(
  {
    identifier: Type.String(),
    database_type: Type.Union([Type.Literal('PRIMARY'), Type.Literal('READ_REPLICA')]),
    is_using_scram_auth: Type.Boolean(),
    db_user: Type.String(),
    db_host: Type.String(),
    db_port: Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    db_name: Type.String(),
    connection_string: Type.String(),
    connectionString: Type.String({ description: 'Use connection_string instead' }),
    default_pool_size: Type.Union([
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      Type.Null(),
    ]),
    max_client_conn: Type.Union([
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      Type.Null(),
    ]),
    pool_mode: Type.Union([Type.Literal('transaction'), Type.Literal('session')]),
  },
  { ref: 'SupavisorConfigResponse_Output' },
)

export type SupavisorConfigResponseOutput = Static<typeof SupavisorConfigResponseOutputSchema>

export const UpdateSupavisorConfigBodySchema = Type.Object(
  {
    default_pool_size: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 3000 }), Type.Null()]),
    ),
    pool_mode: Type.Optional(
      Type.Union([Type.Literal('transaction'), Type.Literal('session')], {
        description: 'Dedicated pooler mode for the project',
      }),
    ),
  },
  {
    ref: 'UpdateSupavisorConfigBody',
    examples: [{ default_pool_size: 25, pool_mode: 'transaction' }],
  },
)

export type UpdateSupavisorConfigBody = Static<typeof UpdateSupavisorConfigBodySchema>

export const UpdateSupavisorConfigResponseOutputSchema = Type.Object(
  {
    default_pool_size: Type.Union([
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      Type.Null(),
    ]),
    pool_mode: Type.String(),
  },
  { ref: 'UpdateSupavisorConfigResponse_Output' },
)

export type UpdateSupavisorConfigResponseOutput = Static<
  typeof UpdateSupavisorConfigResponseOutputSchema
>

export const PostgresConfigResponseOutputSchema = Type.Object(
  {
    effective_cache_size: Type.Optional(Type.String()),
    logical_decoding_work_mem: Type.Optional(Type.String()),
    'pg_stat_statements.max': Type.Optional(Type.Integer({ minimum: 100, maximum: 45000 })),
    'pg_net.batch_size': Type.Optional(Type.Integer({ minimum: 0, maximum: 32767 })),
    autovacuum_max_workers: Type.Optional(Type.Integer({ minimum: 1, maximum: 262143 })),
    autovacuum_work_mem: Type.Optional(Type.String()),
    'cron.log_statement': Type.Optional(Type.Boolean()),
    log_autovacuum_min_duration: Type.Optional(
      Type.String({
        pattern: '^(-?[0-9]+(?:\\.[0-9]+)?)(us|ms|s|min|h|d)?$',
        description: 'Default unit: ms',
      }),
    ),
    log_checkpoints: Type.Optional(Type.Boolean()),
    log_connections: Type.Optional(Type.Boolean()),
    log_disconnections: Type.Optional(Type.Boolean()),
    log_duration: Type.Optional(Type.Boolean()),
    log_lock_waits: Type.Optional(Type.Boolean()),
    log_recovery_conflict_waits: Type.Optional(Type.Boolean()),
    log_replication_commands: Type.Optional(Type.Boolean()),
    log_startup_progress_interval: Type.Optional(
      Type.String({
        pattern: '^(-?[0-9]+(?:\\.[0-9]+)?)(us|ms|s|min|h|d)?$',
        description: 'Default unit: ms',
      }),
    ),
    log_temp_files: Type.Optional(Type.String()),
    maintenance_work_mem: Type.Optional(Type.String()),
    track_activity_query_size: Type.Optional(Type.String()),
    max_connections: Type.Optional(Type.Integer({ minimum: 1, maximum: 262143 })),
    max_locks_per_transaction: Type.Optional(Type.Integer({ minimum: 10, maximum: 2147483640 })),
    max_logical_replication_workers: Type.Optional(Type.Integer({ minimum: 0, maximum: 262143 })),
    max_parallel_maintenance_workers: Type.Optional(Type.Integer({ minimum: 0, maximum: 1024 })),
    max_parallel_workers: Type.Optional(Type.Integer({ minimum: 0, maximum: 1024 })),
    max_parallel_workers_per_gather: Type.Optional(Type.Integer({ minimum: 0, maximum: 1024 })),
    max_replication_slots: Type.Optional(
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    ),
    max_slot_wal_keep_size: Type.Optional(Type.String()),
    max_standby_archive_delay: Type.Optional(Type.String()),
    max_standby_streaming_delay: Type.Optional(Type.String()),
    max_sync_workers_per_subscription: Type.Optional(Type.Integer({ minimum: 0, maximum: 262143 })),
    max_wal_size: Type.Optional(Type.String()),
    max_wal_senders: Type.Optional(
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    ),
    max_worker_processes: Type.Optional(Type.Integer({ minimum: 0, maximum: 262143 })),
    session_replication_role: Type.Optional(
      Type.Union([Type.Literal('origin'), Type.Literal('replica'), Type.Literal('local')]),
    ),
    shared_buffers: Type.Optional(Type.String()),
    statement_timeout: Type.Optional(
      Type.String({
        pattern: '^(-?[0-9]+(?:\\.[0-9]+)?)(us|ms|s|min|h|d)?$',
        description: 'Default unit: ms',
      }),
    ),
    track_commit_timestamp: Type.Optional(Type.Boolean()),
    wal_keep_size: Type.Optional(Type.String()),
    wal_sender_timeout: Type.Optional(
      Type.String({
        pattern: '^(-?[0-9]+(?:\\.[0-9]+)?)(us|ms|s|min|h|d)?$',
        description: 'Default unit: ms',
      }),
    ),
    work_mem: Type.Optional(Type.String()),
    checkpoint_timeout: Type.Optional(
      Type.String({
        pattern: '^(-?[0-9]+(?:\\.[0-9]+)?)(us|ms|s|min|h|d)?$',
        description: 'Default unit: s',
      }),
    ),
    hot_standby_feedback: Type.Optional(Type.Boolean()),
  },
  { ref: 'PostgresConfigResponse_Output' },
)

export type PostgresConfigResponseOutput = Static<typeof PostgresConfigResponseOutputSchema>

export const UpdatePostgresConfigBodySchema = Type.Object(
  {
    effective_cache_size: Type.Optional(Type.String()),
    logical_decoding_work_mem: Type.Optional(Type.String()),
    'pg_stat_statements.max': Type.Optional(Type.Integer({ minimum: 100, maximum: 45000 })),
    'pg_net.batch_size': Type.Optional(Type.Integer({ minimum: 0, maximum: 32767 })),
    autovacuum_max_workers: Type.Optional(Type.Integer({ minimum: 1, maximum: 262143 })),
    autovacuum_work_mem: Type.Optional(Type.String()),
    'cron.log_statement': Type.Optional(Type.Boolean()),
    log_autovacuum_min_duration: Type.Optional(
      Type.String({
        pattern: '^(-?[0-9]+(?:\\.[0-9]+)?)(us|ms|s|min|h|d)?$',
        description: 'Default unit: ms',
      }),
    ),
    log_checkpoints: Type.Optional(Type.Boolean()),
    log_connections: Type.Optional(Type.Boolean()),
    log_disconnections: Type.Optional(Type.Boolean()),
    log_duration: Type.Optional(Type.Boolean()),
    log_lock_waits: Type.Optional(Type.Boolean()),
    log_recovery_conflict_waits: Type.Optional(Type.Boolean()),
    log_replication_commands: Type.Optional(Type.Boolean()),
    log_startup_progress_interval: Type.Optional(
      Type.String({
        pattern: '^(-?[0-9]+(?:\\.[0-9]+)?)(us|ms|s|min|h|d)?$',
        description: 'Default unit: ms',
      }),
    ),
    log_temp_files: Type.Optional(Type.String()),
    maintenance_work_mem: Type.Optional(Type.String()),
    track_activity_query_size: Type.Optional(Type.String()),
    max_connections: Type.Optional(Type.Integer({ minimum: 1, maximum: 262143 })),
    max_locks_per_transaction: Type.Optional(Type.Integer({ minimum: 10, maximum: 2147483640 })),
    max_logical_replication_workers: Type.Optional(Type.Integer({ minimum: 0, maximum: 262143 })),
    max_parallel_maintenance_workers: Type.Optional(Type.Integer({ minimum: 0, maximum: 1024 })),
    max_parallel_workers: Type.Optional(Type.Integer({ minimum: 0, maximum: 1024 })),
    max_parallel_workers_per_gather: Type.Optional(Type.Integer({ minimum: 0, maximum: 1024 })),
    max_replication_slots: Type.Optional(
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    ),
    max_slot_wal_keep_size: Type.Optional(Type.String()),
    max_standby_archive_delay: Type.Optional(Type.String()),
    max_standby_streaming_delay: Type.Optional(Type.String()),
    max_sync_workers_per_subscription: Type.Optional(Type.Integer({ minimum: 0, maximum: 262143 })),
    max_wal_size: Type.Optional(Type.String()),
    max_wal_senders: Type.Optional(
      Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
    ),
    max_worker_processes: Type.Optional(Type.Integer({ minimum: 0, maximum: 262143 })),
    session_replication_role: Type.Optional(
      Type.Union([Type.Literal('origin'), Type.Literal('replica'), Type.Literal('local')]),
    ),
    shared_buffers: Type.Optional(Type.String()),
    statement_timeout: Type.Optional(
      Type.String({
        pattern: '^(-?[0-9]+(?:\\.[0-9]+)?)(us|ms|s|min|h|d)?$',
        description: 'Default unit: ms',
      }),
    ),
    track_commit_timestamp: Type.Optional(Type.Boolean()),
    wal_keep_size: Type.Optional(Type.String()),
    wal_sender_timeout: Type.Optional(
      Type.String({
        pattern: '^(-?[0-9]+(?:\\.[0-9]+)?)(us|ms|s|min|h|d)?$',
        description: 'Default unit: ms',
      }),
    ),
    work_mem: Type.Optional(Type.String()),
    checkpoint_timeout: Type.Optional(
      Type.String({
        pattern: '^(-?[0-9]+(?:\\.[0-9]+)?)(us|ms|s|min|h|d)?$',
        description: 'Default unit: s',
      }),
    ),
    hot_standby_feedback: Type.Optional(Type.Boolean()),
    restart_database: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'UpdatePostgresConfigBody',
    additionalProperties: false,
    examples: [
      {
        max_connections: 120,
        shared_buffers: '256MB',
        work_mem: '4MB',
        statement_timeout: '60000ms',
      },
    ],
  },
)

export type UpdatePostgresConfigBody = Static<typeof UpdatePostgresConfigBodySchema>

export const RealtimeConfigResponseOutputSchema = Type.Object(
  {
    private_only: Type.Union([
      Type.Boolean({ description: 'Whether to only allow private channels' }),
      Type.Null(),
    ]),
    connection_pool: Type.Union([
      Type.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Sets connection pool size for Realtime Authorization',
      }),
      Type.Null(),
    ]),
    postgres_changes_pool: Type.Union([
      Type.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Sets connection pool size used to create Postgres Changes subscriptions',
      }),
      Type.Null(),
    ]),
    max_concurrent_users: Type.Union([
      Type.Integer({
        minimum: 1,
        maximum: 300000,
        description: 'Sets maximum number of concurrent users rate limit',
      }),
      Type.Null(),
    ]),
    max_events_per_second: Type.Union([
      Type.Integer({
        minimum: 1,
        maximum: 50000,
        description: 'Sets maximum number of events per second rate per channel limit',
      }),
      Type.Null(),
    ]),
    max_bytes_per_second: Type.Union([
      Type.Integer({
        minimum: 1,
        maximum: 10000000,
        description: 'Sets maximum number of bytes per second rate per channel limit',
      }),
      Type.Null(),
    ]),
    max_channels_per_client: Type.Union([
      Type.Integer({
        minimum: 1,
        maximum: 10000,
        description: 'Sets maximum number of channels per client rate limit',
      }),
      Type.Null(),
    ]),
    max_joins_per_second: Type.Union([
      Type.Integer({
        minimum: 1,
        maximum: 5000,
        description: 'Sets maximum number of joins per second rate limit',
      }),
      Type.Null(),
    ]),
    max_presence_events_per_second: Type.Union([
      Type.Integer({
        minimum: 1,
        maximum: 5000,
        description: 'Sets maximum number of presence events per second rate limit',
      }),
      Type.Null(),
    ]),
    max_payload_size_in_kb: Type.Union([
      Type.Integer({
        minimum: 1,
        maximum: 10000,
        description: 'Sets maximum number of payload size in KB rate limit',
      }),
      Type.Null(),
    ]),
    suspend: Type.Union([
      Type.Boolean({
        description:
          'Disables the Realtime service for this project when true. Set to false to re-enable it.',
      }),
      Type.Null(),
    ]),
    presence_enabled: Type.Boolean({ description: 'Whether to enable presence' }),
    admin_suspended_at: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
        description: 'If set, the Realtime service has been suspended by an admin.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'RealtimeConfigResponse_Output' },
)

export type RealtimeConfigResponseOutput = Static<typeof RealtimeConfigResponseOutputSchema>

export const UpdateRealtimeConfigBodySchema = Type.Object(
  {
    private_only: Type.Optional(
      Type.Boolean({ description: 'Whether to only allow private channels' }),
    ),
    connection_pool: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Sets connection pool size for Realtime Authorization',
      }),
    ),
    postgres_changes_pool: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 100,
        description: 'Sets connection pool size used to create Postgres Changes subscriptions',
      }),
    ),
    max_concurrent_users: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 300000,
        description: 'Sets maximum number of concurrent users rate limit',
      }),
    ),
    max_events_per_second: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 50000,
        description: 'Sets maximum number of events per second rate per channel limit',
      }),
    ),
    max_bytes_per_second: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10000000,
        description: 'Sets maximum number of bytes per second rate per channel limit',
      }),
    ),
    max_channels_per_client: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10000,
        description: 'Sets maximum number of channels per client rate limit',
      }),
    ),
    max_joins_per_second: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 5000,
        description: 'Sets maximum number of joins per second rate limit',
      }),
    ),
    max_presence_events_per_second: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 5000,
        description: 'Sets maximum number of presence events per second rate limit',
      }),
    ),
    max_payload_size_in_kb: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10000,
        description: 'Sets maximum number of payload size in KB rate limit',
      }),
    ),
    suspend: Type.Optional(
      Type.Boolean({
        description:
          'Disables the Realtime service for this project when true. Set to false to re-enable it.',
      }),
    ),
    presence_enabled: Type.Optional(Type.Boolean({ description: 'Whether to enable presence' })),
  },
  {
    ref: 'UpdateRealtimeConfigBody',
    additionalProperties: false,
    examples: [{ private_only: false, max_concurrent_users: 1000, max_channels_per_client: 100 }],
  },
)

export type UpdateRealtimeConfigBody = Static<typeof UpdateRealtimeConfigBodySchema>

export const CreateProviderBodySchema = Type.Object(
  {
    type: Type.Literal('saml', { description: 'What type of provider will be created' }),
    metadata_xml: Type.Optional(Type.String()),
    metadata_url: Type.Optional(Type.String()),
    domains: Type.Optional(Type.Array(Type.String())),
    attribute_mapping: Type.Optional(
      Type.Object({
        keys: Type.Record(
          Type.String(),
          Type.Object({
            name: Type.Optional(Type.String()),
            names: Type.Optional(Type.Array(Type.String())),
            array: Type.Optional(Type.Boolean()),
            default: Type.Optional(
              Type.Union([Type.Object({}), Type.Number(), Type.String(), Type.Boolean()]),
            ),
          }),
        ),
      }),
    ),
    name_id_format: Type.Optional(
      Type.Union([
        Type.Literal('urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified'),
        Type.Literal('urn:oasis:names:tc:SAML:2.0:nameid-format:transient'),
        Type.Literal('urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress'),
        Type.Literal('urn:oasis:names:tc:SAML:2.0:nameid-format:persistent'),
      ]),
    ),
    dedicated_scope: Type.Optional(
      Type.Boolean({
        description:
          "When `true`, the provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in the project. The same signing key is still used. This cannot be changed once the provider is created.",
      }),
    ),
  },
  {
    ref: 'CreateProviderBody',
    examples: [
      {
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
    ],
  },
)

export type CreateProviderBody = Static<typeof CreateProviderBodySchema>

export const CreateProviderResponseOutputSchema = Type.Object(
  {
    id: Type.String(),
    domains: Type.Optional(
      Type.Array(
        Type.Object({
          domain: Type.Optional(Type.String()),
          created_at: Type.Optional(Type.String()),
          updated_at: Type.Optional(Type.String()),
        }),
      ),
    ),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
    saml: Type.Optional(
      Type.Object({
        entity_id: Type.String(),
        metadata_url: Type.Optional(Type.String()),
        metadata_xml: Type.Optional(Type.String()),
        attribute_mapping: Type.Optional(
          Type.Object({
            keys: Type.Record(
              Type.String(),
              Type.Object({
                name: Type.Optional(Type.String()),
                names: Type.Optional(Type.Array(Type.String())),
                array: Type.Optional(Type.Boolean()),
                default: Type.Optional(
                  Type.Union([Type.Object({}), Type.Number(), Type.String(), Type.Boolean()]),
                ),
              }),
            ),
          }),
        ),
        name_id_format: Type.Optional(
          Type.Union([
            Type.Literal('urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified'),
            Type.Literal('urn:oasis:names:tc:SAML:2.0:nameid-format:transient'),
            Type.Literal('urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress'),
            Type.Literal('urn:oasis:names:tc:SAML:2.0:nameid-format:persistent'),
          ]),
        ),
        dedicated_scope: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
      }),
    ),
  },
  { ref: 'CreateProviderResponse_Output' },
)

export type CreateProviderResponseOutput = Static<typeof CreateProviderResponseOutputSchema>

export const ListProvidersResponseOutputSchema = Type.Object(
  {
    items: Type.Array(
      Type.Object({
        id: Type.String(),
        domains: Type.Optional(
          Type.Array(
            Type.Object({
              domain: Type.Optional(Type.String()),
              created_at: Type.Optional(Type.String()),
              updated_at: Type.Optional(Type.String()),
            }),
          ),
        ),
        created_at: Type.Optional(Type.String()),
        updated_at: Type.Optional(Type.String()),
        saml: Type.Optional(
          Type.Object({
            entity_id: Type.String(),
            metadata_url: Type.Optional(Type.String()),
            metadata_xml: Type.Optional(Type.String()),
            attribute_mapping: Type.Optional(
              Type.Object({
                keys: Type.Record(
                  Type.String(),
                  Type.Object({
                    name: Type.Optional(Type.String()),
                    names: Type.Optional(Type.Array(Type.String())),
                    array: Type.Optional(Type.Boolean()),
                    default: Type.Optional(
                      Type.Union([Type.Object({}), Type.Number(), Type.String(), Type.Boolean()]),
                    ),
                  }),
                ),
              }),
            ),
            name_id_format: Type.Optional(
              Type.Union([
                Type.Literal('urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified'),
                Type.Literal('urn:oasis:names:tc:SAML:2.0:nameid-format:transient'),
                Type.Literal('urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress'),
                Type.Literal('urn:oasis:names:tc:SAML:2.0:nameid-format:persistent'),
              ]),
            ),
            dedicated_scope: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
          }),
        ),
      }),
    ),
  },
  { ref: 'ListProvidersResponse_Output' },
)

export type ListProvidersResponseOutput = Static<typeof ListProvidersResponseOutputSchema>

export const GetProviderResponseOutputSchema = Type.Object(
  {
    id: Type.String(),
    domains: Type.Optional(
      Type.Array(
        Type.Object({
          domain: Type.Optional(Type.String()),
          created_at: Type.Optional(Type.String()),
          updated_at: Type.Optional(Type.String()),
        }),
      ),
    ),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
    saml: Type.Optional(
      Type.Object({
        entity_id: Type.String(),
        metadata_url: Type.Optional(Type.String()),
        metadata_xml: Type.Optional(Type.String()),
        attribute_mapping: Type.Optional(
          Type.Object({
            keys: Type.Record(
              Type.String(),
              Type.Object({
                name: Type.Optional(Type.String()),
                names: Type.Optional(Type.Array(Type.String())),
                array: Type.Optional(Type.Boolean()),
                default: Type.Optional(
                  Type.Union([Type.Object({}), Type.Number(), Type.String(), Type.Boolean()]),
                ),
              }),
            ),
          }),
        ),
        name_id_format: Type.Optional(
          Type.Union([
            Type.Literal('urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified'),
            Type.Literal('urn:oasis:names:tc:SAML:2.0:nameid-format:transient'),
            Type.Literal('urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress'),
            Type.Literal('urn:oasis:names:tc:SAML:2.0:nameid-format:persistent'),
          ]),
        ),
        dedicated_scope: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
      }),
    ),
  },
  { ref: 'GetProviderResponse_Output' },
)

export type GetProviderResponseOutput = Static<typeof GetProviderResponseOutputSchema>

export const UpdateProviderBodySchema = Type.Object(
  {
    metadata_xml: Type.Optional(Type.String()),
    metadata_url: Type.Optional(Type.String()),
    domains: Type.Optional(Type.Array(Type.String())),
    attribute_mapping: Type.Optional(
      Type.Object({
        keys: Type.Record(
          Type.String(),
          Type.Object({
            name: Type.Optional(Type.String()),
            names: Type.Optional(Type.Array(Type.String())),
            array: Type.Optional(Type.Boolean()),
            default: Type.Optional(
              Type.Union([Type.Object({}), Type.Number(), Type.String(), Type.Boolean()]),
            ),
          }),
        ),
      }),
    ),
    name_id_format: Type.Optional(
      Type.Union([
        Type.Literal('urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified'),
        Type.Literal('urn:oasis:names:tc:SAML:2.0:nameid-format:transient'),
        Type.Literal('urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress'),
        Type.Literal('urn:oasis:names:tc:SAML:2.0:nameid-format:persistent'),
      ]),
    ),
  },
  {
    ref: 'UpdateProviderBody',
    examples: [
      {
        metadata_url: 'https://sso.acme.com/metadata.xml',
        domains: ['acme.com', 'contractors.acme.com'],
      },
    ],
  },
)

export type UpdateProviderBody = Static<typeof UpdateProviderBodySchema>

export const UpdateProviderResponseOutputSchema = Type.Object(
  {
    id: Type.String(),
    domains: Type.Optional(
      Type.Array(
        Type.Object({
          domain: Type.Optional(Type.String()),
          created_at: Type.Optional(Type.String()),
          updated_at: Type.Optional(Type.String()),
        }),
      ),
    ),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
    saml: Type.Optional(
      Type.Object({
        entity_id: Type.String(),
        metadata_url: Type.Optional(Type.String()),
        metadata_xml: Type.Optional(Type.String()),
        attribute_mapping: Type.Optional(
          Type.Object({
            keys: Type.Record(
              Type.String(),
              Type.Object({
                name: Type.Optional(Type.String()),
                names: Type.Optional(Type.Array(Type.String())),
                array: Type.Optional(Type.Boolean()),
                default: Type.Optional(
                  Type.Union([Type.Object({}), Type.Number(), Type.String(), Type.Boolean()]),
                ),
              }),
            ),
          }),
        ),
        name_id_format: Type.Optional(
          Type.Union([
            Type.Literal('urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified'),
            Type.Literal('urn:oasis:names:tc:SAML:2.0:nameid-format:transient'),
            Type.Literal('urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress'),
            Type.Literal('urn:oasis:names:tc:SAML:2.0:nameid-format:persistent'),
          ]),
        ),
      }),
    ),
  },
  { ref: 'UpdateProviderResponse_Output' },
)

export type UpdateProviderResponseOutput = Static<typeof UpdateProviderResponseOutputSchema>

export const DeleteProviderResponseOutputSchema = Type.Object(
  {
    id: Type.String(),
    domains: Type.Optional(
      Type.Array(
        Type.Object({
          domain: Type.Optional(Type.String()),
          created_at: Type.Optional(Type.String()),
          updated_at: Type.Optional(Type.String()),
        }),
      ),
    ),
    created_at: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
    saml: Type.Optional(
      Type.Object({
        entity_id: Type.String(),
        metadata_url: Type.Optional(Type.String()),
        metadata_xml: Type.Optional(Type.String()),
        attribute_mapping: Type.Optional(
          Type.Object({
            keys: Type.Record(
              Type.String(),
              Type.Object({
                name: Type.Optional(Type.String()),
                names: Type.Optional(Type.Array(Type.String())),
                array: Type.Optional(Type.Boolean()),
                default: Type.Optional(
                  Type.Union([Type.Object({}), Type.Number(), Type.String(), Type.Boolean()]),
                ),
              }),
            ),
          }),
        ),
        name_id_format: Type.Optional(
          Type.Union([
            Type.Literal('urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified'),
            Type.Literal('urn:oasis:names:tc:SAML:2.0:nameid-format:transient'),
            Type.Literal('urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress'),
            Type.Literal('urn:oasis:names:tc:SAML:2.0:nameid-format:persistent'),
          ]),
        ),
        dedicated_scope: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
      }),
    ),
  },
  { ref: 'DeleteProviderResponse_Output' },
)

export type DeleteProviderResponseOutput = Static<typeof DeleteProviderResponseOutputSchema>

export const V1BackupsResponseOutputSchema = Type.Object(
  {
    region: Type.String(),
    walg_enabled: Type.Boolean(),
    pitr_enabled: Type.Boolean(),
    backups: Type.Array(
      Type.Object({
        id: Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
        is_physical_backup: Type.Boolean(),
        status: Type.Union([
          Type.Literal('COMPLETED'),
          Type.Literal('FAILED'),
          Type.Literal('PENDING'),
          Type.Literal('REMOVED'),
          Type.Literal('ARCHIVED'),
          Type.Literal('CANCELLED'),
        ]),
        inserted_at: Type.String(),
      }),
    ),
    physical_backup_data: Type.Object({
      earliest_physical_backup_date_unix: Type.Optional(
        Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      ),
      latest_physical_backup_date_unix: Type.Optional(
        Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
      ),
    }),
  },
  { ref: 'V1BackupsResponse_Output' },
)

export type V1BackupsResponseOutput = Static<typeof V1BackupsResponseOutputSchema>

export const V1RestorePitrBodySchema = Type.Object(
  { recovery_time_target_unix: Type.Integer({ minimum: 0, maximum: 9007199254740991 }) },
  { ref: 'V1RestorePitrBody', examples: [{ recovery_time_target_unix: 1740787200 }] },
)

export type V1RestorePitrBody = Static<typeof V1RestorePitrBodySchema>

export const V1RestorePointPostBodySchema = Type.Object(
  { name: Type.String({ maxLength: 20 }) },
  { ref: 'V1RestorePointPostBody', examples: [{ name: 'before-upgrade' }] },
)

export type V1RestorePointPostBody = Static<typeof V1RestorePointPostBodySchema>

export const V1RestorePointResponseSchema = Type.Object(
  {
    name: Type.String(),
    status: Type.Union([
      Type.Literal('AVAILABLE'),
      Type.Literal('PENDING'),
      Type.Literal('REMOVED'),
      Type.Literal('FAILED'),
    ]),
    completed_on: Type.Union([
      Type.String({
        format: 'date-time',
        pattern:
          '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'V1RestorePointResponse' },
)

export type V1RestorePointResponse = Static<typeof V1RestorePointResponseSchema>

export const V1RestoreBackupBodySchema = Type.Object(
  { id: Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }) },
  { ref: 'V1RestoreBackupBody', examples: [{ id: 12345 }] },
)

export type V1RestoreBackupBody = Static<typeof V1RestoreBackupBodySchema>

export const V1BackupScheduleResponseOutputSchema = Type.Object(
  {
    schedule_for: Type.String({
      pattern: '^(?:[01]\\d|2[0-3]):[0-5]\\d(?::[0-5]\\d(?:\\.\\d+)?)?$',
      description: 'Time of day to schedule daily backups, in UTC. Format: HH:MM:SS.',
      examples: ['04:00:00'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      pattern:
        '^(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))T(?:(?:[01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d(?:\\.\\d+)?(?:Z|([+-](?:[01]\\d|2[0-3]):[0-5]\\d)))$',
      description: 'Timestamp of when the backup schedule was last updated.',
      examples: ['2026-05-04T14:40:44+00:00'],
    }),
  },
  { ref: 'V1BackupScheduleResponse_Output' },
)

export type V1BackupScheduleResponseOutput = Static<typeof V1BackupScheduleResponseOutputSchema>

export const V1UpdateBackupScheduleBodySchema = Type.Object(
  {
    schedule_for: Type.String({
      pattern: '^(?:[01]\\d|2[0-3]):[0-5]\\d(?::[0-5]\\d(?:\\.\\d+)?)?$',
      description: 'Time of day to schedule daily backups, in UTC. Format: HH:MM:SS.',
      examples: ['04:00:00'],
    }),
  },
  { ref: 'V1UpdateBackupScheduleBody', examples: [{ schedule_for: '04:00:00' }] },
)

export type V1UpdateBackupScheduleBody = Static<typeof V1UpdateBackupScheduleBodySchema>

export const V1UndoBodySchema = Type.Object(
  { name: Type.String({ maxLength: 20 }) },
  { ref: 'V1UndoBody', examples: [{ name: 'before-upgrade' }] },
)

export type V1UndoBody = Static<typeof V1UndoBodySchema>

export const V1ListEntitlementsResponseOutputSchema = Type.Object(
  {
    entitlements: Type.Array(
      Type.Object({
        feature: Type.Object({
          key: Type.Union([
            Type.Literal('instances.compute_update_available_sizes'),
            Type.Literal('instances.read_replicas'),
            Type.Literal('instances.disk_modifications'),
            Type.Literal('instances.high_availability'),
            Type.Literal('instances.orioledb'),
            Type.Literal('replication.etl'),
            Type.Literal('storage.max_file_size'),
            Type.Literal('storage.max_file_size.configurable'),
            Type.Literal('storage.image_transformations'),
            Type.Literal('storage.vector_buckets'),
            Type.Literal('storage.iceberg_catalog'),
            Type.Literal('storage.purge_cache'),
            Type.Literal('security.audit_logs_days'),
            Type.Literal('security.questionnaire'),
            Type.Literal('security.soc2_report'),
            Type.Literal('security.iso27001_certificate'),
            Type.Literal('security.private_link'),
            Type.Literal('security.enforce_mfa'),
            Type.Literal('log.retention_days'),
            Type.Literal('custom_domain'),
            Type.Literal('vanity_subdomain'),
            Type.Literal('ipv4'),
            Type.Literal('pitr.available_variants'),
            Type.Literal('log_drains'),
            Type.Literal('audit_log_drains'),
            Type.Literal('branching_limit'),
            Type.Literal('branching_persistent'),
            Type.Literal('auth.mfa_phone'),
            Type.Literal('auth.mfa_web_authn'),
            Type.Literal('auth.mfa_enhanced_security'),
            Type.Literal('auth.hooks'),
            Type.Literal('auth.platform.sso'),
            Type.Literal('auth.custom_jwt_template'),
            Type.Literal('auth.saml_2'),
            Type.Literal('auth.user_sessions'),
            Type.Literal('auth.leaked_password_protection'),
            Type.Literal('auth.advanced_auth_settings'),
            Type.Literal('auth.performance_settings'),
            Type.Literal('auth.password_hibp'),
            Type.Literal('auth.custom_oauth.max_providers'),
            Type.Literal('backup.retention_days'),
            Type.Literal('backup.restore_to_new_project'),
            Type.Literal('backup.schedule'),
            Type.Literal('function.max_count'),
            Type.Literal('function.size_limit_mb'),
            Type.Literal('realtime.max_concurrent_users'),
            Type.Literal('realtime.max_events_per_second'),
            Type.Literal('realtime.max_joins_per_second'),
            Type.Literal('realtime.max_channels_per_client'),
            Type.Literal('realtime.max_bytes_per_second'),
            Type.Literal('realtime.max_presence_events_per_second'),
            Type.Literal('realtime.max_payload_size_in_kb'),
            Type.Literal('project_scoped_roles'),
            Type.Literal('security.member_roles'),
            Type.Literal('project_pausing'),
            Type.Literal('project_cloning'),
            Type.Literal('project_restore_after_expiry'),
            Type.Literal('assistant.advance_model'),
            Type.Literal('integrations.github_connections'),
            Type.Literal('integrations.github_push_webhooks_limit'),
            Type.Literal('dedicated_pooler'),
            Type.Literal('observability.dashboard_advanced_metrics'),
            Type.Literal('api.members.invitations'),
            Type.Literal('api.members.roles'),
          ]),
          type: Type.Union([Type.Literal('boolean'), Type.Literal('numeric'), Type.Literal('set')]),
        }),
        hasAccess: Type.Boolean(),
        type: Type.Union([Type.Literal('boolean'), Type.Literal('numeric'), Type.Literal('set')]),
        config: Type.Union([
          Type.Object({ enabled: Type.Boolean() }),
          Type.Object({
            enabled: Type.Boolean(),
            value: Type.Number(),
            unlimited: Type.Boolean(),
            unit: Type.String(),
          }),
          Type.Object({ enabled: Type.Boolean(), set: Type.Array(Type.String()) }),
        ]),
      }),
    ),
  },
  { ref: 'V1ListEntitlementsResponse_Output' },
)

export type V1ListEntitlementsResponseOutput = Static<typeof V1ListEntitlementsResponseOutputSchema>

export const V1OrganizationMemberResponseOutputSchema = Type.Object(
  {
    user_id: Type.String(),
    user_name: Type.String(),
    email: Type.Optional(Type.String()),
    role_name: Type.Optional(Type.String()),
    mfa_enabled: Type.Boolean(),
    avatar_url: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'V1OrganizationMemberResponse_Output' },
)

export type V1OrganizationMemberResponseOutput = Static<
  typeof V1OrganizationMemberResponseOutputSchema
>

export const V1OrganizationSlugResponseOutputSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    plan: Type.Optional(
      Type.Union([
        Type.Literal('free'),
        Type.Literal('pro'),
        Type.Literal('team'),
        Type.Literal('enterprise'),
        Type.Literal('platform'),
      ]),
    ),
    opt_in_tags: Type.Array(
      Type.Union([
        Type.Literal('AI_SQL_GENERATOR_OPT_IN'),
        Type.Literal('AI_DATA_GENERATOR_OPT_IN'),
        Type.Literal('AI_LOG_GENERATOR_OPT_IN'),
      ]),
    ),
    allowed_release_channels: Type.Array(
      Type.Union([
        Type.Literal('internal'),
        Type.Literal('alpha'),
        Type.Literal('beta'),
        Type.Literal('ga'),
        Type.Literal('withdrawn'),
        Type.Literal('preview'),
      ]),
    ),
  },
  { ref: 'V1OrganizationSlugResponse_Output' },
)

export type V1OrganizationSlugResponseOutput = Static<typeof V1OrganizationSlugResponseOutputSchema>

export const OrganizationProjectClaimResponseOutputSchema = Type.Object(
  {
    project: Type.Object({ ref: Type.String(), name: Type.String() }),
    preview: Type.Object({
      valid: Type.Boolean(),
      warnings: Type.Array(Type.Object({ key: Type.String(), message: Type.String() })),
      errors: Type.Array(Type.Object({ key: Type.String(), message: Type.String() })),
      info: Type.Array(Type.Object({ key: Type.String(), message: Type.String() })),
      members_exceeding_free_project_limit: Type.Array(
        Type.Object({ name: Type.String(), limit: Type.Number() }),
      ),
      source_subscription_plan: Type.Union([
        Type.Literal('free'),
        Type.Literal('pro'),
        Type.Literal('team'),
        Type.Literal('enterprise'),
        Type.Literal('platform'),
      ]),
      target_subscription_plan: Type.Union([
        Type.Union([
          Type.Literal('free'),
          Type.Literal('pro'),
          Type.Literal('team'),
          Type.Literal('enterprise'),
          Type.Literal('platform'),
        ]),
        Type.Null(),
      ]),
    }),
    expires_at: Type.String(),
    created_at: Type.String(),
    created_by: Type.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$',
    }),
  },
  { ref: 'OrganizationProjectClaimResponse_Output' },
)

export type OrganizationProjectClaimResponseOutput = Static<
  typeof OrganizationProjectClaimResponseOutputSchema
>

export const OrganizationProjectsResponseOutputSchema = Type.Object(
  {
    projects: Type.Array(
      Type.Object({
        ref: Type.String(),
        name: Type.String(),
        cloud_provider: Type.String(),
        region: Type.String(),
        is_branch: Type.Boolean(),
        status: Type.Union([
          Type.Literal('INACTIVE'),
          Type.Literal('ACTIVE_HEALTHY'),
          Type.Literal('ACTIVE_UNHEALTHY'),
          Type.Literal('COMING_UP'),
          Type.Literal('UNKNOWN'),
          Type.Literal('GOING_DOWN'),
          Type.Literal('INIT_FAILED'),
          Type.Literal('REMOVED'),
          Type.Literal('RESTORING'),
          Type.Literal('UPGRADING'),
          Type.Literal('PAUSING'),
          Type.Literal('RESTORE_FAILED'),
          Type.Literal('RESTARTING'),
          Type.Literal('PAUSE_FAILED'),
          Type.Literal('RESIZING'),
          Type.Literal('PROMOTING'),
          Type.Literal('RIGHTSIZING'),
        ]),
        inserted_at: Type.String(),
        databases: Type.Array(
          Type.Object({
            infra_compute_size: Type.Optional(
              Type.Union([
                Type.Literal('pico'),
                Type.Literal('nano'),
                Type.Literal('micro'),
                Type.Literal('small'),
                Type.Literal('medium'),
                Type.Literal('large'),
                Type.Literal('xlarge'),
                Type.Literal('2xlarge'),
                Type.Literal('4xlarge'),
                Type.Literal('8xlarge'),
                Type.Literal('12xlarge'),
                Type.Literal('16xlarge'),
                Type.Literal('24xlarge'),
                Type.Literal('24xlarge_optimized_memory'),
                Type.Literal('24xlarge_optimized_cpu'),
                Type.Literal('24xlarge_high_memory'),
                Type.Literal('48xlarge'),
                Type.Literal('48xlarge_optimized_memory'),
                Type.Literal('48xlarge_optimized_cpu'),
                Type.Literal('48xlarge_high_memory'),
              ]),
            ),
            region: Type.String(),
            status: Type.Union([
              Type.Literal('ACTIVE_HEALTHY'),
              Type.Literal('ACTIVE_UNHEALTHY'),
              Type.Literal('COMING_UP'),
              Type.Literal('GOING_DOWN'),
              Type.Literal('INIT_FAILED'),
              Type.Literal('REMOVED'),
              Type.Literal('RESTORING'),
              Type.Literal('UNKNOWN'),
              Type.Literal('INIT_READ_REPLICA'),
              Type.Literal('INIT_READ_REPLICA_FAILED'),
              Type.Literal('RESTARTING'),
              Type.Literal('RESIZING'),
            ]),
            cloud_provider: Type.String(),
            identifier: Type.String(),
            type: Type.Union([Type.Literal('PRIMARY'), Type.Literal('READ_REPLICA')]),
            disk_volume_size_gb: Type.Optional(Type.Number()),
            disk_type: Type.Optional(Type.Union([Type.Literal('gp3'), Type.Literal('io2')])),
            disk_throughput_mbps: Type.Optional(Type.Number()),
            disk_last_modified_at: Type.Optional(Type.String()),
          }),
        ),
      }),
    ),
    pagination: Type.Object({
      count: Type.Number({
        description: 'Total number of projects. Use this to calculate the total number of pages.',
      }),
      limit: Type.Number({ description: 'Maximum number of projects per page' }),
      offset: Type.Number({ description: 'Number of projects skipped in this response' }),
    }),
  },
  { ref: 'OrganizationProjectsResponse_Output' },
)

export type OrganizationProjectsResponseOutput = Static<
  typeof OrganizationProjectsResponseOutputSchema
>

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
