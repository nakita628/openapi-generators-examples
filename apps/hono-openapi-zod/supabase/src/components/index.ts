import * as z from 'zod'

export const BranchDetailResponseOutputSchema = z
  .object({
    ref: z.string(),
    postgres_version: z.string(),
    postgres_engine: z.string(),
    release_channel: z.string(),
    status: z.enum([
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
    ]),
    db_host: z.string(),
    db_port: z.int().positive().max(9007199254740991),
    db_user: z.string().exactOptional(),
    db_pass: z.string().exactOptional(),
    jwt_secret: z.string().exactOptional(),
  })
  .meta({ ref: 'BranchDetailResponse_Output' })

export type BranchDetailResponseOutput = z.infer<typeof BranchDetailResponseOutputSchema>

export const UpdateBranchBodySchema = z
  .object({
    branch_name: z.string().exactOptional(),
    git_branch: z.string().exactOptional(),
    reset_on_push: z
      .boolean()
      .meta({
        description:
          'This field is deprecated and will be ignored. Use v1-reset-a-branch endpoint directly instead.',
        deprecated: true,
      })
      .exactOptional(),
    persistent: z.boolean().exactOptional(),
    status: z
      .enum([
        'CREATING_PROJECT',
        'RUNNING_MIGRATIONS',
        'MIGRATIONS_PASSED',
        'MIGRATIONS_FAILED',
        'FUNCTIONS_DEPLOYED',
        'FUNCTIONS_FAILED',
      ])
      .exactOptional(),
    request_review: z.boolean().exactOptional(),
    notify_url: z
      .url()
      .meta({ description: 'HTTP endpoint to receive branch status updates.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        branch_name: 'preview-login-page',
        git_branch: 'feature/login-page',
        persistent: true,
        request_review: true,
        notify_url: 'https://example.com/webhooks/branches',
      },
    ],
  })
  .meta({ ref: 'UpdateBranchBody' })

export type UpdateBranchBody = z.infer<typeof UpdateBranchBodySchema>

export const BranchResponseOutputSchema = z
  .object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    name: z.string(),
    project_ref: z.string(),
    parent_project_ref: z.string(),
    is_default: z.boolean(),
    git_branch: z.string().exactOptional(),
    pr_number: z.int32().min(-9007199254740991).max(9007199254740991).exactOptional(),
    latest_check_run_id: z
      .number()
      .meta({
        description: 'This field is deprecated and will not be populated.',
        deprecated: true,
      })
      .exactOptional(),
    persistent: z.boolean(),
    status: z
      .enum([
        'CREATING_PROJECT',
        'RUNNING_MIGRATIONS',
        'MIGRATIONS_PASSED',
        'MIGRATIONS_FAILED',
        'FUNCTIONS_DEPLOYED',
        'FUNCTIONS_FAILED',
      ])
      .meta({
        description: 'This field is deprecated. List action runs to get branch status instead.',
        deprecated: true,
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    updated_at: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    review_requested_at: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .exactOptional(),
    with_data: z.boolean(),
    notify_url: z.url().exactOptional(),
    deletion_scheduled_at: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .exactOptional(),
    preview_project_status: z
      .enum([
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
      ])
      .exactOptional(),
  })
  .meta({ ref: 'BranchResponse_Output' })

export type BranchResponseOutput = z.infer<typeof BranchResponseOutputSchema>

export const PlanGateErrorBodySchema = z
  .object({
    message: z.string().meta({ description: 'Human-readable explanation of the plan gate' }),
    error: z
      .object({
        code: z
          .literal('entitlement_required')
          .meta({ description: 'Machine-readable marker for plan-gated denials' }),
        feature: z.string().meta({ description: 'Entitlement feature key that failed the check' }),
        upgrade_url: z
          .string()
          .meta({
            description:
              'Dashboard URL where the feature can be unlocked: the organization billing page, or the project add-ons page when a per-project add-on is missing. Present when the organization or project is resolvable',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Present on entitlement denials. Other errors with this status code (validation, billing state) carry only message.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PlanGateErrorBody' })

export type PlanGateErrorBody = z.infer<typeof PlanGateErrorBodySchema>

export const BranchDeleteResponseOutputSchema = z
  .object({ message: z.literal('ok') })
  .meta({ ref: 'BranchDeleteResponse_Output' })

export type BranchDeleteResponseOutput = z.infer<typeof BranchDeleteResponseOutputSchema>

export const BranchActionBodySchema = z
  .object({ migration_version: z.string().exactOptional() })
  .meta({ examples: [{ migration_version: '20250312000000' }] })
  .meta({ ref: 'BranchActionBody' })

export type BranchActionBody = z.infer<typeof BranchActionBodySchema>

export const BranchUpdateResponseOutputSchema = z
  .object({ workflow_run_id: z.string(), message: z.literal('ok') })
  .meta({ ref: 'BranchUpdateResponse_Output' })

export type BranchUpdateResponseOutput = z.infer<typeof BranchUpdateResponseOutputSchema>

export const BranchRestoreResponseOutputSchema = z
  .object({ message: z.literal('Branch restoration initiated') })
  .meta({ ref: 'BranchRestoreResponse_Output' })

export type BranchRestoreResponseOutput = z.infer<typeof BranchRestoreResponseOutputSchema>

export const V1ProjectWithDatabaseResponseOutputSchema = z
  .object({
    id: z.string().meta({ description: 'Deprecated: Use `ref` instead.', deprecated: true }),
    ref: z
      .string()
      .regex(/^[a-z]+$/)
      .length(20)
      .meta({ description: 'Project ref', examples: ['abcdefghijklmnopqrst'] }),
    organization_id: z
      .string()
      .meta({ description: 'Deprecated: Use `organization_slug` instead.', deprecated: true }),
    organization_slug: z
      .string()
      .regex(/^[\w-]+$/)
      .meta({ description: 'Organization slug', examples: ['tsrqponmlkjihgfedcba'] }),
    name: z.string().meta({ description: 'Name of your project' }),
    region: z.string().meta({ description: 'Region of your project' }),
    created_at: z.string().meta({ description: 'Creation timestamp' }),
    status: z.enum([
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
    ]),
    database: z.object({
      host: z.string().meta({ description: 'Database host' }),
      version: z.string().meta({ description: 'Database version' }),
      postgres_engine: z.string().meta({ description: 'Database engine' }),
      release_channel: z.string().meta({ description: 'Release channel' }),
    }),
  })
  .meta({ ref: 'V1ProjectWithDatabaseResponse_Output' })

export type V1ProjectWithDatabaseResponseOutput = z.infer<
  typeof V1ProjectWithDatabaseResponseOutputSchema
>

export const V1CreateProjectBodySchema = z
  .strictObject({
    db_pass: z.string().meta({ description: 'Database password' }),
    name: z.string().max(256).meta({ description: 'Name of your project' }),
    organization_id: z
      .string()
      .meta({ description: 'Deprecated: Use `organization_slug` instead.', deprecated: true })
      .exactOptional(),
    organization_slug: z
      .string()
      .regex(/^[\w-]+$/)
      .meta({ description: 'Organization slug', examples: ['tsrqponmlkjihgfedcba'] }),
    plan: z
      .enum(['free', 'pro'])
      .meta({
        description:
          'Subscription Plan is now set on organization level and is ignored in this request',
        deprecated: true,
      })
      .exactOptional(),
    region: z
      .enum([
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
      ])
      .meta({
        description: 'Region you want your server to reside in. Use region_selection instead.',
        deprecated: true,
      })
      .exactOptional(),
    region_selection: z
      .xor([
        z.object({
          type: z.literal('specific'),
          code: z
            .enum([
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
            ])
            .meta({
              description:
                'Specific region code. The codes supported are not a stable API, and should be retrieved from the /available-regions endpoint.',
            }),
        }),
        z.object({
          type: z.literal('smartGroup'),
          code: z
            .enum(['americas', 'emea', 'apac'])
            .meta({
              description:
                "The Smart Region Group's code. The codes supported are not a stable API, and should be retrieved from the /available-regions endpoint.",
            }),
        }),
      ])
      .meta({
        description: 'Region selection. Only one of region or region_selection can be specified.',
      })
      .exactOptional(),
    kps_enabled: z
      .boolean()
      .meta({
        description: 'This field is deprecated and is ignored in this request',
        deprecated: true,
      })
      .exactOptional(),
    desired_instance_size: z
      .enum([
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
      ])
      .meta({
        description:
          'Desired instance size. Omit this field to always default to the smallest possible size.',
      })
      .exactOptional(),
    template_url: z
      .url()
      .meta({ description: 'Template URL used to create the project from the CLI.' })
      .exactOptional(),
    release_channel: z.null().meta({ deprecated: true }).exactOptional(),
    postgres_engine: z.null().meta({ deprecated: true }).exactOptional(),
    high_availability: z
      .boolean()
      .meta({ description: '[Experimental] Whether to enable high availability for the project.' })
      .exactOptional(),
    db_sql: z
      .string()
      .max(1024)
      .meta({
        description:
          'Initial SQL to run on the database. Limited to 1024 characters (1 KiB). For complex database changes, please use migrations https://supabase.com/docs/guides/deployment/database-migrations',
      })
      .exactOptional(),
    auth_site_url: z.url().meta({ description: 'URL of the authentication site.' }).exactOptional(),
    data_api_exposed_schemas: z
      .array(z.string())
      .meta({ description: 'Schemas exposed by the data API.' })
      .exactOptional(),
    data_api_use_api_schema: z
      .boolean()
      .meta({ description: 'Whether to use the API schema for the data API.' })
      .exactOptional(),
    data_api_revoke_default_privileges: z
      .boolean()
      .meta({
        description:
          'Force revoke default privileges for the data API. This flag will be ignored if the organization enforces `true` by default, and cannot be overridden.',
      })
      .exactOptional(),
    github_installation_id: z
      .int()
      .positive()
      .max(9007199254740991)
      .meta({
        description:
          'GitHub installation ID for linkage. Must first grant access to the repository on the Dashboard.',
      })
      .exactOptional(),
    github_repository_id: z
      .int()
      .positive()
      .max(9007199254740991)
      .meta({
        description:
          'GitHub repository ID for linkage. Must first grant access to the repository on the Dashboard.',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        db_pass: 'correct-horse-battery-staple',
        name: 'acme-prod',
        organization_slug: 'tsrqponmlkjihgfedcba',
        region: 'us-east-1',
      },
    ],
  })
  .meta({ ref: 'V1CreateProjectBody' })

export type V1CreateProjectBody = z.infer<typeof V1CreateProjectBodySchema>

export const V1ProjectResponseOutputSchema = z
  .object({
    id: z.string().meta({ description: 'Deprecated: Use `ref` instead.', deprecated: true }),
    ref: z
      .string()
      .regex(/^[a-z]+$/)
      .length(20)
      .meta({ description: 'Project ref', examples: ['abcdefghijklmnopqrst'] }),
    organization_id: z
      .string()
      .meta({ description: 'Deprecated: Use `organization_slug` instead.', deprecated: true }),
    organization_slug: z
      .string()
      .regex(/^[\w-]+$/)
      .meta({ description: 'Organization slug', examples: ['tsrqponmlkjihgfedcba'] }),
    name: z.string().meta({ description: 'Name of your project' }),
    region: z.string().meta({ description: 'Region of your project' }),
    created_at: z.string().meta({ description: 'Creation timestamp' }),
    status: z.enum([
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
    ]),
  })
  .meta({ ref: 'V1ProjectResponse_Output' })

export type V1ProjectResponseOutput = z.infer<typeof V1ProjectResponseOutputSchema>

export const RegionsInfoV1OutputSchema = z
  .object({
    recommendations: z.object({
      smartGroup: z.object({
        name: z.string(),
        code: z.enum(['americas', 'emea', 'apac']),
        type: z.literal('smartGroup'),
      }),
      specific: z.array(
        z.object({
          name: z.string(),
          code: z.enum([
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
          ]),
          type: z.literal('specific'),
          provider: z.enum(['AWS', 'AWS_K8S', 'AWS_NIMBUS']),
          status: z.enum(['capacity', 'other']).exactOptional(),
        }),
      ),
    }),
    all: z.object({
      smartGroup: z.array(
        z.object({
          name: z.string(),
          code: z.enum(['americas', 'emea', 'apac']),
          type: z.literal('smartGroup'),
        }),
      ),
      specific: z.array(
        z.object({
          name: z.string(),
          code: z.enum([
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
          ]),
          type: z.literal('specific'),
          provider: z.enum(['AWS', 'AWS_K8S', 'AWS_NIMBUS']),
          status: z.enum(['capacity', 'other']).exactOptional(),
        }),
      ),
    }),
  })
  .meta({ ref: 'RegionsInfoV1_Output' })

export type RegionsInfoV1Output = z.infer<typeof RegionsInfoV1OutputSchema>

export const OrganizationResponseV1OutputSchema = z
  .object({
    id: z.string().meta({ description: 'Deprecated: Use `slug` instead.', deprecated: true }),
    slug: z
      .string()
      .regex(/^[\w-]+$/)
      .meta({ description: 'Organization slug', examples: ['tsrqponmlkjihgfedcba'] }),
    name: z.string(),
  })
  .meta({ ref: 'OrganizationResponseV1_Output' })

export type OrganizationResponseV1Output = z.infer<typeof OrganizationResponseV1OutputSchema>

export const CreateOrganizationV1Schema = z
  .strictObject({ name: z.string().max(256) })
  .meta({ examples: [{ name: 'Acme' }] })
  .meta({ ref: 'CreateOrganizationV1' })

export type CreateOrganizationV1 = z.infer<typeof CreateOrganizationV1Schema>

export const OAuthTokenBodySchema = z
  .strictObject({
    grant_type: z
      .enum(['authorization_code', 'refresh_token', 'urn:ietf:params:oauth:grant-type:jwt-bearer'])
      .exactOptional(),
    client_id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      )
      .exactOptional(),
    client_secret: z.string().exactOptional(),
    code: z.string().exactOptional(),
    code_verifier: z.string().exactOptional(),
    redirect_uri: z.string().exactOptional(),
    refresh_token: z.string().exactOptional(),
    assertion: z
      .string()
      .meta({
        description:
          'IDJAG assertion JWT for grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer. Beta - available on Team and Enterprise plans only.',
      })
      .exactOptional(),
    resource: z
      .url()
      .meta({ description: 'Resource indicator for MCP (Model Context Protocol) clients' })
      .exactOptional(),
    scope: z.string().exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'OAuthTokenBody' })

export type OAuthTokenBody = z.infer<typeof OAuthTokenBodySchema>

export const OAuthTokenResponseOutputSchema = z
  .object({
    access_token: z.string(),
    refresh_token: z
      .string()
      .meta({
        description:
          'The `urn:ietf:params:oauth:grant-type:jwt-bearer` grant type issues access tokens only, no refresh token is returned and the token cannot be revoked via `/v1/oauth/revoke`.',
      })
      .exactOptional(),
    expires_in: z.int().min(-9007199254740991).max(9007199254740991),
    token_type: z.literal('Bearer'),
    scope: z
      .string()
      .meta({
        description:
          'Space-delimited scopes granted to the token. Omitted when no scopes were granted.',
        examples: ['projects:read projects:write'],
      })
      .exactOptional(),
    project_refs: z
      .array(z.string())
      .nullable()
      .meta({ description: 'Project refs the token is limited to. `null` means all projects.' }),
  })
  .meta({ ref: 'OAuthTokenResponse_Output' })

export type OAuthTokenResponseOutput = z.infer<typeof OAuthTokenResponseOutputSchema>

export const OAuthRevokeTokenBodySchema = z
  .strictObject({
    client_id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    client_secret: z.string(),
    refresh_token: z.string(),
  })
  .meta({
    examples: [
      {
        client_id: '66666666-6666-4666-8666-666666666666',
        client_secret: 'sb_secret_live_example_9f4d3a206b2e4a7e8c91',
        refresh_token: 'oauth_refresh_9f4d3a206b2e4a7e8c91',
      },
    ],
  })
  .meta({ ref: 'OAuthRevokeTokenBody' })

export type OAuthRevokeTokenBody = z.infer<typeof OAuthRevokeTokenBodySchema>

export const SnippetListOutputSchema = z
  .object({
    data: z.array(
      z.object({
        id: z.string(),
        inserted_at: z.string(),
        updated_at: z.string(),
        type: z.literal('sql'),
        visibility: z.enum(['user', 'project', 'org', 'public']),
        name: z.string(),
        description: z.string().nullable(),
        project: z.object({ id: z.number(), name: z.string() }),
        owner: z.object({ id: z.number(), username: z.string() }),
        updated_by: z.object({ id: z.number(), username: z.string() }),
        favorite: z.boolean(),
      }),
    ),
    cursor: z.string().exactOptional(),
  })
  .meta({ ref: 'SnippetList_Output' })

export type SnippetListOutput = z.infer<typeof SnippetListOutputSchema>

export const SnippetResponseOutputSchema = z
  .object({
    id: z.string(),
    inserted_at: z.string(),
    updated_at: z.string(),
    type: z.literal('sql'),
    visibility: z.enum(['user', 'project', 'org', 'public']),
    name: z.string(),
    description: z.string().nullable(),
    project: z.object({ id: z.number(), name: z.string() }),
    owner: z.object({ id: z.number(), username: z.string() }),
    updated_by: z.object({ id: z.number(), username: z.string() }),
    favorite: z.boolean(),
    content: z.object({
      favorite: z
        .boolean()
        .meta({
          description: 'Deprecated: Rely on root-level favorite property instead.',
          deprecated: true,
        })
        .exactOptional(),
      schema_version: z.string().exactOptional(),
      sql: z.string(),
    }),
  })
  .meta({ ref: 'SnippetResponse_Output' })

export type SnippetResponseOutput = z.infer<typeof SnippetResponseOutputSchema>

export const V1ProfileResponseOutputSchema = z
  .object({ gotrue_id: z.string(), primary_email: z.string(), username: z.string() })
  .meta({ ref: 'V1ProfileResponse_Output' })

export type V1ProfileResponseOutput = z.infer<typeof V1ProfileResponseOutputSchema>

export const ListActionRunResponseOutputSchema = z
  .array(
    z.object({
      id: z.string(),
      branch_id: z.string(),
      run_steps: z.array(
        z.object({
          name: z.enum(['clone', 'pull', 'health', 'configure', 'migrate', 'seed', 'deploy']),
          status: z.enum([
            'CREATED',
            'DEAD',
            'EXITED',
            'PAUSED',
            'REMOVING',
            'RESTARTING',
            'RUNNING',
          ]),
          created_at: z.string(),
          updated_at: z.string(),
        }),
      ),
      git_config: z.any().nullable().exactOptional(),
      workdir: z.string().nullable(),
      check_run_id: z.number().nullable(),
      created_at: z.string(),
      updated_at: z.string(),
    }),
  )
  .meta({ ref: 'ListActionRunResponse_Output' })

export type ListActionRunResponseOutput = z.infer<typeof ListActionRunResponseOutputSchema>

export const ActionRunResponseOutputSchema = z
  .object({
    id: z.string(),
    branch_id: z.string(),
    run_steps: z.array(
      z.object({
        name: z.enum(['clone', 'pull', 'health', 'configure', 'migrate', 'seed', 'deploy']),
        status: z.enum([
          'CREATED',
          'DEAD',
          'EXITED',
          'PAUSED',
          'REMOVING',
          'RESTARTING',
          'RUNNING',
        ]),
        created_at: z.string(),
        updated_at: z.string(),
      }),
    ),
    git_config: z.any().nullable().exactOptional(),
    workdir: z.string().nullable(),
    check_run_id: z.number().nullable(),
    created_at: z.string(),
    updated_at: z.string(),
  })
  .meta({ ref: 'ActionRunResponse_Output' })

export type ActionRunResponseOutput = z.infer<typeof ActionRunResponseOutputSchema>

export const UpdateRunStatusBodySchema = z
  .object({
    clone: z
      .enum(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING'])
      .exactOptional(),
    pull: z
      .enum(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING'])
      .exactOptional(),
    health: z
      .enum(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING'])
      .exactOptional(),
    configure: z
      .enum(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING'])
      .exactOptional(),
    migrate: z
      .enum(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING'])
      .exactOptional(),
    seed: z
      .enum(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING'])
      .exactOptional(),
    deploy: z
      .enum(['CREATED', 'DEAD', 'EXITED', 'PAUSED', 'REMOVING', 'RESTARTING', 'RUNNING'])
      .exactOptional(),
    api_errors: z
      .array(
        z.object({
          step: z.enum(['clone', 'pull', 'health', 'configure', 'migrate', 'seed', 'deploy']),
          method: z.string().max(16),
          path: z.string().max(512),
          status_code: z
            .int()
            .min(0)
            .max(599)
            .meta({
              description: 'HTTP status code of the response, or 0 if the request timed out',
            }),
        }),
      )
      .max(200)
      .meta({
        description:
          'Management API errors of the run so far. For each step whose status is in the request, these replace its stored errors, or clear them if none are listed. Errors of a step without a status in the request are ignored.',
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'UpdateRunStatusBody' })

export type UpdateRunStatusBody = z.infer<typeof UpdateRunStatusBodySchema>

export const UpdateRunStatusResponseOutputSchema = z
  .object({ message: z.literal('ok') })
  .meta({ ref: 'UpdateRunStatusResponse_Output' })

export type UpdateRunStatusResponseOutput = z.infer<typeof UpdateRunStatusResponseOutputSchema>

export const ApiKeyResponseOutputSchema = z
  .object({
    api_key: z.string().nullable().exactOptional(),
    id: z.string().nullable().exactOptional(),
    type: z.enum(['legacy', 'publishable', 'secret']).nullable().exactOptional(),
    prefix: z.string().nullable().exactOptional(),
    name: z.string(),
    description: z.string().nullable().exactOptional(),
    hash: z.string().nullable().exactOptional(),
    secret_jwt_template: z.record(z.string(), z.any()).nullable().exactOptional(),
    inserted_at: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .nullable()
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .nullable()
      .exactOptional(),
  })
  .meta({ ref: 'ApiKeyResponse_Output' })

export type ApiKeyResponseOutput = z.infer<typeof ApiKeyResponseOutputSchema>

export const LegacyApiKeysResponseOutputSchema = z
  .object({ enabled: z.boolean() })
  .meta({ ref: 'LegacyApiKeysResponse_Output' })

export type LegacyApiKeysResponseOutput = z.infer<typeof LegacyApiKeysResponseOutputSchema>

export const CreateApiKeyBodySchema = z
  .object({
    type: z.enum(['publishable', 'secret']),
    name: z
      .string()
      .regex(/^[a-z_][a-z0-9_]+$/)
      .min(4)
      .max(64),
    description: z.string().nullable().exactOptional(),
    secret_jwt_template: z.record(z.string(), z.any()).nullable().exactOptional(),
  })
  .meta({ examples: [{ type: 'secret', name: 'ci_secret_key', description: 'CI deploy key' }] })
  .meta({ ref: 'CreateApiKeyBody' })

export type CreateApiKeyBody = z.infer<typeof CreateApiKeyBodySchema>

export const UpdateApiKeyBodySchema = z
  .object({
    name: z
      .string()
      .regex(/^[a-z_][a-z0-9_]+$/)
      .min(4)
      .max(64)
      .exactOptional(),
    description: z.string().nullable().exactOptional(),
    secret_jwt_template: z.record(z.string(), z.any()).nullable().exactOptional(),
  })
  .meta({
    examples: [{ name: 'ci_secret_key_rotated', description: 'Rotated after March release' }],
  })
  .meta({ ref: 'UpdateApiKeyBody' })

export type UpdateApiKeyBody = z.infer<typeof UpdateApiKeyBodySchema>

export const CreateBranchBodySchema = z
  .object({
    branch_name: z.string().min(1),
    git_branch: z.string().exactOptional(),
    is_default: z.boolean().exactOptional(),
    persistent: z.boolean().exactOptional(),
    region: z.string().exactOptional(),
    desired_instance_size: z
      .enum([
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
      ])
      .exactOptional(),
    release_channel: z
      .enum(['internal', 'alpha', 'beta', 'ga', 'withdrawn', 'preview'])
      .meta({ description: 'Release channel. If not provided, GA will be used.' })
      .exactOptional(),
    postgres_engine: z
      .enum(['15', '17', '17-oriole'])
      .meta({
        description: 'Postgres engine version. If not provided, the latest version will be used.',
      })
      .exactOptional(),
    secrets: z.record(z.string(), z.string()).exactOptional(),
    with_data: z.boolean().exactOptional(),
    notify_url: z
      .url()
      .meta({ description: 'HTTP endpoint to receive branch status updates.' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        branch_name: 'preview-login-page',
        git_branch: 'feature/login-page',
        persistent: true,
        with_data: false,
        notify_url: 'https://example.com/webhooks/branches',
      },
    ],
  })
  .meta({ ref: 'CreateBranchBody' })

export type CreateBranchBody = z.infer<typeof CreateBranchBodySchema>

type JsonValueOutputType =
  | (string | number | boolean)
  | JsonValueOutputType[]
  | { [key: string]: JsonValueOutputType }

export const JsonValueOutputSchema: z.ZodType<JsonValueOutputType> = z
  .union([
    z.union([z.string(), z.number(), z.boolean()]).nullable(),
    z.array(z.lazy(() => JsonValueOutputSchema)),
    z.record(
      z.string(),
      z.lazy(() => JsonValueOutputSchema),
    ),
  ])
  .meta({ description: 'Any JSON-serializable value' })
  .meta({ ref: 'JsonValue_Output' })

export type JsonValueOutput = z.infer<typeof JsonValueOutputSchema>

export const UpdateCustomHostnameResponseOutputSchema = z
  .object({
    status: z.enum([
      '1_not_started',
      '2_initiated',
      '3_challenge_verified',
      '4_origin_setup_completed',
      '5_services_reconfigured',
    ]),
    custom_hostname: z.string().exactOptional(),
    data: z.object({
      success: z.boolean(),
      errors: z.array(JsonValueOutputSchema),
      messages: z.array(JsonValueOutputSchema),
      result: z.object({
        id: z.string(),
        hostname: z.string(),
        ssl: z
          .object({
            status: z.string().exactOptional(),
            validation_records: z
              .array(
                z.object({
                  txt_name: z.string().exactOptional(),
                  txt_value: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            validation_errors: z.array(z.object({ message: z.string() })).exactOptional(),
          })
          .exactOptional(),
        ownership_verification: z
          .object({
            type: z.string().exactOptional(),
            name: z.string().exactOptional(),
            value: z.string().exactOptional(),
          })
          .exactOptional(),
        custom_origin_server: z.string().exactOptional(),
        verification_errors: z.array(z.string()).exactOptional(),
        status: z.string().exactOptional(),
      }),
    }),
  })
  .meta({ ref: 'UpdateCustomHostnameResponse_Output' })

export type UpdateCustomHostnameResponseOutput = z.infer<
  typeof UpdateCustomHostnameResponseOutputSchema
>

export const UpdateCustomHostnameBodySchema = z
  .object({ custom_hostname: z.string().min(1).max(253) })
  .meta({ examples: [{ custom_hostname: 'docs.example.com' }] })
  .meta({ ref: 'UpdateCustomHostnameBody' })

export type UpdateCustomHostnameBody = z.infer<typeof UpdateCustomHostnameBodySchema>

export const JitAccessRequestRequestSchema = z
  .object({ state: z.enum(['enabled', 'disabled']) })
  .meta({ examples: [{ state: 'enabled' }] })
  .meta({ ref: 'JitAccessRequestRequest' })

export type JitAccessRequestRequest = z.infer<typeof JitAccessRequestRequestSchema>

export const NetworkBanResponseOutputSchema = z
  .object({ banned_ipv4_addresses: z.array(z.string()) })
  .meta({ ref: 'NetworkBanResponse_Output' })

export type NetworkBanResponseOutput = z.infer<typeof NetworkBanResponseOutputSchema>

export const NetworkBanResponseEnrichedOutputSchema = z
  .object({
    banned_ipv4_addresses: z.array(
      z.object({ banned_address: z.string(), identifier: z.string(), type: z.string() }),
    ),
  })
  .meta({ ref: 'NetworkBanResponseEnriched_Output' })

export type NetworkBanResponseEnrichedOutput = z.infer<
  typeof NetworkBanResponseEnrichedOutputSchema
>

export const RemoveNetworkBanRequestSchema = z
  .object({
    ipv4_addresses: z.array(z.string()).meta({ description: 'List of IP addresses to unban.' }),
    requester_ip: z
      .boolean()
      .default(false)
      .meta({ description: "Include requester's public IP in the list of addresses to unban." })
      .exactOptional(),
    identifier: z.string().exactOptional(),
  })
  .meta({ examples: [{ ipv4_addresses: ['203.0.113.10'], requester_ip: false }] })
  .meta({ ref: 'RemoveNetworkBanRequest' })

export type RemoveNetworkBanRequest = z.infer<typeof RemoveNetworkBanRequestSchema>

export const NetworkRestrictionsResponseOutputSchema = z
  .object({
    entitlement: z.enum(['disallowed', 'allowed']),
    config: z
      .object({
        dbAllowedCidrs: z.array(z.string()).exactOptional(),
        dbAllowedCidrsV6: z.array(z.string()).exactOptional(),
      })
      .meta({
        description:
          'At any given point in time, this is the config that the user has requested be applied to their project. The `status` field indicates if it has been applied to the project, or is pending. When an updated config is received, the applied config is moved to `old_config`.',
        examples: [{ dbAllowedCidrs: ['203.0.113.0/24'], dbAllowedCidrsV6: ['2001:db8::/32'] }],
      }),
    old_config: z
      .object({
        dbAllowedCidrs: z.array(z.string()).exactOptional(),
        dbAllowedCidrsV6: z.array(z.string()).exactOptional(),
      })
      .meta({
        description:
          'Populated when a new config has been received, but not registered as successfully applied to a project.',
        examples: [{ dbAllowedCidrs: ['203.0.113.0/24'], dbAllowedCidrsV6: ['2001:db8::/32'] }],
      })
      .exactOptional(),
    pending_config: z
      .object({
        dbAllowedCidrs: z.array(z.string()).exactOptional(),
        dbAllowedCidrsV6: z.array(z.string()).exactOptional(),
      })
      .meta({
        description:
          'Present when a change that was never applied is waiting for review. `config` is the list the project enforces. Apply or reject the change with `POST /v1/projects/{ref}/network-restrictions/review`; submitting a new config also replaces it.',
        examples: [{ dbAllowedCidrs: ['203.0.113.0/24'], dbAllowedCidrsV6: ['2001:db8::/32'] }],
      })
      .exactOptional(),
    pending_requested_at: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .meta({
        description:
          'When the change in `pending_config` was requested. Send it as `requested_at` to the review endpoint.',
      })
      .exactOptional(),
    status: z.enum(['stored', 'applied']),
    updated_at: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .exactOptional(),
    applied_at: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .exactOptional(),
  })
  .meta({ ref: 'NetworkRestrictionsResponse_Output' })

export type NetworkRestrictionsResponseOutput = z.infer<
  typeof NetworkRestrictionsResponseOutputSchema
>

export const NetworkRestrictionsRequestSchema = z
  .object({
    dbAllowedCidrs: z.array(z.string()).exactOptional(),
    dbAllowedCidrsV6: z.array(z.string()).exactOptional(),
  })
  .meta({ examples: [{ dbAllowedCidrs: ['203.0.113.0/24'], dbAllowedCidrsV6: ['2001:db8::/32'] }] })
  .meta({ ref: 'NetworkRestrictionsRequest' })

export type NetworkRestrictionsRequest = z.infer<typeof NetworkRestrictionsRequestSchema>

export const NetworkRestrictionsPatchRequestSchema = z
  .object({
    add: z
      .object({
        dbAllowedCidrs: z.array(z.string()).exactOptional(),
        dbAllowedCidrsV6: z.array(z.string()).exactOptional(),
      })
      .exactOptional(),
    remove: z
      .object({
        dbAllowedCidrs: z.array(z.string()).exactOptional(),
        dbAllowedCidrsV6: z.array(z.string()).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        add: { dbAllowedCidrs: ['203.0.113.0/24'] },
        remove: { dbAllowedCidrs: ['198.51.100.0/24'] },
      },
    ],
  })
  .meta({ ref: 'NetworkRestrictionsPatchRequest' })

export type NetworkRestrictionsPatchRequest = z.infer<typeof NetworkRestrictionsPatchRequestSchema>

export const NetworkRestrictionsV2ResponseOutputSchema = z
  .object({
    entitlement: z.enum(['disallowed', 'allowed']),
    config: z
      .object({
        dbAllowedCidrs: z
          .array(z.object({ address: z.string(), type: z.enum(['v4', 'v6']) }))
          .exactOptional(),
      })
      .meta({
        description:
          'At any given point in time, this is the config that the user has requested be applied to their project. The `status` field indicates if it has been applied to the project, or is pending. When an updated config is received, the applied config is moved to `old_config`.',
      }),
    old_config: z
      .object({
        dbAllowedCidrs: z
          .array(z.object({ address: z.string(), type: z.enum(['v4', 'v6']) }))
          .exactOptional(),
      })
      .meta({
        description:
          'Populated when a new config has been received, but not registered as successfully applied to a project.',
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .exactOptional(),
    applied_at: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .exactOptional(),
    status: z.enum(['stored', 'applied']),
  })
  .meta({ ref: 'NetworkRestrictionsV2Response_Output' })

export type NetworkRestrictionsV2ResponseOutput = z.infer<
  typeof NetworkRestrictionsV2ResponseOutputSchema
>

export const NetworkRestrictionsReviewRequestSchema = z
  .object({
    action: z
      .enum(['apply', 'reject'])
      .meta({
        description:
          '`apply` replaces the enforced list with the pending one and applies it. `reject` discards the pending one and keeps the enforced list.',
      }),
    requested_at: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .meta({
        description:
          'The `pending_requested_at` of the change being reviewed. Only that change is resolved: if another one has replaced it, the request gets a 409.',
      }),
  })
  .meta({ examples: [{ action: 'apply', requested_at: '2026-10-21T20:31:51.116+00:00' }] })
  .meta({ ref: 'NetworkRestrictionsReviewRequest' })

export type NetworkRestrictionsReviewRequest = z.infer<
  typeof NetworkRestrictionsReviewRequestSchema
>

export const PgsodiumConfigResponseOutputSchema = z
  .object({
    root_key: z
      .string()
      .meta({ description: 'The pgsodium root key: 32 bytes, hex-encoded (64 characters).' }),
  })
  .meta({
    examples: [{ root_key: '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef' }],
  })
  .meta({ ref: 'PgsodiumConfigResponse_Output' })

export type PgsodiumConfigResponseOutput = z.infer<typeof PgsodiumConfigResponseOutputSchema>

export const UpdatePgsodiumConfigBodySchema = z
  .object({
    root_key: z
      .string()
      .meta({ description: 'The pgsodium root key: 32 bytes, hex-encoded (64 characters).' }),
  })
  .meta({
    examples: [{ root_key: '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef' }],
  })
  .meta({ ref: 'UpdatePgsodiumConfigBody' })

export type UpdatePgsodiumConfigBody = z.infer<typeof UpdatePgsodiumConfigBodySchema>

export const PostgrestConfigWithJWTSecretResponseOutputSchema = z
  .object({
    db_schema: z.string(),
    max_rows: z.int().min(-9007199254740991).max(9007199254740991),
    db_extra_search_path: z.string(),
    db_pool: z
      .int()
      .min(-9007199254740991)
      .max(9007199254740991)
      .nullable()
      .meta({
        description: 'If `null`, the value is automatically configured based on compute size.',
      }),
    db_pool_acquisition_timeout: z
      .int()
      .min(-9007199254740991)
      .max(9007199254740991)
      .nullable()
      .meta({ description: 'If `null`, the value is automatically configured to 10.' }),
    db_pool_max_lifetime: z
      .int()
      .min(0)
      .max(3600)
      .nullable()
      .meta({ description: 'If `null`, the value is automatically configured to 1800.' }),
    db_pool_max_idletime: z
      .int()
      .min(0)
      .max(60)
      .nullable()
      .meta({ description: 'If `null`, the value is automatically configured to 30.' }),
    jwt_secret: z.string().exactOptional(),
  })
  .meta({ ref: 'PostgrestConfigWithJWTSecretResponse_Output' })

export type PostgrestConfigWithJWTSecretResponseOutput = z.infer<
  typeof PostgrestConfigWithJWTSecretResponseOutputSchema
>

export const V1UpdatePostgrestConfigBodySchema = z
  .object({
    db_extra_search_path: z.string().exactOptional(),
    db_schema: z.string().exactOptional(),
    max_rows: z.int().min(0).max(1000000).exactOptional(),
    db_pool: z.int().min(0).max(1000).exactOptional(),
    db_pool_acquisition_timeout: z.int().min(0).max(60).exactOptional(),
    db_pool_max_lifetime: z.int().min(0).max(3600).exactOptional(),
    db_pool_max_idletime: z.int().min(0).max(60).exactOptional(),
  })
  .meta({ examples: [{ db_schema: 'public,storage', db_pool: 20, max_rows: 1000 }] })
  .meta({ ref: 'V1UpdatePostgrestConfigBody' })

export type V1UpdatePostgrestConfigBody = z.infer<typeof V1UpdatePostgrestConfigBodySchema>

export const V1PostgrestConfigResponseOutputSchema = z
  .object({
    db_schema: z.string(),
    max_rows: z.int().min(-9007199254740991).max(9007199254740991),
    db_extra_search_path: z.string(),
    db_pool: z
      .int()
      .min(-9007199254740991)
      .max(9007199254740991)
      .nullable()
      .meta({
        description: 'If `null`, the value is automatically configured based on compute size.',
      }),
    db_pool_acquisition_timeout: z
      .int()
      .min(-9007199254740991)
      .max(9007199254740991)
      .nullable()
      .meta({ description: 'If `null`, the value is automatically configured to 10.' }),
    db_pool_max_lifetime: z
      .int()
      .min(0)
      .max(3600)
      .nullable()
      .meta({ description: 'If `null`, the value is automatically configured to 1800.' }),
    db_pool_max_idletime: z
      .int()
      .min(0)
      .max(60)
      .nullable()
      .meta({ description: 'If `null`, the value is automatically configured to 30.' }),
  })
  .meta({ ref: 'V1PostgrestConfigResponse_Output' })

export type V1PostgrestConfigResponseOutput = z.infer<typeof V1PostgrestConfigResponseOutputSchema>

export const V1ProjectRefResponseOutputSchema = z
  .object({
    id: z.int().min(-9007199254740991).max(9007199254740991),
    ref: z.string(),
    name: z.string(),
  })
  .meta({ ref: 'V1ProjectRefResponse_Output' })

export type V1ProjectRefResponseOutput = z.infer<typeof V1ProjectRefResponseOutputSchema>

export const V1UpdateProjectBodySchema = z
  .object({ name: z.string().min(1).max(256) })
  .meta({ examples: [{ name: 'Acme Platform' }] })
  .meta({ ref: 'V1UpdateProjectBody' })

export type V1UpdateProjectBody = z.infer<typeof V1UpdateProjectBodySchema>

export const SecretResponseOutputSchema = z
  .object({ name: z.string(), value: z.string(), updated_at: z.string().exactOptional() })
  .meta({ ref: 'SecretResponse_Output' })

export type SecretResponseOutput = z.infer<typeof SecretResponseOutputSchema>

export const CreateSecretBodySchema = z
  .array(
    z.object({
      name: z
        .string()
        .regex(/^(?!SUPABASE_).*/)
        .max(256)
        .meta({ description: 'Secret name must not start with the SUPABASE_ prefix.' }),
      value: z.string().max(24576),
    }),
  )
  .max(100)
  .meta({
    examples: [
      [
        { name: 'OPENAI_API_KEY', value: 'sk-example-secret' },
        { name: 'STRIPE_WEBHOOK_SECRET', value: 'whsec_example' },
      ],
    ],
  })
  .meta({ ref: 'CreateSecretBody' })

export type CreateSecretBody = z.infer<typeof CreateSecretBodySchema>

export const DeleteSecretsBodySchema = z
  .array(z.string())
  .meta({ examples: [['OPENAI_API_KEY']] })
  .meta({ ref: 'DeleteSecretsBody' })

export type DeleteSecretsBody = z.infer<typeof DeleteSecretsBodySchema>

export const SslEnforcementResponseOutputSchema = z
  .object({ currentConfig: z.object({ database: z.boolean() }), appliedSuccessfully: z.boolean() })
  .meta({ ref: 'SslEnforcementResponse_Output' })

export type SslEnforcementResponseOutput = z.infer<typeof SslEnforcementResponseOutputSchema>

export const SslEnforcementRequestSchema = z
  .object({ requestedConfig: z.object({ database: z.boolean() }) })
  .meta({ examples: [{ requestedConfig: { database: true } }] })
  .meta({ ref: 'SslEnforcementRequest' })

export type SslEnforcementRequest = z.infer<typeof SslEnforcementRequestSchema>

export const TypescriptResponseOutputSchema = z
  .object({ types: z.string() })
  .meta({ ref: 'TypescriptResponse_Output' })

export type TypescriptResponseOutput = z.infer<typeof TypescriptResponseOutputSchema>

export const VanitySubdomainConfigResponseOutputSchema = z
  .object({
    status: z.enum(['not-used', 'custom-domain-used', 'active']),
    custom_domain: z.string().min(1).exactOptional(),
  })
  .meta({ ref: 'VanitySubdomainConfigResponse_Output' })

export type VanitySubdomainConfigResponseOutput = z.infer<
  typeof VanitySubdomainConfigResponseOutputSchema
>

export const VanitySubdomainBodySchema = z
  .object({ vanity_subdomain: z.string().max(63) })
  .meta({ examples: [{ vanity_subdomain: 'acme-prod' }] })
  .meta({ ref: 'VanitySubdomainBody' })

export type VanitySubdomainBody = z.infer<typeof VanitySubdomainBodySchema>

export const SubdomainAvailabilityResponseOutputSchema = z
  .object({ available: z.boolean() })
  .meta({ ref: 'SubdomainAvailabilityResponse_Output' })

export type SubdomainAvailabilityResponseOutput = z.infer<
  typeof SubdomainAvailabilityResponseOutputSchema
>

export const ActivateVanitySubdomainResponseOutputSchema = z
  .object({ custom_domain: z.string() })
  .meta({ ref: 'ActivateVanitySubdomainResponse_Output' })

export type ActivateVanitySubdomainResponseOutput = z.infer<
  typeof ActivateVanitySubdomainResponseOutputSchema
>

export const UpgradeDatabaseBodySchema = z
  .object({
    target_version: z.string(),
    release_channel: z
      .enum(['internal', 'alpha', 'beta', 'ga', 'withdrawn', 'preview'])
      .exactOptional(),
  })
  .meta({ examples: [{ target_version: '17', release_channel: 'ga' }] })
  .meta({ ref: 'UpgradeDatabaseBody' })

export type UpgradeDatabaseBody = z.infer<typeof UpgradeDatabaseBodySchema>

export const ProjectUpgradeInitiateResponseOutputSchema = z
  .object({ tracking_id: z.string() })
  .meta({ ref: 'ProjectUpgradeInitiateResponse_Output' })

export type ProjectUpgradeInitiateResponseOutput = z.infer<
  typeof ProjectUpgradeInitiateResponseOutputSchema
>

export const ProjectUpgradeEligibilityResponseOutputSchema = z
  .object({
    eligible: z.boolean(),
    current_app_version: z.string(),
    current_app_version_release_channel: z.enum([
      'internal',
      'alpha',
      'beta',
      'ga',
      'withdrawn',
      'preview',
    ]),
    latest_app_version: z.string(),
    target_upgrade_versions: z.array(
      z.object({
        postgres_version: z.enum(['13', '14', '15', '17', '17-oriole']),
        release_channel: z.enum(['internal', 'alpha', 'beta', 'ga', 'withdrawn', 'preview']),
        app_version: z.string(),
      }),
    ),
    duration_estimate_hours: z.number(),
    legacy_auth_custom_roles: z.array(z.string()),
    objects_to_be_dropped: z
      .array(z.string())
      .meta({ description: 'Use validation_errors instead.', deprecated: true }),
    unsupported_extensions: z
      .array(z.string())
      .meta({ description: 'Use validation_errors instead.', deprecated: true }),
    user_defined_objects_in_internal_schemas: z
      .array(z.string())
      .meta({ description: 'Use validation_errors instead.', deprecated: true }),
    validation_errors: z.array(
      z.union([
        z.object({
          type: z.literal('objects_depending_on_pg_cron'),
          dependents: z.array(z.string()),
        }),
        z.object({
          type: z.literal('indexes_referencing_ll_to_earth'),
          schema_name: z.string(),
          table_name: z.string(),
          index_name: z.string(),
        }),
        z.object({
          type: z.literal('function_using_obsolete_lang'),
          schema_name: z.string(),
          function_name: z.string(),
          lang_name: z.string(),
        }),
        z.object({ type: z.literal('unsupported_extension'), extension_name: z.string() }),
        z.object({
          type: z.literal('unsupported_fdw_handler'),
          fdw_name: z.string(),
          fdw_handler_name: z.string(),
        }),
        z.object({
          type: z.literal('unlogged_table_with_persistent_sequence'),
          schema_name: z.string(),
          table_name: z.string(),
          sequence_name: z.string(),
        }),
        z.object({
          type: z.literal('user_defined_objects_in_internal_schemas'),
          obj_type: z.union([z.literal('table'), z.literal('function')]),
          schema_name: z.string(),
          obj_name: z.string(),
        }),
        z.object({ type: z.literal('active_replication_slot'), slot_name: z.string() }),
        z.object({
          type: z.literal('table_using_reg_type'),
          schema_name: z.string(),
          table_name: z.string(),
          column_name: z.string(),
          type_name: z.string(),
        }),
        z.object({ type: z.literal('x86_architecture') }),
        z.object({ type: z.literal('project_hibernating') }),
      ]),
    ),
    warnings: z.array(
      z.xor([
        z.object({ type: z.literal('pg_graphql_introspection_change') }),
        z.object({ type: z.literal('ltree_reindex_required') }),
        z.object({ type: z.literal('operator_estimator_gate') }),
        z.object({ type: z.literal('btree_gist_nan_reindex') }),
        z.object({ type: z.literal('collation_reindex_required') }),
      ]),
    ),
  })
  .meta({ ref: 'ProjectUpgradeEligibilityResponse_Output' })

export type ProjectUpgradeEligibilityResponseOutput = z.infer<
  typeof ProjectUpgradeEligibilityResponseOutputSchema
>

export const DatabaseUpgradeStatusResponseOutputSchema = z
  .object({
    databaseUpgradeStatus: z
      .object({
        initiated_at: z.string(),
        latest_status_at: z.string(),
        target_version: z.string(),
        error: z
          .enum([
            '1_upgraded_instance_launch_failed',
            '2_volume_detachchment_from_upgraded_instance_failed',
            '3_volume_attachment_to_original_instance_failed',
            '4_data_upgrade_initiation_failed',
            '5_data_upgrade_completion_failed',
            '6_volume_detachchment_from_original_instance_failed',
            '7_volume_attachment_to_upgraded_instance_failed',
            '8_upgrade_completion_failed',
            '9_post_physical_backup_failed',
          ])
          .exactOptional(),
        progress: z
          .enum([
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
          ])
          .exactOptional(),
        status: z.number(),
      })
      .nullable(),
  })
  .meta({ ref: 'DatabaseUpgradeStatusResponse_Output' })

export type DatabaseUpgradeStatusResponseOutput = z.infer<
  typeof DatabaseUpgradeStatusResponseOutputSchema
>

export const ReadOnlyStatusResponseOutputSchema = z
  .object({
    enabled: z.boolean(),
    override_enabled: z.boolean(),
    override_active_until: z.string(),
  })
  .meta({ ref: 'ReadOnlyStatusResponse_Output' })

export type ReadOnlyStatusResponseOutput = z.infer<typeof ReadOnlyStatusResponseOutputSchema>

export const SetUpReadReplicaBodySchema = z
  .object({
    read_replica_region: z
      .enum([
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
      ])
      .meta({ description: 'Region you want your read replica to reside in' }),
  })
  .meta({ examples: [{ read_replica_region: 'us-west-1' }] })
  .meta({ ref: 'SetUpReadReplicaBody' })

export type SetUpReadReplicaBody = z.infer<typeof SetUpReadReplicaBodySchema>

export const RemoveReadReplicaBodySchema = z
  .object({ database_identifier: z.string() })
  .meta({ examples: [{ database_identifier: 'abcdefghijklmnopqrst-rr-us-west-1-abcde' }] })
  .meta({ ref: 'RemoveReadReplicaBody' })

export type RemoveReadReplicaBody = z.infer<typeof RemoveReadReplicaBodySchema>

export const V1ServiceHealthResponseOutputSchema = z
  .object({
    name: z.enum([
      'auth',
      'db',
      'db_postgres_user',
      'pooler',
      'realtime',
      'rest',
      'storage',
      'pg_bouncer',
    ]),
    healthy: z
      .boolean()
      .meta({ description: 'Deprecated. Use `status` instead.', deprecated: true }),
    status: z.enum(['COMING_UP', 'ACTIVE_HEALTHY', 'UNHEALTHY']),
    info: z
      .union([
        z.object({ name: z.literal('GoTrue'), version: z.string(), description: z.string() }),
        z.object({
          healthy: z
            .boolean()
            .meta({ description: 'Deprecated. Use `status` instead.', deprecated: true }),
          db_connected: z.boolean(),
          replication_connected: z.boolean(),
          connected_cluster: z.int().min(-9007199254740991).max(9007199254740991),
        }),
        z.object({ db_schema: z.string() }),
      ])
      .exactOptional(),
    error: z.string().exactOptional(),
  })
  .meta({ ref: 'V1ServiceHealthResponse_Output' })

export type V1ServiceHealthResponseOutput = z.infer<typeof V1ServiceHealthResponseOutputSchema>

export const SigningKeyResponseOutputSchema = z
  .object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    algorithm: z.enum(['EdDSA', 'ES256', 'RS256', 'HS256']),
    status: z.enum(['in_use', 'previously_used', 'revoked', 'standby']),
    public_jwk: z.any().nullable(),
    created_at: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    updated_at: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
  })
  .meta({ ref: 'SigningKeyResponse_Output' })

export type SigningKeyResponseOutput = z.infer<typeof SigningKeyResponseOutputSchema>

export const CreateSigningKeyBodySchema = z
  .strictObject({
    algorithm: z.enum(['EdDSA', 'ES256', 'RS256', 'HS256']),
    status: z.enum(['in_use', 'standby']).exactOptional(),
    private_jwk: z
      .xor([
        z.strictObject({
          kid: z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            )
            .exactOptional(),
          use: z.literal('sig').exactOptional(),
          key_ops: z
            .array(z.enum(['sign', 'verify']))
            .length(2)
            .exactOptional(),
          ext: z.literal(true).exactOptional(),
          kty: z.literal('RSA'),
          alg: z.literal('RS256').exactOptional(),
          n: z.string(),
          e: z.literal('AQAB'),
          d: z.string(),
          p: z.string(),
          q: z.string(),
          dp: z.string(),
          dq: z.string(),
          qi: z.string(),
        }),
        z.strictObject({
          kid: z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            )
            .exactOptional(),
          use: z.literal('sig').exactOptional(),
          key_ops: z
            .array(z.enum(['sign', 'verify']))
            .length(2)
            .exactOptional(),
          ext: z.literal(true).exactOptional(),
          kty: z.literal('EC'),
          alg: z.literal('ES256').exactOptional(),
          crv: z.literal('P-256'),
          x: z.string(),
          y: z.string(),
          d: z.string(),
        }),
        z.strictObject({
          kid: z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            )
            .exactOptional(),
          use: z.literal('sig').exactOptional(),
          key_ops: z
            .array(z.enum(['sign', 'verify']))
            .length(2)
            .exactOptional(),
          ext: z.literal(true).exactOptional(),
          kty: z.literal('OKP'),
          alg: z.literal('EdDSA').exactOptional(),
          crv: z.literal('Ed25519'),
          x: z.string(),
          d: z.string(),
        }),
        z.strictObject({
          kid: z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            )
            .exactOptional(),
          use: z.literal('sig').exactOptional(),
          key_ops: z
            .array(z.enum(['sign', 'verify']))
            .length(2)
            .exactOptional(),
          ext: z.literal(true).exactOptional(),
          kty: z.literal('oct'),
          alg: z.literal('HS256').exactOptional(),
          k: z.string().min(16),
        }),
      ])
      .exactOptional(),
  })
  .meta({ examples: [{ algorithm: 'RS256', status: 'standby' }] })
  .meta({ ref: 'CreateSigningKeyBody' })

export type CreateSigningKeyBody = z.infer<typeof CreateSigningKeyBodySchema>

export const SigningKeysResponseOutputSchema = z
  .object({
    keys: z.array(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        algorithm: z.enum(['EdDSA', 'ES256', 'RS256', 'HS256']),
        status: z.enum(['in_use', 'previously_used', 'revoked', 'standby']),
        public_jwk: z.any().nullable(),
        created_at: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        updated_at: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
      }),
    ),
  })
  .meta({ ref: 'SigningKeysResponse_Output' })

export type SigningKeysResponseOutput = z.infer<typeof SigningKeysResponseOutputSchema>

export const UpdateSigningKeyBodySchema = z
  .strictObject({ status: z.enum(['in_use', 'previously_used', 'revoked', 'standby']) })
  .meta({ examples: [{ status: 'standby' }] })
  .meta({ ref: 'UpdateSigningKeyBody' })

export type UpdateSigningKeyBody = z.infer<typeof UpdateSigningKeyBodySchema>

export const AuthConfigResponseOutputSchema = z
  .object({
    api_max_request_duration: z.int().min(-9007199254740991).max(9007199254740991).nullable(),
    db_max_pool_size: z.int().min(-9007199254740991).max(9007199254740991).nullable(),
    db_max_pool_size_unit: z.enum(['connections', 'percent']).nullable(),
    disable_signup: z.boolean().nullable(),
    external_anonymous_users_enabled: z.boolean().nullable(),
    external_apple_additional_client_ids: z.string().nullable(),
    external_apple_client_id: z.string().nullable(),
    external_apple_email_optional: z.boolean().nullable(),
    external_apple_enabled: z.boolean().nullable(),
    external_apple_secret: z.string().nullable(),
    external_azure_client_id: z.string().nullable(),
    external_azure_email_optional: z.boolean().nullable(),
    external_azure_enabled: z.boolean().nullable(),
    external_azure_secret: z.string().nullable(),
    external_azure_url: z.string().nullable(),
    external_bitbucket_client_id: z.string().nullable(),
    external_bitbucket_email_optional: z.boolean().nullable(),
    external_bitbucket_enabled: z.boolean().nullable(),
    external_bitbucket_secret: z.string().nullable(),
    external_discord_client_id: z.string().nullable(),
    external_discord_email_optional: z.boolean().nullable(),
    external_discord_enabled: z.boolean().nullable(),
    external_discord_secret: z.string().nullable(),
    external_email_enabled: z.boolean().nullable(),
    external_facebook_client_id: z.string().nullable(),
    external_facebook_email_optional: z.boolean().nullable(),
    external_facebook_enabled: z.boolean().nullable(),
    external_facebook_secret: z.string().nullable(),
    external_figma_client_id: z.string().nullable(),
    external_figma_email_optional: z.boolean().nullable(),
    external_figma_enabled: z.boolean().nullable(),
    external_figma_secret: z.string().nullable(),
    external_github_client_id: z.string().nullable(),
    external_github_email_optional: z.boolean().nullable(),
    external_github_enabled: z.boolean().nullable(),
    external_github_secret: z.string().nullable(),
    external_gitlab_client_id: z.string().nullable(),
    external_gitlab_email_optional: z.boolean().nullable(),
    external_gitlab_enabled: z.boolean().nullable(),
    external_gitlab_secret: z.string().nullable(),
    external_gitlab_url: z.string().nullable(),
    external_google_additional_client_ids: z.string().nullable(),
    external_google_client_id: z.string().nullable(),
    external_google_email_optional: z.boolean().nullable(),
    external_google_enabled: z.boolean().nullable(),
    external_google_secret: z.string().nullable(),
    external_google_skip_nonce_check: z.boolean().nullable(),
    external_kakao_client_id: z.string().nullable(),
    external_kakao_email_optional: z.boolean().nullable(),
    external_kakao_enabled: z.boolean().nullable(),
    external_kakao_secret: z.string().nullable(),
    external_keycloak_client_id: z.string().nullable(),
    external_keycloak_email_optional: z.boolean().nullable(),
    external_keycloak_enabled: z.boolean().nullable(),
    external_keycloak_secret: z.string().nullable(),
    external_keycloak_url: z.string().nullable(),
    external_linkedin_oidc_client_id: z.string().nullable(),
    external_linkedin_oidc_email_optional: z.boolean().nullable(),
    external_linkedin_oidc_enabled: z.boolean().nullable(),
    external_linkedin_oidc_secret: z.string().nullable(),
    external_slack_oidc_client_id: z.string().nullable(),
    external_slack_oidc_email_optional: z.boolean().nullable(),
    external_slack_oidc_enabled: z.boolean().nullable(),
    external_slack_oidc_secret: z.string().nullable(),
    external_notion_client_id: z.string().nullable(),
    external_notion_email_optional: z.boolean().nullable(),
    external_notion_enabled: z.boolean().nullable(),
    external_notion_secret: z.string().nullable(),
    external_phone_enabled: z.boolean().nullable(),
    external_slack_client_id: z.string().nullable(),
    external_slack_email_optional: z.boolean().nullable(),
    external_slack_enabled: z.boolean().nullable(),
    external_slack_secret: z.string().nullable(),
    external_spotify_client_id: z.string().nullable(),
    external_spotify_email_optional: z.boolean().nullable(),
    external_spotify_enabled: z.boolean().nullable(),
    external_spotify_secret: z.string().nullable(),
    external_twitch_client_id: z.string().nullable(),
    external_twitch_email_optional: z.boolean().nullable(),
    external_twitch_enabled: z.boolean().nullable(),
    external_twitch_secret: z.string().nullable(),
    external_twitter_client_id: z.string().nullable(),
    external_twitter_email_optional: z.boolean().nullable(),
    external_twitter_enabled: z.boolean().nullable(),
    external_twitter_secret: z.string().nullable(),
    external_x_client_id: z.string().nullable(),
    external_x_email_optional: z.boolean().nullable(),
    external_x_enabled: z.boolean().nullable(),
    external_x_secret: z.string().nullable(),
    external_workos_client_id: z.string().nullable(),
    external_workos_enabled: z.boolean().nullable(),
    external_workos_secret: z.string().nullable(),
    external_workos_url: z.string().nullable(),
    external_web3_solana_enabled: z.boolean().nullable(),
    external_web3_ethereum_enabled: z.boolean().nullable(),
    external_zoom_client_id: z.string().nullable(),
    external_zoom_email_optional: z.boolean().nullable(),
    external_zoom_enabled: z.boolean().nullable(),
    external_zoom_secret: z.string().nullable(),
    hook_custom_access_token_enabled: z.boolean().nullable(),
    hook_custom_access_token_uri: z.string().nullable(),
    hook_custom_access_token_secrets: z.string().nullable(),
    hook_mfa_verification_attempt_enabled: z.boolean().nullable(),
    hook_mfa_verification_attempt_uri: z.string().nullable(),
    hook_mfa_verification_attempt_secrets: z.string().nullable(),
    hook_password_verification_attempt_enabled: z.boolean().nullable(),
    hook_password_verification_attempt_uri: z.string().nullable(),
    hook_password_verification_attempt_secrets: z.string().nullable(),
    hook_send_sms_enabled: z.boolean().nullable(),
    hook_send_sms_uri: z.string().nullable(),
    hook_send_sms_secrets: z.string().nullable(),
    hook_send_email_enabled: z.boolean().nullable(),
    hook_send_email_uri: z.string().nullable(),
    hook_send_email_secrets: z.string().nullable(),
    hook_before_user_created_enabled: z.boolean().nullable(),
    hook_before_user_created_uri: z.string().nullable(),
    hook_before_user_created_secrets: z.string().nullable(),
    hook_after_user_created_enabled: z.boolean().nullable(),
    hook_after_user_created_uri: z.string().nullable(),
    hook_after_user_created_secrets: z.string().nullable(),
    jwt_exp: z.int().min(-9007199254740991).max(9007199254740991).nullable(),
    mailer_allow_unverified_email_sign_ins: z.boolean().nullable(),
    mailer_autoconfirm: z.boolean().nullable(),
    mailer_otp_exp: z.int().min(-9007199254740991).max(9007199254740991),
    mailer_otp_length: z.int().min(-9007199254740991).max(9007199254740991).nullable(),
    mailer_secure_email_change_enabled: z.boolean().nullable(),
    mailer_subjects_confirmation: z.string().nullable(),
    mailer_subjects_email_change: z.string().nullable(),
    mailer_subjects_invite: z.string().nullable(),
    mailer_subjects_magic_link: z.string().nullable(),
    mailer_subjects_reauthentication: z.string().nullable(),
    mailer_subjects_recovery: z.string().nullable(),
    mailer_subjects_password_changed_notification: z.string().nullable(),
    mailer_subjects_email_changed_notification: z.string().nullable(),
    mailer_subjects_phone_changed_notification: z.string().nullable(),
    mailer_subjects_mfa_factor_enrolled_notification: z.string().nullable(),
    mailer_subjects_mfa_factor_unenrolled_notification: z.string().nullable(),
    mailer_subjects_identity_linked_notification: z.string().nullable(),
    mailer_subjects_identity_unlinked_notification: z.string().nullable(),
    mailer_templates_confirmation_content: z.string().nullable(),
    mailer_templates_email_change_content: z.string().nullable(),
    mailer_templates_invite_content: z.string().nullable(),
    mailer_templates_magic_link_content: z.string().nullable(),
    mailer_templates_reauthentication_content: z.string().nullable(),
    mailer_templates_recovery_content: z.string().nullable(),
    mailer_templates_password_changed_notification_content: z.string().nullable(),
    mailer_templates_email_changed_notification_content: z.string().nullable(),
    mailer_templates_phone_changed_notification_content: z.string().nullable(),
    mailer_templates_mfa_factor_enrolled_notification_content: z.string().nullable(),
    mailer_templates_mfa_factor_unenrolled_notification_content: z.string().nullable(),
    mailer_templates_identity_linked_notification_content: z.string().nullable(),
    mailer_templates_identity_unlinked_notification_content: z.string().nullable(),
    mailer_notifications_password_changed_enabled: z.boolean().nullable(),
    mailer_notifications_email_changed_enabled: z.boolean().nullable(),
    mailer_notifications_phone_changed_enabled: z.boolean().nullable(),
    mailer_notifications_mfa_factor_enrolled_enabled: z.boolean().nullable(),
    mailer_notifications_mfa_factor_unenrolled_enabled: z.boolean().nullable(),
    mailer_notifications_identity_linked_enabled: z.boolean().nullable(),
    mailer_notifications_identity_unlinked_enabled: z.boolean().nullable(),
    mfa_max_enrolled_factors: z.int().min(-9007199254740991).max(9007199254740991).nullable(),
    mfa_totp_enroll_enabled: z.boolean().nullable(),
    mfa_totp_verify_enabled: z.boolean().nullable(),
    mfa_phone_enroll_enabled: z.boolean().nullable(),
    mfa_phone_verify_enabled: z.boolean().nullable(),
    mfa_web_authn_enroll_enabled: z.boolean().nullable(),
    mfa_web_authn_verify_enabled: z.boolean().nullable(),
    passkey_enabled: z.boolean(),
    webauthn_rp_display_name: z.string().nullable(),
    webauthn_rp_id: z.string().nullable(),
    webauthn_rp_origins: z.string().nullable(),
    mfa_phone_otp_length: z.int().min(-9007199254740991).max(9007199254740991),
    mfa_phone_template: z.string().nullable(),
    mfa_phone_max_frequency: z.int().min(-9007199254740991).max(9007199254740991).nullable(),
    nimbus_oauth_client_id: z.string().nullable(),
    nimbus_oauth_email_optional: z.boolean().nullable(),
    nimbus_oauth_client_secret: z.string().nullable(),
    password_hibp_enabled: z.boolean().nullable(),
    password_min_length: z.int().min(-9007199254740991).max(9007199254740991).nullable(),
    password_required_characters: z
      .enum([
        'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789',
        'abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789',
        'abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789:!@#$%^&*()_+-=[]{};\'\\\\:"|<>?,./`~',
        '',
      ])
      .nullable(),
    rate_limit_anonymous_users: z.int().min(-9007199254740991).max(9007199254740991).nullable(),
    rate_limit_email_sent: z.int().min(-9007199254740991).max(9007199254740991).nullable(),
    rate_limit_sms_sent: z.int().min(-9007199254740991).max(9007199254740991).nullable(),
    rate_limit_token_refresh: z.int().min(-9007199254740991).max(9007199254740991).nullable(),
    rate_limit_verify: z.int().min(-9007199254740991).max(9007199254740991).nullable(),
    rate_limit_otp: z.int().min(-9007199254740991).max(9007199254740991).nullable(),
    rate_limit_web3: z.int().min(-9007199254740991).max(9007199254740991).nullable(),
    refresh_token_rotation_enabled: z.boolean().nullable(),
    saml_enabled: z.boolean().nullable(),
    saml_external_url: z.string().nullable(),
    saml_allow_encrypted_assertions: z.boolean().nullable(),
    security_sb_forwarded_for_enabled: z.boolean().nullable(),
    external_email_magic_link_disabled: z.boolean().nullable(),
    security_captcha_enabled: z.boolean().nullable(),
    security_captcha_provider: z.enum(['turnstile', 'hcaptcha']).nullable(),
    security_captcha_secret: z.string().nullable(),
    security_manual_linking_enabled: z.boolean().nullable(),
    security_refresh_token_reuse_interval: z
      .int()
      .min(-9007199254740991)
      .max(9007199254740991)
      .nullable(),
    security_update_password_require_current_password: z.boolean().nullable(),
    security_update_password_require_reauthentication: z.boolean().nullable(),
    sessions_inactivity_timeout: z.number().nullable(),
    sessions_single_per_user: z.boolean().nullable(),
    sessions_tags: z.string().nullable(),
    sessions_timebox: z.number().nullable(),
    site_url: z.string().nullable(),
    sms_autoconfirm: z.boolean().nullable(),
    sms_max_frequency: z.int().min(-9007199254740991).max(9007199254740991).nullable(),
    sms_messagebird_access_key: z.string().nullable(),
    sms_messagebird_originator: z.string().nullable(),
    sms_otp_exp: z.int().min(-9007199254740991).max(9007199254740991).nullable(),
    sms_otp_length: z.int().min(-9007199254740991).max(9007199254740991),
    sms_provider: z
      .enum(['messagebird', 'textlocal', 'twilio', 'twilio_verify', 'vonage'])
      .nullable(),
    sms_template: z.string().nullable(),
    sms_test_otp: z.string().nullable(),
    sms_test_otp_valid_until: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .nullable(),
    sms_textlocal_api_key: z.string().nullable(),
    sms_textlocal_sender: z.string().nullable(),
    sms_twilio_account_sid: z.string().nullable(),
    sms_twilio_auth_token: z.string().nullable(),
    sms_twilio_content_sid: z.string().nullable(),
    sms_twilio_message_service_sid: z.string().nullable(),
    sms_twilio_verify_account_sid: z.string().nullable(),
    sms_twilio_verify_auth_token: z.string().nullable(),
    sms_twilio_verify_message_service_sid: z.string().nullable(),
    sms_vonage_api_key: z.string().nullable(),
    sms_vonage_api_secret: z.string().nullable(),
    sms_vonage_from: z.string().nullable(),
    smtp_admin_email: z
      .email()
      .regex(
        /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
      )
      .nullable(),
    smtp_host: z.string().nullable(),
    smtp_max_frequency: z.int().min(-9007199254740991).max(9007199254740991).nullable(),
    smtp_pass: z.string().nullable(),
    smtp_port: z.string().nullable(),
    smtp_sender_name: z.string().nullable(),
    smtp_user: z.string().nullable(),
    uri_allow_list: z.string().nullable(),
    oauth_server_enabled: z.boolean(),
    oauth_server_allow_dynamic_registration: z.boolean(),
    oauth_server_authorization_path: z.string().nullable(),
    custom_oauth_enabled: z.boolean(),
    custom_oauth_max_providers: z.int().min(-9007199254740991).max(9007199254740991),
  })
  .meta({ ref: 'AuthConfigResponse_Output' })

export type AuthConfigResponseOutput = z.infer<typeof AuthConfigResponseOutputSchema>

export const UpdateAuthConfigBodySchema = z
  .object({
    site_url: z
      .string()
      .regex(/^[^,]+$/)
      .nullable()
      .exactOptional(),
    disable_signup: z.boolean().nullable().exactOptional(),
    jwt_exp: z.int().min(0).max(604800).nullable().exactOptional(),
    smtp_admin_email: z
      .email()
      .regex(
        /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
      )
      .nullable()
      .exactOptional(),
    smtp_host: z.string().nullable().exactOptional(),
    smtp_port: z.string().nullable().exactOptional(),
    smtp_user: z.string().nullable().exactOptional(),
    smtp_pass: z.string().nullable().exactOptional(),
    smtp_max_frequency: z.int().min(0).max(32767).nullable().exactOptional(),
    smtp_sender_name: z.string().nullable().exactOptional(),
    mailer_allow_unverified_email_sign_ins: z.boolean().nullable().exactOptional(),
    mailer_autoconfirm: z.boolean().nullable().exactOptional(),
    mailer_subjects_invite: z.string().nullable().exactOptional(),
    mailer_subjects_confirmation: z.string().nullable().exactOptional(),
    mailer_subjects_recovery: z.string().nullable().exactOptional(),
    mailer_subjects_email_change: z.string().nullable().exactOptional(),
    mailer_subjects_magic_link: z.string().nullable().exactOptional(),
    mailer_subjects_reauthentication: z.string().nullable().exactOptional(),
    mailer_subjects_password_changed_notification: z.string().nullable().exactOptional(),
    mailer_subjects_email_changed_notification: z.string().nullable().exactOptional(),
    mailer_subjects_phone_changed_notification: z.string().nullable().exactOptional(),
    mailer_subjects_mfa_factor_enrolled_notification: z.string().nullable().exactOptional(),
    mailer_subjects_mfa_factor_unenrolled_notification: z.string().nullable().exactOptional(),
    mailer_subjects_identity_linked_notification: z.string().nullable().exactOptional(),
    mailer_subjects_identity_unlinked_notification: z.string().nullable().exactOptional(),
    mailer_templates_invite_content: z.string().nullable().exactOptional(),
    mailer_templates_confirmation_content: z.string().nullable().exactOptional(),
    mailer_templates_recovery_content: z.string().nullable().exactOptional(),
    mailer_templates_email_change_content: z.string().nullable().exactOptional(),
    mailer_templates_magic_link_content: z.string().nullable().exactOptional(),
    mailer_templates_reauthentication_content: z.string().nullable().exactOptional(),
    mailer_templates_password_changed_notification_content: z.string().nullable().exactOptional(),
    mailer_templates_email_changed_notification_content: z.string().nullable().exactOptional(),
    mailer_templates_phone_changed_notification_content: z.string().nullable().exactOptional(),
    mailer_templates_mfa_factor_enrolled_notification_content: z
      .string()
      .nullable()
      .exactOptional(),
    mailer_templates_mfa_factor_unenrolled_notification_content: z
      .string()
      .nullable()
      .exactOptional(),
    mailer_templates_identity_linked_notification_content: z.string().nullable().exactOptional(),
    mailer_templates_identity_unlinked_notification_content: z.string().nullable().exactOptional(),
    mailer_notifications_password_changed_enabled: z.boolean().nullable().exactOptional(),
    mailer_notifications_email_changed_enabled: z.boolean().nullable().exactOptional(),
    mailer_notifications_phone_changed_enabled: z.boolean().nullable().exactOptional(),
    mailer_notifications_mfa_factor_enrolled_enabled: z.boolean().nullable().exactOptional(),
    mailer_notifications_mfa_factor_unenrolled_enabled: z.boolean().nullable().exactOptional(),
    mailer_notifications_identity_linked_enabled: z.boolean().nullable().exactOptional(),
    mailer_notifications_identity_unlinked_enabled: z.boolean().nullable().exactOptional(),
    mfa_max_enrolled_factors: z.int().min(0).max(2147483647).nullable().exactOptional(),
    uri_allow_list: z.string().nullable().exactOptional(),
    external_anonymous_users_enabled: z.boolean().nullable().exactOptional(),
    external_email_enabled: z.boolean().nullable().exactOptional(),
    external_phone_enabled: z.boolean().nullable().exactOptional(),
    saml_enabled: z.boolean().nullable().exactOptional(),
    saml_external_url: z
      .string()
      .regex(/^[^,]+$/)
      .nullable()
      .exactOptional(),
    security_sb_forwarded_for_enabled: z.boolean().nullable().exactOptional(),
    external_email_magic_link_disabled: z.boolean().exactOptional(),
    security_captcha_enabled: z.boolean().nullable().exactOptional(),
    security_captcha_provider: z.enum(['turnstile', 'hcaptcha']).nullable().exactOptional(),
    security_captcha_secret: z.string().nullable().exactOptional(),
    sessions_timebox: z
      .number()
      .min(0)
      .nullable()
      .meta({ description: 'Session timebox in hours. Maximum 8760 hours (1 year).' })
      .exactOptional(),
    sessions_inactivity_timeout: z
      .number()
      .min(0)
      .nullable()
      .meta({ description: 'Session inactivity timeout in hours. Maximum 8760 hours (1 year).' })
      .exactOptional(),
    sessions_single_per_user: z.boolean().nullable().exactOptional(),
    sessions_tags: z
      .string()
      .regex(/^\s*([a-zA-Z0-9_-]+(\s*,+\s*)?)*\s*$/)
      .nullable()
      .exactOptional(),
    rate_limit_anonymous_users: z.int().min(1).max(2147483647).nullable().exactOptional(),
    rate_limit_email_sent: z.int().min(1).max(2147483647).nullable().exactOptional(),
    rate_limit_sms_sent: z.int().min(1).max(2147483647).nullable().exactOptional(),
    rate_limit_verify: z.int().min(1).max(2147483647).nullable().exactOptional(),
    rate_limit_token_refresh: z.int().min(1).max(2147483647).nullable().exactOptional(),
    rate_limit_otp: z.int().min(1).max(2147483647).nullable().exactOptional(),
    rate_limit_web3: z.int().min(1).max(2147483647).nullable().exactOptional(),
    mailer_secure_email_change_enabled: z.boolean().nullable().exactOptional(),
    refresh_token_rotation_enabled: z.boolean().nullable().exactOptional(),
    password_hibp_enabled: z.boolean().nullable().exactOptional(),
    password_min_length: z.int().min(6).max(32767).nullable().exactOptional(),
    password_required_characters: z
      .enum([
        'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789',
        'abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789',
        'abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789:!@#$%^&*()_+-=[]{};\'\\\\:"|<>?,./`~',
        '',
      ])
      .nullable()
      .exactOptional(),
    security_manual_linking_enabled: z.boolean().nullable().exactOptional(),
    security_update_password_require_reauthentication: z.boolean().nullable().exactOptional(),
    security_update_password_require_current_password: z
      .boolean()
      .nullable()
      .meta({ description: "Require the user's current password when updating their password." })
      .exactOptional(),
    security_refresh_token_reuse_interval: z
      .int()
      .min(0)
      .max(2147483647)
      .nullable()
      .meta({
        description: 'Refresh token reuse interval in seconds. Maximum 300 seconds (5 minutes).',
      })
      .exactOptional(),
    mailer_otp_exp: z.int().min(0).max(2147483647).exactOptional(),
    mailer_otp_length: z.int().min(6).max(10).nullable().exactOptional(),
    sms_autoconfirm: z.boolean().nullable().exactOptional(),
    sms_max_frequency: z.int().min(0).max(32767).nullable().exactOptional(),
    sms_otp_exp: z.int().min(0).max(2147483647).nullable().exactOptional(),
    sms_otp_length: z.int().min(0).max(32767).exactOptional(),
    sms_provider: z
      .enum(['messagebird', 'textlocal', 'twilio', 'twilio_verify', 'vonage'])
      .nullable()
      .exactOptional(),
    sms_messagebird_access_key: z.string().nullable().exactOptional(),
    sms_messagebird_originator: z.string().nullable().exactOptional(),
    sms_test_otp: z
      .string()
      .regex(/^([0-9]{1,15}=[0-9]+,?)*$/)
      .nullable()
      .exactOptional(),
    sms_test_otp_valid_until: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .nullable()
      .exactOptional(),
    sms_textlocal_api_key: z.string().nullable().exactOptional(),
    sms_textlocal_sender: z.string().nullable().exactOptional(),
    sms_twilio_account_sid: z.string().nullable().exactOptional(),
    sms_twilio_auth_token: z.string().nullable().exactOptional(),
    sms_twilio_content_sid: z.string().nullable().exactOptional(),
    sms_twilio_message_service_sid: z.string().nullable().exactOptional(),
    sms_twilio_verify_account_sid: z.string().nullable().exactOptional(),
    sms_twilio_verify_auth_token: z.string().nullable().exactOptional(),
    sms_twilio_verify_message_service_sid: z.string().nullable().exactOptional(),
    sms_vonage_api_key: z.string().nullable().exactOptional(),
    sms_vonage_api_secret: z.string().nullable().exactOptional(),
    sms_vonage_from: z.string().nullable().exactOptional(),
    sms_template: z.string().nullable().exactOptional(),
    hook_mfa_verification_attempt_enabled: z.boolean().nullable().exactOptional(),
    hook_mfa_verification_attempt_uri: z.string().nullable().exactOptional(),
    hook_mfa_verification_attempt_secrets: z.string().nullable().exactOptional(),
    hook_password_verification_attempt_enabled: z.boolean().nullable().exactOptional(),
    hook_password_verification_attempt_uri: z.string().nullable().exactOptional(),
    hook_password_verification_attempt_secrets: z.string().nullable().exactOptional(),
    hook_custom_access_token_enabled: z.boolean().nullable().exactOptional(),
    hook_custom_access_token_uri: z.string().nullable().exactOptional(),
    hook_custom_access_token_secrets: z.string().nullable().exactOptional(),
    hook_send_sms_enabled: z.boolean().nullable().exactOptional(),
    hook_send_sms_uri: z.string().nullable().exactOptional(),
    hook_send_sms_secrets: z.string().nullable().exactOptional(),
    hook_send_email_enabled: z.boolean().nullable().exactOptional(),
    hook_send_email_uri: z.string().nullable().exactOptional(),
    hook_send_email_secrets: z.string().nullable().exactOptional(),
    hook_before_user_created_enabled: z.boolean().nullable().exactOptional(),
    hook_before_user_created_uri: z.string().nullable().exactOptional(),
    hook_before_user_created_secrets: z.string().nullable().exactOptional(),
    hook_after_user_created_enabled: z.boolean().nullable().exactOptional(),
    hook_after_user_created_uri: z.string().nullable().exactOptional(),
    hook_after_user_created_secrets: z.string().nullable().exactOptional(),
    external_apple_enabled: z.boolean().nullable().exactOptional(),
    external_apple_client_id: z.string().nullable().exactOptional(),
    external_apple_email_optional: z.boolean().nullable().exactOptional(),
    external_apple_secret: z.string().nullable().exactOptional(),
    external_apple_additional_client_ids: z.string().nullable().exactOptional(),
    external_azure_enabled: z.boolean().nullable().exactOptional(),
    external_azure_client_id: z.string().nullable().exactOptional(),
    external_azure_email_optional: z.boolean().nullable().exactOptional(),
    external_azure_secret: z.string().nullable().exactOptional(),
    external_azure_url: z.string().nullable().exactOptional(),
    external_bitbucket_enabled: z.boolean().nullable().exactOptional(),
    external_bitbucket_client_id: z.string().nullable().exactOptional(),
    external_bitbucket_email_optional: z.boolean().nullable().exactOptional(),
    external_bitbucket_secret: z.string().nullable().exactOptional(),
    external_discord_enabled: z.boolean().nullable().exactOptional(),
    external_discord_client_id: z.string().nullable().exactOptional(),
    external_discord_email_optional: z.boolean().nullable().exactOptional(),
    external_discord_secret: z.string().nullable().exactOptional(),
    external_facebook_enabled: z.boolean().nullable().exactOptional(),
    external_facebook_client_id: z.string().nullable().exactOptional(),
    external_facebook_email_optional: z.boolean().nullable().exactOptional(),
    external_facebook_secret: z.string().nullable().exactOptional(),
    external_figma_enabled: z.boolean().nullable().exactOptional(),
    external_figma_client_id: z.string().nullable().exactOptional(),
    external_figma_email_optional: z.boolean().nullable().exactOptional(),
    external_figma_secret: z.string().nullable().exactOptional(),
    external_github_enabled: z.boolean().nullable().exactOptional(),
    external_github_client_id: z.string().nullable().exactOptional(),
    external_github_email_optional: z.boolean().nullable().exactOptional(),
    external_github_secret: z.string().nullable().exactOptional(),
    external_gitlab_enabled: z.boolean().nullable().exactOptional(),
    external_gitlab_client_id: z.string().nullable().exactOptional(),
    external_gitlab_email_optional: z.boolean().nullable().exactOptional(),
    external_gitlab_secret: z.string().nullable().exactOptional(),
    external_gitlab_url: z.string().nullable().exactOptional(),
    external_google_enabled: z.boolean().nullable().exactOptional(),
    external_google_client_id: z.string().nullable().exactOptional(),
    external_google_email_optional: z.boolean().nullable().exactOptional(),
    external_google_secret: z.string().nullable().exactOptional(),
    external_google_additional_client_ids: z.string().nullable().exactOptional(),
    external_google_skip_nonce_check: z.boolean().nullable().exactOptional(),
    external_kakao_enabled: z.boolean().nullable().exactOptional(),
    external_kakao_client_id: z.string().nullable().exactOptional(),
    external_kakao_email_optional: z.boolean().nullable().exactOptional(),
    external_kakao_secret: z.string().nullable().exactOptional(),
    external_keycloak_enabled: z.boolean().nullable().exactOptional(),
    external_keycloak_client_id: z.string().nullable().exactOptional(),
    external_keycloak_email_optional: z.boolean().nullable().exactOptional(),
    external_keycloak_secret: z.string().nullable().exactOptional(),
    external_keycloak_url: z.string().nullable().exactOptional(),
    external_linkedin_oidc_enabled: z.boolean().nullable().exactOptional(),
    external_linkedin_oidc_client_id: z.string().nullable().exactOptional(),
    external_linkedin_oidc_email_optional: z.boolean().nullable().exactOptional(),
    external_linkedin_oidc_secret: z.string().nullable().exactOptional(),
    external_slack_oidc_enabled: z.boolean().nullable().exactOptional(),
    external_slack_oidc_client_id: z.string().nullable().exactOptional(),
    external_slack_oidc_email_optional: z.boolean().nullable().exactOptional(),
    external_slack_oidc_secret: z.string().nullable().exactOptional(),
    external_notion_enabled: z.boolean().nullable().exactOptional(),
    external_notion_client_id: z.string().nullable().exactOptional(),
    external_notion_email_optional: z.boolean().nullable().exactOptional(),
    external_notion_secret: z.string().nullable().exactOptional(),
    external_slack_enabled: z.boolean().nullable().exactOptional(),
    external_slack_client_id: z.string().nullable().exactOptional(),
    external_slack_email_optional: z.boolean().nullable().exactOptional(),
    external_slack_secret: z.string().nullable().exactOptional(),
    external_spotify_enabled: z.boolean().nullable().exactOptional(),
    external_spotify_client_id: z.string().nullable().exactOptional(),
    external_spotify_email_optional: z.boolean().nullable().exactOptional(),
    external_spotify_secret: z.string().nullable().exactOptional(),
    external_twitch_enabled: z.boolean().nullable().exactOptional(),
    external_twitch_client_id: z.string().nullable().exactOptional(),
    external_twitch_email_optional: z.boolean().nullable().exactOptional(),
    external_twitch_secret: z.string().nullable().exactOptional(),
    external_twitter_enabled: z.boolean().nullable().exactOptional(),
    external_twitter_client_id: z.string().nullable().exactOptional(),
    external_twitter_email_optional: z.boolean().nullable().exactOptional(),
    external_twitter_secret: z.string().nullable().exactOptional(),
    external_x_enabled: z.boolean().nullable().exactOptional(),
    external_x_client_id: z.string().nullable().exactOptional(),
    external_x_email_optional: z.boolean().nullable().exactOptional(),
    external_x_secret: z.string().nullable().exactOptional(),
    external_workos_enabled: z.boolean().nullable().exactOptional(),
    external_workos_client_id: z.string().nullable().exactOptional(),
    external_workos_secret: z.string().nullable().exactOptional(),
    external_workos_url: z.string().nullable().exactOptional(),
    external_web3_solana_enabled: z.boolean().nullable().exactOptional(),
    external_web3_ethereum_enabled: z.boolean().nullable().exactOptional(),
    external_zoom_enabled: z.boolean().nullable().exactOptional(),
    external_zoom_client_id: z.string().nullable().exactOptional(),
    external_zoom_email_optional: z.boolean().nullable().exactOptional(),
    external_zoom_secret: z.string().nullable().exactOptional(),
    db_max_pool_size: z
      .int()
      .min(-9007199254740991)
      .max(9007199254740991)
      .nullable()
      .exactOptional(),
    db_max_pool_size_unit: z.enum(['connections', 'percent']).nullable().exactOptional(),
    api_max_request_duration: z
      .int()
      .min(-9007199254740991)
      .max(9007199254740991)
      .nullable()
      .exactOptional(),
    mfa_totp_enroll_enabled: z.boolean().nullable().exactOptional(),
    mfa_totp_verify_enabled: z.boolean().nullable().exactOptional(),
    mfa_web_authn_enroll_enabled: z.boolean().nullable().exactOptional(),
    mfa_web_authn_verify_enabled: z.boolean().nullable().exactOptional(),
    passkey_enabled: z.boolean().exactOptional(),
    webauthn_rp_display_name: z.string().nullable().exactOptional(),
    webauthn_rp_id: z.string().nullable().exactOptional(),
    webauthn_rp_origins: z.string().nullable().exactOptional(),
    mfa_phone_enroll_enabled: z.boolean().nullable().exactOptional(),
    mfa_phone_verify_enabled: z.boolean().nullable().exactOptional(),
    mfa_phone_max_frequency: z.int().min(0).max(32767).nullable().exactOptional(),
    mfa_phone_otp_length: z.int().min(0).max(32767).nullable().exactOptional(),
    mfa_phone_template: z.string().nullable().exactOptional(),
    nimbus_oauth_client_id: z.string().nullable().exactOptional(),
    nimbus_oauth_client_secret: z.string().nullable().exactOptional(),
    oauth_server_enabled: z.boolean().nullable().exactOptional(),
    oauth_server_allow_dynamic_registration: z.boolean().nullable().exactOptional(),
    oauth_server_authorization_path: z.string().nullable().exactOptional(),
    custom_oauth_enabled: z.boolean().exactOptional(),
  })
  .meta({
    examples: [{ site_url: 'https://app.example.com', disable_signup: false, jwt_exp: 3600 }],
  })
  .meta({ ref: 'UpdateAuthConfigBody' })

export type UpdateAuthConfigBody = z.infer<typeof UpdateAuthConfigBodySchema>

export const CreateThirdPartyAuthBodySchema = z
  .object({
    oidc_issuer_url: z.string().exactOptional(),
    jwks_url: z.string().exactOptional(),
    custom_jwks: z.any().exactOptional(),
  })
  .meta({
    examples: [
      {
        oidc_issuer_url: 'https://login.acme.com',
        jwks_url: 'https://login.acme.com/.well-known/jwks.json',
      },
    ],
  })
  .meta({ ref: 'CreateThirdPartyAuthBody' })

export type CreateThirdPartyAuthBody = z.infer<typeof CreateThirdPartyAuthBodySchema>

export const ThirdPartyAuthOutputSchema = z
  .object({
    id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    type: z.string(),
    oidc_issuer_url: z.string().nullable().exactOptional(),
    jwks_url: z.string().nullable().exactOptional(),
    custom_jwks: z.any().nullable().exactOptional(),
    resolved_jwks: z.any().nullable().exactOptional(),
    inserted_at: z.string(),
    updated_at: z.string(),
    resolved_at: z.string().nullable().exactOptional(),
  })
  .meta({ ref: 'ThirdPartyAuth_Output' })

export type ThirdPartyAuthOutput = z.infer<typeof ThirdPartyAuthOutputSchema>

export const GetProjectAvailableRestoreVersionsResponseOutputSchema = z
  .object({
    available_versions: z.array(
      z.object({
        version: z.string(),
        release_channel: z.enum(['internal', 'alpha', 'beta', 'ga', 'withdrawn', 'preview']),
        postgres_engine: z.enum(['13', '14', '15', '17', '17-oriole']),
      }),
    ),
  })
  .meta({ ref: 'GetProjectAvailableRestoreVersionsResponse_Output' })

export type GetProjectAvailableRestoreVersionsResponseOutput = z.infer<
  typeof GetProjectAvailableRestoreVersionsResponseOutputSchema
>

export const ListProjectAddonsResponseOutputSchema = z
  .object({
    selected_addons: z.array(
      z.object({
        type: z.enum([
          'custom_domain',
          'compute_instance',
          'pitr',
          'ipv4',
          'auth_mfa_phone',
          'auth_mfa_web_authn',
          'log_drain',
          'etl_pipeline',
        ]),
        variant: z.object({
          id: z.union([
            z.enum([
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
            z.literal('cd_default'),
            z.enum(['pitr_7', 'pitr_14', 'pitr_28']),
            z.literal('ipv4_default'),
            z.literal('auth_mfa_phone_default'),
            z.literal('auth_mfa_web_authn_default'),
            z.literal('log_drain_default'),
            z.literal('etl_pipeline_default'),
          ]),
          name: z.string(),
          price: z.object({
            description: z.string(),
            type: z.enum(['fixed', 'usage']),
            interval: z.enum(['monthly', 'hourly']),
            amount: z.number(),
          }),
          meta: JsonValueOutputSchema.exactOptional(),
        }),
      }),
    ),
    available_addons: z.array(
      z.object({
        type: z.enum([
          'custom_domain',
          'compute_instance',
          'pitr',
          'ipv4',
          'auth_mfa_phone',
          'auth_mfa_web_authn',
          'log_drain',
          'etl_pipeline',
        ]),
        name: z.string(),
        variants: z.array(
          z.object({
            id: z.union([
              z.enum([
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
              z.literal('cd_default'),
              z.enum(['pitr_7', 'pitr_14', 'pitr_28']),
              z.literal('ipv4_default'),
              z.literal('auth_mfa_phone_default'),
              z.literal('auth_mfa_web_authn_default'),
              z.literal('log_drain_default'),
              z.literal('etl_pipeline_default'),
            ]),
            name: z.string(),
            price: z.object({
              description: z.string(),
              type: z.enum(['fixed', 'usage']),
              interval: z.enum(['monthly', 'hourly']),
              amount: z.number(),
            }),
            meta: JsonValueOutputSchema.exactOptional(),
          }),
        ),
      }),
    ),
  })
  .meta({ ref: 'ListProjectAddonsResponse_Output' })

export type ListProjectAddonsResponseOutput = z.infer<typeof ListProjectAddonsResponseOutputSchema>

export const ApplyProjectAddonBodySchema = z
  .object({
    addon_variant: z.union([
      z.enum([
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
      z.literal('cd_default'),
      z.enum(['pitr_7', 'pitr_14', 'pitr_28']),
      z.literal('ipv4_default'),
    ]),
    addon_type: z.enum([
      'custom_domain',
      'compute_instance',
      'pitr',
      'ipv4',
      'auth_mfa_phone',
      'auth_mfa_web_authn',
      'log_drain',
      'etl_pipeline',
    ]),
  })
  .meta({ examples: [{ addon_variant: 'pitr_7', addon_type: 'pitr' }] })
  .meta({ ref: 'ApplyProjectAddonBody' })

export type ApplyProjectAddonBody = z.infer<typeof ApplyProjectAddonBodySchema>

export const ProjectClaimTokenResponseOutputSchema = z
  .object({
    token_alias: z.string(),
    expires_at: z.string(),
    created_at: z.string(),
    created_by: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
  })
  .meta({ ref: 'ProjectClaimTokenResponse_Output' })

export type ProjectClaimTokenResponseOutput = z.infer<typeof ProjectClaimTokenResponseOutputSchema>

export const CreateProjectClaimTokenResponseOutputSchema = z
  .object({
    token: z.string(),
    token_alias: z.string(),
    expires_at: z.string(),
    created_at: z.string(),
    created_by: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
  })
  .meta({ ref: 'CreateProjectClaimTokenResponse_Output' })

export type CreateProjectClaimTokenResponseOutput = z.infer<
  typeof CreateProjectClaimTokenResponseOutputSchema
>

export const V1ProjectAdvisorsResponseOutputSchema = z
  .object({
    lints: z.array(
      z.object({
        name: z.enum([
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
        ]),
        title: z.string(),
        level: z.enum(['ERROR', 'WARN', 'INFO']),
        facing: z.literal('EXTERNAL'),
        categories: z.array(z.enum(['PERFORMANCE', 'SECURITY', 'HEALTH'])),
        description: z.string(),
        detail: z.string(),
        remediation: z.string(),
        metadata: z
          .object({
            schema: z.string().exactOptional(),
            name: z.string().exactOptional(),
            entity: z.string().exactOptional(),
            type: z
              .enum([
                'table',
                'view',
                'materialized view',
                'foreign table',
                'auth',
                'function',
                'extension',
                'compliance',
                'health',
              ])
              .exactOptional(),
            fkey_name: z.string().exactOptional(),
            fkey_columns: z.array(z.number()).exactOptional(),
          })
          .exactOptional(),
        cache_key: z.string(),
        observed_at: z.iso
          .datetime({ offset: true })
          .regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          )
          .exactOptional(),
      }),
    ),
  })
  .meta({ ref: 'V1ProjectAdvisorsResponse_Output' })

export type V1ProjectAdvisorsResponseOutput = z.infer<typeof V1ProjectAdvisorsResponseOutputSchema>

export const AnalyticsResponseOutputSchema = z
  .object({
    result: z.array(z.any()).exactOptional(),
    error: z
      .union([
        z.string(),
        z.object({
          code: z.number(),
          errors: z.array(
            z.object({
              domain: z.string(),
              location: z.string(),
              locationType: z.string(),
              message: z.string(),
              reason: z.string(),
            }),
          ),
          message: z.string(),
          status: z.string(),
        }),
      ])
      .exactOptional(),
  })
  .meta({ ref: 'AnalyticsResponse_Output' })

export type AnalyticsResponseOutput = z.infer<typeof AnalyticsResponseOutputSchema>

export const V1PostProjectLogsBodySchema = z
  .strictObject({
    sql: z
      .string()
      .meta({
        description:
          'Custom SQL query to execute on the logs. See [querying logs](https://supabase.com/docs/guides/monitoring-and-debugging/logs#querying-with-the-logs-explorer) for more details.',
        examples: ['select event_message from edge_logs limit 10'],
      })
      .exactOptional(),
    lql: z
      .string()
      .meta({
        description:
          'Custom LQL query to execute on the logs. See [querying logs](https://supabase.com/docs/guides/monitoring-and-debugging/logs#querying-with-the-logs-explorer) for more details.',
        examples: ['s:event_message'],
      })
      .exactOptional(),
    iso_timestamp_start: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
      )
      .meta({ examples: ['2025-03-01T00:00:00Z'] })
      .exactOptional(),
    iso_timestamp_end: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
      )
      .meta({ examples: ['2025-03-01T23:59:59Z'] })
      .exactOptional(),
  })
  .meta({
    description: 'Request body for searching project logs with POST body',
    examples: [
      {
        sql: 'select event_message from edge_logs limit 10',
        iso_timestamp_start: '2025-03-01T00:00:00Z',
        iso_timestamp_end: '2025-03-01T23:59:59Z',
      },
    ],
  })
  .meta({ ref: 'V1PostProjectLogsBody' })

export type V1PostProjectLogsBody = z.infer<typeof V1PostProjectLogsBodySchema>

export const V1GetUsageApiCountResponseOutputSchema = z
  .object({
    result: z
      .array(
        z.object({
          timestamp: z
            .string()
            .regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z)|(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?)$/,
            ),
          total_auth_requests: z.number(),
          total_realtime_requests: z.number(),
          total_rest_requests: z.number(),
          total_storage_requests: z.number(),
        }),
      )
      .exactOptional(),
    error: z
      .union([
        z.string(),
        z.object({
          code: z.number(),
          errors: z.array(
            z.object({
              domain: z.string(),
              location: z.string(),
              locationType: z.string(),
              message: z.string(),
              reason: z.string(),
            }),
          ),
          message: z.string(),
          status: z.string(),
        }),
      ])
      .exactOptional(),
  })
  .meta({ ref: 'V1GetUsageApiCountResponse_Output' })

export type V1GetUsageApiCountResponseOutput = z.infer<
  typeof V1GetUsageApiCountResponseOutputSchema
>

export const V1GetUsageApiRequestsCountResponseOutputSchema = z
  .object({
    result: z.array(z.object({ count: z.number() })).exactOptional(),
    error: z
      .union([
        z.string(),
        z.object({
          code: z.number(),
          errors: z.array(
            z.object({
              domain: z.string(),
              location: z.string(),
              locationType: z.string(),
              message: z.string(),
              reason: z.string(),
            }),
          ),
          message: z.string(),
          status: z.string(),
        }),
      ])
      .exactOptional(),
  })
  .meta({ ref: 'V1GetUsageApiRequestsCountResponse_Output' })

export type V1GetUsageApiRequestsCountResponseOutput = z.infer<
  typeof V1GetUsageApiRequestsCountResponseOutputSchema
>

export const CreateRoleBodySchema = z
  .object({ read_only: z.boolean() })
  .meta({ examples: [{ read_only: true }] })
  .meta({ ref: 'CreateRoleBody' })

export type CreateRoleBody = z.infer<typeof CreateRoleBodySchema>

export const CreateRoleResponseOutputSchema = z
  .object({
    role: z.string().min(1),
    password: z.string().min(1),
    ttl_seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9007199254740991n)),
  })
  .meta({ ref: 'CreateRoleResponse_Output' })

export type CreateRoleResponseOutput = z.infer<typeof CreateRoleResponseOutputSchema>

export const DeleteRolesResponseOutputSchema = z
  .object({ message: z.literal('ok') })
  .meta({ ref: 'DeleteRolesResponse_Output' })

export type DeleteRolesResponseOutput = z.infer<typeof DeleteRolesResponseOutputSchema>

export const V1ListMigrationsResponseOutputSchema = z
  .array(z.object({ version: z.string(), name: z.string().exactOptional() }))
  .meta({ ref: 'V1ListMigrationsResponse_Output' })

export type V1ListMigrationsResponseOutput = z.infer<typeof V1ListMigrationsResponseOutputSchema>

export const V1CreateMigrationBodySchema = z
  .object({
    query: z.string().min(1),
    name: z.string().exactOptional(),
    rollback: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        query: 'create table public.widgets(id bigint primary key);',
        name: 'create_widgets_table',
        rollback: 'drop table if exists public.widgets;',
      },
    ],
  })
  .meta({ ref: 'V1CreateMigrationBody' })

export type V1CreateMigrationBody = z.infer<typeof V1CreateMigrationBodySchema>

export const V1UpsertMigrationBodySchema = z
  .object({
    query: z.string().min(1),
    name: z.string().exactOptional(),
    rollback: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        query: 'create table public.widgets(id bigint primary key);',
        name: 'create_widgets_table',
        rollback: 'drop table if exists public.widgets;',
      },
    ],
  })
  .meta({ ref: 'V1UpsertMigrationBody' })

export type V1UpsertMigrationBody = z.infer<typeof V1UpsertMigrationBodySchema>

export const V1GetMigrationResponseOutputSchema = z
  .object({
    version: z.string(),
    name: z.string().exactOptional(),
    statements: z.array(z.string()).exactOptional(),
    rollback: z.array(z.string()).exactOptional(),
    created_by: z.string().exactOptional(),
    idempotency_key: z.string().exactOptional(),
  })
  .meta({ ref: 'V1GetMigrationResponse_Output' })

export type V1GetMigrationResponseOutput = z.infer<typeof V1GetMigrationResponseOutputSchema>

export const V1PatchMigrationBodySchema = z
  .object({ name: z.string().exactOptional(), rollback: z.string().exactOptional() })
  .meta({
    examples: [{ name: 'create_widgets_table', rollback: 'drop table if exists public.widgets;' }],
  })
  .meta({ ref: 'V1PatchMigrationBody' })

export type V1PatchMigrationBody = z.infer<typeof V1PatchMigrationBodySchema>

export const V1RunQueryBodySchema = z
  .object({
    query: z.string().min(1),
    parameters: z.array(z.any()).exactOptional(),
    read_only: z.boolean().exactOptional(),
    disable_statement_timeout: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Disable statement timeout for the query. Role-based or global timeout \n        still apply https://supabase.com/docs/guides/database/postgres/timeouts',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        query: 'select * from pg_stat_activity limit 1;',
        read_only: true,
        disable_statement_timeout: false,
      },
    ],
  })
  .meta({ ref: 'V1RunQueryBody' })

export type V1RunQueryBody = z.infer<typeof V1RunQueryBodySchema>

export const V1ReadOnlyQueryBodySchema = z
  .object({
    query: z.string().min(1),
    parameters: z.array(z.any()).exactOptional(),
    disable_statement_timeout: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Disable statement timeout for the query. Role-based or global timeout \n        still apply https://supabase.com/docs/guides/database/postgres/timeouts',
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      { query: 'select * from pg_stat_activity limit 1;', disable_statement_timeout: false },
    ],
  })
  .meta({ ref: 'V1ReadOnlyQueryBody' })

export type V1ReadOnlyQueryBody = z.infer<typeof V1ReadOnlyQueryBodySchema>

export const GetProjectDbMetadataResponseOutputSchema = z
  .object({
    databases: z.array(
      z.object({ name: z.string(), schemas: z.array(z.object({ name: z.string() })) }),
    ),
  })
  .meta({ ref: 'GetProjectDbMetadataResponse_Output' })

export type GetProjectDbMetadataResponseOutput = z.infer<
  typeof GetProjectDbMetadataResponseOutputSchema
>

export const V1UpdatePasswordBodySchema = z
  .object({ password: z.string().min(4) })
  .meta({ examples: [{ password: 'correct-horse-battery-staple' }] })
  .meta({ ref: 'V1UpdatePasswordBody' })

export type V1UpdatePasswordBody = z.infer<typeof V1UpdatePasswordBodySchema>

export const V1UpdatePasswordResponseOutputSchema = z
  .object({ message: z.string() })
  .meta({ ref: 'V1UpdatePasswordResponse_Output' })

export type V1UpdatePasswordResponseOutput = z.infer<typeof V1UpdatePasswordResponseOutputSchema>

export const JitAccessResponseOutputSchema = z
  .object({
    user_id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      )
      .exactOptional(),
    user_roles: z.array(
      z.object({
        role: z.string(),
        expires_at: z.number().exactOptional(),
        allowed_networks: z
          .object({
            allowed_cidrs: z
              .array(
                z.object({
                  cidr: z
                    .cidrv4()
                    .regex(
                      /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                    ),
                }),
              )
              .exactOptional(),
            allowed_cidrs_v6: z
              .array(
                z.object({
                  cidr: z
                    .cidrv6()
                    .regex(
                      /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                    ),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        branches_only: z.boolean().exactOptional(),
      }),
    ),
  })
  .meta({ ref: 'JitAccessResponse_Output' })

export type JitAccessResponseOutput = z.infer<typeof JitAccessResponseOutputSchema>

export const AuthorizeJitAccessBodySchema = z
  .object({
    role: z.string().min(1),
    rhost: z.union([
      z
        .ipv4()
        .regex(
          /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
        ),
      z
        .ipv6()
        .regex(
          /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
        ),
    ]),
  })
  .meta({ examples: [{ role: 'postgres', rhost: '203.0.113.10' }] })
  .meta({ ref: 'AuthorizeJitAccessBody' })

export type AuthorizeJitAccessBody = z.infer<typeof AuthorizeJitAccessBodySchema>

export const JitAuthorizeAccessResponseOutputSchema = z
  .object({
    user_id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      )
      .exactOptional(),
    act: z.string().exactOptional(),
    user_role: z.object({
      role: z.string(),
      expires_at: z.number().exactOptional(),
      allowed_networks: z
        .object({
          allowed_cidrs: z
            .array(
              z.object({
                cidr: z
                  .cidrv4()
                  .regex(
                    /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                  ),
              }),
            )
            .exactOptional(),
          allowed_cidrs_v6: z
            .array(
              z.object({
                cidr: z
                  .cidrv6()
                  .regex(
                    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                  ),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
      branches_only: z.boolean().exactOptional(),
    }),
  })
  .meta({ ref: 'JitAuthorizeAccessResponse_Output' })

export type JitAuthorizeAccessResponseOutput = z.infer<
  typeof JitAuthorizeAccessResponseOutputSchema
>

export const JitListAccessResponseOutputSchema = z
  .object({
    items: z.array(
      z.union([
        z.object({
          user_id: z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          primary_email: z.string().nullable(),
          invite_id: z.null(),
          expires_at: z.null(),
          user_roles: z.array(
            z.object({
              role: z.string(),
              expires_at: z.number().exactOptional(),
              allowed_networks: z
                .object({
                  allowed_cidrs: z
                    .array(
                      z.object({
                        cidr: z
                          .cidrv4()
                          .regex(
                            /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                          ),
                      }),
                    )
                    .exactOptional(),
                  allowed_cidrs_v6: z
                    .array(
                      z.object({
                        cidr: z
                          .cidrv6()
                          .regex(
                            /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                          ),
                      }),
                    )
                    .exactOptional(),
                })
                .exactOptional(),
              branches_only: z.boolean().exactOptional(),
            }),
          ),
        }),
        z.object({
          user_id: z.null(),
          primary_email: z.string(),
          invite_id: z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          expires_at: z.string(),
          user_roles: z.array(
            z.object({
              role: z.string(),
              expires_at: z.number().exactOptional(),
              allowed_networks: z
                .object({
                  allowed_cidrs: z
                    .array(
                      z.object({
                        cidr: z
                          .cidrv4()
                          .regex(
                            /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                          ),
                      }),
                    )
                    .exactOptional(),
                  allowed_cidrs_v6: z
                    .array(
                      z.object({
                        cidr: z
                          .cidrv6()
                          .regex(
                            /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                          ),
                      }),
                    )
                    .exactOptional(),
                })
                .exactOptional(),
              branches_only: z.boolean().exactOptional(),
            }),
          ),
        }),
      ]),
    ),
  })
  .meta({ ref: 'JitListAccessResponse_Output' })

export type JitListAccessResponseOutput = z.infer<typeof JitListAccessResponseOutputSchema>

export const UpdateJitAccessBodySchema = z
  .object({
    user_id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      )
      .min(1),
    roles: z.array(
      z.object({
        role: z.string().min(1),
        expires_at: z.number().exactOptional(),
        allowed_networks: z
          .object({
            allowed_cidrs: z
              .array(
                z.object({
                  cidr: z
                    .cidrv4()
                    .regex(
                      /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                    ),
                }),
              )
              .exactOptional(),
            allowed_cidrs_v6: z
              .array(
                z.object({
                  cidr: z
                    .cidrv6()
                    .regex(
                      /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                    ),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        branches_only: z.boolean().exactOptional(),
      }),
    ),
  })
  .meta({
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
  })
  .meta({ ref: 'UpdateJitAccessBody' })

export type UpdateJitAccessBody = z.infer<typeof UpdateJitAccessBodySchema>

export const InviteExternalUserJitAccessBodySchema = z
  .object({
    email: z
      .email()
      .regex(
        /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
      )
      .min(1),
    roles: z.array(
      z.object({
        role: z.string().min(1),
        expires_at: z.number().exactOptional(),
        allowed_networks: z
          .object({
            allowed_cidrs: z
              .array(
                z.object({
                  cidr: z
                    .cidrv4()
                    .regex(
                      /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                    ),
                }),
              )
              .exactOptional(),
            allowed_cidrs_v6: z
              .array(
                z.object({
                  cidr: z
                    .cidrv6()
                    .regex(
                      /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                    ),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        branches_only: z.boolean().exactOptional(),
      }),
    ),
  })
  .meta({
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
  })
  .meta({ ref: 'InviteExternalUserJitAccessBody' })

export type InviteExternalUserJitAccessBody = z.infer<typeof InviteExternalUserJitAccessBodySchema>

export const InviteExternalUserJitResponseOutputSchema = z
  .object({
    email: z
      .email()
      .regex(
        /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
      ),
    invite_id: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    user_roles: z.array(
      z.object({
        role: z.string(),
        expires_at: z.number().exactOptional(),
        allowed_networks: z
          .object({
            allowed_cidrs: z
              .array(
                z.object({
                  cidr: z
                    .cidrv4()
                    .regex(
                      /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                    ),
                }),
              )
              .exactOptional(),
            allowed_cidrs_v6: z
              .array(
                z.object({
                  cidr: z
                    .cidrv6()
                    .regex(
                      /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                    ),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        branches_only: z.boolean().exactOptional(),
      }),
    ),
  })
  .meta({ ref: 'InviteExternalUserJitResponse_Output' })

export type InviteExternalUserJitResponseOutput = z.infer<
  typeof InviteExternalUserJitResponseOutputSchema
>

export const AcceptInviteExternalUserJitAccessBodySchema = z
  .object({
    email: z
      .email()
      .regex(
        /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
      )
      .min(1),
    token: z.string().min(1),
  })
  .meta({ examples: [{ email: 'external-user@somedomain.xyz', token: '' }] })
  .meta({ ref: 'AcceptInviteExternalUserJitAccessBody' })

export type AcceptInviteExternalUserJitAccessBody = z.infer<
  typeof AcceptInviteExternalUserJitAccessBodySchema
>

export const FunctionResponseOutputSchema = z
  .object({
    id: z.string(),
    slug: z.string(),
    name: z.string(),
    status: z.enum(['ACTIVE', 'REMOVED', 'THROTTLED']),
    version: z.int().min(-9007199254740991).max(9007199254740991),
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(-9007199254740991n).max(9007199254740991n)),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(-9007199254740991n).max(9007199254740991n)),
    verify_jwt: z.boolean().exactOptional(),
    import_map: z.boolean().exactOptional(),
    entrypoint_path: z.string().exactOptional(),
    import_map_path: z.string().exactOptional(),
    ezbr_sha256: z.string().exactOptional(),
  })
  .meta({ ref: 'FunctionResponse_Output' })

export type FunctionResponseOutput = z.infer<typeof FunctionResponseOutputSchema>

export const V1CreateFunctionBodySchema = z
  .object({
    slug: z.string().regex(/^[A-Za-z][A-Za-z0-9_-]*$/),
    name: z.string(),
    body: z.string(),
    verify_jwt: z.boolean().exactOptional(),
  })
  .meta({
    examples: [
      {
        slug: 'hello-world',
        name: 'Hello World',
        body: "Deno.serve(() => new Response('Hello, world!'))",
        verify_jwt: true,
      },
    ],
  })
  .meta({ ref: 'V1CreateFunctionBody' })

export type V1CreateFunctionBody = z.infer<typeof V1CreateFunctionBodySchema>

export const BulkUpdateFunctionBodySchema = z
  .array(
    z.object({
      id: z.string(),
      slug: z.string().regex(/^[A-Za-z][A-Za-z0-9_-]*$/),
      name: z.string(),
      status: z.enum(['ACTIVE', 'REMOVED', 'THROTTLED']),
      version: z.int().min(-9007199254740991).max(9007199254740991),
      created_at: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(-9007199254740991n).max(9007199254740991n))
        .exactOptional(),
      verify_jwt: z.boolean().exactOptional(),
      import_map: z.boolean().exactOptional(),
      entrypoint_path: z.string().exactOptional(),
      import_map_path: z.string().exactOptional(),
      ezbr_sha256: z.string().exactOptional(),
    }),
  )
  .meta({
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
  })
  .meta({ ref: 'BulkUpdateFunctionBody' })

export type BulkUpdateFunctionBody = z.infer<typeof BulkUpdateFunctionBodySchema>

export const BulkUpdateFunctionResponseOutputSchema = z
  .object({
    functions: z.array(
      z.object({
        id: z.string(),
        slug: z.string(),
        name: z.string(),
        status: z.enum(['ACTIVE', 'REMOVED', 'THROTTLED']),
        version: z.int().min(-9007199254740991).max(9007199254740991),
        created_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-9007199254740991n).max(9007199254740991n)),
        updated_at: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-9007199254740991n).max(9007199254740991n)),
        verify_jwt: z.boolean().exactOptional(),
        import_map: z.boolean().exactOptional(),
        entrypoint_path: z.string().exactOptional(),
        import_map_path: z.string().exactOptional(),
        ezbr_sha256: z.string().exactOptional(),
      }),
    ),
  })
  .meta({ ref: 'BulkUpdateFunctionResponse_Output' })

export type BulkUpdateFunctionResponseOutput = z.infer<
  typeof BulkUpdateFunctionResponseOutputSchema
>

export const FunctionDeployBodySchema = z
  .object({
    file: z.array(z.file()),
    metadata: z.object({
      entrypoint_path: z.string(),
      import_map_path: z.string().exactOptional(),
      static_patterns: z.array(z.string()).exactOptional(),
      verify_jwt: z.boolean().exactOptional(),
      name: z.string().exactOptional(),
    }),
  })
  .meta({
    examples: [
      {
        file: ['./supabase/functions/hello-world/index.ts'],
        metadata: { entrypoint_path: 'index.ts', verify_jwt: true, name: 'Hello World' },
      },
    ],
  })
  .meta({ ref: 'FunctionDeployBody' })

export type FunctionDeployBody = z.infer<typeof FunctionDeployBodySchema>

export const DeployFunctionResponseOutputSchema = z
  .object({
    id: z.string(),
    slug: z.string(),
    name: z.string(),
    status: z.enum(['ACTIVE', 'REMOVED', 'THROTTLED']),
    version: z.int().min(-9007199254740991).max(9007199254740991),
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(-9007199254740991n).max(9007199254740991n))
      .exactOptional(),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(-9007199254740991n).max(9007199254740991n))
      .exactOptional(),
    verify_jwt: z.boolean().exactOptional(),
    import_map: z.boolean().exactOptional(),
    entrypoint_path: z.string().exactOptional(),
    import_map_path: z.string().exactOptional(),
    ezbr_sha256: z.string().exactOptional(),
  })
  .meta({ ref: 'DeployFunctionResponse_Output' })

export type DeployFunctionResponseOutput = z.infer<typeof DeployFunctionResponseOutputSchema>

export const FunctionSlugResponseOutputSchema = z
  .object({
    id: z.string(),
    slug: z.string(),
    name: z.string(),
    status: z.enum(['ACTIVE', 'REMOVED', 'THROTTLED']),
    version: z.int().min(-9007199254740991).max(9007199254740991),
    created_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(-9007199254740991n).max(9007199254740991n)),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(-9007199254740991n).max(9007199254740991n)),
    verify_jwt: z.boolean().exactOptional(),
    import_map: z.boolean().exactOptional(),
    entrypoint_path: z.string().exactOptional(),
    import_map_path: z.string().exactOptional(),
    ezbr_sha256: z.string().exactOptional(),
  })
  .meta({ ref: 'FunctionSlugResponse_Output' })

export type FunctionSlugResponseOutput = z.infer<typeof FunctionSlugResponseOutputSchema>

export const StreamableFileSchema = z.object({}).meta({ ref: 'StreamableFile' })

export type StreamableFile = z.infer<typeof StreamableFileSchema>

export const V1UpdateFunctionBodyJsonSchema = z
  .object({
    name: z.string().exactOptional(),
    body: z.string().exactOptional(),
    verify_jwt: z.boolean().exactOptional(),
  })
  .meta({
    examples: [
      {
        name: 'Hello World',
        body: "Deno.serve(() => new Response('Hello again!'))",
        verify_jwt: true,
      },
    ],
  })
  .meta({ ref: 'V1UpdateFunctionBodyJson' })

export type V1UpdateFunctionBodyJson = z.infer<typeof V1UpdateFunctionBodyJsonSchema>

export const V1UpdateFunctionBodyEszipSchema = z
  .file()
  .meta({
    description:
      "Raw Brotli-compressed ESZIP binary file.\n\n**Validation requirements** - The file must start with the four magic bytes `EZBR` (hex: `45 5A 42 52`).\n- The `ezbr_sha256` query parameter must contain the SHA-256 hash of the uploaded ESZIP payload.\n\n**Example**\n```javascript\nimport { readFile } from 'node:fs/promises';\nimport { brotliCompress } from 'node:zlib';\nimport { promisify } from 'node:util';\nimport { createHash } from 'node:crypto';\n\nconst compress = promisify(brotliCompress);\nconst marker = Buffer.from('EZBR', 'ascii');\n\nconst file = await readFile('./function.eszip');\nconst compressed = await compress(file);\n\nconst payload = Buffer.concat([marker, compressed]);\n\nconst ezbr_sha256 = createHash('sha256')\n  .update(payload)\n  .digest('hex');\n\nconsole.log(ezbr_sha256);\n```\n\n",
    examples: ['Binary Brotli-compressed ESZIP file'],
  })
  .meta({ ref: 'V1UpdateFunctionBodyEszip' })

export type V1UpdateFunctionBodyEszip = z.infer<typeof V1UpdateFunctionBodyEszipSchema>

export const V1StorageBucketResponseOutputSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    owner: z.string(),
    created_at: z.string(),
    updated_at: z.string(),
    public: z.boolean(),
  })
  .meta({ ref: 'V1StorageBucketResponse_Output' })

export type V1StorageBucketResponseOutput = z.infer<typeof V1StorageBucketResponseOutputSchema>

export const DiskResponseOutputSchema = z
  .object({
    attributes: z.union([
      z.object({
        iops: z.int().positive().max(9007199254740991),
        size_gb: z.int().positive().max(9007199254740991),
        throughput_mibps: z.int().positive().max(9007199254740991).exactOptional(),
        type: z.literal('gp3'),
      }),
      z.object({
        iops: z.int().positive().max(9007199254740991),
        size_gb: z.int().positive().max(9007199254740991),
        type: z.literal('io2'),
      }),
    ]),
    last_modified_at: z.string().exactOptional(),
  })
  .meta({ ref: 'DiskResponse_Output' })

export type DiskResponseOutput = z.infer<typeof DiskResponseOutputSchema>

export const DiskRequestBodySchema = z
  .object({
    attributes: z.xor([
      z.object({
        iops: z.int().positive().max(9007199254740991),
        size_gb: z.int().positive().max(9007199254740991),
        throughput_mibps: z.int().positive().max(9007199254740991).exactOptional(),
        type: z.literal('gp3'),
      }),
      z.object({
        iops: z.int().positive().max(9007199254740991),
        size_gb: z.int().positive().max(9007199254740991),
        type: z.literal('io2'),
      }),
    ]),
  })
  .meta({
    examples: [{ attributes: { type: 'gp3', size_gb: 100, iops: 3000, throughput_mibps: 125 } }],
  })
  .meta({ ref: 'DiskRequestBody' })

export type DiskRequestBody = z.infer<typeof DiskRequestBodySchema>

export const DiskUtilMetricsResponseOutputSchema = z
  .object({
    timestamp: z.string(),
    metrics: z.object({
      fs_size_bytes: z.number(),
      fs_avail_bytes: z.number(),
      fs_used_bytes: z.number(),
    }),
  })
  .meta({ ref: 'DiskUtilMetricsResponse_Output' })

export type DiskUtilMetricsResponseOutput = z.infer<typeof DiskUtilMetricsResponseOutputSchema>

export const DiskAutoscaleConfigOutputSchema = z
  .object({
    growth_percent: z
      .int()
      .gt(0)
      .max(9007199254740991)
      .nullable()
      .meta({ description: 'Growth percentage for disk autoscaling' }),
    min_increment_gb: z
      .int()
      .gt(0)
      .max(9007199254740991)
      .nullable()
      .meta({ description: 'Minimum increment size for disk autoscaling in GB' }),
    max_size_gb: z
      .int()
      .gt(0)
      .max(9007199254740991)
      .nullable()
      .meta({ description: 'Maximum limit the disk size will grow to in GB' }),
  })
  .meta({ ref: 'DiskAutoscaleConfig_Output' })

export type DiskAutoscaleConfigOutput = z.infer<typeof DiskAutoscaleConfigOutputSchema>

export const StorageConfigResponseOutputSchema = z
  .object({
    fileSizeLimit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(-9007199254740991n).max(9007199254740991n)),
    features: z.object({
      imageTransformation: z.object({ enabled: z.boolean() }),
      s3Protocol: z.object({ enabled: z.boolean() }),
      purgeCache: z.object({ enabled: z.boolean() }),
      icebergCatalog: z.object({
        enabled: z.boolean(),
        maxNamespaces: z.int().min(0).max(9007199254740991),
        maxTables: z.int().min(0).max(9007199254740991),
        maxCatalogs: z.int().min(0).max(9007199254740991),
      }),
      vectorBuckets: z.object({
        enabled: z.boolean(),
        maxBuckets: z.int().min(0).max(9007199254740991),
        maxIndexes: z.int().min(0).max(9007199254740991),
      }),
    }),
    capabilities: z.object({
      list_v2: z.boolean(),
      iceberg_catalog: z.boolean(),
      object_versioning: z.boolean(),
    }),
    external: z.object({ upstreamTarget: z.enum(['main', 'canary']) }),
    migrationVersion: z.string().nullable(),
  })
  .meta({ ref: 'StorageConfigResponse_Output' })

export type StorageConfigResponseOutput = z.infer<typeof StorageConfigResponseOutputSchema>

export const UpdateStorageConfigBodySchema = z
  .strictObject({
    fileSizeLimit: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(536870912000n))
      .exactOptional(),
    features: z
      .object({
        imageTransformation: z.object({ enabled: z.boolean() }).exactOptional(),
        s3Protocol: z.object({ enabled: z.boolean() }).exactOptional(),
        purgeCache: z.object({ enabled: z.boolean() }).exactOptional(),
        icebergCatalog: z
          .object({
            enabled: z.boolean(),
            maxNamespaces: z.int().min(0).max(9007199254740991),
            maxTables: z.int().min(0).max(9007199254740991),
            maxCatalogs: z.int().min(0).max(9007199254740991),
          })
          .exactOptional(),
        vectorBuckets: z
          .object({
            enabled: z.boolean(),
            maxBuckets: z.int().min(0).max(9007199254740991),
            maxIndexes: z.int().min(0).max(9007199254740991),
          })
          .exactOptional(),
      })
      .exactOptional(),
    external: z.object({ upstreamTarget: z.enum(['main', 'canary']) }).exactOptional(),
  })
  .meta({
    examples: [{ fileSizeLimit: 10485760, features: { imageTransformation: { enabled: true } } }],
  })
  .meta({ ref: 'UpdateStorageConfigBody' })

export type UpdateStorageConfigBody = z.infer<typeof UpdateStorageConfigBodySchema>

export const V1PgbouncerConfigResponseOutputSchema = z
  .object({
    default_pool_size: z.int().min(-9007199254740991).max(9007199254740991).exactOptional(),
    ignore_startup_parameters: z.string().exactOptional(),
    max_client_conn: z.int().min(-9007199254740991).max(9007199254740991).exactOptional(),
    pool_mode: z.enum(['transaction', 'session', 'statement']).exactOptional(),
    connection_string: z.string().exactOptional(),
    server_idle_timeout: z.int().min(-9007199254740991).max(9007199254740991).exactOptional(),
    server_lifetime: z.int().min(-9007199254740991).max(9007199254740991).exactOptional(),
    query_wait_timeout: z.int().min(-9007199254740991).max(9007199254740991).exactOptional(),
    reserve_pool_size: z.int().min(-9007199254740991).max(9007199254740991).exactOptional(),
  })
  .meta({ ref: 'V1PgbouncerConfigResponse_Output' })

export type V1PgbouncerConfigResponseOutput = z.infer<typeof V1PgbouncerConfigResponseOutputSchema>

export const SupavisorConfigResponseOutputSchema = z
  .object({
    identifier: z.string(),
    database_type: z.enum(['PRIMARY', 'READ_REPLICA']),
    is_using_scram_auth: z.boolean(),
    db_user: z.string(),
    db_host: z.string(),
    db_port: z.int().min(-9007199254740991).max(9007199254740991),
    db_name: z.string(),
    connection_string: z.string(),
    connectionString: z.string().meta({ description: 'Use connection_string instead' }),
    default_pool_size: z.int().min(-9007199254740991).max(9007199254740991).nullable(),
    max_client_conn: z.int().min(-9007199254740991).max(9007199254740991).nullable(),
    pool_mode: z.enum(['transaction', 'session']),
  })
  .meta({ ref: 'SupavisorConfigResponse_Output' })

export type SupavisorConfigResponseOutput = z.infer<typeof SupavisorConfigResponseOutputSchema>

export const UpdateSupavisorConfigBodySchema = z
  .object({
    default_pool_size: z.int().min(0).max(3000).nullable().exactOptional(),
    pool_mode: z
      .enum(['transaction', 'session'])
      .meta({ description: 'Dedicated pooler mode for the project' })
      .exactOptional(),
  })
  .meta({ examples: [{ default_pool_size: 25, pool_mode: 'transaction' }] })
  .meta({ ref: 'UpdateSupavisorConfigBody' })

export type UpdateSupavisorConfigBody = z.infer<typeof UpdateSupavisorConfigBodySchema>

export const UpdateSupavisorConfigResponseOutputSchema = z
  .object({
    default_pool_size: z.int().min(-9007199254740991).max(9007199254740991).nullable(),
    pool_mode: z.string(),
  })
  .meta({ ref: 'UpdateSupavisorConfigResponse_Output' })

export type UpdateSupavisorConfigResponseOutput = z.infer<
  typeof UpdateSupavisorConfigResponseOutputSchema
>

export const PostgresConfigResponseOutputSchema = z
  .object({
    effective_cache_size: z.string().exactOptional(),
    logical_decoding_work_mem: z.string().exactOptional(),
    'pg_stat_statements.max': z.int().min(100).max(45000).exactOptional(),
    'pg_net.batch_size': z.int().min(0).max(32767).exactOptional(),
    autovacuum_max_workers: z.int().min(1).max(262143).exactOptional(),
    autovacuum_work_mem: z.string().exactOptional(),
    'cron.log_statement': z.boolean().exactOptional(),
    log_autovacuum_min_duration: z
      .string()
      .regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
      .meta({ description: 'Default unit: ms' })
      .exactOptional(),
    log_checkpoints: z.boolean().exactOptional(),
    log_connections: z.boolean().exactOptional(),
    log_disconnections: z.boolean().exactOptional(),
    log_duration: z.boolean().exactOptional(),
    log_lock_waits: z.boolean().exactOptional(),
    log_recovery_conflict_waits: z.boolean().exactOptional(),
    log_replication_commands: z.boolean().exactOptional(),
    log_startup_progress_interval: z
      .string()
      .regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
      .meta({ description: 'Default unit: ms' })
      .exactOptional(),
    log_temp_files: z.string().exactOptional(),
    maintenance_work_mem: z.string().exactOptional(),
    track_activity_query_size: z.string().exactOptional(),
    max_connections: z.int().min(1).max(262143).exactOptional(),
    max_locks_per_transaction: z.int().min(10).max(2147483640).exactOptional(),
    max_logical_replication_workers: z.int().min(0).max(262143).exactOptional(),
    max_parallel_maintenance_workers: z.int().min(0).max(1024).exactOptional(),
    max_parallel_workers: z.int().min(0).max(1024).exactOptional(),
    max_parallel_workers_per_gather: z.int().min(0).max(1024).exactOptional(),
    max_replication_slots: z.int().min(-9007199254740991).max(9007199254740991).exactOptional(),
    max_slot_wal_keep_size: z.string().exactOptional(),
    max_standby_archive_delay: z.string().exactOptional(),
    max_standby_streaming_delay: z.string().exactOptional(),
    max_sync_workers_per_subscription: z.int().min(0).max(262143).exactOptional(),
    max_wal_size: z.string().exactOptional(),
    max_wal_senders: z.int().min(-9007199254740991).max(9007199254740991).exactOptional(),
    max_worker_processes: z.int().min(0).max(262143).exactOptional(),
    session_replication_role: z.enum(['origin', 'replica', 'local']).exactOptional(),
    shared_buffers: z.string().exactOptional(),
    statement_timeout: z
      .string()
      .regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
      .meta({ description: 'Default unit: ms' })
      .exactOptional(),
    track_commit_timestamp: z.boolean().exactOptional(),
    wal_keep_size: z.string().exactOptional(),
    wal_sender_timeout: z
      .string()
      .regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
      .meta({ description: 'Default unit: ms' })
      .exactOptional(),
    work_mem: z.string().exactOptional(),
    checkpoint_timeout: z
      .string()
      .regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
      .meta({ description: 'Default unit: s' })
      .exactOptional(),
    hot_standby_feedback: z.boolean().exactOptional(),
  })
  .meta({ ref: 'PostgresConfigResponse_Output' })

export type PostgresConfigResponseOutput = z.infer<typeof PostgresConfigResponseOutputSchema>

export const UpdatePostgresConfigBodySchema = z
  .strictObject({
    effective_cache_size: z.string().exactOptional(),
    logical_decoding_work_mem: z.string().exactOptional(),
    'pg_stat_statements.max': z.int().min(100).max(45000).exactOptional(),
    'pg_net.batch_size': z.int().min(0).max(32767).exactOptional(),
    autovacuum_max_workers: z.int().min(1).max(262143).exactOptional(),
    autovacuum_work_mem: z.string().exactOptional(),
    'cron.log_statement': z.boolean().exactOptional(),
    log_autovacuum_min_duration: z
      .string()
      .regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
      .meta({ description: 'Default unit: ms' })
      .exactOptional(),
    log_checkpoints: z.boolean().exactOptional(),
    log_connections: z.boolean().exactOptional(),
    log_disconnections: z.boolean().exactOptional(),
    log_duration: z.boolean().exactOptional(),
    log_lock_waits: z.boolean().exactOptional(),
    log_recovery_conflict_waits: z.boolean().exactOptional(),
    log_replication_commands: z.boolean().exactOptional(),
    log_startup_progress_interval: z
      .string()
      .regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
      .meta({ description: 'Default unit: ms' })
      .exactOptional(),
    log_temp_files: z.string().exactOptional(),
    maintenance_work_mem: z.string().exactOptional(),
    track_activity_query_size: z.string().exactOptional(),
    max_connections: z.int().min(1).max(262143).exactOptional(),
    max_locks_per_transaction: z.int().min(10).max(2147483640).exactOptional(),
    max_logical_replication_workers: z.int().min(0).max(262143).exactOptional(),
    max_parallel_maintenance_workers: z.int().min(0).max(1024).exactOptional(),
    max_parallel_workers: z.int().min(0).max(1024).exactOptional(),
    max_parallel_workers_per_gather: z.int().min(0).max(1024).exactOptional(),
    max_replication_slots: z.int().min(-9007199254740991).max(9007199254740991).exactOptional(),
    max_slot_wal_keep_size: z.string().exactOptional(),
    max_standby_archive_delay: z.string().exactOptional(),
    max_standby_streaming_delay: z.string().exactOptional(),
    max_sync_workers_per_subscription: z.int().min(0).max(262143).exactOptional(),
    max_wal_size: z.string().exactOptional(),
    max_wal_senders: z.int().min(-9007199254740991).max(9007199254740991).exactOptional(),
    max_worker_processes: z.int().min(0).max(262143).exactOptional(),
    session_replication_role: z.enum(['origin', 'replica', 'local']).exactOptional(),
    shared_buffers: z.string().exactOptional(),
    statement_timeout: z
      .string()
      .regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
      .meta({ description: 'Default unit: ms' })
      .exactOptional(),
    track_commit_timestamp: z.boolean().exactOptional(),
    wal_keep_size: z.string().exactOptional(),
    wal_sender_timeout: z
      .string()
      .regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
      .meta({ description: 'Default unit: ms' })
      .exactOptional(),
    work_mem: z.string().exactOptional(),
    checkpoint_timeout: z
      .string()
      .regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)
      .meta({ description: 'Default unit: s' })
      .exactOptional(),
    hot_standby_feedback: z.boolean().exactOptional(),
    restart_database: z.boolean().exactOptional(),
  })
  .meta({
    examples: [
      {
        max_connections: 120,
        shared_buffers: '256MB',
        work_mem: '4MB',
        statement_timeout: '60000ms',
      },
    ],
  })
  .meta({ ref: 'UpdatePostgresConfigBody' })

export type UpdatePostgresConfigBody = z.infer<typeof UpdatePostgresConfigBodySchema>

export const RealtimeConfigResponseOutputSchema = z
  .object({
    private_only: z
      .boolean()
      .nullable()
      .meta({ description: 'Whether to only allow private channels' }),
    connection_pool: z
      .int()
      .min(1)
      .max(100)
      .nullable()
      .meta({ description: 'Sets connection pool size for Realtime Authorization' }),
    postgres_changes_pool: z
      .int()
      .min(1)
      .max(100)
      .nullable()
      .meta({
        description: 'Sets connection pool size used to create Postgres Changes subscriptions',
      }),
    max_concurrent_users: z
      .int()
      .min(1)
      .max(300000)
      .nullable()
      .meta({ description: 'Sets maximum number of concurrent users rate limit' }),
    max_events_per_second: z
      .int()
      .min(1)
      .max(50000)
      .nullable()
      .meta({ description: 'Sets maximum number of events per second rate per channel limit' }),
    max_bytes_per_second: z
      .int()
      .min(1)
      .max(10000000)
      .nullable()
      .meta({ description: 'Sets maximum number of bytes per second rate per channel limit' }),
    max_channels_per_client: z
      .int()
      .min(1)
      .max(10000)
      .nullable()
      .meta({ description: 'Sets maximum number of channels per client rate limit' }),
    max_joins_per_second: z
      .int()
      .min(1)
      .max(5000)
      .nullable()
      .meta({ description: 'Sets maximum number of joins per second rate limit' }),
    max_presence_events_per_second: z
      .int()
      .min(1)
      .max(5000)
      .nullable()
      .meta({ description: 'Sets maximum number of presence events per second rate limit' }),
    max_payload_size_in_kb: z
      .int()
      .min(1)
      .max(10000)
      .nullable()
      .meta({ description: 'Sets maximum number of payload size in KB rate limit' }),
    suspend: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Disables the Realtime service for this project when true. Set to false to re-enable it.',
      }),
    presence_enabled: z.boolean().meta({ description: 'Whether to enable presence' }),
    admin_suspended_at: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .nullable()
      .meta({ description: 'If set, the Realtime service has been suspended by an admin.' }),
  })
  .meta({ ref: 'RealtimeConfigResponse_Output' })

export type RealtimeConfigResponseOutput = z.infer<typeof RealtimeConfigResponseOutputSchema>

export const UpdateRealtimeConfigBodySchema = z
  .strictObject({
    private_only: z
      .boolean()
      .meta({ description: 'Whether to only allow private channels' })
      .exactOptional(),
    connection_pool: z
      .int()
      .min(1)
      .max(100)
      .meta({ description: 'Sets connection pool size for Realtime Authorization' })
      .exactOptional(),
    postgres_changes_pool: z
      .int()
      .min(1)
      .max(100)
      .meta({
        description: 'Sets connection pool size used to create Postgres Changes subscriptions',
      })
      .exactOptional(),
    max_concurrent_users: z
      .int()
      .min(1)
      .max(300000)
      .meta({ description: 'Sets maximum number of concurrent users rate limit' })
      .exactOptional(),
    max_events_per_second: z
      .int()
      .min(1)
      .max(50000)
      .meta({ description: 'Sets maximum number of events per second rate per channel limit' })
      .exactOptional(),
    max_bytes_per_second: z
      .int()
      .min(1)
      .max(10000000)
      .meta({ description: 'Sets maximum number of bytes per second rate per channel limit' })
      .exactOptional(),
    max_channels_per_client: z
      .int()
      .min(1)
      .max(10000)
      .meta({ description: 'Sets maximum number of channels per client rate limit' })
      .exactOptional(),
    max_joins_per_second: z
      .int()
      .min(1)
      .max(5000)
      .meta({ description: 'Sets maximum number of joins per second rate limit' })
      .exactOptional(),
    max_presence_events_per_second: z
      .int()
      .min(1)
      .max(5000)
      .meta({ description: 'Sets maximum number of presence events per second rate limit' })
      .exactOptional(),
    max_payload_size_in_kb: z
      .int()
      .min(1)
      .max(10000)
      .meta({ description: 'Sets maximum number of payload size in KB rate limit' })
      .exactOptional(),
    suspend: z
      .boolean()
      .meta({
        description:
          'Disables the Realtime service for this project when true. Set to false to re-enable it.',
      })
      .exactOptional(),
    presence_enabled: z
      .boolean()
      .meta({ description: 'Whether to enable presence' })
      .exactOptional(),
  })
  .meta({
    examples: [{ private_only: false, max_concurrent_users: 1000, max_channels_per_client: 100 }],
  })
  .meta({ ref: 'UpdateRealtimeConfigBody' })

export type UpdateRealtimeConfigBody = z.infer<typeof UpdateRealtimeConfigBodySchema>

export const CreateProviderBodySchema = z
  .object({
    type: z.literal('saml').meta({ description: 'What type of provider will be created' }),
    metadata_xml: z.string().exactOptional(),
    metadata_url: z.string().exactOptional(),
    domains: z.array(z.string()).exactOptional(),
    attribute_mapping: z
      .object({
        keys: z.record(
          z.string(),
          z.object({
            name: z.string().exactOptional(),
            names: z.array(z.string()).exactOptional(),
            array: z.boolean().exactOptional(),
            default: z.union([z.object({}), z.number(), z.string(), z.boolean()]).exactOptional(),
          }),
        ),
      })
      .exactOptional(),
    name_id_format: z
      .enum([
        'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
        'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
        'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
        'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
      ])
      .exactOptional(),
    dedicated_scope: z
      .boolean()
      .meta({
        description:
          "When `true`, the provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in the project. The same signing key is still used. This cannot be changed once the provider is created.",
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'CreateProviderBody' })

export type CreateProviderBody = z.infer<typeof CreateProviderBodySchema>

export const CreateProviderResponseOutputSchema = z
  .object({
    id: z.string(),
    domains: z
      .array(
        z.object({
          domain: z.string().exactOptional(),
          created_at: z.string().exactOptional(),
          updated_at: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    created_at: z.string().exactOptional(),
    updated_at: z.string().exactOptional(),
    saml: z
      .object({
        entity_id: z.string(),
        metadata_url: z.string().exactOptional(),
        metadata_xml: z.string().exactOptional(),
        attribute_mapping: z
          .object({
            keys: z.record(
              z.string(),
              z.object({
                name: z.string().exactOptional(),
                names: z.array(z.string()).exactOptional(),
                array: z.boolean().exactOptional(),
                default: z
                  .union([z.object({}), z.number(), z.string(), z.boolean()])
                  .exactOptional(),
              }),
            ),
          })
          .exactOptional(),
        name_id_format: z
          .enum([
            'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
            'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
            'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
            'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
          ])
          .exactOptional(),
        dedicated_scope: z.boolean().nullable().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'CreateProviderResponse_Output' })

export type CreateProviderResponseOutput = z.infer<typeof CreateProviderResponseOutputSchema>

export const ListProvidersResponseOutputSchema = z
  .object({
    items: z.array(
      z.object({
        id: z.string(),
        domains: z
          .array(
            z.object({
              domain: z.string().exactOptional(),
              created_at: z.string().exactOptional(),
              updated_at: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        created_at: z.string().exactOptional(),
        updated_at: z.string().exactOptional(),
        saml: z
          .object({
            entity_id: z.string(),
            metadata_url: z.string().exactOptional(),
            metadata_xml: z.string().exactOptional(),
            attribute_mapping: z
              .object({
                keys: z.record(
                  z.string(),
                  z.object({
                    name: z.string().exactOptional(),
                    names: z.array(z.string()).exactOptional(),
                    array: z.boolean().exactOptional(),
                    default: z
                      .union([z.object({}), z.number(), z.string(), z.boolean()])
                      .exactOptional(),
                  }),
                ),
              })
              .exactOptional(),
            name_id_format: z
              .enum([
                'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
                'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
                'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
                'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
              ])
              .exactOptional(),
            dedicated_scope: z.boolean().nullable().exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  })
  .meta({ ref: 'ListProvidersResponse_Output' })

export type ListProvidersResponseOutput = z.infer<typeof ListProvidersResponseOutputSchema>

export const GetProviderResponseOutputSchema = z
  .object({
    id: z.string(),
    domains: z
      .array(
        z.object({
          domain: z.string().exactOptional(),
          created_at: z.string().exactOptional(),
          updated_at: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    created_at: z.string().exactOptional(),
    updated_at: z.string().exactOptional(),
    saml: z
      .object({
        entity_id: z.string(),
        metadata_url: z.string().exactOptional(),
        metadata_xml: z.string().exactOptional(),
        attribute_mapping: z
          .object({
            keys: z.record(
              z.string(),
              z.object({
                name: z.string().exactOptional(),
                names: z.array(z.string()).exactOptional(),
                array: z.boolean().exactOptional(),
                default: z
                  .union([z.object({}), z.number(), z.string(), z.boolean()])
                  .exactOptional(),
              }),
            ),
          })
          .exactOptional(),
        name_id_format: z
          .enum([
            'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
            'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
            'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
            'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
          ])
          .exactOptional(),
        dedicated_scope: z.boolean().nullable().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'GetProviderResponse_Output' })

export type GetProviderResponseOutput = z.infer<typeof GetProviderResponseOutputSchema>

export const UpdateProviderBodySchema = z
  .object({
    metadata_xml: z.string().exactOptional(),
    metadata_url: z.string().exactOptional(),
    domains: z.array(z.string()).exactOptional(),
    attribute_mapping: z
      .object({
        keys: z.record(
          z.string(),
          z.object({
            name: z.string().exactOptional(),
            names: z.array(z.string()).exactOptional(),
            array: z.boolean().exactOptional(),
            default: z.union([z.object({}), z.number(), z.string(), z.boolean()]).exactOptional(),
          }),
        ),
      })
      .exactOptional(),
    name_id_format: z
      .enum([
        'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
        'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
        'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
        'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
      ])
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        metadata_url: 'https://sso.acme.com/metadata.xml',
        domains: ['acme.com', 'contractors.acme.com'],
      },
    ],
  })
  .meta({ ref: 'UpdateProviderBody' })

export type UpdateProviderBody = z.infer<typeof UpdateProviderBodySchema>

export const UpdateProviderResponseOutputSchema = z
  .object({
    id: z.string(),
    domains: z
      .array(
        z.object({
          domain: z.string().exactOptional(),
          created_at: z.string().exactOptional(),
          updated_at: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    created_at: z.string().exactOptional(),
    updated_at: z.string().exactOptional(),
    saml: z
      .object({
        entity_id: z.string(),
        metadata_url: z.string().exactOptional(),
        metadata_xml: z.string().exactOptional(),
        attribute_mapping: z
          .object({
            keys: z.record(
              z.string(),
              z.object({
                name: z.string().exactOptional(),
                names: z.array(z.string()).exactOptional(),
                array: z.boolean().exactOptional(),
                default: z
                  .union([z.object({}), z.number(), z.string(), z.boolean()])
                  .exactOptional(),
              }),
            ),
          })
          .exactOptional(),
        name_id_format: z
          .enum([
            'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
            'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
            'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
            'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
          ])
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateProviderResponse_Output' })

export type UpdateProviderResponseOutput = z.infer<typeof UpdateProviderResponseOutputSchema>

export const DeleteProviderResponseOutputSchema = z
  .object({
    id: z.string(),
    domains: z
      .array(
        z.object({
          domain: z.string().exactOptional(),
          created_at: z.string().exactOptional(),
          updated_at: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    created_at: z.string().exactOptional(),
    updated_at: z.string().exactOptional(),
    saml: z
      .object({
        entity_id: z.string(),
        metadata_url: z.string().exactOptional(),
        metadata_xml: z.string().exactOptional(),
        attribute_mapping: z
          .object({
            keys: z.record(
              z.string(),
              z.object({
                name: z.string().exactOptional(),
                names: z.array(z.string()).exactOptional(),
                array: z.boolean().exactOptional(),
                default: z
                  .union([z.object({}), z.number(), z.string(), z.boolean()])
                  .exactOptional(),
              }),
            ),
          })
          .exactOptional(),
        name_id_format: z
          .enum([
            'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
            'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
            'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
            'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
          ])
          .exactOptional(),
        dedicated_scope: z.boolean().nullable().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'DeleteProviderResponse_Output' })

export type DeleteProviderResponseOutput = z.infer<typeof DeleteProviderResponseOutputSchema>

export const V1BackupsResponseOutputSchema = z
  .object({
    region: z.string(),
    walg_enabled: z.boolean(),
    pitr_enabled: z.boolean(),
    backups: z.array(
      z.object({
        id: z.int().min(-9007199254740991).max(9007199254740991),
        is_physical_backup: z.boolean(),
        status: z.enum(['COMPLETED', 'FAILED', 'PENDING', 'REMOVED', 'ARCHIVED', 'CANCELLED']),
        inserted_at: z.string(),
      }),
    ),
    physical_backup_data: z.object({
      earliest_physical_backup_date_unix: z
        .int()
        .min(-9007199254740991)
        .max(9007199254740991)
        .exactOptional(),
      latest_physical_backup_date_unix: z
        .int()
        .min(-9007199254740991)
        .max(9007199254740991)
        .exactOptional(),
    }),
  })
  .meta({ ref: 'V1BackupsResponse_Output' })

export type V1BackupsResponseOutput = z.infer<typeof V1BackupsResponseOutputSchema>

export const V1RestorePitrBodySchema = z
  .object({
    recovery_time_target_unix: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(0n).max(9007199254740991n)),
  })
  .meta({ examples: [{ recovery_time_target_unix: 1740787200 }] })
  .meta({ ref: 'V1RestorePitrBody' })

export type V1RestorePitrBody = z.infer<typeof V1RestorePitrBodySchema>

export const V1RestorePointPostBodySchema = z
  .object({ name: z.string().max(20) })
  .meta({ examples: [{ name: 'before-upgrade' }] })
  .meta({ ref: 'V1RestorePointPostBody' })

export type V1RestorePointPostBody = z.infer<typeof V1RestorePointPostBodySchema>

export const V1RestorePointResponseSchema = z
  .object({
    name: z.string(),
    status: z.enum(['AVAILABLE', 'PENDING', 'REMOVED', 'FAILED']),
    completed_on: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .nullable(),
  })
  .meta({ ref: 'V1RestorePointResponse' })

export type V1RestorePointResponse = z.infer<typeof V1RestorePointResponseSchema>

export const V1RestoreBackupBodySchema = z
  .object({ id: z.int().min(-9007199254740991).max(9007199254740991) })
  .meta({ examples: [{ id: 12345 }] })
  .meta({ ref: 'V1RestoreBackupBody' })

export type V1RestoreBackupBody = z.infer<typeof V1RestoreBackupBodySchema>

export const V1BackupScheduleResponseOutputSchema = z
  .object({
    schedule_for: z
      .string()
      .regex(/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?$/)
      .meta({
        description: 'Time of day to schedule daily backups, in UTC. Format: HH:MM:SS.',
        examples: ['04:00:00'],
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      )
      .meta({
        description: 'Timestamp of when the backup schedule was last updated.',
        examples: ['2026-05-04T14:40:44+00:00'],
      }),
  })
  .meta({ ref: 'V1BackupScheduleResponse_Output' })

export type V1BackupScheduleResponseOutput = z.infer<typeof V1BackupScheduleResponseOutputSchema>

export const V1UpdateBackupScheduleBodySchema = z
  .object({
    schedule_for: z
      .string()
      .regex(/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?$/)
      .meta({
        description: 'Time of day to schedule daily backups, in UTC. Format: HH:MM:SS.',
        examples: ['04:00:00'],
      }),
  })
  .meta({ examples: [{ schedule_for: '04:00:00' }] })
  .meta({ ref: 'V1UpdateBackupScheduleBody' })

export type V1UpdateBackupScheduleBody = z.infer<typeof V1UpdateBackupScheduleBodySchema>

export const V1UndoBodySchema = z
  .object({ name: z.string().max(20) })
  .meta({ examples: [{ name: 'before-upgrade' }] })
  .meta({ ref: 'V1UndoBody' })

export type V1UndoBody = z.infer<typeof V1UndoBodySchema>

export const V1ListEntitlementsResponseOutputSchema = z
  .object({
    entitlements: z.array(
      z.object({
        feature: z.object({
          key: z.enum([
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
          ]),
          type: z.enum(['boolean', 'numeric', 'set']),
        }),
        hasAccess: z.boolean(),
        type: z.enum(['boolean', 'numeric', 'set']),
        config: z.union([
          z.object({ enabled: z.boolean() }),
          z.object({
            enabled: z.boolean(),
            value: z.number(),
            unlimited: z.boolean(),
            unit: z.string(),
          }),
          z.object({ enabled: z.boolean(), set: z.array(z.string()) }),
        ]),
      }),
    ),
  })
  .meta({ ref: 'V1ListEntitlementsResponse_Output' })

export type V1ListEntitlementsResponseOutput = z.infer<
  typeof V1ListEntitlementsResponseOutputSchema
>

export const V1OrganizationMemberResponseOutputSchema = z
  .object({
    user_id: z.string(),
    user_name: z.string(),
    email: z.string().exactOptional(),
    role_name: z.string().exactOptional(),
    mfa_enabled: z.boolean(),
    avatar_url: z.string().nullable(),
  })
  .meta({ ref: 'V1OrganizationMemberResponse_Output' })

export type V1OrganizationMemberResponseOutput = z.infer<
  typeof V1OrganizationMemberResponseOutputSchema
>

export const V1OrganizationSlugResponseOutputSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    plan: z.enum(['free', 'pro', 'team', 'enterprise', 'platform']).exactOptional(),
    opt_in_tags: z.array(
      z.enum(['AI_SQL_GENERATOR_OPT_IN', 'AI_DATA_GENERATOR_OPT_IN', 'AI_LOG_GENERATOR_OPT_IN']),
    ),
    allowed_release_channels: z.array(
      z.enum(['internal', 'alpha', 'beta', 'ga', 'withdrawn', 'preview']),
    ),
  })
  .meta({ ref: 'V1OrganizationSlugResponse_Output' })

export type V1OrganizationSlugResponseOutput = z.infer<
  typeof V1OrganizationSlugResponseOutputSchema
>

export const OrganizationProjectClaimResponseOutputSchema = z
  .object({
    project: z.object({ ref: z.string(), name: z.string() }),
    preview: z.object({
      valid: z.boolean(),
      warnings: z.array(z.object({ key: z.string(), message: z.string() })),
      errors: z.array(z.object({ key: z.string(), message: z.string() })),
      info: z.array(z.object({ key: z.string(), message: z.string() })),
      members_exceeding_free_project_limit: z.array(
        z.object({ name: z.string(), limit: z.number() }),
      ),
      source_subscription_plan: z.enum(['free', 'pro', 'team', 'enterprise', 'platform']),
      target_subscription_plan: z
        .enum(['free', 'pro', 'team', 'enterprise', 'platform'])
        .nullable(),
    }),
    expires_at: z.string(),
    created_at: z.string(),
    created_by: z
      .uuid()
      .regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
  })
  .meta({ ref: 'OrganizationProjectClaimResponse_Output' })

export type OrganizationProjectClaimResponseOutput = z.infer<
  typeof OrganizationProjectClaimResponseOutputSchema
>

export const OrganizationProjectsResponseOutputSchema = z
  .object({
    projects: z.array(
      z.object({
        ref: z.string(),
        name: z.string(),
        cloud_provider: z.string(),
        region: z.string(),
        is_branch: z.boolean(),
        status: z.enum([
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
        ]),
        inserted_at: z.string(),
        databases: z.array(
          z.object({
            infra_compute_size: z
              .enum([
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
              ])
              .exactOptional(),
            region: z.string(),
            status: z.enum([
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
            ]),
            cloud_provider: z.string(),
            identifier: z.string(),
            type: z.enum(['PRIMARY', 'READ_REPLICA']),
            disk_volume_size_gb: z.number().exactOptional(),
            disk_type: z.enum(['gp3', 'io2']).exactOptional(),
            disk_throughput_mbps: z.number().exactOptional(),
            disk_last_modified_at: z.string().exactOptional(),
          }),
        ),
      }),
    ),
    pagination: z.object({
      count: z
        .number()
        .meta({
          description: 'Total number of projects. Use this to calculate the total number of pages.',
        }),
      limit: z.number().meta({ description: 'Maximum number of projects per page' }),
      offset: z.number().meta({ description: 'Number of projects skipped in this response' }),
    }),
  })
  .meta({ ref: 'OrganizationProjectsResponse_Output' })

export type OrganizationProjectsResponseOutput = z.infer<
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
