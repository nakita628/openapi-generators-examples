import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BranchDetailResponseOutputSchema = v.object({
  ref: v.string(),
  postgres_version: v.string(),
  postgres_engine: v.string(),
  release_channel: v.string(),
  status: v.picklist([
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
  db_host: v.string(),
  db_port: v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
  db_user: v.optional(v.string()),
  db_pass: v.optional(v.string()),
  jwt_secret: v.optional(v.string()),
})

export type BranchDetailResponseOutput = v.InferOutput<typeof BranchDetailResponseOutputSchema>

export const UpdateBranchBodySchema = v.pipe(
  v.partial(
    v.object({
      branch_name: v.string(),
      git_branch: v.string(),
      reset_on_push: v.pipe(
        v.boolean(),
        v.description(
          'This field is deprecated and will be ignored. Use v1-reset-a-branch endpoint directly instead.',
        ),
        v.metadata({ deprecated: true }),
      ),
      persistent: v.boolean(),
      status: v.picklist([
        'CREATING_PROJECT',
        'RUNNING_MIGRATIONS',
        'MIGRATIONS_PASSED',
        'MIGRATIONS_FAILED',
        'FUNCTIONS_DEPLOYED',
        'FUNCTIONS_FAILED',
      ]),
      request_review: v.boolean(),
      notify_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('HTTP endpoint to receive branch status updates.'),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        branch_name: 'preview-login-page',
        git_branch: 'feature/login-page',
        persistent: true,
        request_review: true,
        notify_url: 'https://example.com/webhooks/branches',
      },
    ],
  }),
)

export type UpdateBranchBody = v.InferOutput<typeof UpdateBranchBodySchema>

export const BranchResponseOutputSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  project_ref: v.string(),
  parent_project_ref: v.string(),
  is_default: v.boolean(),
  git_branch: v.optional(v.string()),
  pr_number: v.optional(
    v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(-9007199254740991),
      v.maxValue(9007199254740991),
    ),
  ),
  latest_check_run_id: v.optional(
    v.pipe(
      v.number(),
      v.description('This field is deprecated and will not be populated.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  persistent: v.boolean(),
  status: v.pipe(
    v.picklist([
      'CREATING_PROJECT',
      'RUNNING_MIGRATIONS',
      'MIGRATIONS_PASSED',
      'MIGRATIONS_FAILED',
      'FUNCTIONS_DEPLOYED',
      'FUNCTIONS_FAILED',
    ]),
    v.description('This field is deprecated. List action runs to get branch status instead.'),
    v.metadata({ deprecated: true }),
  ),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  review_requested_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  with_data: v.boolean(),
  notify_url: v.optional(v.pipe(v.string(), v.url())),
  deletion_scheduled_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  preview_project_status: v.optional(
    v.picklist([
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
  ),
})

export type BranchResponseOutput = v.InferOutput<typeof BranchResponseOutputSchema>

export const PlanGateErrorBodySchema = v.object({
  message: v.pipe(v.string(), v.description('Human-readable explanation of the plan gate')),
  error: v.optional(
    v.pipe(
      v.object({
        code: v.pipe(
          v.literal('entitlement_required'),
          v.description('Machine-readable marker for plan-gated denials'),
        ),
        feature: v.pipe(v.string(), v.description('Entitlement feature key that failed the check')),
        upgrade_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Dashboard URL where the feature can be unlocked: the organization billing page, or the project add-ons page when a per-project add-on is missing. Present when the organization or project is resolvable',
            ),
          ),
        ),
      }),
      v.description(
        'Present on entitlement denials. Other errors with this status code (validation, billing state) carry only message.',
      ),
    ),
  ),
})

export type PlanGateErrorBody = v.InferOutput<typeof PlanGateErrorBodySchema>

export const BranchDeleteResponseOutputSchema = v.object({ message: v.literal('ok') })

export type BranchDeleteResponseOutput = v.InferOutput<typeof BranchDeleteResponseOutputSchema>

export const BranchActionBodySchema = v.pipe(
  v.partial(v.object({ migration_version: v.string() })),
  v.metadata({ examples: [{ migration_version: '20250312000000' }] }),
)

export type BranchActionBody = v.InferOutput<typeof BranchActionBodySchema>

export const BranchUpdateResponseOutputSchema = v.object({
  workflow_run_id: v.string(),
  message: v.literal('ok'),
})

export type BranchUpdateResponseOutput = v.InferOutput<typeof BranchUpdateResponseOutputSchema>

export const BranchRestoreResponseOutputSchema = v.object({
  message: v.literal('Branch restoration initiated'),
})

export type BranchRestoreResponseOutput = v.InferOutput<typeof BranchRestoreResponseOutputSchema>

export const V1ProjectWithDatabaseResponseOutputSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('Deprecated: Use `ref` instead.'),
    v.metadata({ deprecated: true }),
  ),
  ref: v.pipe(
    v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
    v.description('Project ref'),
    v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
  ),
  organization_id: v.pipe(
    v.string(),
    v.description('Deprecated: Use `organization_slug` instead.'),
    v.metadata({ deprecated: true }),
  ),
  organization_slug: v.pipe(
    v.pipe(v.string(), v.regex(/^[\w-]+$/)),
    v.description('Organization slug'),
    v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
  ),
  name: v.pipe(v.string(), v.description('Name of your project')),
  region: v.pipe(v.string(), v.description('Region of your project')),
  created_at: v.pipe(v.string(), v.description('Creation timestamp')),
  status: v.picklist([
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
  database: v.object({
    host: v.pipe(v.string(), v.description('Database host')),
    version: v.pipe(v.string(), v.description('Database version')),
    postgres_engine: v.pipe(v.string(), v.description('Database engine')),
    release_channel: v.pipe(v.string(), v.description('Release channel')),
  }),
})

export type V1ProjectWithDatabaseResponseOutput = v.InferOutput<
  typeof V1ProjectWithDatabaseResponseOutputSchema
>

export const V1CreateProjectBodySchema = v.pipe(
  v.strictObject({
    db_pass: v.pipe(v.string(), v.description('Database password')),
    name: v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('Name of your project')),
    organization_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Deprecated: Use `organization_slug` instead.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    organization_slug: v.pipe(
      v.pipe(v.string(), v.regex(/^[\w-]+$/)),
      v.description('Organization slug'),
      v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
    ),
    plan: v.optional(
      v.pipe(
        v.picklist(['free', 'pro']),
        v.description(
          'Subscription Plan is now set on organization level and is ignored in this request',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    region: v.optional(
      v.pipe(
        v.picklist([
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
        ]),
        v.description('Region you want your server to reside in. Use region_selection instead.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    region_selection: v.optional(
      v.pipe(
        v.union([
          v.object({
            type: v.literal('specific'),
            code: v.pipe(
              v.picklist([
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
              ]),
              v.description(
                'Specific region code. The codes supported are not a stable API, and should be retrieved from the /available-regions endpoint.',
              ),
            ),
          }),
          v.object({
            type: v.literal('smartGroup'),
            code: v.pipe(
              v.picklist(['americas', 'emea', 'apac']),
              v.description(
                "The Smart Region Group's code. The codes supported are not a stable API, and should be retrieved from the /available-regions endpoint.",
              ),
            ),
          }),
        ]),
        v.description('Region selection. Only one of region or region_selection can be specified.'),
      ),
    ),
    kps_enabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('This field is deprecated and is ignored in this request'),
        v.metadata({ deprecated: true }),
      ),
    ),
    desired_instance_size: v.optional(
      v.pipe(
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
        v.description(
          'Desired instance size. Omit this field to always default to the smallest possible size.',
        ),
      ),
    ),
    template_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Template URL used to create the project from the CLI.'),
      ),
    ),
    release_channel: v.optional(v.pipe(v.null(), v.metadata({ deprecated: true }))),
    postgres_engine: v.optional(v.pipe(v.null(), v.metadata({ deprecated: true }))),
    high_availability: v.optional(
      v.pipe(
        v.boolean(),
        v.description('[Experimental] Whether to enable high availability for the project.'),
      ),
    ),
    db_sql: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description(
          'Initial SQL to run on the database. Limited to 1024 characters (1 KiB). For complex database changes, please use migrations https://supabase.com/docs/guides/deployment/database-migrations',
        ),
      ),
    ),
    auth_site_url: v.optional(
      v.pipe(v.pipe(v.string(), v.url()), v.description('URL of the authentication site.')),
    ),
    data_api_exposed_schemas: v.optional(
      v.pipe(v.array(v.string()), v.description('Schemas exposed by the data API.')),
    ),
    data_api_use_api_schema: v.optional(
      v.pipe(v.boolean(), v.description('Whether to use the API schema for the data API.')),
    ),
    data_api_revoke_default_privileges: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Force revoke default privileges for the data API. This flag will be ignored if the organization enforces `true` by default, and cannot be overridden.',
        ),
      ),
    ),
    github_installation_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
        v.description(
          'GitHub installation ID for linkage. Must first grant access to the repository on the Dashboard.',
        ),
      ),
    ),
    github_repository_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
        v.description(
          'GitHub repository ID for linkage. Must first grant access to the repository on the Dashboard.',
        ),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        db_pass: 'correct-horse-battery-staple',
        name: 'acme-prod',
        organization_slug: 'tsrqponmlkjihgfedcba',
        region: 'us-east-1',
      },
    ],
  }),
)

export type V1CreateProjectBody = v.InferOutput<typeof V1CreateProjectBodySchema>

export const V1ProjectResponseOutputSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('Deprecated: Use `ref` instead.'),
    v.metadata({ deprecated: true }),
  ),
  ref: v.pipe(
    v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
    v.description('Project ref'),
    v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
  ),
  organization_id: v.pipe(
    v.string(),
    v.description('Deprecated: Use `organization_slug` instead.'),
    v.metadata({ deprecated: true }),
  ),
  organization_slug: v.pipe(
    v.pipe(v.string(), v.regex(/^[\w-]+$/)),
    v.description('Organization slug'),
    v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
  ),
  name: v.pipe(v.string(), v.description('Name of your project')),
  region: v.pipe(v.string(), v.description('Region of your project')),
  created_at: v.pipe(v.string(), v.description('Creation timestamp')),
  status: v.picklist([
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

export type V1ProjectResponseOutput = v.InferOutput<typeof V1ProjectResponseOutputSchema>

export const RegionsInfoV1OutputSchema = v.object({
  recommendations: v.object({
    smartGroup: v.object({
      name: v.string(),
      code: v.picklist(['americas', 'emea', 'apac']),
      type: v.literal('smartGroup'),
    }),
    specific: v.array(
      v.object({
        name: v.string(),
        code: v.picklist([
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
        type: v.literal('specific'),
        provider: v.picklist(['AWS', 'AWS_K8S', 'AWS_NIMBUS']),
        status: v.optional(v.picklist(['capacity', 'other'])),
      }),
    ),
  }),
  all: v.object({
    smartGroup: v.array(
      v.object({
        name: v.string(),
        code: v.picklist(['americas', 'emea', 'apac']),
        type: v.literal('smartGroup'),
      }),
    ),
    specific: v.array(
      v.object({
        name: v.string(),
        code: v.picklist([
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
        type: v.literal('specific'),
        provider: v.picklist(['AWS', 'AWS_K8S', 'AWS_NIMBUS']),
        status: v.optional(v.picklist(['capacity', 'other'])),
      }),
    ),
  }),
})

export type RegionsInfoV1Output = v.InferOutput<typeof RegionsInfoV1OutputSchema>

export const OrganizationResponseV1OutputSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('Deprecated: Use `slug` instead.'),
    v.metadata({ deprecated: true }),
  ),
  slug: v.pipe(
    v.pipe(v.string(), v.regex(/^[\w-]+$/)),
    v.description('Organization slug'),
    v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
  ),
  name: v.string(),
})

export type OrganizationResponseV1Output = v.InferOutput<typeof OrganizationResponseV1OutputSchema>

export const CreateOrganizationV1Schema = v.pipe(
  v.strictObject({ name: v.pipe(v.string(), v.maxCodePoints(256)) }),
  v.metadata({ examples: [{ name: 'Acme' }] }),
)

export type CreateOrganizationV1 = v.InferOutput<typeof CreateOrganizationV1Schema>

export const OAuthTokenBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      grant_type: v.picklist([
        'authorization_code',
        'refresh_token',
        'urn:ietf:params:oauth:grant-type:jwt-bearer',
      ]),
      client_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      client_secret: v.string(),
      code: v.string(),
      code_verifier: v.string(),
      redirect_uri: v.string(),
      refresh_token: v.string(),
      assertion: v.pipe(
        v.string(),
        v.description(
          'IDJAG assertion JWT for grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer. Beta - available on Team and Enterprise plans only.',
        ),
      ),
      resource: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Resource indicator for MCP (Model Context Protocol) clients'),
      ),
      scope: v.string(),
    }),
  ),
  v.metadata({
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
  }),
)

export type OAuthTokenBody = v.InferOutput<typeof OAuthTokenBodySchema>

export const OAuthTokenResponseOutputSchema = v.object({
  access_token: v.string(),
  refresh_token: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The `urn:ietf:params:oauth:grant-type:jwt-bearer` grant type issues access tokens only, no refresh token is returned and the token cannot be revoked via `/v1/oauth/revoke`.',
      ),
    ),
  ),
  expires_in: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-9007199254740991),
    v.maxValue(9007199254740991),
  ),
  token_type: v.literal('Bearer'),
  scope: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Space-delimited scopes granted to the token. Omitted when no scopes were granted.',
      ),
      v.metadata({ examples: ['projects:read projects:write'] }),
    ),
  ),
  project_refs: v.pipe(
    v.nullable(v.array(v.string())),
    v.description('Project refs the token is limited to. `null` means all projects.'),
  ),
})

export type OAuthTokenResponseOutput = v.InferOutput<typeof OAuthTokenResponseOutputSchema>

export const OAuthRevokeTokenBodySchema = v.pipe(
  v.strictObject({
    client_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    client_secret: v.string(),
    refresh_token: v.string(),
  }),
  v.metadata({
    examples: [
      {
        client_id: '66666666-6666-4666-8666-666666666666',
        client_secret: 'sb_secret_live_example_9f4d3a206b2e4a7e8c91',
        refresh_token: 'oauth_refresh_9f4d3a206b2e4a7e8c91',
      },
    ],
  }),
)

export type OAuthRevokeTokenBody = v.InferOutput<typeof OAuthRevokeTokenBodySchema>

export const SnippetListOutputSchema = v.object({
  data: v.array(
    v.object({
      id: v.string(),
      inserted_at: v.string(),
      updated_at: v.string(),
      type: v.literal('sql'),
      visibility: v.picklist(['user', 'project', 'org', 'public']),
      name: v.string(),
      description: v.nullable(v.string()),
      project: v.object({ id: v.number(), name: v.string() }),
      owner: v.object({ id: v.number(), username: v.string() }),
      updated_by: v.object({ id: v.number(), username: v.string() }),
      favorite: v.boolean(),
    }),
  ),
  cursor: v.optional(v.string()),
})

export type SnippetListOutput = v.InferOutput<typeof SnippetListOutputSchema>

export const SnippetResponseOutputSchema = v.object({
  id: v.string(),
  inserted_at: v.string(),
  updated_at: v.string(),
  type: v.literal('sql'),
  visibility: v.picklist(['user', 'project', 'org', 'public']),
  name: v.string(),
  description: v.nullable(v.string()),
  project: v.object({ id: v.number(), name: v.string() }),
  owner: v.object({ id: v.number(), username: v.string() }),
  updated_by: v.object({ id: v.number(), username: v.string() }),
  favorite: v.boolean(),
  content: v.object({
    favorite: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Deprecated: Rely on root-level favorite property instead.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    schema_version: v.optional(v.string()),
    sql: v.string(),
  }),
})

export type SnippetResponseOutput = v.InferOutput<typeof SnippetResponseOutputSchema>

export const V1ProfileResponseOutputSchema = v.object({
  gotrue_id: v.string(),
  primary_email: v.string(),
  username: v.string(),
})

export type V1ProfileResponseOutput = v.InferOutput<typeof V1ProfileResponseOutputSchema>

export const ListActionRunResponseOutputSchema = v.array(
  v.object({
    id: v.string(),
    branch_id: v.string(),
    run_steps: v.array(
      v.object({
        name: v.picklist(['clone', 'pull', 'health', 'configure', 'migrate', 'seed', 'deploy']),
        status: v.picklist([
          'CREATED',
          'DEAD',
          'EXITED',
          'PAUSED',
          'REMOVING',
          'RESTARTING',
          'RUNNING',
        ]),
        created_at: v.string(),
        updated_at: v.string(),
      }),
    ),
    git_config: v.optional(v.nullable(v.any())),
    workdir: v.nullable(v.string()),
    check_run_id: v.nullable(v.number()),
    created_at: v.string(),
    updated_at: v.string(),
  }),
)

export type ListActionRunResponseOutput = v.InferOutput<typeof ListActionRunResponseOutputSchema>

export const ActionRunResponseOutputSchema = v.object({
  id: v.string(),
  branch_id: v.string(),
  run_steps: v.array(
    v.object({
      name: v.picklist(['clone', 'pull', 'health', 'configure', 'migrate', 'seed', 'deploy']),
      status: v.picklist([
        'CREATED',
        'DEAD',
        'EXITED',
        'PAUSED',
        'REMOVING',
        'RESTARTING',
        'RUNNING',
      ]),
      created_at: v.string(),
      updated_at: v.string(),
    }),
  ),
  git_config: v.optional(v.nullable(v.any())),
  workdir: v.nullable(v.string()),
  check_run_id: v.nullable(v.number()),
  created_at: v.string(),
  updated_at: v.string(),
})

export type ActionRunResponseOutput = v.InferOutput<typeof ActionRunResponseOutputSchema>

export const UpdateRunStatusBodySchema = v.pipe(
  v.partial(
    v.object({
      clone: v.picklist([
        'CREATED',
        'DEAD',
        'EXITED',
        'PAUSED',
        'REMOVING',
        'RESTARTING',
        'RUNNING',
      ]),
      pull: v.picklist([
        'CREATED',
        'DEAD',
        'EXITED',
        'PAUSED',
        'REMOVING',
        'RESTARTING',
        'RUNNING',
      ]),
      health: v.picklist([
        'CREATED',
        'DEAD',
        'EXITED',
        'PAUSED',
        'REMOVING',
        'RESTARTING',
        'RUNNING',
      ]),
      configure: v.picklist([
        'CREATED',
        'DEAD',
        'EXITED',
        'PAUSED',
        'REMOVING',
        'RESTARTING',
        'RUNNING',
      ]),
      migrate: v.picklist([
        'CREATED',
        'DEAD',
        'EXITED',
        'PAUSED',
        'REMOVING',
        'RESTARTING',
        'RUNNING',
      ]),
      seed: v.picklist([
        'CREATED',
        'DEAD',
        'EXITED',
        'PAUSED',
        'REMOVING',
        'RESTARTING',
        'RUNNING',
      ]),
      deploy: v.picklist([
        'CREATED',
        'DEAD',
        'EXITED',
        'PAUSED',
        'REMOVING',
        'RESTARTING',
        'RUNNING',
      ]),
      api_errors: v.pipe(
        v.pipe(
          v.array(
            v.object({
              step: v.picklist([
                'clone',
                'pull',
                'health',
                'configure',
                'migrate',
                'seed',
                'deploy',
              ]),
              method: v.pipe(v.string(), v.maxCodePoints(16)),
              path: v.pipe(v.string(), v.maxCodePoints(512)),
              status_code: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(599)),
                v.description('HTTP status code of the response, or 0 if the request timed out'),
              ),
            }),
          ),
          v.maxLength(200),
        ),
        v.description(
          'Management API errors of the run so far. For each step whose status is in the request, these replace its stored errors, or clear them if none are listed. Errors of a step without a status in the request are ignored.',
        ),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type UpdateRunStatusBody = v.InferOutput<typeof UpdateRunStatusBodySchema>

export const UpdateRunStatusResponseOutputSchema = v.object({ message: v.literal('ok') })

export type UpdateRunStatusResponseOutput = v.InferOutput<
  typeof UpdateRunStatusResponseOutputSchema
>

export const ApiKeyResponseOutputSchema = v.object({
  api_key: v.optional(v.nullable(v.string())),
  id: v.optional(v.nullable(v.string())),
  type: v.optional(v.nullable(v.picklist(['legacy', 'publishable', 'secret']))),
  prefix: v.optional(v.nullable(v.string())),
  name: v.string(),
  description: v.optional(v.nullable(v.string())),
  hash: v.optional(v.nullable(v.string())),
  secret_jwt_template: v.optional(v.nullable(v.record(v.string(), v.any()))),
  inserted_at: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  updated_at: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
})

export type ApiKeyResponseOutput = v.InferOutput<typeof ApiKeyResponseOutputSchema>

export const LegacyApiKeysResponseOutputSchema = v.object({ enabled: v.boolean() })

export type LegacyApiKeysResponseOutput = v.InferOutput<typeof LegacyApiKeysResponseOutputSchema>

export const CreateApiKeyBodySchema = v.pipe(
  v.object({
    type: v.picklist(['publishable', 'secret']),
    name: v.pipe(
      v.string(),
      v.regex(/^[a-z_][a-z0-9_]+$/),
      v.minCodePoints(4),
      v.maxCodePoints(64),
    ),
    description: v.optional(v.nullable(v.string())),
    secret_jwt_template: v.optional(v.nullable(v.record(v.string(), v.any()))),
  }),
  v.metadata({
    examples: [{ type: 'secret', name: 'ci_secret_key', description: 'CI deploy key' }],
  }),
)

export type CreateApiKeyBody = v.InferOutput<typeof CreateApiKeyBodySchema>

export const UpdateApiKeyBodySchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.regex(/^[a-z_][a-z0-9_]+$/),
        v.minCodePoints(4),
        v.maxCodePoints(64),
      ),
      description: v.nullable(v.string()),
      secret_jwt_template: v.nullable(v.record(v.string(), v.any())),
    }),
  ),
  v.metadata({
    examples: [{ name: 'ci_secret_key_rotated', description: 'Rotated after March release' }],
  }),
)

export type UpdateApiKeyBody = v.InferOutput<typeof UpdateApiKeyBodySchema>

export const CreateBranchBodySchema = v.pipe(
  v.object({
    branch_name: v.pipe(v.string(), v.minCodePoints(1)),
    git_branch: v.optional(v.string()),
    is_default: v.optional(v.boolean()),
    persistent: v.optional(v.boolean()),
    region: v.optional(v.string()),
    desired_instance_size: v.optional(
      v.picklist([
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
      ]),
    ),
    release_channel: v.optional(
      v.pipe(
        v.picklist(['internal', 'alpha', 'beta', 'ga', 'withdrawn', 'preview']),
        v.description('Release channel. If not provided, GA will be used.'),
      ),
    ),
    postgres_engine: v.optional(
      v.pipe(
        v.picklist(['15', '17', '17-oriole']),
        v.description('Postgres engine version. If not provided, the latest version will be used.'),
      ),
    ),
    secrets: v.optional(v.record(v.string(), v.string())),
    with_data: v.optional(v.boolean()),
    notify_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('HTTP endpoint to receive branch status updates.'),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        branch_name: 'preview-login-page',
        git_branch: 'feature/login-page',
        persistent: true,
        with_data: false,
        notify_url: 'https://example.com/webhooks/branches',
      },
    ],
  }),
)

export type CreateBranchBody = v.InferOutput<typeof CreateBranchBodySchema>

type JsonValueOutputType =
  | (string | number | boolean)
  | JsonValueOutputType[]
  | { [key: string]: JsonValueOutputType }

export const JsonValueOutputSchema: v.GenericSchema<JsonValueOutputType> = v.pipe(
  v.union([
    v.nullable(v.union([v.string(), v.number(), v.boolean()])),
    v.array(v.lazy(() => JsonValueOutputSchema)),
    v.record(
      v.string(),
      v.lazy(() => JsonValueOutputSchema),
    ),
  ]),
  v.description('Any JSON-serializable value'),
)

export type JsonValueOutput = v.InferOutput<typeof JsonValueOutputSchema>

export const UpdateCustomHostnameResponseOutputSchema = v.object({
  status: v.picklist([
    '1_not_started',
    '2_initiated',
    '3_challenge_verified',
    '4_origin_setup_completed',
    '5_services_reconfigured',
  ]),
  custom_hostname: v.optional(v.string()),
  data: v.object({
    success: v.boolean(),
    errors: v.array(JsonValueOutputSchema),
    messages: v.array(JsonValueOutputSchema),
    result: v.object({
      id: v.string(),
      hostname: v.string(),
      ssl: v.optional(
        v.partial(
          v.object({
            status: v.string(),
            validation_records: v.array(
              v.partial(v.object({ txt_name: v.string(), txt_value: v.string() })),
            ),
            validation_errors: v.array(v.object({ message: v.string() })),
          }),
        ),
      ),
      ownership_verification: v.optional(
        v.partial(v.object({ type: v.string(), name: v.string(), value: v.string() })),
      ),
      custom_origin_server: v.optional(v.string()),
      verification_errors: v.optional(v.array(v.string())),
      status: v.optional(v.string()),
    }),
  }),
})

export type UpdateCustomHostnameResponseOutput = v.InferOutput<
  typeof UpdateCustomHostnameResponseOutputSchema
>

export const UpdateCustomHostnameBodySchema = v.pipe(
  v.object({ custom_hostname: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(253)) }),
  v.metadata({ examples: [{ custom_hostname: 'docs.example.com' }] }),
)

export type UpdateCustomHostnameBody = v.InferOutput<typeof UpdateCustomHostnameBodySchema>

export const JitAccessRequestRequestSchema = v.pipe(
  v.object({ state: v.picklist(['enabled', 'disabled']) }),
  v.metadata({ examples: [{ state: 'enabled' }] }),
)

export type JitAccessRequestRequest = v.InferOutput<typeof JitAccessRequestRequestSchema>

export const NetworkBanResponseOutputSchema = v.object({
  banned_ipv4_addresses: v.array(v.string()),
})

export type NetworkBanResponseOutput = v.InferOutput<typeof NetworkBanResponseOutputSchema>

export const NetworkBanResponseEnrichedOutputSchema = v.object({
  banned_ipv4_addresses: v.array(
    v.object({ banned_address: v.string(), identifier: v.string(), type: v.string() }),
  ),
})

export type NetworkBanResponseEnrichedOutput = v.InferOutput<
  typeof NetworkBanResponseEnrichedOutputSchema
>

export const RemoveNetworkBanRequestSchema = v.pipe(
  v.object({
    ipv4_addresses: v.pipe(v.array(v.string()), v.description('List of IP addresses to unban.')),
    requester_ip: v.pipe(
      v.optional(v.boolean(), false),
      v.description("Include requester's public IP in the list of addresses to unban."),
    ),
    identifier: v.optional(v.string()),
  }),
  v.metadata({ examples: [{ ipv4_addresses: ['203.0.113.10'], requester_ip: false }] }),
)

export type RemoveNetworkBanRequest = v.InferOutput<typeof RemoveNetworkBanRequestSchema>

export const NetworkRestrictionsResponseOutputSchema = v.object({
  entitlement: v.picklist(['disallowed', 'allowed']),
  config: v.pipe(
    v.partial(
      v.object({ dbAllowedCidrs: v.array(v.string()), dbAllowedCidrsV6: v.array(v.string()) }),
    ),
    v.description(
      'At any given point in time, this is the config that the user has requested be applied to their project. The `status` field indicates if it has been applied to the project, or is pending. When an updated config is received, the applied config is moved to `old_config`.',
    ),
    v.metadata({
      examples: [{ dbAllowedCidrs: ['203.0.113.0/24'], dbAllowedCidrsV6: ['2001:db8::/32'] }],
    }),
  ),
  old_config: v.optional(
    v.pipe(
      v.partial(
        v.object({ dbAllowedCidrs: v.array(v.string()), dbAllowedCidrsV6: v.array(v.string()) }),
      ),
      v.description(
        'Populated when a new config has been received, but not registered as successfully applied to a project.',
      ),
      v.metadata({
        examples: [{ dbAllowedCidrs: ['203.0.113.0/24'], dbAllowedCidrsV6: ['2001:db8::/32'] }],
      }),
    ),
  ),
  pending_config: v.optional(
    v.pipe(
      v.partial(
        v.object({ dbAllowedCidrs: v.array(v.string()), dbAllowedCidrsV6: v.array(v.string()) }),
      ),
      v.description(
        'Present when a change that was never applied is waiting for review. `config` is the list the project enforces. Apply or reject the change with `POST /v1/projects/{ref}/network-restrictions/review`; submitting a new config also replaces it.',
      ),
      v.metadata({
        examples: [{ dbAllowedCidrs: ['203.0.113.0/24'], dbAllowedCidrsV6: ['2001:db8::/32'] }],
      }),
    ),
  ),
  pending_requested_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'When the change in `pending_config` was requested. Send it as `requested_at` to the review endpoint.',
      ),
    ),
  ),
  status: v.picklist(['stored', 'applied']),
  updated_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  applied_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type NetworkRestrictionsResponseOutput = v.InferOutput<
  typeof NetworkRestrictionsResponseOutputSchema
>

export const NetworkRestrictionsRequestSchema = v.pipe(
  v.partial(
    v.object({ dbAllowedCidrs: v.array(v.string()), dbAllowedCidrsV6: v.array(v.string()) }),
  ),
  v.metadata({
    examples: [{ dbAllowedCidrs: ['203.0.113.0/24'], dbAllowedCidrsV6: ['2001:db8::/32'] }],
  }),
)

export type NetworkRestrictionsRequest = v.InferOutput<typeof NetworkRestrictionsRequestSchema>

export const NetworkRestrictionsPatchRequestSchema = v.pipe(
  v.partial(
    v.object({
      add: v.partial(
        v.object({ dbAllowedCidrs: v.array(v.string()), dbAllowedCidrsV6: v.array(v.string()) }),
      ),
      remove: v.partial(
        v.object({ dbAllowedCidrs: v.array(v.string()), dbAllowedCidrsV6: v.array(v.string()) }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        add: { dbAllowedCidrs: ['203.0.113.0/24'] },
        remove: { dbAllowedCidrs: ['198.51.100.0/24'] },
      },
    ],
  }),
)

export type NetworkRestrictionsPatchRequest = v.InferOutput<
  typeof NetworkRestrictionsPatchRequestSchema
>

export const NetworkRestrictionsV2ResponseOutputSchema = v.object({
  entitlement: v.picklist(['disallowed', 'allowed']),
  config: v.pipe(
    v.partial(
      v.object({
        dbAllowedCidrs: v.array(v.object({ address: v.string(), type: v.picklist(['v4', 'v6']) })),
      }),
    ),
    v.description(
      'At any given point in time, this is the config that the user has requested be applied to their project. The `status` field indicates if it has been applied to the project, or is pending. When an updated config is received, the applied config is moved to `old_config`.',
    ),
  ),
  old_config: v.optional(
    v.pipe(
      v.partial(
        v.object({
          dbAllowedCidrs: v.array(
            v.object({ address: v.string(), type: v.picklist(['v4', 'v6']) }),
          ),
        }),
      ),
      v.description(
        'Populated when a new config has been received, but not registered as successfully applied to a project.',
      ),
    ),
  ),
  updated_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  applied_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  status: v.picklist(['stored', 'applied']),
})

export type NetworkRestrictionsV2ResponseOutput = v.InferOutput<
  typeof NetworkRestrictionsV2ResponseOutputSchema
>

export const NetworkRestrictionsReviewRequestSchema = v.pipe(
  v.object({
    action: v.pipe(
      v.picklist(['apply', 'reject']),
      v.description(
        '`apply` replaces the enforced list with the pending one and applies it. `reject` discards the pending one and keeps the enforced list.',
      ),
    ),
    requested_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The `pending_requested_at` of the change being reviewed. Only that change is resolved: if another one has replaced it, the request gets a 409.',
      ),
    ),
  }),
  v.metadata({ examples: [{ action: 'apply', requested_at: '2026-10-21T20:31:51.116+00:00' }] }),
)

export type NetworkRestrictionsReviewRequest = v.InferOutput<
  typeof NetworkRestrictionsReviewRequestSchema
>

export const PgsodiumConfigResponseOutputSchema = v.pipe(
  v.object({
    root_key: v.pipe(
      v.string(),
      v.description('The pgsodium root key: 32 bytes, hex-encoded (64 characters).'),
    ),
  }),
  v.metadata({
    examples: [{ root_key: '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef' }],
  }),
)

export type PgsodiumConfigResponseOutput = v.InferOutput<typeof PgsodiumConfigResponseOutputSchema>

export const UpdatePgsodiumConfigBodySchema = v.pipe(
  v.object({
    root_key: v.pipe(
      v.string(),
      v.description('The pgsodium root key: 32 bytes, hex-encoded (64 characters).'),
    ),
  }),
  v.metadata({
    examples: [{ root_key: '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef' }],
  }),
)

export type UpdatePgsodiumConfigBody = v.InferOutput<typeof UpdatePgsodiumConfigBodySchema>

export const PostgrestConfigWithJWTSecretResponseOutputSchema = v.object({
  db_schema: v.string(),
  max_rows: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-9007199254740991),
    v.maxValue(9007199254740991),
  ),
  db_extra_search_path: v.string(),
  db_pool: v.pipe(
    v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    ),
    v.description('If `null`, the value is automatically configured based on compute size.'),
  ),
  db_pool_acquisition_timeout: v.pipe(
    v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    ),
    v.description('If `null`, the value is automatically configured to 10.'),
  ),
  db_pool_max_lifetime: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(3600))),
    v.description('If `null`, the value is automatically configured to 1800.'),
  ),
  db_pool_max_idletime: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(60))),
    v.description('If `null`, the value is automatically configured to 30.'),
  ),
  jwt_secret: v.optional(v.string()),
})

export type PostgrestConfigWithJWTSecretResponseOutput = v.InferOutput<
  typeof PostgrestConfigWithJWTSecretResponseOutputSchema
>

export const V1UpdatePostgrestConfigBodySchema = v.pipe(
  v.partial(
    v.object({
      db_extra_search_path: v.string(),
      db_schema: v.string(),
      max_rows: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000000)),
      db_pool: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
      db_pool_acquisition_timeout: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(60)),
      db_pool_max_lifetime: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(3600)),
      db_pool_max_idletime: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(60)),
    }),
  ),
  v.metadata({ examples: [{ db_schema: 'public,storage', db_pool: 20, max_rows: 1000 }] }),
)

export type V1UpdatePostgrestConfigBody = v.InferOutput<typeof V1UpdatePostgrestConfigBodySchema>

export const V1PostgrestConfigResponseOutputSchema = v.object({
  db_schema: v.string(),
  max_rows: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-9007199254740991),
    v.maxValue(9007199254740991),
  ),
  db_extra_search_path: v.string(),
  db_pool: v.pipe(
    v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    ),
    v.description('If `null`, the value is automatically configured based on compute size.'),
  ),
  db_pool_acquisition_timeout: v.pipe(
    v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
    ),
    v.description('If `null`, the value is automatically configured to 10.'),
  ),
  db_pool_max_lifetime: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(3600))),
    v.description('If `null`, the value is automatically configured to 1800.'),
  ),
  db_pool_max_idletime: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(60))),
    v.description('If `null`, the value is automatically configured to 30.'),
  ),
})

export type V1PostgrestConfigResponseOutput = v.InferOutput<
  typeof V1PostgrestConfigResponseOutputSchema
>

export const V1ProjectRefResponseOutputSchema = v.object({
  id: v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
  ref: v.string(),
  name: v.string(),
})

export type V1ProjectRefResponseOutput = v.InferOutput<typeof V1ProjectRefResponseOutputSchema>

export const V1UpdateProjectBodySchema = v.pipe(
  v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)) }),
  v.metadata({ examples: [{ name: 'Acme Platform' }] }),
)

export type V1UpdateProjectBody = v.InferOutput<typeof V1UpdateProjectBodySchema>

export const SecretResponseOutputSchema = v.object({
  name: v.string(),
  value: v.string(),
  updated_at: v.optional(v.string()),
})

export type SecretResponseOutput = v.InferOutput<typeof SecretResponseOutputSchema>

export const CreateSecretBodySchema = v.pipe(
  v.pipe(
    v.array(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^(?!SUPABASE_).*/), v.maxCodePoints(256)),
          v.description('Secret name must not start with the SUPABASE_ prefix.'),
        ),
        value: v.pipe(v.string(), v.maxCodePoints(24576)),
      }),
    ),
    v.maxLength(100),
  ),
  v.metadata({
    examples: [
      [
        { name: 'OPENAI_API_KEY', value: 'sk-example-secret' },
        { name: 'STRIPE_WEBHOOK_SECRET', value: 'whsec_example' },
      ],
    ],
  }),
)

export type CreateSecretBody = v.InferOutput<typeof CreateSecretBodySchema>

export const DeleteSecretsBodySchema = v.pipe(
  v.array(v.string()),
  v.metadata({ examples: [['OPENAI_API_KEY']] }),
)

export type DeleteSecretsBody = v.InferOutput<typeof DeleteSecretsBodySchema>

export const SslEnforcementResponseOutputSchema = v.object({
  currentConfig: v.object({ database: v.boolean() }),
  appliedSuccessfully: v.boolean(),
})

export type SslEnforcementResponseOutput = v.InferOutput<typeof SslEnforcementResponseOutputSchema>

export const SslEnforcementRequestSchema = v.pipe(
  v.object({ requestedConfig: v.object({ database: v.boolean() }) }),
  v.metadata({ examples: [{ requestedConfig: { database: true } }] }),
)

export type SslEnforcementRequest = v.InferOutput<typeof SslEnforcementRequestSchema>

export const TypescriptResponseOutputSchema = v.object({ types: v.string() })

export type TypescriptResponseOutput = v.InferOutput<typeof TypescriptResponseOutputSchema>

export const VanitySubdomainConfigResponseOutputSchema = v.object({
  status: v.picklist(['not-used', 'custom-domain-used', 'active']),
  custom_domain: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
})

export type VanitySubdomainConfigResponseOutput = v.InferOutput<
  typeof VanitySubdomainConfigResponseOutputSchema
>

export const VanitySubdomainBodySchema = v.pipe(
  v.object({ vanity_subdomain: v.pipe(v.string(), v.maxCodePoints(63)) }),
  v.metadata({ examples: [{ vanity_subdomain: 'acme-prod' }] }),
)

export type VanitySubdomainBody = v.InferOutput<typeof VanitySubdomainBodySchema>

export const SubdomainAvailabilityResponseOutputSchema = v.object({ available: v.boolean() })

export type SubdomainAvailabilityResponseOutput = v.InferOutput<
  typeof SubdomainAvailabilityResponseOutputSchema
>

export const ActivateVanitySubdomainResponseOutputSchema = v.object({ custom_domain: v.string() })

export type ActivateVanitySubdomainResponseOutput = v.InferOutput<
  typeof ActivateVanitySubdomainResponseOutputSchema
>

export const UpgradeDatabaseBodySchema = v.pipe(
  v.object({
    target_version: v.string(),
    release_channel: v.optional(
      v.picklist(['internal', 'alpha', 'beta', 'ga', 'withdrawn', 'preview']),
    ),
  }),
  v.metadata({ examples: [{ target_version: '17', release_channel: 'ga' }] }),
)

export type UpgradeDatabaseBody = v.InferOutput<typeof UpgradeDatabaseBodySchema>

export const ProjectUpgradeInitiateResponseOutputSchema = v.object({ tracking_id: v.string() })

export type ProjectUpgradeInitiateResponseOutput = v.InferOutput<
  typeof ProjectUpgradeInitiateResponseOutputSchema
>

export const ProjectUpgradeEligibilityResponseOutputSchema = v.object({
  eligible: v.boolean(),
  current_app_version: v.string(),
  current_app_version_release_channel: v.picklist([
    'internal',
    'alpha',
    'beta',
    'ga',
    'withdrawn',
    'preview',
  ]),
  latest_app_version: v.string(),
  target_upgrade_versions: v.array(
    v.object({
      postgres_version: v.picklist(['13', '14', '15', '17', '17-oriole']),
      release_channel: v.picklist(['internal', 'alpha', 'beta', 'ga', 'withdrawn', 'preview']),
      app_version: v.string(),
    }),
  ),
  duration_estimate_hours: v.number(),
  legacy_auth_custom_roles: v.array(v.string()),
  objects_to_be_dropped: v.pipe(
    v.array(v.string()),
    v.description('Use validation_errors instead.'),
    v.metadata({ deprecated: true }),
  ),
  unsupported_extensions: v.pipe(
    v.array(v.string()),
    v.description('Use validation_errors instead.'),
    v.metadata({ deprecated: true }),
  ),
  user_defined_objects_in_internal_schemas: v.pipe(
    v.array(v.string()),
    v.description('Use validation_errors instead.'),
    v.metadata({ deprecated: true }),
  ),
  validation_errors: v.array(
    v.union([
      v.object({
        type: v.literal('objects_depending_on_pg_cron'),
        dependents: v.array(v.string()),
      }),
      v.object({
        type: v.literal('indexes_referencing_ll_to_earth'),
        schema_name: v.string(),
        table_name: v.string(),
        index_name: v.string(),
      }),
      v.object({
        type: v.literal('function_using_obsolete_lang'),
        schema_name: v.string(),
        function_name: v.string(),
        lang_name: v.string(),
      }),
      v.object({ type: v.literal('unsupported_extension'), extension_name: v.string() }),
      v.object({
        type: v.literal('unsupported_fdw_handler'),
        fdw_name: v.string(),
        fdw_handler_name: v.string(),
      }),
      v.object({
        type: v.literal('unlogged_table_with_persistent_sequence'),
        schema_name: v.string(),
        table_name: v.string(),
        sequence_name: v.string(),
      }),
      v.object({
        type: v.literal('user_defined_objects_in_internal_schemas'),
        obj_type: v.union([v.literal('table'), v.literal('function')]),
        schema_name: v.string(),
        obj_name: v.string(),
      }),
      v.object({ type: v.literal('active_replication_slot'), slot_name: v.string() }),
      v.object({
        type: v.literal('table_using_reg_type'),
        schema_name: v.string(),
        table_name: v.string(),
        column_name: v.string(),
        type_name: v.string(),
      }),
      v.object({ type: v.literal('x86_architecture') }),
      v.object({ type: v.literal('project_hibernating') }),
    ]),
  ),
  warnings: v.array(
    v.union([
      v.object({ type: v.literal('pg_graphql_introspection_change') }),
      v.object({ type: v.literal('ltree_reindex_required') }),
      v.object({ type: v.literal('operator_estimator_gate') }),
      v.object({ type: v.literal('btree_gist_nan_reindex') }),
      v.object({ type: v.literal('collation_reindex_required') }),
    ]),
  ),
})

export type ProjectUpgradeEligibilityResponseOutput = v.InferOutput<
  typeof ProjectUpgradeEligibilityResponseOutputSchema
>

export const DatabaseUpgradeStatusResponseOutputSchema = v.object({
  databaseUpgradeStatus: v.nullable(
    v.object({
      initiated_at: v.string(),
      latest_status_at: v.string(),
      target_version: v.string(),
      error: v.optional(
        v.picklist([
          '1_upgraded_instance_launch_failed',
          '2_volume_detachchment_from_upgraded_instance_failed',
          '3_volume_attachment_to_original_instance_failed',
          '4_data_upgrade_initiation_failed',
          '5_data_upgrade_completion_failed',
          '6_volume_detachchment_from_original_instance_failed',
          '7_volume_attachment_to_upgraded_instance_failed',
          '8_upgrade_completion_failed',
          '9_post_physical_backup_failed',
        ]),
      ),
      progress: v.optional(
        v.picklist([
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
        ]),
      ),
      status: v.number(),
    }),
  ),
})

export type DatabaseUpgradeStatusResponseOutput = v.InferOutput<
  typeof DatabaseUpgradeStatusResponseOutputSchema
>

export const ReadOnlyStatusResponseOutputSchema = v.object({
  enabled: v.boolean(),
  override_enabled: v.boolean(),
  override_active_until: v.string(),
})

export type ReadOnlyStatusResponseOutput = v.InferOutput<typeof ReadOnlyStatusResponseOutputSchema>

export const SetUpReadReplicaBodySchema = v.pipe(
  v.object({
    read_replica_region: v.pipe(
      v.picklist([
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
      ]),
      v.description('Region you want your read replica to reside in'),
    ),
  }),
  v.metadata({ examples: [{ read_replica_region: 'us-west-1' }] }),
)

export type SetUpReadReplicaBody = v.InferOutput<typeof SetUpReadReplicaBodySchema>

export const RemoveReadReplicaBodySchema = v.pipe(
  v.object({ database_identifier: v.string() }),
  v.metadata({ examples: [{ database_identifier: 'abcdefghijklmnopqrst-rr-us-west-1-abcde' }] }),
)

export type RemoveReadReplicaBody = v.InferOutput<typeof RemoveReadReplicaBodySchema>

export const V1ServiceHealthResponseOutputSchema = v.object({
  name: v.picklist([
    'auth',
    'db',
    'db_postgres_user',
    'pooler',
    'realtime',
    'rest',
    'storage',
    'pg_bouncer',
  ]),
  healthy: v.pipe(
    v.boolean(),
    v.description('Deprecated. Use `status` instead.'),
    v.metadata({ deprecated: true }),
  ),
  status: v.picklist(['COMING_UP', 'ACTIVE_HEALTHY', 'UNHEALTHY']),
  info: v.optional(
    v.union([
      v.object({ name: v.literal('GoTrue'), version: v.string(), description: v.string() }),
      v.object({
        healthy: v.pipe(
          v.boolean(),
          v.description('Deprecated. Use `status` instead.'),
          v.metadata({ deprecated: true }),
        ),
        db_connected: v.boolean(),
        replication_connected: v.boolean(),
        connected_cluster: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-9007199254740991),
          v.maxValue(9007199254740991),
        ),
      }),
      v.object({ db_schema: v.string() }),
    ]),
  ),
  error: v.optional(v.string()),
})

export type V1ServiceHealthResponseOutput = v.InferOutput<
  typeof V1ServiceHealthResponseOutputSchema
>

export const SigningKeyResponseOutputSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  algorithm: v.picklist(['EdDSA', 'ES256', 'RS256', 'HS256']),
  status: v.picklist(['in_use', 'previously_used', 'revoked', 'standby']),
  public_jwk: v.nullable(v.any()),
  created_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updated_at: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type SigningKeyResponseOutput = v.InferOutput<typeof SigningKeyResponseOutputSchema>

export const CreateSigningKeyBodySchema = v.pipe(
  v.strictObject({
    algorithm: v.picklist(['EdDSA', 'ES256', 'RS256', 'HS256']),
    status: v.optional(v.picklist(['in_use', 'standby'])),
    private_jwk: v.optional(
      v.union([
        v.strictObject({
          kid: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          use: v.optional(v.literal('sig')),
          key_ops: v.optional(v.pipe(v.array(v.picklist(['sign', 'verify'])), v.length(2))),
          ext: v.optional(v.literal(true)),
          kty: v.literal('RSA'),
          alg: v.optional(v.literal('RS256')),
          n: v.string(),
          e: v.literal('AQAB'),
          d: v.string(),
          p: v.string(),
          q: v.string(),
          dp: v.string(),
          dq: v.string(),
          qi: v.string(),
        }),
        v.strictObject({
          kid: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          use: v.optional(v.literal('sig')),
          key_ops: v.optional(v.pipe(v.array(v.picklist(['sign', 'verify'])), v.length(2))),
          ext: v.optional(v.literal(true)),
          kty: v.literal('EC'),
          alg: v.optional(v.literal('ES256')),
          crv: v.literal('P-256'),
          x: v.string(),
          y: v.string(),
          d: v.string(),
        }),
        v.strictObject({
          kid: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          use: v.optional(v.literal('sig')),
          key_ops: v.optional(v.pipe(v.array(v.picklist(['sign', 'verify'])), v.length(2))),
          ext: v.optional(v.literal(true)),
          kty: v.literal('OKP'),
          alg: v.optional(v.literal('EdDSA')),
          crv: v.literal('Ed25519'),
          x: v.string(),
          d: v.string(),
        }),
        v.strictObject({
          kid: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          use: v.optional(v.literal('sig')),
          key_ops: v.optional(v.pipe(v.array(v.picklist(['sign', 'verify'])), v.length(2))),
          ext: v.optional(v.literal(true)),
          kty: v.literal('oct'),
          alg: v.optional(v.literal('HS256')),
          k: v.pipe(v.string(), v.minCodePoints(16)),
        }),
      ]),
    ),
  }),
  v.metadata({ examples: [{ algorithm: 'RS256', status: 'standby' }] }),
)

export type CreateSigningKeyBody = v.InferOutput<typeof CreateSigningKeyBodySchema>

export const SigningKeysResponseOutputSchema = v.object({
  keys: v.array(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      algorithm: v.picklist(['EdDSA', 'ES256', 'RS256', 'HS256']),
      status: v.picklist(['in_use', 'previously_used', 'revoked', 'standby']),
      public_jwk: v.nullable(v.any()),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
})

export type SigningKeysResponseOutput = v.InferOutput<typeof SigningKeysResponseOutputSchema>

export const UpdateSigningKeyBodySchema = v.pipe(
  v.strictObject({ status: v.picklist(['in_use', 'previously_used', 'revoked', 'standby']) }),
  v.metadata({ examples: [{ status: 'standby' }] }),
)

export type UpdateSigningKeyBody = v.InferOutput<typeof UpdateSigningKeyBodySchema>

export const AuthConfigResponseOutputSchema = v.object({
  api_max_request_duration: v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
  ),
  db_max_pool_size: v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
  ),
  db_max_pool_size_unit: v.nullable(v.picklist(['connections', 'percent'])),
  disable_signup: v.nullable(v.boolean()),
  external_anonymous_users_enabled: v.nullable(v.boolean()),
  external_apple_additional_client_ids: v.nullable(v.string()),
  external_apple_client_id: v.nullable(v.string()),
  external_apple_email_optional: v.nullable(v.boolean()),
  external_apple_enabled: v.nullable(v.boolean()),
  external_apple_secret: v.nullable(v.string()),
  external_azure_client_id: v.nullable(v.string()),
  external_azure_email_optional: v.nullable(v.boolean()),
  external_azure_enabled: v.nullable(v.boolean()),
  external_azure_secret: v.nullable(v.string()),
  external_azure_url: v.nullable(v.string()),
  external_bitbucket_client_id: v.nullable(v.string()),
  external_bitbucket_email_optional: v.nullable(v.boolean()),
  external_bitbucket_enabled: v.nullable(v.boolean()),
  external_bitbucket_secret: v.nullable(v.string()),
  external_discord_client_id: v.nullable(v.string()),
  external_discord_email_optional: v.nullable(v.boolean()),
  external_discord_enabled: v.nullable(v.boolean()),
  external_discord_secret: v.nullable(v.string()),
  external_email_enabled: v.nullable(v.boolean()),
  external_facebook_client_id: v.nullable(v.string()),
  external_facebook_email_optional: v.nullable(v.boolean()),
  external_facebook_enabled: v.nullable(v.boolean()),
  external_facebook_secret: v.nullable(v.string()),
  external_figma_client_id: v.nullable(v.string()),
  external_figma_email_optional: v.nullable(v.boolean()),
  external_figma_enabled: v.nullable(v.boolean()),
  external_figma_secret: v.nullable(v.string()),
  external_github_client_id: v.nullable(v.string()),
  external_github_email_optional: v.nullable(v.boolean()),
  external_github_enabled: v.nullable(v.boolean()),
  external_github_secret: v.nullable(v.string()),
  external_gitlab_client_id: v.nullable(v.string()),
  external_gitlab_email_optional: v.nullable(v.boolean()),
  external_gitlab_enabled: v.nullable(v.boolean()),
  external_gitlab_secret: v.nullable(v.string()),
  external_gitlab_url: v.nullable(v.string()),
  external_google_additional_client_ids: v.nullable(v.string()),
  external_google_client_id: v.nullable(v.string()),
  external_google_email_optional: v.nullable(v.boolean()),
  external_google_enabled: v.nullable(v.boolean()),
  external_google_secret: v.nullable(v.string()),
  external_google_skip_nonce_check: v.nullable(v.boolean()),
  external_kakao_client_id: v.nullable(v.string()),
  external_kakao_email_optional: v.nullable(v.boolean()),
  external_kakao_enabled: v.nullable(v.boolean()),
  external_kakao_secret: v.nullable(v.string()),
  external_keycloak_client_id: v.nullable(v.string()),
  external_keycloak_email_optional: v.nullable(v.boolean()),
  external_keycloak_enabled: v.nullable(v.boolean()),
  external_keycloak_secret: v.nullable(v.string()),
  external_keycloak_url: v.nullable(v.string()),
  external_linkedin_oidc_client_id: v.nullable(v.string()),
  external_linkedin_oidc_email_optional: v.nullable(v.boolean()),
  external_linkedin_oidc_enabled: v.nullable(v.boolean()),
  external_linkedin_oidc_secret: v.nullable(v.string()),
  external_slack_oidc_client_id: v.nullable(v.string()),
  external_slack_oidc_email_optional: v.nullable(v.boolean()),
  external_slack_oidc_enabled: v.nullable(v.boolean()),
  external_slack_oidc_secret: v.nullable(v.string()),
  external_notion_client_id: v.nullable(v.string()),
  external_notion_email_optional: v.nullable(v.boolean()),
  external_notion_enabled: v.nullable(v.boolean()),
  external_notion_secret: v.nullable(v.string()),
  external_phone_enabled: v.nullable(v.boolean()),
  external_slack_client_id: v.nullable(v.string()),
  external_slack_email_optional: v.nullable(v.boolean()),
  external_slack_enabled: v.nullable(v.boolean()),
  external_slack_secret: v.nullable(v.string()),
  external_spotify_client_id: v.nullable(v.string()),
  external_spotify_email_optional: v.nullable(v.boolean()),
  external_spotify_enabled: v.nullable(v.boolean()),
  external_spotify_secret: v.nullable(v.string()),
  external_twitch_client_id: v.nullable(v.string()),
  external_twitch_email_optional: v.nullable(v.boolean()),
  external_twitch_enabled: v.nullable(v.boolean()),
  external_twitch_secret: v.nullable(v.string()),
  external_twitter_client_id: v.nullable(v.string()),
  external_twitter_email_optional: v.nullable(v.boolean()),
  external_twitter_enabled: v.nullable(v.boolean()),
  external_twitter_secret: v.nullable(v.string()),
  external_x_client_id: v.nullable(v.string()),
  external_x_email_optional: v.nullable(v.boolean()),
  external_x_enabled: v.nullable(v.boolean()),
  external_x_secret: v.nullable(v.string()),
  external_workos_client_id: v.nullable(v.string()),
  external_workos_enabled: v.nullable(v.boolean()),
  external_workos_secret: v.nullable(v.string()),
  external_workos_url: v.nullable(v.string()),
  external_web3_solana_enabled: v.nullable(v.boolean()),
  external_web3_ethereum_enabled: v.nullable(v.boolean()),
  external_zoom_client_id: v.nullable(v.string()),
  external_zoom_email_optional: v.nullable(v.boolean()),
  external_zoom_enabled: v.nullable(v.boolean()),
  external_zoom_secret: v.nullable(v.string()),
  hook_custom_access_token_enabled: v.nullable(v.boolean()),
  hook_custom_access_token_uri: v.nullable(v.string()),
  hook_custom_access_token_secrets: v.nullable(v.string()),
  hook_mfa_verification_attempt_enabled: v.nullable(v.boolean()),
  hook_mfa_verification_attempt_uri: v.nullable(v.string()),
  hook_mfa_verification_attempt_secrets: v.nullable(v.string()),
  hook_password_verification_attempt_enabled: v.nullable(v.boolean()),
  hook_password_verification_attempt_uri: v.nullable(v.string()),
  hook_password_verification_attempt_secrets: v.nullable(v.string()),
  hook_send_sms_enabled: v.nullable(v.boolean()),
  hook_send_sms_uri: v.nullable(v.string()),
  hook_send_sms_secrets: v.nullable(v.string()),
  hook_send_email_enabled: v.nullable(v.boolean()),
  hook_send_email_uri: v.nullable(v.string()),
  hook_send_email_secrets: v.nullable(v.string()),
  hook_before_user_created_enabled: v.nullable(v.boolean()),
  hook_before_user_created_uri: v.nullable(v.string()),
  hook_before_user_created_secrets: v.nullable(v.string()),
  hook_after_user_created_enabled: v.nullable(v.boolean()),
  hook_after_user_created_uri: v.nullable(v.string()),
  hook_after_user_created_secrets: v.nullable(v.string()),
  jwt_exp: v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
  ),
  mailer_allow_unverified_email_sign_ins: v.nullable(v.boolean()),
  mailer_autoconfirm: v.nullable(v.boolean()),
  mailer_otp_exp: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-9007199254740991),
    v.maxValue(9007199254740991),
  ),
  mailer_otp_length: v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
  ),
  mailer_secure_email_change_enabled: v.nullable(v.boolean()),
  mailer_subjects_confirmation: v.nullable(v.string()),
  mailer_subjects_email_change: v.nullable(v.string()),
  mailer_subjects_invite: v.nullable(v.string()),
  mailer_subjects_magic_link: v.nullable(v.string()),
  mailer_subjects_reauthentication: v.nullable(v.string()),
  mailer_subjects_recovery: v.nullable(v.string()),
  mailer_subjects_password_changed_notification: v.nullable(v.string()),
  mailer_subjects_email_changed_notification: v.nullable(v.string()),
  mailer_subjects_phone_changed_notification: v.nullable(v.string()),
  mailer_subjects_mfa_factor_enrolled_notification: v.nullable(v.string()),
  mailer_subjects_mfa_factor_unenrolled_notification: v.nullable(v.string()),
  mailer_subjects_identity_linked_notification: v.nullable(v.string()),
  mailer_subjects_identity_unlinked_notification: v.nullable(v.string()),
  mailer_templates_confirmation_content: v.nullable(v.string()),
  mailer_templates_email_change_content: v.nullable(v.string()),
  mailer_templates_invite_content: v.nullable(v.string()),
  mailer_templates_magic_link_content: v.nullable(v.string()),
  mailer_templates_reauthentication_content: v.nullable(v.string()),
  mailer_templates_recovery_content: v.nullable(v.string()),
  mailer_templates_password_changed_notification_content: v.nullable(v.string()),
  mailer_templates_email_changed_notification_content: v.nullable(v.string()),
  mailer_templates_phone_changed_notification_content: v.nullable(v.string()),
  mailer_templates_mfa_factor_enrolled_notification_content: v.nullable(v.string()),
  mailer_templates_mfa_factor_unenrolled_notification_content: v.nullable(v.string()),
  mailer_templates_identity_linked_notification_content: v.nullable(v.string()),
  mailer_templates_identity_unlinked_notification_content: v.nullable(v.string()),
  mailer_notifications_password_changed_enabled: v.nullable(v.boolean()),
  mailer_notifications_email_changed_enabled: v.nullable(v.boolean()),
  mailer_notifications_phone_changed_enabled: v.nullable(v.boolean()),
  mailer_notifications_mfa_factor_enrolled_enabled: v.nullable(v.boolean()),
  mailer_notifications_mfa_factor_unenrolled_enabled: v.nullable(v.boolean()),
  mailer_notifications_identity_linked_enabled: v.nullable(v.boolean()),
  mailer_notifications_identity_unlinked_enabled: v.nullable(v.boolean()),
  mfa_max_enrolled_factors: v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
  ),
  mfa_totp_enroll_enabled: v.nullable(v.boolean()),
  mfa_totp_verify_enabled: v.nullable(v.boolean()),
  mfa_phone_enroll_enabled: v.nullable(v.boolean()),
  mfa_phone_verify_enabled: v.nullable(v.boolean()),
  mfa_web_authn_enroll_enabled: v.nullable(v.boolean()),
  mfa_web_authn_verify_enabled: v.nullable(v.boolean()),
  passkey_enabled: v.boolean(),
  webauthn_rp_display_name: v.nullable(v.string()),
  webauthn_rp_id: v.nullable(v.string()),
  webauthn_rp_origins: v.nullable(v.string()),
  mfa_phone_otp_length: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-9007199254740991),
    v.maxValue(9007199254740991),
  ),
  mfa_phone_template: v.nullable(v.string()),
  mfa_phone_max_frequency: v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
  ),
  nimbus_oauth_client_id: v.nullable(v.string()),
  nimbus_oauth_email_optional: v.nullable(v.boolean()),
  nimbus_oauth_client_secret: v.nullable(v.string()),
  password_hibp_enabled: v.nullable(v.boolean()),
  password_min_length: v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
  ),
  password_required_characters: v.nullable(
    v.picklist([
      'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789',
      'abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789',
      'abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789:!@#$%^&*()_+-=[]{};\'\\\\:"|<>?,./`~',
      '',
    ]),
  ),
  rate_limit_anonymous_users: v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
  ),
  rate_limit_email_sent: v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
  ),
  rate_limit_sms_sent: v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
  ),
  rate_limit_token_refresh: v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
  ),
  rate_limit_verify: v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
  ),
  rate_limit_otp: v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
  ),
  rate_limit_web3: v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
  ),
  refresh_token_rotation_enabled: v.nullable(v.boolean()),
  saml_enabled: v.nullable(v.boolean()),
  saml_external_url: v.nullable(v.string()),
  saml_allow_encrypted_assertions: v.nullable(v.boolean()),
  security_sb_forwarded_for_enabled: v.nullable(v.boolean()),
  external_email_magic_link_disabled: v.nullable(v.boolean()),
  security_captcha_enabled: v.nullable(v.boolean()),
  security_captcha_provider: v.nullable(v.picklist(['turnstile', 'hcaptcha'])),
  security_captcha_secret: v.nullable(v.string()),
  security_manual_linking_enabled: v.nullable(v.boolean()),
  security_refresh_token_reuse_interval: v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
  ),
  security_update_password_require_current_password: v.nullable(v.boolean()),
  security_update_password_require_reauthentication: v.nullable(v.boolean()),
  sessions_inactivity_timeout: v.nullable(v.number()),
  sessions_single_per_user: v.nullable(v.boolean()),
  sessions_tags: v.nullable(v.string()),
  sessions_timebox: v.nullable(v.number()),
  site_url: v.nullable(v.string()),
  sms_autoconfirm: v.nullable(v.boolean()),
  sms_max_frequency: v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
  ),
  sms_messagebird_access_key: v.nullable(v.string()),
  sms_messagebird_originator: v.nullable(v.string()),
  sms_otp_exp: v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
  ),
  sms_otp_length: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-9007199254740991),
    v.maxValue(9007199254740991),
  ),
  sms_provider: v.nullable(
    v.picklist(['messagebird', 'textlocal', 'twilio', 'twilio_verify', 'vonage']),
  ),
  sms_template: v.nullable(v.string()),
  sms_test_otp: v.nullable(v.string()),
  sms_test_otp_valid_until: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  sms_textlocal_api_key: v.nullable(v.string()),
  sms_textlocal_sender: v.nullable(v.string()),
  sms_twilio_account_sid: v.nullable(v.string()),
  sms_twilio_auth_token: v.nullable(v.string()),
  sms_twilio_content_sid: v.nullable(v.string()),
  sms_twilio_message_service_sid: v.nullable(v.string()),
  sms_twilio_verify_account_sid: v.nullable(v.string()),
  sms_twilio_verify_auth_token: v.nullable(v.string()),
  sms_twilio_verify_message_service_sid: v.nullable(v.string()),
  sms_vonage_api_key: v.nullable(v.string()),
  sms_vonage_api_secret: v.nullable(v.string()),
  sms_vonage_from: v.nullable(v.string()),
  smtp_admin_email: v.nullable(
    v.pipe(
      v.string(),
      v.email(),
      v.regex(
        /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
      ),
    ),
  ),
  smtp_host: v.nullable(v.string()),
  smtp_max_frequency: v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
  ),
  smtp_pass: v.nullable(v.string()),
  smtp_port: v.nullable(v.string()),
  smtp_sender_name: v.nullable(v.string()),
  smtp_user: v.nullable(v.string()),
  uri_allow_list: v.nullable(v.string()),
  oauth_server_enabled: v.boolean(),
  oauth_server_allow_dynamic_registration: v.boolean(),
  oauth_server_authorization_path: v.nullable(v.string()),
  custom_oauth_enabled: v.boolean(),
  custom_oauth_max_providers: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-9007199254740991),
    v.maxValue(9007199254740991),
  ),
})

export type AuthConfigResponseOutput = v.InferOutput<typeof AuthConfigResponseOutputSchema>

export const UpdateAuthConfigBodySchema = v.pipe(
  v.partial(
    v.object({
      site_url: v.nullable(v.pipe(v.string(), v.regex(/^[^,]+$/))),
      disable_signup: v.nullable(v.boolean()),
      jwt_exp: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(604800))),
      smtp_admin_email: v.nullable(
        v.pipe(
          v.string(),
          v.email(),
          v.regex(
            /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
          ),
        ),
      ),
      smtp_host: v.nullable(v.string()),
      smtp_port: v.nullable(v.string()),
      smtp_user: v.nullable(v.string()),
      smtp_pass: v.nullable(v.string()),
      smtp_max_frequency: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
      ),
      smtp_sender_name: v.nullable(v.string()),
      mailer_allow_unverified_email_sign_ins: v.nullable(v.boolean()),
      mailer_autoconfirm: v.nullable(v.boolean()),
      mailer_subjects_invite: v.nullable(v.string()),
      mailer_subjects_confirmation: v.nullable(v.string()),
      mailer_subjects_recovery: v.nullable(v.string()),
      mailer_subjects_email_change: v.nullable(v.string()),
      mailer_subjects_magic_link: v.nullable(v.string()),
      mailer_subjects_reauthentication: v.nullable(v.string()),
      mailer_subjects_password_changed_notification: v.nullable(v.string()),
      mailer_subjects_email_changed_notification: v.nullable(v.string()),
      mailer_subjects_phone_changed_notification: v.nullable(v.string()),
      mailer_subjects_mfa_factor_enrolled_notification: v.nullable(v.string()),
      mailer_subjects_mfa_factor_unenrolled_notification: v.nullable(v.string()),
      mailer_subjects_identity_linked_notification: v.nullable(v.string()),
      mailer_subjects_identity_unlinked_notification: v.nullable(v.string()),
      mailer_templates_invite_content: v.nullable(v.string()),
      mailer_templates_confirmation_content: v.nullable(v.string()),
      mailer_templates_recovery_content: v.nullable(v.string()),
      mailer_templates_email_change_content: v.nullable(v.string()),
      mailer_templates_magic_link_content: v.nullable(v.string()),
      mailer_templates_reauthentication_content: v.nullable(v.string()),
      mailer_templates_password_changed_notification_content: v.nullable(v.string()),
      mailer_templates_email_changed_notification_content: v.nullable(v.string()),
      mailer_templates_phone_changed_notification_content: v.nullable(v.string()),
      mailer_templates_mfa_factor_enrolled_notification_content: v.nullable(v.string()),
      mailer_templates_mfa_factor_unenrolled_notification_content: v.nullable(v.string()),
      mailer_templates_identity_linked_notification_content: v.nullable(v.string()),
      mailer_templates_identity_unlinked_notification_content: v.nullable(v.string()),
      mailer_notifications_password_changed_enabled: v.nullable(v.boolean()),
      mailer_notifications_email_changed_enabled: v.nullable(v.boolean()),
      mailer_notifications_phone_changed_enabled: v.nullable(v.boolean()),
      mailer_notifications_mfa_factor_enrolled_enabled: v.nullable(v.boolean()),
      mailer_notifications_mfa_factor_unenrolled_enabled: v.nullable(v.boolean()),
      mailer_notifications_identity_linked_enabled: v.nullable(v.boolean()),
      mailer_notifications_identity_unlinked_enabled: v.nullable(v.boolean()),
      mfa_max_enrolled_factors: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      uri_allow_list: v.nullable(v.string()),
      external_anonymous_users_enabled: v.nullable(v.boolean()),
      external_email_enabled: v.nullable(v.boolean()),
      external_phone_enabled: v.nullable(v.boolean()),
      saml_enabled: v.nullable(v.boolean()),
      saml_external_url: v.nullable(v.pipe(v.string(), v.regex(/^[^,]+$/))),
      security_sb_forwarded_for_enabled: v.nullable(v.boolean()),
      external_email_magic_link_disabled: v.boolean(),
      security_captcha_enabled: v.nullable(v.boolean()),
      security_captcha_provider: v.nullable(v.picklist(['turnstile', 'hcaptcha'])),
      security_captcha_secret: v.nullable(v.string()),
      sessions_timebox: v.pipe(
        v.nullable(v.pipe(v.number(), v.minValue(0))),
        v.description('Session timebox in hours. Maximum 8760 hours (1 year).'),
      ),
      sessions_inactivity_timeout: v.pipe(
        v.nullable(v.pipe(v.number(), v.minValue(0))),
        v.description('Session inactivity timeout in hours. Maximum 8760 hours (1 year).'),
      ),
      sessions_single_per_user: v.nullable(v.boolean()),
      sessions_tags: v.nullable(
        v.pipe(v.string(), v.regex(/^\s*([a-zA-Z0-9_-]+(\s*,+\s*)?)*\s*$/)),
      ),
      rate_limit_anonymous_users: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      ),
      rate_limit_email_sent: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      ),
      rate_limit_sms_sent: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      ),
      rate_limit_verify: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      ),
      rate_limit_token_refresh: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      ),
      rate_limit_otp: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      ),
      rate_limit_web3: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2147483647)),
      ),
      mailer_secure_email_change_enabled: v.nullable(v.boolean()),
      refresh_token_rotation_enabled: v.nullable(v.boolean()),
      password_hibp_enabled: v.nullable(v.boolean()),
      password_min_length: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(6), v.maxValue(32767)),
      ),
      password_required_characters: v.nullable(
        v.picklist([
          'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789',
          'abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789',
          'abcdefghijklmnopqrstuvwxyz:ABCDEFGHIJKLMNOPQRSTUVWXYZ:0123456789:!@#$%^&*()_+-=[]{};\'\\\\:"|<>?,./`~',
          '',
        ]),
      ),
      security_manual_linking_enabled: v.nullable(v.boolean()),
      security_update_password_require_reauthentication: v.nullable(v.boolean()),
      security_update_password_require_current_password: v.pipe(
        v.nullable(v.boolean()),
        v.description("Require the user's current password when updating their password."),
      ),
      security_refresh_token_reuse_interval: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
        v.description('Refresh token reuse interval in seconds. Maximum 300 seconds (5 minutes).'),
      ),
      mailer_otp_exp: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      mailer_otp_length: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(6), v.maxValue(10))),
      sms_autoconfirm: v.nullable(v.boolean()),
      sms_max_frequency: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
      ),
      sms_otp_exp: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      ),
      sms_otp_length: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
      sms_provider: v.nullable(
        v.picklist(['messagebird', 'textlocal', 'twilio', 'twilio_verify', 'vonage']),
      ),
      sms_messagebird_access_key: v.nullable(v.string()),
      sms_messagebird_originator: v.nullable(v.string()),
      sms_test_otp: v.nullable(v.pipe(v.string(), v.regex(/^([0-9]{1,15}=[0-9]+,?)*$/))),
      sms_test_otp_valid_until: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      sms_textlocal_api_key: v.nullable(v.string()),
      sms_textlocal_sender: v.nullable(v.string()),
      sms_twilio_account_sid: v.nullable(v.string()),
      sms_twilio_auth_token: v.nullable(v.string()),
      sms_twilio_content_sid: v.nullable(v.string()),
      sms_twilio_message_service_sid: v.nullable(v.string()),
      sms_twilio_verify_account_sid: v.nullable(v.string()),
      sms_twilio_verify_auth_token: v.nullable(v.string()),
      sms_twilio_verify_message_service_sid: v.nullable(v.string()),
      sms_vonage_api_key: v.nullable(v.string()),
      sms_vonage_api_secret: v.nullable(v.string()),
      sms_vonage_from: v.nullable(v.string()),
      sms_template: v.nullable(v.string()),
      hook_mfa_verification_attempt_enabled: v.nullable(v.boolean()),
      hook_mfa_verification_attempt_uri: v.nullable(v.string()),
      hook_mfa_verification_attempt_secrets: v.nullable(v.string()),
      hook_password_verification_attempt_enabled: v.nullable(v.boolean()),
      hook_password_verification_attempt_uri: v.nullable(v.string()),
      hook_password_verification_attempt_secrets: v.nullable(v.string()),
      hook_custom_access_token_enabled: v.nullable(v.boolean()),
      hook_custom_access_token_uri: v.nullable(v.string()),
      hook_custom_access_token_secrets: v.nullable(v.string()),
      hook_send_sms_enabled: v.nullable(v.boolean()),
      hook_send_sms_uri: v.nullable(v.string()),
      hook_send_sms_secrets: v.nullable(v.string()),
      hook_send_email_enabled: v.nullable(v.boolean()),
      hook_send_email_uri: v.nullable(v.string()),
      hook_send_email_secrets: v.nullable(v.string()),
      hook_before_user_created_enabled: v.nullable(v.boolean()),
      hook_before_user_created_uri: v.nullable(v.string()),
      hook_before_user_created_secrets: v.nullable(v.string()),
      hook_after_user_created_enabled: v.nullable(v.boolean()),
      hook_after_user_created_uri: v.nullable(v.string()),
      hook_after_user_created_secrets: v.nullable(v.string()),
      external_apple_enabled: v.nullable(v.boolean()),
      external_apple_client_id: v.nullable(v.string()),
      external_apple_email_optional: v.nullable(v.boolean()),
      external_apple_secret: v.nullable(v.string()),
      external_apple_additional_client_ids: v.nullable(v.string()),
      external_azure_enabled: v.nullable(v.boolean()),
      external_azure_client_id: v.nullable(v.string()),
      external_azure_email_optional: v.nullable(v.boolean()),
      external_azure_secret: v.nullable(v.string()),
      external_azure_url: v.nullable(v.string()),
      external_bitbucket_enabled: v.nullable(v.boolean()),
      external_bitbucket_client_id: v.nullable(v.string()),
      external_bitbucket_email_optional: v.nullable(v.boolean()),
      external_bitbucket_secret: v.nullable(v.string()),
      external_discord_enabled: v.nullable(v.boolean()),
      external_discord_client_id: v.nullable(v.string()),
      external_discord_email_optional: v.nullable(v.boolean()),
      external_discord_secret: v.nullable(v.string()),
      external_facebook_enabled: v.nullable(v.boolean()),
      external_facebook_client_id: v.nullable(v.string()),
      external_facebook_email_optional: v.nullable(v.boolean()),
      external_facebook_secret: v.nullable(v.string()),
      external_figma_enabled: v.nullable(v.boolean()),
      external_figma_client_id: v.nullable(v.string()),
      external_figma_email_optional: v.nullable(v.boolean()),
      external_figma_secret: v.nullable(v.string()),
      external_github_enabled: v.nullable(v.boolean()),
      external_github_client_id: v.nullable(v.string()),
      external_github_email_optional: v.nullable(v.boolean()),
      external_github_secret: v.nullable(v.string()),
      external_gitlab_enabled: v.nullable(v.boolean()),
      external_gitlab_client_id: v.nullable(v.string()),
      external_gitlab_email_optional: v.nullable(v.boolean()),
      external_gitlab_secret: v.nullable(v.string()),
      external_gitlab_url: v.nullable(v.string()),
      external_google_enabled: v.nullable(v.boolean()),
      external_google_client_id: v.nullable(v.string()),
      external_google_email_optional: v.nullable(v.boolean()),
      external_google_secret: v.nullable(v.string()),
      external_google_additional_client_ids: v.nullable(v.string()),
      external_google_skip_nonce_check: v.nullable(v.boolean()),
      external_kakao_enabled: v.nullable(v.boolean()),
      external_kakao_client_id: v.nullable(v.string()),
      external_kakao_email_optional: v.nullable(v.boolean()),
      external_kakao_secret: v.nullable(v.string()),
      external_keycloak_enabled: v.nullable(v.boolean()),
      external_keycloak_client_id: v.nullable(v.string()),
      external_keycloak_email_optional: v.nullable(v.boolean()),
      external_keycloak_secret: v.nullable(v.string()),
      external_keycloak_url: v.nullable(v.string()),
      external_linkedin_oidc_enabled: v.nullable(v.boolean()),
      external_linkedin_oidc_client_id: v.nullable(v.string()),
      external_linkedin_oidc_email_optional: v.nullable(v.boolean()),
      external_linkedin_oidc_secret: v.nullable(v.string()),
      external_slack_oidc_enabled: v.nullable(v.boolean()),
      external_slack_oidc_client_id: v.nullable(v.string()),
      external_slack_oidc_email_optional: v.nullable(v.boolean()),
      external_slack_oidc_secret: v.nullable(v.string()),
      external_notion_enabled: v.nullable(v.boolean()),
      external_notion_client_id: v.nullable(v.string()),
      external_notion_email_optional: v.nullable(v.boolean()),
      external_notion_secret: v.nullable(v.string()),
      external_slack_enabled: v.nullable(v.boolean()),
      external_slack_client_id: v.nullable(v.string()),
      external_slack_email_optional: v.nullable(v.boolean()),
      external_slack_secret: v.nullable(v.string()),
      external_spotify_enabled: v.nullable(v.boolean()),
      external_spotify_client_id: v.nullable(v.string()),
      external_spotify_email_optional: v.nullable(v.boolean()),
      external_spotify_secret: v.nullable(v.string()),
      external_twitch_enabled: v.nullable(v.boolean()),
      external_twitch_client_id: v.nullable(v.string()),
      external_twitch_email_optional: v.nullable(v.boolean()),
      external_twitch_secret: v.nullable(v.string()),
      external_twitter_enabled: v.nullable(v.boolean()),
      external_twitter_client_id: v.nullable(v.string()),
      external_twitter_email_optional: v.nullable(v.boolean()),
      external_twitter_secret: v.nullable(v.string()),
      external_x_enabled: v.nullable(v.boolean()),
      external_x_client_id: v.nullable(v.string()),
      external_x_email_optional: v.nullable(v.boolean()),
      external_x_secret: v.nullable(v.string()),
      external_workos_enabled: v.nullable(v.boolean()),
      external_workos_client_id: v.nullable(v.string()),
      external_workos_secret: v.nullable(v.string()),
      external_workos_url: v.nullable(v.string()),
      external_web3_solana_enabled: v.nullable(v.boolean()),
      external_web3_ethereum_enabled: v.nullable(v.boolean()),
      external_zoom_enabled: v.nullable(v.boolean()),
      external_zoom_client_id: v.nullable(v.string()),
      external_zoom_email_optional: v.nullable(v.boolean()),
      external_zoom_secret: v.nullable(v.string()),
      db_max_pool_size: v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-9007199254740991),
          v.maxValue(9007199254740991),
        ),
      ),
      db_max_pool_size_unit: v.nullable(v.picklist(['connections', 'percent'])),
      api_max_request_duration: v.nullable(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-9007199254740991),
          v.maxValue(9007199254740991),
        ),
      ),
      mfa_totp_enroll_enabled: v.nullable(v.boolean()),
      mfa_totp_verify_enabled: v.nullable(v.boolean()),
      mfa_web_authn_enroll_enabled: v.nullable(v.boolean()),
      mfa_web_authn_verify_enabled: v.nullable(v.boolean()),
      passkey_enabled: v.boolean(),
      webauthn_rp_display_name: v.nullable(v.string()),
      webauthn_rp_id: v.nullable(v.string()),
      webauthn_rp_origins: v.nullable(v.string()),
      mfa_phone_enroll_enabled: v.nullable(v.boolean()),
      mfa_phone_verify_enabled: v.nullable(v.boolean()),
      mfa_phone_max_frequency: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
      ),
      mfa_phone_otp_length: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
      ),
      mfa_phone_template: v.nullable(v.string()),
      nimbus_oauth_client_id: v.nullable(v.string()),
      nimbus_oauth_client_secret: v.nullable(v.string()),
      oauth_server_enabled: v.nullable(v.boolean()),
      oauth_server_allow_dynamic_registration: v.nullable(v.boolean()),
      oauth_server_authorization_path: v.nullable(v.string()),
      custom_oauth_enabled: v.boolean(),
    }),
  ),
  v.metadata({
    examples: [{ site_url: 'https://app.example.com', disable_signup: false, jwt_exp: 3600 }],
  }),
)

export type UpdateAuthConfigBody = v.InferOutput<typeof UpdateAuthConfigBodySchema>

export const CreateThirdPartyAuthBodySchema = v.pipe(
  v.partial(v.object({ oidc_issuer_url: v.string(), jwks_url: v.string(), custom_jwks: v.any() })),
  v.metadata({
    examples: [
      {
        oidc_issuer_url: 'https://login.acme.com',
        jwks_url: 'https://login.acme.com/.well-known/jwks.json',
      },
    ],
  }),
)

export type CreateThirdPartyAuthBody = v.InferOutput<typeof CreateThirdPartyAuthBodySchema>

export const ThirdPartyAuthOutputSchema = v.object({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  type: v.string(),
  oidc_issuer_url: v.optional(v.nullable(v.string())),
  jwks_url: v.optional(v.nullable(v.string())),
  custom_jwks: v.optional(v.nullable(v.any())),
  resolved_jwks: v.optional(v.nullable(v.any())),
  inserted_at: v.string(),
  updated_at: v.string(),
  resolved_at: v.optional(v.nullable(v.string())),
})

export type ThirdPartyAuthOutput = v.InferOutput<typeof ThirdPartyAuthOutputSchema>

export const GetProjectAvailableRestoreVersionsResponseOutputSchema = v.object({
  available_versions: v.array(
    v.object({
      version: v.string(),
      release_channel: v.picklist(['internal', 'alpha', 'beta', 'ga', 'withdrawn', 'preview']),
      postgres_engine: v.picklist(['13', '14', '15', '17', '17-oriole']),
    }),
  ),
})

export type GetProjectAvailableRestoreVersionsResponseOutput = v.InferOutput<
  typeof GetProjectAvailableRestoreVersionsResponseOutputSchema
>

export const ListProjectAddonsResponseOutputSchema = v.object({
  selected_addons: v.array(
    v.object({
      type: v.picklist([
        'custom_domain',
        'compute_instance',
        'pitr',
        'ipv4',
        'auth_mfa_phone',
        'auth_mfa_web_authn',
        'log_drain',
        'etl_pipeline',
      ]),
      variant: v.object({
        id: v.union([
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
          v.literal('auth_mfa_phone_default'),
          v.literal('auth_mfa_web_authn_default'),
          v.literal('log_drain_default'),
          v.literal('etl_pipeline_default'),
        ]),
        name: v.string(),
        price: v.object({
          description: v.string(),
          type: v.picklist(['fixed', 'usage']),
          interval: v.picklist(['monthly', 'hourly']),
          amount: v.number(),
        }),
        meta: v.optional(JsonValueOutputSchema),
      }),
    }),
  ),
  available_addons: v.array(
    v.object({
      type: v.picklist([
        'custom_domain',
        'compute_instance',
        'pitr',
        'ipv4',
        'auth_mfa_phone',
        'auth_mfa_web_authn',
        'log_drain',
        'etl_pipeline',
      ]),
      name: v.string(),
      variants: v.array(
        v.object({
          id: v.union([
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
            v.literal('auth_mfa_phone_default'),
            v.literal('auth_mfa_web_authn_default'),
            v.literal('log_drain_default'),
            v.literal('etl_pipeline_default'),
          ]),
          name: v.string(),
          price: v.object({
            description: v.string(),
            type: v.picklist(['fixed', 'usage']),
            interval: v.picklist(['monthly', 'hourly']),
            amount: v.number(),
          }),
          meta: v.optional(JsonValueOutputSchema),
        }),
      ),
    }),
  ),
})

export type ListProjectAddonsResponseOutput = v.InferOutput<
  typeof ListProjectAddonsResponseOutputSchema
>

export const ApplyProjectAddonBodySchema = v.pipe(
  v.object({
    addon_variant: v.union([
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
    addon_type: v.picklist([
      'custom_domain',
      'compute_instance',
      'pitr',
      'ipv4',
      'auth_mfa_phone',
      'auth_mfa_web_authn',
      'log_drain',
      'etl_pipeline',
    ]),
  }),
  v.metadata({ examples: [{ addon_variant: 'pitr_7', addon_type: 'pitr' }] }),
)

export type ApplyProjectAddonBody = v.InferOutput<typeof ApplyProjectAddonBodySchema>

export const ProjectClaimTokenResponseOutputSchema = v.object({
  token_alias: v.string(),
  expires_at: v.string(),
  created_at: v.string(),
  created_by: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type ProjectClaimTokenResponseOutput = v.InferOutput<
  typeof ProjectClaimTokenResponseOutputSchema
>

export const CreateProjectClaimTokenResponseOutputSchema = v.object({
  token: v.string(),
  token_alias: v.string(),
  expires_at: v.string(),
  created_at: v.string(),
  created_by: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type CreateProjectClaimTokenResponseOutput = v.InferOutput<
  typeof CreateProjectClaimTokenResponseOutputSchema
>

export const V1ProjectAdvisorsResponseOutputSchema = v.object({
  lints: v.array(
    v.object({
      name: v.picklist([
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
      title: v.string(),
      level: v.picklist(['ERROR', 'WARN', 'INFO']),
      facing: v.literal('EXTERNAL'),
      categories: v.array(v.picklist(['PERFORMANCE', 'SECURITY', 'HEALTH'])),
      description: v.string(),
      detail: v.string(),
      remediation: v.string(),
      metadata: v.optional(
        v.partial(
          v.object({
            schema: v.string(),
            name: v.string(),
            entity: v.string(),
            type: v.picklist([
              'table',
              'view',
              'materialized view',
              'foreign table',
              'auth',
              'function',
              'extension',
              'compliance',
              'health',
            ]),
            fkey_name: v.string(),
            fkey_columns: v.array(v.number()),
          }),
        ),
      ),
      cache_key: v.string(),
      observed_at: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z))$/,
          ),
        ),
      ),
    }),
  ),
})

export type V1ProjectAdvisorsResponseOutput = v.InferOutput<
  typeof V1ProjectAdvisorsResponseOutputSchema
>

export const AnalyticsResponseOutputSchema = v.partial(
  v.object({
    result: v.array(v.any()),
    error: v.union([
      v.string(),
      v.object({
        code: v.number(),
        errors: v.array(
          v.object({
            domain: v.string(),
            location: v.string(),
            locationType: v.string(),
            message: v.string(),
            reason: v.string(),
          }),
        ),
        message: v.string(),
        status: v.string(),
      }),
    ]),
  }),
)

export type AnalyticsResponseOutput = v.InferOutput<typeof AnalyticsResponseOutputSchema>

export const V1PostProjectLogsBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      sql: v.pipe(
        v.string(),
        v.description(
          'Custom SQL query to execute on the logs. See [querying logs](https://supabase.com/docs/guides/monitoring-and-debugging/logs#querying-with-the-logs-explorer) for more details.',
        ),
        v.metadata({ examples: ['select event_message from edge_logs limit 10'] }),
      ),
      lql: v.pipe(
        v.string(),
        v.description(
          'Custom LQL query to execute on the logs. See [querying logs](https://supabase.com/docs/guides/monitoring-and-debugging/logs#querying-with-the-logs-explorer) for more details.',
        ),
        v.metadata({ examples: ['s:event_message'] }),
      ),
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
  v.description('Request body for searching project logs with POST body'),
  v.metadata({
    examples: [
      {
        sql: 'select event_message from edge_logs limit 10',
        iso_timestamp_start: '2025-03-01T00:00:00Z',
        iso_timestamp_end: '2025-03-01T23:59:59Z',
      },
    ],
  }),
)

export type V1PostProjectLogsBody = v.InferOutput<typeof V1PostProjectLogsBodySchema>

export const V1GetUsageApiCountResponseOutputSchema = v.partial(
  v.object({
    result: v.array(
      v.object({
        timestamp: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z)|(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?)$/,
          ),
        ),
        total_auth_requests: v.number(),
        total_realtime_requests: v.number(),
        total_rest_requests: v.number(),
        total_storage_requests: v.number(),
      }),
    ),
    error: v.union([
      v.string(),
      v.object({
        code: v.number(),
        errors: v.array(
          v.object({
            domain: v.string(),
            location: v.string(),
            locationType: v.string(),
            message: v.string(),
            reason: v.string(),
          }),
        ),
        message: v.string(),
        status: v.string(),
      }),
    ]),
  }),
)

export type V1GetUsageApiCountResponseOutput = v.InferOutput<
  typeof V1GetUsageApiCountResponseOutputSchema
>

export const V1GetUsageApiRequestsCountResponseOutputSchema = v.partial(
  v.object({
    result: v.array(v.object({ count: v.number() })),
    error: v.union([
      v.string(),
      v.object({
        code: v.number(),
        errors: v.array(
          v.object({
            domain: v.string(),
            location: v.string(),
            locationType: v.string(),
            message: v.string(),
            reason: v.string(),
          }),
        ),
        message: v.string(),
        status: v.string(),
      }),
    ]),
  }),
)

export type V1GetUsageApiRequestsCountResponseOutput = v.InferOutput<
  typeof V1GetUsageApiRequestsCountResponseOutputSchema
>

export const CreateRoleBodySchema = v.pipe(
  v.object({ read_only: v.boolean() }),
  v.metadata({ examples: [{ read_only: true }] }),
)

export type CreateRoleBody = v.InferOutput<typeof CreateRoleBodySchema>

export const CreateRoleResponseOutputSchema = v.object({
  role: v.pipe(v.string(), v.minCodePoints(1)),
  password: v.pipe(v.string(), v.minCodePoints(1)),
  ttl_seconds: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
    v.minValue(1n),
    v.maxValue(9007199254740991n),
  ),
})

export type CreateRoleResponseOutput = v.InferOutput<typeof CreateRoleResponseOutputSchema>

export const DeleteRolesResponseOutputSchema = v.object({ message: v.literal('ok') })

export type DeleteRolesResponseOutput = v.InferOutput<typeof DeleteRolesResponseOutputSchema>

export const V1ListMigrationsResponseOutputSchema = v.array(
  v.object({ version: v.string(), name: v.optional(v.string()) }),
)

export type V1ListMigrationsResponseOutput = v.InferOutput<
  typeof V1ListMigrationsResponseOutputSchema
>

export const V1CreateMigrationBodySchema = v.pipe(
  v.object({
    query: v.pipe(v.string(), v.minCodePoints(1)),
    name: v.optional(v.string()),
    rollback: v.optional(v.string()),
  }),
  v.metadata({
    examples: [
      {
        query: 'create table public.widgets(id bigint primary key);',
        name: 'create_widgets_table',
        rollback: 'drop table if exists public.widgets;',
      },
    ],
  }),
)

export type V1CreateMigrationBody = v.InferOutput<typeof V1CreateMigrationBodySchema>

export const V1UpsertMigrationBodySchema = v.pipe(
  v.object({
    query: v.pipe(v.string(), v.minCodePoints(1)),
    name: v.optional(v.string()),
    rollback: v.optional(v.string()),
  }),
  v.metadata({
    examples: [
      {
        query: 'create table public.widgets(id bigint primary key);',
        name: 'create_widgets_table',
        rollback: 'drop table if exists public.widgets;',
      },
    ],
  }),
)

export type V1UpsertMigrationBody = v.InferOutput<typeof V1UpsertMigrationBodySchema>

export const V1GetMigrationResponseOutputSchema = v.object({
  version: v.string(),
  name: v.optional(v.string()),
  statements: v.optional(v.array(v.string())),
  rollback: v.optional(v.array(v.string())),
  created_by: v.optional(v.string()),
  idempotency_key: v.optional(v.string()),
})

export type V1GetMigrationResponseOutput = v.InferOutput<typeof V1GetMigrationResponseOutputSchema>

export const V1PatchMigrationBodySchema = v.pipe(
  v.partial(v.object({ name: v.string(), rollback: v.string() })),
  v.metadata({
    examples: [{ name: 'create_widgets_table', rollback: 'drop table if exists public.widgets;' }],
  }),
)

export type V1PatchMigrationBody = v.InferOutput<typeof V1PatchMigrationBodySchema>

export const V1RunQueryBodySchema = v.pipe(
  v.object({
    query: v.pipe(v.string(), v.minCodePoints(1)),
    parameters: v.optional(v.array(v.any())),
    read_only: v.optional(v.boolean()),
    disable_statement_timeout: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Disable statement timeout for the query. Role-based or global timeout \n        still apply https://supabase.com/docs/guides/database/postgres/timeouts',
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        query: 'select * from pg_stat_activity limit 1;',
        read_only: true,
        disable_statement_timeout: false,
      },
    ],
  }),
)

export type V1RunQueryBody = v.InferOutput<typeof V1RunQueryBodySchema>

export const V1ReadOnlyQueryBodySchema = v.pipe(
  v.object({
    query: v.pipe(v.string(), v.minCodePoints(1)),
    parameters: v.optional(v.array(v.any())),
    disable_statement_timeout: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Disable statement timeout for the query. Role-based or global timeout \n        still apply https://supabase.com/docs/guides/database/postgres/timeouts',
      ),
    ),
  }),
  v.metadata({
    examples: [
      { query: 'select * from pg_stat_activity limit 1;', disable_statement_timeout: false },
    ],
  }),
)

export type V1ReadOnlyQueryBody = v.InferOutput<typeof V1ReadOnlyQueryBodySchema>

export const GetProjectDbMetadataResponseOutputSchema = v.object({
  databases: v.array(
    v.object({ name: v.string(), schemas: v.array(v.object({ name: v.string() })) }),
  ),
})

export type GetProjectDbMetadataResponseOutput = v.InferOutput<
  typeof GetProjectDbMetadataResponseOutputSchema
>

export const V1UpdatePasswordBodySchema = v.pipe(
  v.object({ password: v.pipe(v.string(), v.minCodePoints(4)) }),
  v.metadata({ examples: [{ password: 'correct-horse-battery-staple' }] }),
)

export type V1UpdatePasswordBody = v.InferOutput<typeof V1UpdatePasswordBodySchema>

export const V1UpdatePasswordResponseOutputSchema = v.object({ message: v.string() })

export type V1UpdatePasswordResponseOutput = v.InferOutput<
  typeof V1UpdatePasswordResponseOutputSchema
>

export const JitAccessResponseOutputSchema = v.object({
  user_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  user_roles: v.array(
    v.object({
      role: v.string(),
      expires_at: v.optional(v.number()),
      allowed_networks: v.optional(
        v.partial(
          v.object({
            allowed_cidrs: v.array(
              v.object({
                cidr: v.pipe(
                  v.string(),
                  v.regex(
                    /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                  ),
                  v.regex(
                    /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                  ),
                ),
              }),
            ),
            allowed_cidrs_v6: v.array(
              v.object({
                cidr: v.pipe(
                  v.string(),
                  v.regex(
                    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                  ),
                  v.regex(
                    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                  ),
                ),
              }),
            ),
          }),
        ),
      ),
      branches_only: v.optional(v.boolean()),
    }),
  ),
})

export type JitAccessResponseOutput = v.InferOutput<typeof JitAccessResponseOutputSchema>

export const AuthorizeJitAccessBodySchema = v.pipe(
  v.object({
    role: v.pipe(v.string(), v.minCodePoints(1)),
    rhost: v.union([
      v.pipe(
        v.string(),
        v.ipv4(),
        v.regex(
          /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
        ),
      ),
      v.pipe(
        v.string(),
        v.ipv6(),
        v.regex(
          /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
        ),
      ),
    ]),
  }),
  v.metadata({ examples: [{ role: 'postgres', rhost: '203.0.113.10' }] }),
)

export type AuthorizeJitAccessBody = v.InferOutput<typeof AuthorizeJitAccessBodySchema>

export const JitAuthorizeAccessResponseOutputSchema = v.object({
  user_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  act: v.optional(v.string()),
  user_role: v.object({
    role: v.string(),
    expires_at: v.optional(v.number()),
    allowed_networks: v.optional(
      v.partial(
        v.object({
          allowed_cidrs: v.array(
            v.object({
              cidr: v.pipe(
                v.string(),
                v.regex(
                  /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                ),
                v.regex(
                  /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                ),
              ),
            }),
          ),
          allowed_cidrs_v6: v.array(
            v.object({
              cidr: v.pipe(
                v.string(),
                v.regex(
                  /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                ),
                v.regex(
                  /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                ),
              ),
            }),
          ),
        }),
      ),
    ),
    branches_only: v.optional(v.boolean()),
  }),
})

export type JitAuthorizeAccessResponseOutput = v.InferOutput<
  typeof JitAuthorizeAccessResponseOutputSchema
>

export const JitListAccessResponseOutputSchema = v.object({
  items: v.array(
    v.union([
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        primary_email: v.nullable(v.string()),
        invite_id: v.null(),
        expires_at: v.null(),
        user_roles: v.array(
          v.object({
            role: v.string(),
            expires_at: v.optional(v.number()),
            allowed_networks: v.optional(
              v.partial(
                v.object({
                  allowed_cidrs: v.array(
                    v.object({
                      cidr: v.pipe(
                        v.string(),
                        v.regex(
                          /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                        ),
                        v.regex(
                          /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                        ),
                      ),
                    }),
                  ),
                  allowed_cidrs_v6: v.array(
                    v.object({
                      cidr: v.pipe(
                        v.string(),
                        v.regex(
                          /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                        ),
                        v.regex(
                          /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                        ),
                      ),
                    }),
                  ),
                }),
              ),
            ),
            branches_only: v.optional(v.boolean()),
          }),
        ),
      }),
      v.object({
        user_id: v.null(),
        primary_email: v.string(),
        invite_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        expires_at: v.string(),
        user_roles: v.array(
          v.object({
            role: v.string(),
            expires_at: v.optional(v.number()),
            allowed_networks: v.optional(
              v.partial(
                v.object({
                  allowed_cidrs: v.array(
                    v.object({
                      cidr: v.pipe(
                        v.string(),
                        v.regex(
                          /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                        ),
                        v.regex(
                          /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                        ),
                      ),
                    }),
                  ),
                  allowed_cidrs_v6: v.array(
                    v.object({
                      cidr: v.pipe(
                        v.string(),
                        v.regex(
                          /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                        ),
                        v.regex(
                          /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                        ),
                      ),
                    }),
                  ),
                }),
              ),
            ),
            branches_only: v.optional(v.boolean()),
          }),
        ),
      }),
    ]),
  ),
})

export type JitListAccessResponseOutput = v.InferOutput<typeof JitListAccessResponseOutputSchema>

export const UpdateJitAccessBodySchema = v.pipe(
  v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
      v.minCodePoints(1),
    ),
    roles: v.array(
      v.object({
        role: v.pipe(v.string(), v.minCodePoints(1)),
        expires_at: v.optional(v.number()),
        allowed_networks: v.optional(
          v.partial(
            v.object({
              allowed_cidrs: v.array(
                v.object({
                  cidr: v.pipe(
                    v.string(),
                    v.regex(
                      /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                    ),
                    v.regex(
                      /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                    ),
                  ),
                }),
              ),
              allowed_cidrs_v6: v.array(
                v.object({
                  cidr: v.pipe(
                    v.string(),
                    v.regex(
                      /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                    ),
                    v.regex(
                      /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                    ),
                  ),
                }),
              ),
            }),
          ),
        ),
        branches_only: v.optional(v.boolean()),
      }),
    ),
  }),
  v.metadata({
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
  }),
)

export type UpdateJitAccessBody = v.InferOutput<typeof UpdateJitAccessBodySchema>

export const InviteExternalUserJitAccessBodySchema = v.pipe(
  v.object({
    email: v.pipe(
      v.string(),
      v.email(),
      v.regex(
        /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
      ),
      v.minCodePoints(1),
    ),
    roles: v.array(
      v.object({
        role: v.pipe(v.string(), v.minCodePoints(1)),
        expires_at: v.optional(v.number()),
        allowed_networks: v.optional(
          v.partial(
            v.object({
              allowed_cidrs: v.array(
                v.object({
                  cidr: v.pipe(
                    v.string(),
                    v.regex(
                      /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                    ),
                    v.regex(
                      /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                    ),
                  ),
                }),
              ),
              allowed_cidrs_v6: v.array(
                v.object({
                  cidr: v.pipe(
                    v.string(),
                    v.regex(
                      /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                    ),
                    v.regex(
                      /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                    ),
                  ),
                }),
              ),
            }),
          ),
        ),
        branches_only: v.optional(v.boolean()),
      }),
    ),
  }),
  v.metadata({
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
  }),
)

export type InviteExternalUserJitAccessBody = v.InferOutput<
  typeof InviteExternalUserJitAccessBodySchema
>

export const InviteExternalUserJitResponseOutputSchema = v.object({
  email: v.pipe(
    v.string(),
    v.email(),
    v.regex(
      /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
    ),
  ),
  invite_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  user_roles: v.array(
    v.object({
      role: v.string(),
      expires_at: v.optional(v.number()),
      allowed_networks: v.optional(
        v.partial(
          v.object({
            allowed_cidrs: v.array(
              v.object({
                cidr: v.pipe(
                  v.string(),
                  v.regex(
                    /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                  ),
                  v.regex(
                    /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
                  ),
                ),
              }),
            ),
            allowed_cidrs_v6: v.array(
              v.object({
                cidr: v.pipe(
                  v.string(),
                  v.regex(
                    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                  ),
                  v.regex(
                    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
                  ),
                ),
              }),
            ),
          }),
        ),
      ),
      branches_only: v.optional(v.boolean()),
    }),
  ),
})

export type InviteExternalUserJitResponseOutput = v.InferOutput<
  typeof InviteExternalUserJitResponseOutputSchema
>

export const AcceptInviteExternalUserJitAccessBodySchema = v.pipe(
  v.object({
    email: v.pipe(
      v.string(),
      v.email(),
      v.regex(
        /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
      ),
      v.minCodePoints(1),
    ),
    token: v.pipe(v.string(), v.minCodePoints(1)),
  }),
  v.metadata({ examples: [{ email: 'external-user@somedomain.xyz', token: '' }] }),
)

export type AcceptInviteExternalUserJitAccessBody = v.InferOutput<
  typeof AcceptInviteExternalUserJitAccessBodySchema
>

export const FunctionResponseOutputSchema = v.object({
  id: v.string(),
  slug: v.string(),
  name: v.string(),
  status: v.picklist(['ACTIVE', 'REMOVED', 'THROTTLED']),
  version: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-9007199254740991),
    v.maxValue(9007199254740991),
  ),
  created_at: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
    v.minValue(-9007199254740991n),
    v.maxValue(9007199254740991n),
  ),
  updated_at: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
    v.minValue(-9007199254740991n),
    v.maxValue(9007199254740991n),
  ),
  verify_jwt: v.optional(v.boolean()),
  import_map: v.optional(v.boolean()),
  entrypoint_path: v.optional(v.string()),
  import_map_path: v.optional(v.string()),
  ezbr_sha256: v.optional(v.string()),
})

export type FunctionResponseOutput = v.InferOutput<typeof FunctionResponseOutputSchema>

export const V1CreateFunctionBodySchema = v.pipe(
  v.object({
    slug: v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_-]*$/)),
    name: v.string(),
    body: v.string(),
    verify_jwt: v.optional(v.boolean()),
  }),
  v.metadata({
    examples: [
      {
        slug: 'hello-world',
        name: 'Hello World',
        body: "Deno.serve(() => new Response('Hello, world!'))",
        verify_jwt: true,
      },
    ],
  }),
)

export type V1CreateFunctionBody = v.InferOutput<typeof V1CreateFunctionBodySchema>

export const BulkUpdateFunctionBodySchema = v.pipe(
  v.array(
    v.object({
      id: v.string(),
      slug: v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_-]*$/)),
      name: v.string(),
      status: v.picklist(['ACTIVE', 'REMOVED', 'THROTTLED']),
      version: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-9007199254740991),
        v.maxValue(9007199254740991),
      ),
      created_at: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(-9007199254740991n),
          v.maxValue(9007199254740991n),
        ),
      ),
      verify_jwt: v.optional(v.boolean()),
      import_map: v.optional(v.boolean()),
      entrypoint_path: v.optional(v.string()),
      import_map_path: v.optional(v.string()),
      ezbr_sha256: v.optional(v.string()),
    }),
  ),
  v.metadata({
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
  }),
)

export type BulkUpdateFunctionBody = v.InferOutput<typeof BulkUpdateFunctionBodySchema>

export const BulkUpdateFunctionResponseOutputSchema = v.object({
  functions: v.array(
    v.object({
      id: v.string(),
      slug: v.string(),
      name: v.string(),
      status: v.picklist(['ACTIVE', 'REMOVED', 'THROTTLED']),
      version: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-9007199254740991),
        v.maxValue(9007199254740991),
      ),
      created_at: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(-9007199254740991n),
        v.maxValue(9007199254740991n),
      ),
      updated_at: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(-9007199254740991n),
        v.maxValue(9007199254740991n),
      ),
      verify_jwt: v.optional(v.boolean()),
      import_map: v.optional(v.boolean()),
      entrypoint_path: v.optional(v.string()),
      import_map_path: v.optional(v.string()),
      ezbr_sha256: v.optional(v.string()),
    }),
  ),
})

export type BulkUpdateFunctionResponseOutput = v.InferOutput<
  typeof BulkUpdateFunctionResponseOutputSchema
>

export const FunctionDeployBodySchema = v.pipe(
  v.object({
    file: v.array(v.file()),
    metadata: v.object({
      entrypoint_path: v.string(),
      import_map_path: v.optional(v.string()),
      static_patterns: v.optional(v.array(v.string())),
      verify_jwt: v.optional(v.boolean()),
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
)

export type FunctionDeployBody = v.InferOutput<typeof FunctionDeployBodySchema>

export const DeployFunctionResponseOutputSchema = v.object({
  id: v.string(),
  slug: v.string(),
  name: v.string(),
  status: v.picklist(['ACTIVE', 'REMOVED', 'THROTTLED']),
  version: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-9007199254740991),
    v.maxValue(9007199254740991),
  ),
  created_at: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(-9007199254740991n),
      v.maxValue(9007199254740991n),
    ),
  ),
  updated_at: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(-9007199254740991n),
      v.maxValue(9007199254740991n),
    ),
  ),
  verify_jwt: v.optional(v.boolean()),
  import_map: v.optional(v.boolean()),
  entrypoint_path: v.optional(v.string()),
  import_map_path: v.optional(v.string()),
  ezbr_sha256: v.optional(v.string()),
})

export type DeployFunctionResponseOutput = v.InferOutput<typeof DeployFunctionResponseOutputSchema>

export const FunctionSlugResponseOutputSchema = v.object({
  id: v.string(),
  slug: v.string(),
  name: v.string(),
  status: v.picklist(['ACTIVE', 'REMOVED', 'THROTTLED']),
  version: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-9007199254740991),
    v.maxValue(9007199254740991),
  ),
  created_at: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
    v.minValue(-9007199254740991n),
    v.maxValue(9007199254740991n),
  ),
  updated_at: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
    v.minValue(-9007199254740991n),
    v.maxValue(9007199254740991n),
  ),
  verify_jwt: v.optional(v.boolean()),
  import_map: v.optional(v.boolean()),
  entrypoint_path: v.optional(v.string()),
  import_map_path: v.optional(v.string()),
  ezbr_sha256: v.optional(v.string()),
})

export type FunctionSlugResponseOutput = v.InferOutput<typeof FunctionSlugResponseOutputSchema>

export const StreamableFileSchema = v.partial(v.object({}))

export type StreamableFile = v.InferOutput<typeof StreamableFileSchema>

export const V1UpdateFunctionBodyJsonSchema = v.pipe(
  v.partial(v.object({ name: v.string(), body: v.string(), verify_jwt: v.boolean() })),
  v.metadata({
    examples: [
      {
        name: 'Hello World',
        body: "Deno.serve(() => new Response('Hello again!'))",
        verify_jwt: true,
      },
    ],
  }),
)

export type V1UpdateFunctionBodyJson = v.InferOutput<typeof V1UpdateFunctionBodyJsonSchema>

export const V1UpdateFunctionBodyEszipSchema = v.pipe(
  v.file(),
  v.description(
    "Raw Brotli-compressed ESZIP binary file.\n\n**Validation requirements** - The file must start with the four magic bytes `EZBR` (hex: `45 5A 42 52`).\n- The `ezbr_sha256` query parameter must contain the SHA-256 hash of the uploaded ESZIP payload.\n\n**Example**\n```javascript\nimport { readFile } from 'node:fs/promises';\nimport { brotliCompress } from 'node:zlib';\nimport { promisify } from 'node:util';\nimport { createHash } from 'node:crypto';\n\nconst compress = promisify(brotliCompress);\nconst marker = Buffer.from('EZBR', 'ascii');\n\nconst file = await readFile('./function.eszip');\nconst compressed = await compress(file);\n\nconst payload = Buffer.concat([marker, compressed]);\n\nconst ezbr_sha256 = createHash('sha256')\n  .update(payload)\n  .digest('hex');\n\nconsole.log(ezbr_sha256);\n```\n\n",
  ),
  v.metadata({ examples: ['Binary Brotli-compressed ESZIP file'] }),
)

export type V1UpdateFunctionBodyEszip = v.InferOutput<typeof V1UpdateFunctionBodyEszipSchema>

export const V1StorageBucketResponseOutputSchema = v.object({
  id: v.string(),
  name: v.string(),
  owner: v.string(),
  created_at: v.string(),
  updated_at: v.string(),
  public: v.boolean(),
})

export type V1StorageBucketResponseOutput = v.InferOutput<
  typeof V1StorageBucketResponseOutputSchema
>

export const DiskResponseOutputSchema = v.object({
  attributes: v.union([
    v.object({
      iops: v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
      size_gb: v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
      throughput_mibps: v.optional(
        v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
      ),
      type: v.literal('gp3'),
    }),
    v.object({
      iops: v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
      size_gb: v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
      type: v.literal('io2'),
    }),
  ]),
  last_modified_at: v.optional(v.string()),
})

export type DiskResponseOutput = v.InferOutput<typeof DiskResponseOutputSchema>

export const DiskRequestBodySchema = v.pipe(
  v.object({
    attributes: v.union([
      v.object({
        iops: v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
        size_gb: v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
        throughput_mibps: v.optional(
          v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
        ),
        type: v.literal('gp3'),
      }),
      v.object({
        iops: v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
        size_gb: v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
        type: v.literal('io2'),
      }),
    ]),
  }),
  v.metadata({
    examples: [{ attributes: { type: 'gp3', size_gb: 100, iops: 3000, throughput_mibps: 125 } }],
  }),
)

export type DiskRequestBody = v.InferOutput<typeof DiskRequestBodySchema>

export const DiskUtilMetricsResponseOutputSchema = v.object({
  timestamp: v.string(),
  metrics: v.object({
    fs_size_bytes: v.number(),
    fs_avail_bytes: v.number(),
    fs_used_bytes: v.number(),
  }),
})

export type DiskUtilMetricsResponseOutput = v.InferOutput<
  typeof DiskUtilMetricsResponseOutputSchema
>

export const DiskAutoscaleConfigOutputSchema = v.object({
  growth_percent: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991))),
    v.description('Growth percentage for disk autoscaling'),
  ),
  min_increment_gb: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991))),
    v.description('Minimum increment size for disk autoscaling in GB'),
  ),
  max_size_gb: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991))),
    v.description('Maximum limit the disk size will grow to in GB'),
  ),
})

export type DiskAutoscaleConfigOutput = v.InferOutput<typeof DiskAutoscaleConfigOutputSchema>

export const StorageConfigResponseOutputSchema = v.object({
  fileSizeLimit: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
    v.minValue(-9007199254740991n),
    v.maxValue(9007199254740991n),
  ),
  features: v.object({
    imageTransformation: v.object({ enabled: v.boolean() }),
    s3Protocol: v.object({ enabled: v.boolean() }),
    purgeCache: v.object({ enabled: v.boolean() }),
    icebergCatalog: v.object({
      enabled: v.boolean(),
      maxNamespaces: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
      maxTables: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
      maxCatalogs: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    }),
    vectorBuckets: v.object({
      enabled: v.boolean(),
      maxBuckets: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
      maxIndexes: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
    }),
  }),
  capabilities: v.object({
    list_v2: v.boolean(),
    iceberg_catalog: v.boolean(),
    object_versioning: v.boolean(),
  }),
  external: v.object({ upstreamTarget: v.picklist(['main', 'canary']) }),
  migrationVersion: v.nullable(v.string()),
})

export type StorageConfigResponseOutput = v.InferOutput<typeof StorageConfigResponseOutputSchema>

export const UpdateStorageConfigBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      fileSizeLimit: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
        v.maxValue(536870912000n),
      ),
      features: v.partial(
        v.object({
          imageTransformation: v.object({ enabled: v.boolean() }),
          s3Protocol: v.object({ enabled: v.boolean() }),
          purgeCache: v.object({ enabled: v.boolean() }),
          icebergCatalog: v.object({
            enabled: v.boolean(),
            maxNamespaces: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(0),
              v.maxValue(9007199254740991),
            ),
            maxTables: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9007199254740991)),
            maxCatalogs: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(0),
              v.maxValue(9007199254740991),
            ),
          }),
          vectorBuckets: v.object({
            enabled: v.boolean(),
            maxBuckets: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(0),
              v.maxValue(9007199254740991),
            ),
            maxIndexes: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(0),
              v.maxValue(9007199254740991),
            ),
          }),
        }),
      ),
      external: v.object({ upstreamTarget: v.picklist(['main', 'canary']) }),
    }),
  ),
  v.metadata({
    examples: [{ fileSizeLimit: 10485760, features: { imageTransformation: { enabled: true } } }],
  }),
)

export type UpdateStorageConfigBody = v.InferOutput<typeof UpdateStorageConfigBodySchema>

export const V1PgbouncerConfigResponseOutputSchema = v.partial(
  v.object({
    default_pool_size: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-9007199254740991),
      v.maxValue(9007199254740991),
    ),
    ignore_startup_parameters: v.string(),
    max_client_conn: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-9007199254740991),
      v.maxValue(9007199254740991),
    ),
    pool_mode: v.picklist(['transaction', 'session', 'statement']),
    connection_string: v.string(),
    server_idle_timeout: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-9007199254740991),
      v.maxValue(9007199254740991),
    ),
    server_lifetime: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-9007199254740991),
      v.maxValue(9007199254740991),
    ),
    query_wait_timeout: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-9007199254740991),
      v.maxValue(9007199254740991),
    ),
    reserve_pool_size: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-9007199254740991),
      v.maxValue(9007199254740991),
    ),
  }),
)

export type V1PgbouncerConfigResponseOutput = v.InferOutput<
  typeof V1PgbouncerConfigResponseOutputSchema
>

export const SupavisorConfigResponseOutputSchema = v.object({
  identifier: v.string(),
  database_type: v.picklist(['PRIMARY', 'READ_REPLICA']),
  is_using_scram_auth: v.boolean(),
  db_user: v.string(),
  db_host: v.string(),
  db_port: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-9007199254740991),
    v.maxValue(9007199254740991),
  ),
  db_name: v.string(),
  connection_string: v.string(),
  connectionString: v.pipe(v.string(), v.description('Use connection_string instead')),
  default_pool_size: v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
  ),
  max_client_conn: v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
  ),
  pool_mode: v.picklist(['transaction', 'session']),
})

export type SupavisorConfigResponseOutput = v.InferOutput<
  typeof SupavisorConfigResponseOutputSchema
>

export const UpdateSupavisorConfigBodySchema = v.pipe(
  v.partial(
    v.object({
      default_pool_size: v.nullable(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(3000)),
      ),
      pool_mode: v.pipe(
        v.picklist(['transaction', 'session']),
        v.description('Dedicated pooler mode for the project'),
      ),
    }),
  ),
  v.metadata({ examples: [{ default_pool_size: 25, pool_mode: 'transaction' }] }),
)

export type UpdateSupavisorConfigBody = v.InferOutput<typeof UpdateSupavisorConfigBodySchema>

export const UpdateSupavisorConfigResponseOutputSchema = v.object({
  default_pool_size: v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(9007199254740991)),
  ),
  pool_mode: v.string(),
})

export type UpdateSupavisorConfigResponseOutput = v.InferOutput<
  typeof UpdateSupavisorConfigResponseOutputSchema
>

export const PostgresConfigResponseOutputSchema = v.partial(
  v.object({
    effective_cache_size: v.string(),
    logical_decoding_work_mem: v.string(),
    'pg_stat_statements.max': v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(45000)),
    'pg_net.batch_size': v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
    autovacuum_max_workers: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(262143)),
    autovacuum_work_mem: v.string(),
    'cron.log_statement': v.boolean(),
    log_autovacuum_min_duration: v.pipe(
      v.pipe(v.string(), v.regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)),
      v.description('Default unit: ms'),
    ),
    log_checkpoints: v.boolean(),
    log_connections: v.boolean(),
    log_disconnections: v.boolean(),
    log_duration: v.boolean(),
    log_lock_waits: v.boolean(),
    log_recovery_conflict_waits: v.boolean(),
    log_replication_commands: v.boolean(),
    log_startup_progress_interval: v.pipe(
      v.pipe(v.string(), v.regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)),
      v.description('Default unit: ms'),
    ),
    log_temp_files: v.string(),
    maintenance_work_mem: v.string(),
    track_activity_query_size: v.string(),
    max_connections: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(262143)),
    max_locks_per_transaction: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(10),
      v.maxValue(2147483640),
    ),
    max_logical_replication_workers: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(262143),
    ),
    max_parallel_maintenance_workers: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(1024),
    ),
    max_parallel_workers: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1024)),
    max_parallel_workers_per_gather: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(1024),
    ),
    max_replication_slots: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-9007199254740991),
      v.maxValue(9007199254740991),
    ),
    max_slot_wal_keep_size: v.string(),
    max_standby_archive_delay: v.string(),
    max_standby_streaming_delay: v.string(),
    max_sync_workers_per_subscription: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(0),
      v.maxValue(262143),
    ),
    max_wal_size: v.string(),
    max_wal_senders: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-9007199254740991),
      v.maxValue(9007199254740991),
    ),
    max_worker_processes: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(262143)),
    session_replication_role: v.picklist(['origin', 'replica', 'local']),
    shared_buffers: v.string(),
    statement_timeout: v.pipe(
      v.pipe(v.string(), v.regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)),
      v.description('Default unit: ms'),
    ),
    track_commit_timestamp: v.boolean(),
    wal_keep_size: v.string(),
    wal_sender_timeout: v.pipe(
      v.pipe(v.string(), v.regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)),
      v.description('Default unit: ms'),
    ),
    work_mem: v.string(),
    checkpoint_timeout: v.pipe(
      v.pipe(v.string(), v.regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)),
      v.description('Default unit: s'),
    ),
    hot_standby_feedback: v.boolean(),
  }),
)

export type PostgresConfigResponseOutput = v.InferOutput<typeof PostgresConfigResponseOutputSchema>

export const UpdatePostgresConfigBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      effective_cache_size: v.string(),
      logical_decoding_work_mem: v.string(),
      'pg_stat_statements.max': v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(45000)),
      'pg_net.batch_size': v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
      autovacuum_max_workers: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(262143)),
      autovacuum_work_mem: v.string(),
      'cron.log_statement': v.boolean(),
      log_autovacuum_min_duration: v.pipe(
        v.pipe(v.string(), v.regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)),
        v.description('Default unit: ms'),
      ),
      log_checkpoints: v.boolean(),
      log_connections: v.boolean(),
      log_disconnections: v.boolean(),
      log_duration: v.boolean(),
      log_lock_waits: v.boolean(),
      log_recovery_conflict_waits: v.boolean(),
      log_replication_commands: v.boolean(),
      log_startup_progress_interval: v.pipe(
        v.pipe(v.string(), v.regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)),
        v.description('Default unit: ms'),
      ),
      log_temp_files: v.string(),
      maintenance_work_mem: v.string(),
      track_activity_query_size: v.string(),
      max_connections: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(262143)),
      max_locks_per_transaction: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(10),
        v.maxValue(2147483640),
      ),
      max_logical_replication_workers: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(262143),
      ),
      max_parallel_maintenance_workers: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(1024),
      ),
      max_parallel_workers: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1024)),
      max_parallel_workers_per_gather: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(1024),
      ),
      max_replication_slots: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-9007199254740991),
        v.maxValue(9007199254740991),
      ),
      max_slot_wal_keep_size: v.string(),
      max_standby_archive_delay: v.string(),
      max_standby_streaming_delay: v.string(),
      max_sync_workers_per_subscription: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(0),
        v.maxValue(262143),
      ),
      max_wal_size: v.string(),
      max_wal_senders: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-9007199254740991),
        v.maxValue(9007199254740991),
      ),
      max_worker_processes: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(262143)),
      session_replication_role: v.picklist(['origin', 'replica', 'local']),
      shared_buffers: v.string(),
      statement_timeout: v.pipe(
        v.pipe(v.string(), v.regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)),
        v.description('Default unit: ms'),
      ),
      track_commit_timestamp: v.boolean(),
      wal_keep_size: v.string(),
      wal_sender_timeout: v.pipe(
        v.pipe(v.string(), v.regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)),
        v.description('Default unit: ms'),
      ),
      work_mem: v.string(),
      checkpoint_timeout: v.pipe(
        v.pipe(v.string(), v.regex(/^(-?[0-9]+(?:\.[0-9]+)?)(us|ms|s|min|h|d)?$/)),
        v.description('Default unit: s'),
      ),
      hot_standby_feedback: v.boolean(),
      restart_database: v.boolean(),
    }),
  ),
  v.metadata({
    examples: [
      {
        max_connections: 120,
        shared_buffers: '256MB',
        work_mem: '4MB',
        statement_timeout: '60000ms',
      },
    ],
  }),
)

export type UpdatePostgresConfigBody = v.InferOutput<typeof UpdatePostgresConfigBodySchema>

export const RealtimeConfigResponseOutputSchema = v.object({
  private_only: v.pipe(
    v.nullable(v.boolean()),
    v.description('Whether to only allow private channels'),
  ),
  connection_pool: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
    v.description('Sets connection pool size for Realtime Authorization'),
  ),
  postgres_changes_pool: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
    v.description('Sets connection pool size used to create Postgres Changes subscriptions'),
  ),
  max_concurrent_users: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(300000))),
    v.description('Sets maximum number of concurrent users rate limit'),
  ),
  max_events_per_second: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50000))),
    v.description('Sets maximum number of events per second rate per channel limit'),
  ),
  max_bytes_per_second: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000000))),
    v.description('Sets maximum number of bytes per second rate per channel limit'),
  ),
  max_channels_per_client: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000))),
    v.description('Sets maximum number of channels per client rate limit'),
  ),
  max_joins_per_second: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5000))),
    v.description('Sets maximum number of joins per second rate limit'),
  ),
  max_presence_events_per_second: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5000))),
    v.description('Sets maximum number of presence events per second rate limit'),
  ),
  max_payload_size_in_kb: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000))),
    v.description('Sets maximum number of payload size in KB rate limit'),
  ),
  suspend: v.pipe(
    v.nullable(v.boolean()),
    v.description(
      'Disables the Realtime service for this project when true. Set to false to re-enable it.',
    ),
  ),
  presence_enabled: v.pipe(v.boolean(), v.description('Whether to enable presence')),
  admin_suspended_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('If set, the Realtime service has been suspended by an admin.'),
  ),
})

export type RealtimeConfigResponseOutput = v.InferOutput<typeof RealtimeConfigResponseOutputSchema>

export const UpdateRealtimeConfigBodySchema = v.pipe(
  v.partial(
    v.strictObject({
      private_only: v.pipe(v.boolean(), v.description('Whether to only allow private channels')),
      connection_pool: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description('Sets connection pool size for Realtime Authorization'),
      ),
      postgres_changes_pool: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        v.description('Sets connection pool size used to create Postgres Changes subscriptions'),
      ),
      max_concurrent_users: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(300000)),
        v.description('Sets maximum number of concurrent users rate limit'),
      ),
      max_events_per_second: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50000)),
        v.description('Sets maximum number of events per second rate per channel limit'),
      ),
      max_bytes_per_second: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000000)),
        v.description('Sets maximum number of bytes per second rate per channel limit'),
      ),
      max_channels_per_client: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
        v.description('Sets maximum number of channels per client rate limit'),
      ),
      max_joins_per_second: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5000)),
        v.description('Sets maximum number of joins per second rate limit'),
      ),
      max_presence_events_per_second: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5000)),
        v.description('Sets maximum number of presence events per second rate limit'),
      ),
      max_payload_size_in_kb: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
        v.description('Sets maximum number of payload size in KB rate limit'),
      ),
      suspend: v.pipe(
        v.boolean(),
        v.description(
          'Disables the Realtime service for this project when true. Set to false to re-enable it.',
        ),
      ),
      presence_enabled: v.pipe(v.boolean(), v.description('Whether to enable presence')),
    }),
  ),
  v.metadata({
    examples: [{ private_only: false, max_concurrent_users: 1000, max_channels_per_client: 100 }],
  }),
)

export type UpdateRealtimeConfigBody = v.InferOutput<typeof UpdateRealtimeConfigBodySchema>

export const CreateProviderBodySchema = v.pipe(
  v.object({
    type: v.pipe(v.literal('saml'), v.description('What type of provider will be created')),
    metadata_xml: v.optional(v.string()),
    metadata_url: v.optional(v.string()),
    domains: v.optional(v.array(v.string())),
    attribute_mapping: v.optional(
      v.object({
        keys: v.record(
          v.string(),
          v.partial(
            v.object({
              name: v.string(),
              names: v.array(v.string()),
              array: v.boolean(),
              default: v.union([v.partial(v.object({})), v.number(), v.string(), v.boolean()]),
            }),
          ),
        ),
      }),
    ),
    name_id_format: v.optional(
      v.picklist([
        'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
        'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
        'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
        'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
      ]),
    ),
    dedicated_scope: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "When `true`, the provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in the project. The same signing key is still used. This cannot be changed once the provider is created.",
        ),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type CreateProviderBody = v.InferOutput<typeof CreateProviderBodySchema>

export const CreateProviderResponseOutputSchema = v.object({
  id: v.string(),
  domains: v.optional(
    v.array(
      v.partial(v.object({ domain: v.string(), created_at: v.string(), updated_at: v.string() })),
    ),
  ),
  created_at: v.optional(v.string()),
  updated_at: v.optional(v.string()),
  saml: v.optional(
    v.object({
      entity_id: v.string(),
      metadata_url: v.optional(v.string()),
      metadata_xml: v.optional(v.string()),
      attribute_mapping: v.optional(
        v.object({
          keys: v.record(
            v.string(),
            v.partial(
              v.object({
                name: v.string(),
                names: v.array(v.string()),
                array: v.boolean(),
                default: v.union([v.partial(v.object({})), v.number(), v.string(), v.boolean()]),
              }),
            ),
          ),
        }),
      ),
      name_id_format: v.optional(
        v.picklist([
          'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
          'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
          'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
          'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
        ]),
      ),
      dedicated_scope: v.optional(v.nullable(v.boolean())),
    }),
  ),
})

export type CreateProviderResponseOutput = v.InferOutput<typeof CreateProviderResponseOutputSchema>

export const ListProvidersResponseOutputSchema = v.object({
  items: v.array(
    v.object({
      id: v.string(),
      domains: v.optional(
        v.array(
          v.partial(
            v.object({ domain: v.string(), created_at: v.string(), updated_at: v.string() }),
          ),
        ),
      ),
      created_at: v.optional(v.string()),
      updated_at: v.optional(v.string()),
      saml: v.optional(
        v.object({
          entity_id: v.string(),
          metadata_url: v.optional(v.string()),
          metadata_xml: v.optional(v.string()),
          attribute_mapping: v.optional(
            v.object({
              keys: v.record(
                v.string(),
                v.partial(
                  v.object({
                    name: v.string(),
                    names: v.array(v.string()),
                    array: v.boolean(),
                    default: v.union([
                      v.partial(v.object({})),
                      v.number(),
                      v.string(),
                      v.boolean(),
                    ]),
                  }),
                ),
              ),
            }),
          ),
          name_id_format: v.optional(
            v.picklist([
              'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
              'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
              'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
              'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
            ]),
          ),
          dedicated_scope: v.optional(v.nullable(v.boolean())),
        }),
      ),
    }),
  ),
})

export type ListProvidersResponseOutput = v.InferOutput<typeof ListProvidersResponseOutputSchema>

export const GetProviderResponseOutputSchema = v.object({
  id: v.string(),
  domains: v.optional(
    v.array(
      v.partial(v.object({ domain: v.string(), created_at: v.string(), updated_at: v.string() })),
    ),
  ),
  created_at: v.optional(v.string()),
  updated_at: v.optional(v.string()),
  saml: v.optional(
    v.object({
      entity_id: v.string(),
      metadata_url: v.optional(v.string()),
      metadata_xml: v.optional(v.string()),
      attribute_mapping: v.optional(
        v.object({
          keys: v.record(
            v.string(),
            v.partial(
              v.object({
                name: v.string(),
                names: v.array(v.string()),
                array: v.boolean(),
                default: v.union([v.partial(v.object({})), v.number(), v.string(), v.boolean()]),
              }),
            ),
          ),
        }),
      ),
      name_id_format: v.optional(
        v.picklist([
          'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
          'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
          'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
          'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
        ]),
      ),
      dedicated_scope: v.optional(v.nullable(v.boolean())),
    }),
  ),
})

export type GetProviderResponseOutput = v.InferOutput<typeof GetProviderResponseOutputSchema>

export const UpdateProviderBodySchema = v.pipe(
  v.partial(
    v.object({
      metadata_xml: v.string(),
      metadata_url: v.string(),
      domains: v.array(v.string()),
      attribute_mapping: v.object({
        keys: v.record(
          v.string(),
          v.partial(
            v.object({
              name: v.string(),
              names: v.array(v.string()),
              array: v.boolean(),
              default: v.union([v.partial(v.object({})), v.number(), v.string(), v.boolean()]),
            }),
          ),
        ),
      }),
      name_id_format: v.picklist([
        'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
        'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
        'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
        'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
      ]),
    }),
  ),
  v.metadata({
    examples: [
      {
        metadata_url: 'https://sso.acme.com/metadata.xml',
        domains: ['acme.com', 'contractors.acme.com'],
      },
    ],
  }),
)

export type UpdateProviderBody = v.InferOutput<typeof UpdateProviderBodySchema>

export const UpdateProviderResponseOutputSchema = v.object({
  id: v.string(),
  domains: v.optional(
    v.array(
      v.partial(v.object({ domain: v.string(), created_at: v.string(), updated_at: v.string() })),
    ),
  ),
  created_at: v.optional(v.string()),
  updated_at: v.optional(v.string()),
  saml: v.optional(
    v.object({
      entity_id: v.string(),
      metadata_url: v.optional(v.string()),
      metadata_xml: v.optional(v.string()),
      attribute_mapping: v.optional(
        v.object({
          keys: v.record(
            v.string(),
            v.partial(
              v.object({
                name: v.string(),
                names: v.array(v.string()),
                array: v.boolean(),
                default: v.union([v.partial(v.object({})), v.number(), v.string(), v.boolean()]),
              }),
            ),
          ),
        }),
      ),
      name_id_format: v.optional(
        v.picklist([
          'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
          'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
          'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
          'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
        ]),
      ),
    }),
  ),
})

export type UpdateProviderResponseOutput = v.InferOutput<typeof UpdateProviderResponseOutputSchema>

export const DeleteProviderResponseOutputSchema = v.object({
  id: v.string(),
  domains: v.optional(
    v.array(
      v.partial(v.object({ domain: v.string(), created_at: v.string(), updated_at: v.string() })),
    ),
  ),
  created_at: v.optional(v.string()),
  updated_at: v.optional(v.string()),
  saml: v.optional(
    v.object({
      entity_id: v.string(),
      metadata_url: v.optional(v.string()),
      metadata_xml: v.optional(v.string()),
      attribute_mapping: v.optional(
        v.object({
          keys: v.record(
            v.string(),
            v.partial(
              v.object({
                name: v.string(),
                names: v.array(v.string()),
                array: v.boolean(),
                default: v.union([v.partial(v.object({})), v.number(), v.string(), v.boolean()]),
              }),
            ),
          ),
        }),
      ),
      name_id_format: v.optional(
        v.picklist([
          'urn:oasis:names:tc:SAML:1.1:nameid-format:unspecified',
          'urn:oasis:names:tc:SAML:2.0:nameid-format:transient',
          'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
          'urn:oasis:names:tc:SAML:2.0:nameid-format:persistent',
        ]),
      ),
      dedicated_scope: v.optional(v.nullable(v.boolean())),
    }),
  ),
})

export type DeleteProviderResponseOutput = v.InferOutput<typeof DeleteProviderResponseOutputSchema>

export const V1BackupsResponseOutputSchema = v.object({
  region: v.string(),
  walg_enabled: v.boolean(),
  pitr_enabled: v.boolean(),
  backups: v.array(
    v.object({
      id: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-9007199254740991),
        v.maxValue(9007199254740991),
      ),
      is_physical_backup: v.boolean(),
      status: v.picklist(['COMPLETED', 'FAILED', 'PENDING', 'REMOVED', 'ARCHIVED', 'CANCELLED']),
      inserted_at: v.string(),
    }),
  ),
  physical_backup_data: v.partial(
    v.object({
      earliest_physical_backup_date_unix: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-9007199254740991),
        v.maxValue(9007199254740991),
      ),
      latest_physical_backup_date_unix: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-9007199254740991),
        v.maxValue(9007199254740991),
      ),
    }),
  ),
})

export type V1BackupsResponseOutput = v.InferOutput<typeof V1BackupsResponseOutputSchema>

export const V1RestorePitrBodySchema = v.pipe(
  v.object({
    recovery_time_target_unix: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(0n),
      v.maxValue(9007199254740991n),
    ),
  }),
  v.metadata({ examples: [{ recovery_time_target_unix: 1740787200 }] }),
)

export type V1RestorePitrBody = v.InferOutput<typeof V1RestorePitrBodySchema>

export const V1RestorePointPostBodySchema = v.pipe(
  v.object({ name: v.pipe(v.string(), v.maxCodePoints(20)) }),
  v.metadata({ examples: [{ name: 'before-upgrade' }] }),
)

export type V1RestorePointPostBody = v.InferOutput<typeof V1RestorePointPostBodySchema>

export const V1RestorePointResponseSchema = v.object({
  name: v.string(),
  status: v.picklist(['AVAILABLE', 'PENDING', 'REMOVED', 'FAILED']),
  completed_on: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type V1RestorePointResponse = v.InferOutput<typeof V1RestorePointResponseSchema>

export const V1RestoreBackupBodySchema = v.pipe(
  v.object({
    id: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-9007199254740991),
      v.maxValue(9007199254740991),
    ),
  }),
  v.metadata({ examples: [{ id: 12345 }] }),
)

export type V1RestoreBackupBody = v.InferOutput<typeof V1RestoreBackupBodySchema>

export const V1BackupScheduleResponseOutputSchema = v.object({
  schedule_for: v.pipe(
    v.pipe(v.string(), v.regex(/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?$/)),
    v.description('Time of day to schedule daily backups, in UTC. Format: HH:MM:SS.'),
    v.metadata({ examples: ['04:00:00'] }),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Timestamp of when the backup schedule was last updated.'),
    v.metadata({ examples: ['2026-05-04T14:40:44+00:00'] }),
  ),
})

export type V1BackupScheduleResponseOutput = v.InferOutput<
  typeof V1BackupScheduleResponseOutputSchema
>

export const V1UpdateBackupScheduleBodySchema = v.pipe(
  v.object({
    schedule_for: v.pipe(
      v.pipe(v.string(), v.regex(/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?$/)),
      v.description('Time of day to schedule daily backups, in UTC. Format: HH:MM:SS.'),
      v.metadata({ examples: ['04:00:00'] }),
    ),
  }),
  v.metadata({ examples: [{ schedule_for: '04:00:00' }] }),
)

export type V1UpdateBackupScheduleBody = v.InferOutput<typeof V1UpdateBackupScheduleBodySchema>

export const V1UndoBodySchema = v.pipe(
  v.object({ name: v.pipe(v.string(), v.maxCodePoints(20)) }),
  v.metadata({ examples: [{ name: 'before-upgrade' }] }),
)

export type V1UndoBody = v.InferOutput<typeof V1UndoBodySchema>

export const V1ListEntitlementsResponseOutputSchema = v.object({
  entitlements: v.array(
    v.object({
      feature: v.object({
        key: v.picklist([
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
        type: v.picklist(['boolean', 'numeric', 'set']),
      }),
      hasAccess: v.boolean(),
      type: v.picklist(['boolean', 'numeric', 'set']),
      config: v.union([
        v.object({ enabled: v.boolean() }),
        v.object({
          enabled: v.boolean(),
          value: v.number(),
          unlimited: v.boolean(),
          unit: v.string(),
        }),
        v.object({ enabled: v.boolean(), set: v.array(v.string()) }),
      ]),
    }),
  ),
})

export type V1ListEntitlementsResponseOutput = v.InferOutput<
  typeof V1ListEntitlementsResponseOutputSchema
>

export const V1OrganizationMemberResponseOutputSchema = v.object({
  user_id: v.string(),
  user_name: v.string(),
  email: v.optional(v.string()),
  role_name: v.optional(v.string()),
  mfa_enabled: v.boolean(),
  avatar_url: v.nullable(v.string()),
})

export type V1OrganizationMemberResponseOutput = v.InferOutput<
  typeof V1OrganizationMemberResponseOutputSchema
>

export const V1OrganizationSlugResponseOutputSchema = v.object({
  id: v.string(),
  name: v.string(),
  plan: v.optional(v.picklist(['free', 'pro', 'team', 'enterprise', 'platform'])),
  opt_in_tags: v.array(
    v.picklist(['AI_SQL_GENERATOR_OPT_IN', 'AI_DATA_GENERATOR_OPT_IN', 'AI_LOG_GENERATOR_OPT_IN']),
  ),
  allowed_release_channels: v.array(
    v.picklist(['internal', 'alpha', 'beta', 'ga', 'withdrawn', 'preview']),
  ),
})

export type V1OrganizationSlugResponseOutput = v.InferOutput<
  typeof V1OrganizationSlugResponseOutputSchema
>

export const OrganizationProjectClaimResponseOutputSchema = v.object({
  project: v.object({ ref: v.string(), name: v.string() }),
  preview: v.object({
    valid: v.boolean(),
    warnings: v.array(v.object({ key: v.string(), message: v.string() })),
    errors: v.array(v.object({ key: v.string(), message: v.string() })),
    info: v.array(v.object({ key: v.string(), message: v.string() })),
    members_exceeding_free_project_limit: v.array(
      v.object({ name: v.string(), limit: v.number() }),
    ),
    source_subscription_plan: v.picklist(['free', 'pro', 'team', 'enterprise', 'platform']),
    target_subscription_plan: v.nullable(
      v.picklist(['free', 'pro', 'team', 'enterprise', 'platform']),
    ),
  }),
  expires_at: v.string(),
  created_at: v.string(),
  created_by: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
})

export type OrganizationProjectClaimResponseOutput = v.InferOutput<
  typeof OrganizationProjectClaimResponseOutputSchema
>

export const OrganizationProjectsResponseOutputSchema = v.object({
  projects: v.array(
    v.object({
      ref: v.string(),
      name: v.string(),
      cloud_provider: v.string(),
      region: v.string(),
      is_branch: v.boolean(),
      status: v.picklist([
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
      inserted_at: v.string(),
      databases: v.array(
        v.object({
          infra_compute_size: v.optional(
            v.picklist([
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
            ]),
          ),
          region: v.string(),
          status: v.picklist([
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
          cloud_provider: v.string(),
          identifier: v.string(),
          type: v.picklist(['PRIMARY', 'READ_REPLICA']),
          disk_volume_size_gb: v.optional(v.number()),
          disk_type: v.optional(v.picklist(['gp3', 'io2'])),
          disk_throughput_mbps: v.optional(v.number()),
          disk_last_modified_at: v.optional(v.string()),
        }),
      ),
    }),
  ),
  pagination: v.object({
    count: v.pipe(
      v.number(),
      v.description('Total number of projects. Use this to calculate the total number of pages.'),
    ),
    limit: v.pipe(v.number(), v.description('Maximum number of projects per page')),
    offset: v.pipe(v.number(), v.description('Number of projects skipped in this response')),
  }),
})

export type OrganizationProjectsResponseOutput = v.InferOutput<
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

export const getV1BranchesBranchIdOrRefHandler = defineHandler({
  param: v.object({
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
  response: BranchDetailResponseOutputSchema,
})

export const deleteV1BranchesBranchIdOrRefHandler = defineHandler({
  param: v.object({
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
  query: v.partial(v.object({ force: v.pipe(v.string(), v.metadata({ examples: [false] })) })),
  response: BranchDeleteResponseOutputSchema,
})

export const patchV1BranchesBranchIdOrRefHandler = defineHandler({
  param: v.object({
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
  json: UpdateBranchBodySchema,
  response: BranchResponseOutputSchema,
})

export const postV1BranchesBranchIdOrRefPushHandler = defineHandler({
  param: v.object({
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
  json: BranchActionBodySchema,
  response: BranchUpdateResponseOutputSchema,
})

export const postV1BranchesBranchIdOrRefMergeHandler = defineHandler({
  param: v.object({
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
  json: BranchActionBodySchema,
  response: BranchUpdateResponseOutputSchema,
})

export const postV1BranchesBranchIdOrRefResetHandler = defineHandler({
  param: v.object({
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
  json: BranchActionBodySchema,
  response: BranchUpdateResponseOutputSchema,
})

export const postV1BranchesBranchIdOrRefRestoreHandler = defineHandler({
  param: v.object({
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
  response: BranchRestoreResponseOutputSchema,
})

export const getV1BranchesBranchIdOrRefDiffHandler = defineHandler({
  param: v.object({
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
  query: v.partial(
    v.object({
      included_schemas: v.pipe(v.string(), v.metadata({ examples: ['public,auth'] })),
      pgdelta: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
    }),
  ),
})

export const getV1ProjectsHandler = defineHandler({
  response: v.array(V1ProjectWithDatabaseResponseOutputSchema),
})

export const postV1ProjectsHandler = defineHandler({
  json: V1CreateProjectBodySchema,
  response: V1ProjectResponseOutputSchema,
})

export const getV1ProjectsAvailableRegionsHandler = defineHandler({
  query: v.object({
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
  response: RegionsInfoV1OutputSchema,
})

export const getV1OrganizationsHandler = defineHandler({
  response: v.array(OrganizationResponseV1OutputSchema),
})

export const postV1OrganizationsHandler = defineHandler({
  json: CreateOrganizationV1Schema,
  response: OrganizationResponseV1OutputSchema,
})

export const getV1OauthAuthorizeHandler = defineHandler({
  query: v.object({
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
    state: v.optional(v.pipe(v.string(), v.metadata({ examples: ['st_9f4d3a206b2e4a7e8c91'] }))),
    response_mode: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
    code_challenge: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['Z_P4EKbGwIkA01e3Y5fp4tMCvn_Ae5nUw7qY7XwkTrQ'] })),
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
})

export const postV1OauthTokenHandler = defineHandler({
  form: OAuthTokenBodySchema,
  response: OAuthTokenResponseOutputSchema,
})

export const postV1OauthRevokeHandler = defineHandler({ json: OAuthRevokeTokenBodySchema })

export const getV1OauthAuthorizeProjectClaimHandler = defineHandler({
  query: v.object({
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
    state: v.optional(v.pipe(v.string(), v.metadata({ examples: ['st_9f4d3a206b2e4a7e8c91'] }))),
    response_mode: v.optional(v.pipe(v.string(), v.metadata({ examples: ['query'] }))),
    code_challenge: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['Z_P4EKbGwIkA01e3Y5fp4tMCvn_Ae5nUw7qY7XwkTrQ'] })),
    ),
    code_challenge_method: v.optional(
      v.pipe(v.picklist(['plain', 'sha256', 'S256']), v.metadata({ examples: ['S256'] })),
    ),
  }),
})

export const getV1SnippetsHandler = defineHandler({
  query: v.partial(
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
  response: SnippetListOutputSchema,
})

export const getV1SnippetsIdHandler = defineHandler({
  param: v.object({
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
  response: SnippetResponseOutputSchema,
})

export const getV1ProfileHandler = defineHandler({ response: V1ProfileResponseOutputSchema })

export const getV1ProjectsRefActionsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  query: v.partial(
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
  response: ListActionRunResponseOutputSchema,
})

export const headV1ProjectsRefActionsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
})

export const getV1ProjectsRefActionsRunIdHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
    run_id: v.pipe(v.string(), v.metadata({ examples: ['run_01hq3q9m7y5q7e4a7x2c8m1p4n'] })),
  }),
  response: ActionRunResponseOutputSchema,
})

export const patchV1ProjectsRefActionsRunIdStatusHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
    run_id: v.pipe(v.string(), v.metadata({ examples: ['run_01hq3q9m7y5q7e4a7x2c8m1p4n'] })),
  }),
  json: UpdateRunStatusBodySchema,
  response: UpdateRunStatusResponseOutputSchema,
})

export const getV1ProjectsRefActionsRunIdLogsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
    run_id: v.pipe(v.string(), v.metadata({ examples: ['run_01hq3q9m7y5q7e4a7x2c8m1p4n'] })),
  }),
})

export const getV1ProjectsRefApiKeysHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  query: v.partial(v.object({ reveal: v.pipe(v.string(), v.metadata({ examples: ['true'] })) })),
  response: v.array(ApiKeyResponseOutputSchema),
})

export const postV1ProjectsRefApiKeysHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  query: v.partial(v.object({ reveal: v.pipe(v.string(), v.metadata({ examples: ['true'] })) })),
  json: CreateApiKeyBodySchema,
  response: ApiKeyResponseOutputSchema,
})

export const getV1ProjectsRefApiKeysLegacyHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: LegacyApiKeysResponseOutputSchema,
})

export const putV1ProjectsRefApiKeysLegacyHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  query: v.object({ enabled: v.pipe(v.string(), v.metadata({ examples: ['true'] })) }),
  response: LegacyApiKeysResponseOutputSchema,
})

export const getV1ProjectsRefApiKeysIdHandler = defineHandler({
  param: v.object({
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
  query: v.partial(v.object({ reveal: v.pipe(v.string(), v.metadata({ examples: ['true'] })) })),
  response: ApiKeyResponseOutputSchema,
})

export const deleteV1ProjectsRefApiKeysIdHandler = defineHandler({
  param: v.object({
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
  query: v.partial(
    v.object({
      reveal: v.pipe(v.string(), v.metadata({ examples: [true] })),
      was_compromised: v.pipe(v.string(), v.metadata({ examples: [false] })),
      reason: v.pipe(v.string(), v.metadata({ examples: ['rotating_key'] })),
    }),
  ),
  response: ApiKeyResponseOutputSchema,
})

export const patchV1ProjectsRefApiKeysIdHandler = defineHandler({
  param: v.object({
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
  query: v.partial(v.object({ reveal: v.pipe(v.string(), v.metadata({ examples: ['true'] })) })),
  json: UpdateApiKeyBodySchema,
  response: ApiKeyResponseOutputSchema,
})

export const getV1ProjectsRefBranchesHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: v.array(BranchResponseOutputSchema),
})

export const postV1ProjectsRefBranchesHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: CreateBranchBodySchema,
  response: BranchResponseOutputSchema,
})

export const deleteV1ProjectsRefBranchesHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
})

export const getV1ProjectsRefBranchesNameHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['preview-login-page'] })),
  }),
  response: BranchResponseOutputSchema,
})

export const getV1ProjectsRefCustomHostnameHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: UpdateCustomHostnameResponseOutputSchema,
})

export const deleteV1ProjectsRefCustomHostnameHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  query: v.partial(v.object({ remove_addon: v.string() })),
})

export const postV1ProjectsRefCustomHostnameInitializeHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: UpdateCustomHostnameBodySchema,
  response: UpdateCustomHostnameResponseOutputSchema,
})

export const postV1ProjectsRefCustomHostnameReverifyHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: UpdateCustomHostnameResponseOutputSchema,
})

export const postV1ProjectsRefCustomHostnameActivateHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: UpdateCustomHostnameResponseOutputSchema,
})

export const getV1ProjectsRefJitAccessHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: v.union([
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
})

export const putV1ProjectsRefJitAccessHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: JitAccessRequestRequestSchema,
  response: v.union([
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
})

export const postV1ProjectsRefNetworkBansRetrieveHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: NetworkBanResponseOutputSchema,
})

export const postV1ProjectsRefNetworkBansRetrieveEnrichedHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: NetworkBanResponseEnrichedOutputSchema,
})

export const deleteV1ProjectsRefNetworkBansHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: RemoveNetworkBanRequestSchema,
})

export const getV1ProjectsRefNetworkRestrictionsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: NetworkRestrictionsResponseOutputSchema,
})

export const patchV1ProjectsRefNetworkRestrictionsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: NetworkRestrictionsPatchRequestSchema,
  response: NetworkRestrictionsV2ResponseOutputSchema,
})

export const postV1ProjectsRefNetworkRestrictionsApplyHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: NetworkRestrictionsRequestSchema,
  response: NetworkRestrictionsResponseOutputSchema,
})

export const postV1ProjectsRefNetworkRestrictionsReviewHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: NetworkRestrictionsReviewRequestSchema,
  response: NetworkRestrictionsResponseOutputSchema,
})

export const getV1ProjectsRefPgsodiumHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: PgsodiumConfigResponseOutputSchema,
})

export const putV1ProjectsRefPgsodiumHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: UpdatePgsodiumConfigBodySchema,
  response: PgsodiumConfigResponseOutputSchema,
})

export const getV1ProjectsRefPostgrestHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: PostgrestConfigWithJWTSecretResponseOutputSchema,
})

export const patchV1ProjectsRefPostgrestHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: V1UpdatePostgrestConfigBodySchema,
  response: V1PostgrestConfigResponseOutputSchema,
})

export const getV1ProjectsRefHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: V1ProjectWithDatabaseResponseOutputSchema,
})

export const deleteV1ProjectsRefHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: V1ProjectRefResponseOutputSchema,
})

export const patchV1ProjectsRefHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: V1UpdateProjectBodySchema,
  response: V1ProjectRefResponseOutputSchema,
})

export const getV1ProjectsRefSecretsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: v.array(SecretResponseOutputSchema),
})

export const postV1ProjectsRefSecretsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: CreateSecretBodySchema,
})

export const deleteV1ProjectsRefSecretsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: DeleteSecretsBodySchema,
})

export const getV1ProjectsRefSslEnforcementHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: SslEnforcementResponseOutputSchema,
})

export const putV1ProjectsRefSslEnforcementHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: SslEnforcementRequestSchema,
  response: SslEnforcementResponseOutputSchema,
})

export const getV1ProjectsRefTypesTypescriptHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  query: v.object({
    included_schemas: v.pipe(
      v.optional(v.string(), 'public'),
      v.metadata({ examples: ['public,auth'] }),
    ),
  }),
  response: TypescriptResponseOutputSchema,
})

export const getV1ProjectsRefVanitySubdomainHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: VanitySubdomainConfigResponseOutputSchema,
})

export const deleteV1ProjectsRefVanitySubdomainHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
})

export const postV1ProjectsRefVanitySubdomainCheckAvailabilityHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: VanitySubdomainBodySchema,
  response: SubdomainAvailabilityResponseOutputSchema,
})

export const postV1ProjectsRefVanitySubdomainActivateHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: VanitySubdomainBodySchema,
  response: ActivateVanitySubdomainResponseOutputSchema,
})

export const postV1ProjectsRefUpgradeHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: UpgradeDatabaseBodySchema,
  response: ProjectUpgradeInitiateResponseOutputSchema,
})

export const getV1ProjectsRefUpgradeEligibilityHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: ProjectUpgradeEligibilityResponseOutputSchema,
})

export const getV1ProjectsRefUpgradeStatusHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  query: v.partial(
    v.object({
      tracking_id: v.pipe(
        v.string(),
        v.metadata({ examples: ['9f4d3a20-6b2e-4a7e-8c91-1d5f3e7a2b4c'] }),
      ),
    }),
  ),
  response: DatabaseUpgradeStatusResponseOutputSchema,
})

export const getV1ProjectsRefReadonlyHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: ReadOnlyStatusResponseOutputSchema,
})

export const postV1ProjectsRefReadonlyTemporaryDisableHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
})

export const postV1ProjectsRefReadReplicasSetupHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: SetUpReadReplicaBodySchema,
})

export const postV1ProjectsRefReadReplicasRemoveHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: RemoveReadReplicaBodySchema,
})

export const getV1ProjectsRefHealthHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  query: v.object({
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  response: v.array(V1ServiceHealthResponseOutputSchema),
})

export const getV1ProjectsRefConfigAuthSigningKeysLegacyHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: SigningKeyResponseOutputSchema,
})

export const postV1ProjectsRefConfigAuthSigningKeysLegacyHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: SigningKeyResponseOutputSchema,
})

export const getV1ProjectsRefConfigAuthSigningKeysHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: SigningKeysResponseOutputSchema,
})

export const postV1ProjectsRefConfigAuthSigningKeysHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: CreateSigningKeyBodySchema,
  response: SigningKeyResponseOutputSchema,
})

export const getV1ProjectsRefConfigAuthSigningKeysIdHandler = defineHandler({
  param: v.object({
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
  response: SigningKeyResponseOutputSchema,
})

export const deleteV1ProjectsRefConfigAuthSigningKeysIdHandler = defineHandler({
  param: v.object({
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
  response: SigningKeyResponseOutputSchema,
})

export const patchV1ProjectsRefConfigAuthSigningKeysIdHandler = defineHandler({
  param: v.object({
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
  json: UpdateSigningKeyBodySchema,
  response: SigningKeyResponseOutputSchema,
})

export const getV1ProjectsRefConfigAuthHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: AuthConfigResponseOutputSchema,
})

export const patchV1ProjectsRefConfigAuthHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: UpdateAuthConfigBodySchema,
  response: AuthConfigResponseOutputSchema,
})

export const getV1ProjectsRefConfigAuthThirdPartyAuthHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: v.array(ThirdPartyAuthOutputSchema),
})

export const postV1ProjectsRefConfigAuthThirdPartyAuthHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: CreateThirdPartyAuthBodySchema,
  response: ThirdPartyAuthOutputSchema,
})

export const getV1ProjectsRefConfigAuthThirdPartyAuthTpaIdHandler = defineHandler({
  param: v.object({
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
  response: ThirdPartyAuthOutputSchema,
})

export const deleteV1ProjectsRefConfigAuthThirdPartyAuthTpaIdHandler = defineHandler({
  param: v.object({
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
  response: ThirdPartyAuthOutputSchema,
})

export const postV1ProjectsRefPauseHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
})

export const postV1ProjectsRefRestartHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
})

export const getV1ProjectsRefRestoreHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: GetProjectAvailableRestoreVersionsResponseOutputSchema,
})

export const postV1ProjectsRefRestoreHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
})

export const postV1ProjectsRefRestoreCancelHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
})

export const getV1ProjectsRefBillingAddonsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: ListProjectAddonsResponseOutputSchema,
})

export const patchV1ProjectsRefBillingAddonsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: ApplyProjectAddonBodySchema,
})

export const deleteV1ProjectsRefBillingAddonsAddonVariantHandler = defineHandler({
  param: v.object({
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
})

export const getV1ProjectsRefClaimTokenHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: ProjectClaimTokenResponseOutputSchema,
})

export const postV1ProjectsRefClaimTokenHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: CreateProjectClaimTokenResponseOutputSchema,
})

export const deleteV1ProjectsRefClaimTokenHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
})

export const getV1ProjectsRefAdvisorsPerformanceHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: V1ProjectAdvisorsResponseOutputSchema,
})

export const getV1ProjectsRefAdvisorsSecurityHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  query: v.partial(
    v.object({ lint_type: v.pipe(v.literal('sql'), v.metadata({ examples: ['sql'] })) }),
  ),
  response: V1ProjectAdvisorsResponseOutputSchema,
})

export const getV1ProjectsRefAnalyticsEndpointsLogsAllHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
})

export const getV1ProjectsRefAnalyticsEndpointsLogsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  query: v.partial(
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
  response: AnalyticsResponseOutputSchema,
})

export const postV1ProjectsRefAnalyticsEndpointsLogsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: V1PostProjectLogsBodySchema,
  response: AnalyticsResponseOutputSchema,
})

export const getV1ProjectsRefAnalyticsEndpointsUsageApiCountsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  query: v.partial(
    v.object({
      interval: v.pipe(
        v.picklist(['15min', '30min', '1hr', '3hr', '1day', '3day', '7day']),
        v.metadata({ examples: ['1day'] }),
      ),
    }),
  ),
  response: V1GetUsageApiCountResponseOutputSchema,
})

export const getV1ProjectsRefAnalyticsEndpointsUsageApiRequestsCountHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: V1GetUsageApiRequestsCountResponseOutputSchema,
})

export const getV1ProjectsRefAnalyticsEndpointsFunctionsCombinedStatsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  query: v.object({
    interval: v.pipe(
      v.picklist(['15min', '1hr', '3hr', '1day']),
      v.metadata({ examples: ['1hr'] }),
    ),
    function_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['3c078cce-ad70-4148-9f37-4da362789053'] }),
    ),
  }),
  response: AnalyticsResponseOutputSchema,
})

export const getV1ProjectsRefAnalyticsEndpointsMetricsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
})

export const postV1ProjectsRefCliLoginRoleHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: CreateRoleBodySchema,
  response: CreateRoleResponseOutputSchema,
})

export const deleteV1ProjectsRefCliLoginRoleHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: DeleteRolesResponseOutputSchema,
})

export const getV1ProjectsRefDatabaseMigrationsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: V1ListMigrationsResponseOutputSchema,
})

export const putV1ProjectsRefDatabaseMigrationsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: V1UpsertMigrationBodySchema,
})

export const postV1ProjectsRefDatabaseMigrationsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  header: v.partial(v.object({ 'idempotency-key': v.string() })),
  json: V1CreateMigrationBodySchema,
})

export const deleteV1ProjectsRefDatabaseMigrationsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  query: v.object({
    gte: v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['20250312000000'] })),
  }),
})

export const getV1ProjectsRefDatabaseMigrationsVersionHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
    version: v.pipe(
      v.pipe(v.string(), v.regex(/^\d+$/)),
      v.metadata({ examples: ['20250312000000'] }),
    ),
  }),
  response: V1GetMigrationResponseOutputSchema,
})

export const patchV1ProjectsRefDatabaseMigrationsVersionHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
    version: v.pipe(
      v.pipe(v.string(), v.regex(/^\d+$/)),
      v.metadata({ examples: ['20250312000000'] }),
    ),
  }),
  json: V1PatchMigrationBodySchema,
})

export const postV1ProjectsRefDatabaseQueryHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: V1RunQueryBodySchema,
})

export const postV1ProjectsRefDatabaseQueryReadOnlyHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: V1ReadOnlyQueryBodySchema,
})

export const postV1ProjectsRefDatabaseWebhooksEnableHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
})

export const getV1ProjectsRefDatabaseContextHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: GetProjectDbMetadataResponseOutputSchema,
})

export const patchV1ProjectsRefDatabasePasswordHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: V1UpdatePasswordBodySchema,
  response: V1UpdatePasswordResponseOutputSchema,
})

export const getV1ProjectsRefDatabaseJitHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: JitAccessResponseOutputSchema,
})

export const putV1ProjectsRefDatabaseJitHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: UpdateJitAccessBodySchema,
  response: JitAccessResponseOutputSchema,
})

export const postV1ProjectsRefDatabaseJitHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: AuthorizeJitAccessBodySchema,
  response: JitAuthorizeAccessResponseOutputSchema,
})

export const getV1ProjectsRefDatabaseJitListHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: JitListAccessResponseOutputSchema,
})

export const postV1ProjectsRefDatabaseJitInviteHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: InviteExternalUserJitAccessBodySchema,
  response: InviteExternalUserJitResponseOutputSchema,
})

export const postV1ProjectsRefDatabaseJitInviteAcceptHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: AcceptInviteExternalUserJitAccessBodySchema,
  response: JitAccessResponseOutputSchema,
})

export const deleteV1ProjectsRefDatabaseJitInviteInviteIdHandler = defineHandler({
  param: v.object({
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
})

export const deleteV1ProjectsRefDatabaseJitUserIdHandler = defineHandler({
  param: v.object({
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
})

export const getV1ProjectsRefDatabaseOpenapiHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  query: v.object({ schema: v.optional(v.string(), 'public') }),
  response: v.object({}),
})

export const getV1ProjectsRefFunctionsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: v.array(FunctionResponseOutputSchema),
})

export const putV1ProjectsRefFunctionsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: BulkUpdateFunctionBodySchema,
  response: BulkUpdateFunctionResponseOutputSchema,
})

export const postV1ProjectsRefFunctionsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  query: v.partial(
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
  json: V1CreateFunctionBodySchema,
  response: FunctionResponseOutputSchema,
})

export const deleteV1ProjectsRefFunctionsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
})

export const postV1ProjectsRefFunctionsDeployHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  query: v.partial(
    v.object({
      slug: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z][A-Za-z0-9_-]*$/)),
        v.metadata({ examples: ['hello-world'] }),
      ),
      bundleOnly: v.pipe(v.string(), v.metadata({ examples: [false] })),
    }),
  ),
  form: v.pipe(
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
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
  response: DeployFunctionResponseOutputSchema,
})

export const getV1ProjectsRefFunctionsFunctionSlugHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
    function_slug: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
      v.metadata({ examples: ['hello-world'] }),
    ),
  }),
  response: FunctionSlugResponseOutputSchema,
})

export const deleteV1ProjectsRefFunctionsFunctionSlugHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
    function_slug: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
      v.metadata({ examples: ['hello-world'] }),
    ),
  }),
})

export const patchV1ProjectsRefFunctionsFunctionSlugHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
    function_slug: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
      v.metadata({ examples: ['hello-world'] }),
    ),
  }),
  query: v.partial(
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
  json: V1UpdateFunctionBodyJsonSchema,
  response: FunctionSlugResponseOutputSchema,
})

export const getV1ProjectsRefFunctionsFunctionSlugBodyHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
    function_slug: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/)),
      v.metadata({ examples: ['hello-world'] }),
    ),
  }),
  response: StreamableFileSchema,
})

export const getV1ProjectsRefStorageBucketsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: v.array(V1StorageBucketResponseOutputSchema),
})

export const getV1ProjectsRefConfigDiskHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: DiskResponseOutputSchema,
})

export const postV1ProjectsRefConfigDiskHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: DiskRequestBodySchema,
})

export const getV1ProjectsRefConfigDiskUtilHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: DiskUtilMetricsResponseOutputSchema,
})

export const getV1ProjectsRefConfigDiskAutoscaleHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: DiskAutoscaleConfigOutputSchema,
})

export const getV1ProjectsRefConfigStorageHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: StorageConfigResponseOutputSchema,
})

export const patchV1ProjectsRefConfigStorageHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: UpdateStorageConfigBodySchema,
})

export const getV1ProjectsRefConfigDatabasePgbouncerHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: V1PgbouncerConfigResponseOutputSchema,
})

export const getV1ProjectsRefConfigDatabasePoolerHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: v.array(SupavisorConfigResponseOutputSchema),
})

export const patchV1ProjectsRefConfigDatabasePoolerHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: UpdateSupavisorConfigBodySchema,
  response: UpdateSupavisorConfigResponseOutputSchema,
})

export const getV1ProjectsRefConfigDatabasePostgresHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: PostgresConfigResponseOutputSchema,
})

export const putV1ProjectsRefConfigDatabasePostgresHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: UpdatePostgresConfigBodySchema,
  response: PostgresConfigResponseOutputSchema,
})

export const patchV1ProjectsRefConfigDatabasePostgresHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: UpdatePostgresConfigBodySchema,
  response: PostgresConfigResponseOutputSchema,
})

export const getV1ProjectsRefConfigRealtimeHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: RealtimeConfigResponseOutputSchema,
})

export const patchV1ProjectsRefConfigRealtimeHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: UpdateRealtimeConfigBodySchema,
})

export const postV1ProjectsRefConfigRealtimeShutdownHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
})

export const getV1ProjectsRefConfigAuthSsoProvidersHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: ListProvidersResponseOutputSchema,
})

export const postV1ProjectsRefConfigAuthSsoProvidersHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: CreateProviderBodySchema,
  response: CreateProviderResponseOutputSchema,
})

export const getV1ProjectsRefConfigAuthSsoProvidersProviderIdHandler = defineHandler({
  param: v.object({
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
  response: GetProviderResponseOutputSchema,
})

export const putV1ProjectsRefConfigAuthSsoProvidersProviderIdHandler = defineHandler({
  param: v.object({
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
  json: UpdateProviderBodySchema,
  response: UpdateProviderResponseOutputSchema,
})

export const deleteV1ProjectsRefConfigAuthSsoProvidersProviderIdHandler = defineHandler({
  param: v.object({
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
  response: DeleteProviderResponseOutputSchema,
})

export const getV1ProjectsRefDatabaseBackupsHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: V1BackupsResponseOutputSchema,
})

export const postV1ProjectsRefDatabaseBackupsRestorePitrHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: V1RestorePitrBodySchema,
})

export const getV1ProjectsRefDatabaseBackupsRestorePointHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  query: v.partial(v.object({ name: v.pipe(v.string(), v.maxCodePoints(20)) })),
  response: V1RestorePointResponseSchema,
})

export const postV1ProjectsRefDatabaseBackupsRestorePointHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: V1RestorePointPostBodySchema,
  response: V1RestorePointResponseSchema,
})

export const postV1ProjectsRefDatabaseBackupsRestoreHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: V1RestoreBackupBodySchema,
})

export const getV1ProjectsRefDatabaseBackupsScheduleHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  response: V1BackupScheduleResponseOutputSchema,
})

export const patchV1ProjectsRefDatabaseBackupsScheduleHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: V1UpdateBackupScheduleBodySchema,
  response: V1BackupScheduleResponseOutputSchema,
})

export const postV1ProjectsRefDatabaseBackupsUndoHandler = defineHandler({
  param: v.object({
    ref: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]+$/), v.codePoints(20)),
      v.metadata({ examples: ['abcdefghijklmnopqrst'] }),
    ),
  }),
  json: V1UndoBodySchema,
})

export const getV1OrganizationsSlugEntitlementsHandler = defineHandler({
  param: v.object({
    slug: v.pipe(
      v.pipe(v.string(), v.regex(/^[\w-]+$/)),
      v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
    ),
  }),
  response: V1ListEntitlementsResponseOutputSchema,
})

export const getV1OrganizationsSlugMembersHandler = defineHandler({
  param: v.object({
    slug: v.pipe(
      v.pipe(v.string(), v.regex(/^[\w-]+$/)),
      v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
    ),
  }),
  response: v.array(V1OrganizationMemberResponseOutputSchema),
})

export const getV1OrganizationsSlugHandler = defineHandler({
  param: v.object({
    slug: v.pipe(
      v.pipe(v.string(), v.regex(/^[\w-]+$/)),
      v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
    ),
  }),
  response: V1OrganizationSlugResponseOutputSchema,
})

export const getV1OrganizationsSlugProjectClaimTokenHandler = defineHandler({
  param: v.object({
    slug: v.pipe(
      v.pipe(v.string(), v.regex(/^[\w-]+$/)),
      v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
    ),
    token: v.pipe(
      v.string(),
      v.metadata({ examples: ['0123456789abcdef0123456789abcdef01234567'] }),
    ),
  }),
  response: OrganizationProjectClaimResponseOutputSchema,
})

export const postV1OrganizationsSlugProjectClaimTokenHandler = defineHandler({
  param: v.object({
    slug: v.pipe(
      v.pipe(v.string(), v.regex(/^[\w-]+$/)),
      v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
    ),
    token: v.pipe(
      v.string(),
      v.metadata({ examples: ['0123456789abcdef0123456789abcdef01234567'] }),
    ),
  }),
})

export const getV1OrganizationsSlugProjectsHandler = defineHandler({
  param: v.object({
    slug: v.pipe(
      v.pipe(v.string(), v.regex(/^[\w-]+$/)),
      v.metadata({ examples: ['tsrqponmlkjihgfedcba'] }),
    ),
  }),
  query: v.object({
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
      v.optional(v.picklist(['name_asc', 'name_desc', 'created_asc', 'created_desc']), 'name_asc'),
      v.metadata({ examples: ['created_desc'] }),
    ),
    statuses: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ACTIVE_HEALTHY,INACTIVE'] }))),
  }),
  response: OrganizationProjectsResponseOutputSchema,
})
