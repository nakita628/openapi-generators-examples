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

export const JSONDurationSchema = Type.String({
  ref: 'JSONDuration',
  pattern: '^([0-9]+(ms|s|m|h|d|w)){1,7}$',
})

export type JSONDuration = Static<typeof JSONDurationSchema>

export const ClaimResponseSchema = Type.Object(
  {
    audience: Type.Optional(Type.Array(Type.String())),
    audience_updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    org_id: Type.String({ format: 'uuid' }),
    project_id: Type.Optional(Type.String({ format: 'uuid' })),
    ttl: Type.Optional(JSONDurationSchema),
    ttl_updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'ClaimResponse' },
)

export type ClaimResponse = Static<typeof ClaimResponseSchema>

export const PatchClaimsRequestSchema = Type.Object(
  { audience: Type.Optional(Type.Array(Type.String())), ttl: Type.Optional(JSONDurationSchema) },
  { ref: 'PatchClaimsRequest' },
)

export type PatchClaimsRequest = Static<typeof PatchClaimsRequestSchema>

export const BundleDiffSchema = Type.Object(
  {
    created: Type.Optional(Type.Array(Type.String({ description: 'policy names' }))),
    deleted: Type.Optional(Type.Array(Type.String({ description: 'policy names' }))),
    modified: Type.Optional(Type.Array(Type.String({ description: 'policy names' }))),
  },
  { ref: 'BundleDiff' },
)

export type BundleDiff = Static<typeof BundleDiffSchema>

export const BundlePayloadSchema = Type.Object(
  {
    policies: Type.Optional(
      Type.Record(Type.String(), Type.String({ description: 'policy content' })),
    ),
  },
  { ref: 'BundlePayload' },
)

export type BundlePayload = Static<typeof BundlePayloadSchema>

export const ViolationSchema = Type.Object(
  { reason: Type.String(), rule: Type.String() },
  { ref: 'Violation' },
)

export type Violation = Static<typeof ViolationSchema>

export const DecisionSchema = Type.Object(
  {
    enabled_rules: Type.Optional(Type.Array(Type.String())),
    hard_failures: Type.Optional(Type.Array(ViolationSchema)),
    reason: Type.Optional(Type.String()),
    soft_failures: Type.Optional(Type.Array(ViolationSchema)),
    status: Type.String(),
  },
  { ref: 'Decision' },
)

export type Decision = Static<typeof DecisionSchema>

export const DecisionLogSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    decision: Type.Optional(DecisionSchema),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    metadata: Type.Optional(
      Type.Object({
        build_number: Type.Optional(Type.Integer()),
        project_id: Type.Optional(Type.String({ format: 'uuid' })),
        ssh_rerun: Type.Optional(Type.Boolean()),
        vcs: Type.Optional(
          Type.Object({
            branch: Type.Optional(Type.String()),
            origin_repository_url: Type.Optional(Type.String()),
            release_tag: Type.Optional(Type.String()),
            target_repository_url: Type.Optional(Type.String()),
          }),
        ),
      }),
    ),
    policies: Type.Optional(
      Type.Record(Type.String(), Type.String({ minLength: 128, maxLength: 128 }), {
        description: 'policy-name-to-hash-map',
        examples: [
          {
            policy_name1:
              '1f40fc92da241694750979ee6cf582f2d5d7d28e18335de05abc54d0560e0f5302860c652bf08d560252aa5e74210546f369fbbbce8c12cfc7957b2652fe9a75',
            policy_name2:
              '5267768822ee624d48fce15ec5ca79cbd602cb7f4c2157a516556991f22ef8c7b5ef7b18d1ff41c59370efb0858651d44a936c11b7b144c48fe04df3c6a3e8da',
          },
        ],
      }),
    ),
    time_taken_ms: Type.Optional(Type.Integer()),
  },
  { ref: 'DecisionLog' },
)

export type DecisionLog = Static<typeof DecisionLogSchema>

export const DecisionSettingsSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()) },
  { ref: 'DecisionSettings' },
)

export type DecisionSettings = Static<typeof DecisionSettingsSchema>

export const PolicySchema = Type.Object(
  {
    content: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    created_by: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Policy' },
)

export type Policy = Static<typeof PolicySchema>

export const PolicyBundleSchema = Type.Record(Type.String(), Type.Any(), { ref: 'PolicyBundle' })

export type PolicyBundle = Static<typeof PolicyBundleSchema>

export const GroupSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid', description: 'Unique identifier for group' })),
    name: Type.Optional(Type.String({ description: 'Name of group' })),
    description: Type.Optional(Type.String({ description: 'Description field on group' })),
  },
  { ref: 'group', additionalProperties: false },
)

export type Group = Static<typeof GroupSchema>

export const GroupsSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(GroupSchema)),
    next_page_token: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    total_count: Type.Optional(Type.Integer()),
  },
  { ref: 'groups', additionalProperties: false },
)

export type Groups = Static<typeof GroupsSchema>

export const ContextListSchema = Type.Object(
  {
    items: Type.Array(
      Type.Object(
        {
          id: Type.String({ format: 'uuid', description: 'The unique ID of the context.' }),
          name: Type.String({ description: 'The user defined name of the context.' }),
          created_at: Type.String({
            format: 'date-time',
            description: 'The date and time the context was created.',
            examples: ['2015-09-21T17:29:21.042Z'],
          }),
        },
        { additionalProperties: false },
      ),
    ),
    next_page_token: Type.Union([
      Type.String({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'context_list', additionalProperties: false },
)

export type ContextList = Static<typeof ContextListSchema>

export const ContextCreatedSchema = Type.Object(
  {
    name: Type.String({ description: 'The user defined name of the context.' }),
    owner: Type.Union([
      Type.Object(
        {
          id: Type.String({
            format: 'uuid',
            description:
              'The unique ID of the owner of the context. This is the organization ID. Specify either owner/organization ID or the owner/organization slug. Find the organization ID and slug in the CircleCI web app (Organization Settings > Overview). Owner/organization slug is not supported for CircleCI server.',
          }),
          type: Type.Optional(
            Type.Union([Type.Literal('account'), Type.Literal('organization')], {
              description:
                'The type of the owner. Defaults to "organization". Use "account" if you are using CircleCI server.',
              examples: ['organization'],
            }),
          ),
        },
        { additionalProperties: false },
      ),
      Type.Object(
        {
          slug: Type.String({
            description:
              'A string that represents an organization. This is the organization slug. Specify either this or organization/owner ID. Find the organization ID and slug in the CircleCI web app (Organization Settings > Overview). Owner/organization slug is not supported for CircleCI server.',
          }),
          type: Type.Optional(
            Type.Literal('organization', {
              description:
                'The type of owner. Defaults to "organization". Accounts are only used as context owners in server and must be specified by an id instead of a slug.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ]),
  },
  { ref: 'context_created', additionalProperties: false },
)

export type ContextCreated = Static<typeof ContextCreatedSchema>

export const DeleteContextResponseSchema = Type.Object(
  { message: Type.String({ description: 'A human-readable message' }) },
  { ref: 'delete_context_response', additionalProperties: false, description: 'message response' },
)

export type DeleteContextResponse = Static<typeof DeleteContextResponseSchema>

export const ContextSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'The unique ID of the context.' }),
    name: Type.String({ description: 'The user defined name of the context.' }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time the context was created.',
      examples: ['2015-09-21T17:29:21.042Z'],
    }),
  },
  { ref: 'context', additionalProperties: false },
)

export type Context = Static<typeof ContextSchema>

export const ContextProjectRestrictionsListSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(
        Type.Object(
          {
            context_id: Type.Optional(
              Type.String({ format: 'uuid', description: 'UUID of the context' }),
            ),
            id: Type.Optional(
              Type.String({ format: 'uuid', description: 'UUID of the restriction' }),
            ),
            project_id: Type.Optional(
              Type.String({
                format: 'uuid',
                description:
                  'Deprecated - For "project" restrictions read the project ID from\n"restriction_value" instead.\n\nUUID of the project used in a project restriction.\n',
                deprecated: true,
              }),
            ),
            name: Type.Optional(
              Type.String({
                description:
                  'Contains a human-readable reference for the restriction. For\n"project" restrictions this is the name of the project.\n\nMay be null.\n',
              }),
            ),
            restriction_type: Type.Optional(
              Type.Union(
                [Type.Literal('project'), Type.Literal('expression'), Type.Literal('group')],
                { description: 'Type of the restriction' },
              ),
            ),
            restriction_value: Type.Optional(
              Type.String({ description: 'Value used to evaluate the restriction' }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    next_page_token: Type.Optional(
      Type.Union([
        Type.String({ description: 'Token that can be used to retrieve next page of results' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'context_project_restrictions_list', additionalProperties: false },
)

export type ContextProjectRestrictionsList = Static<typeof ContextProjectRestrictionsListSchema>

export const EnvVarListSchema = Type.Object(
  {
    items: Type.Array(
      Type.Object(
        {
          variable: Type.String({
            description: 'The name of the environment variable',
            examples: ['POSTGRES_USER'],
          }),
          created_at: Type.String({
            format: 'date-time',
            description: 'The date and time the environment variable was created.',
            examples: ['2015-09-21T17:29:21.042Z'],
          }),
          updated_at: Type.String({
            format: 'date-time',
            description: 'The date and time the environment variable was updated',
            examples: ['2015-09-21T17:29:21.042Z'],
          }),
          context_id: Type.String({ format: 'uuid', description: 'ID of the context (UUID)' }),
        },
        { additionalProperties: false },
      ),
    ),
    next_page_token: Type.Union([
      Type.String({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'env_var_list', additionalProperties: false },
)

export type EnvVarList = Static<typeof EnvVarListSchema>

export const DeleteEnvVarSchema = Type.Object(
  { message: Type.String({ description: 'A human-readable message' }) },
  { ref: 'delete_env_var', additionalProperties: false, description: 'message response' },
)

export type DeleteEnvVar = Static<typeof DeleteEnvVarSchema>

export const UpdateEnvVarSchema = Type.Union(
  [
    Type.Object(
      {
        variable: Type.String({
          description: 'The name of the environment variable',
          examples: ['POSTGRES_USER'],
        }),
        created_at: Type.String({
          format: 'date-time',
          description: 'The date and time the environment variable was created.',
          examples: ['2015-09-21T17:29:21.042Z'],
        }),
        updated_at: Type.String({
          format: 'date-time',
          description: 'The date and time the environment variable was updated',
          examples: ['2015-09-21T17:29:21.042Z'],
        }),
        context_id: Type.String({ format: 'uuid', description: 'ID of the context (UUID)' }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      { message: Type.String({ description: 'A human-readable message' }) },
      { additionalProperties: false, description: 'message response' },
    ),
  ],
  { ref: 'update_env_var' },
)

export type UpdateEnvVar = Static<typeof UpdateEnvVarSchema>

export const ProjectSettingsSchema = Type.Object(
  {
    advanced: Type.Optional(
      Type.Object(
        {
          autocancel_builds: Type.Optional(
            Type.Boolean({
              description:
                'Except for the default branch, cancel running pipelines on a branch when a new pipeline starts on that branch.',
            }),
          ),
          build_fork_prs: Type.Optional(
            Type.Boolean({ description: 'Run builds for pull requests from forks.' }),
          ),
          build_prs_only: Type.Optional(
            Type.Boolean({
              description:
                'Once enabled, we will only build branches that have associated pull requests open.',
            }),
          ),
          disable_ssh: Type.Optional(
            Type.Boolean({
              description:
                'When set to true, job re-runs with SSH debugging access will be disabled for the project.',
            }),
          ),
          forks_receive_secret_env_vars: Type.Optional(
            Type.Boolean({
              description:
                "Run builds for forked pull requests with this project's configuration, environment variables, and secrets.",
            }),
          ),
          oss: Type.Optional(
            Type.Boolean({
              description:
                'Free and Open Source. Enabling this grants additional credits, and lets others see your builds, both through the web UI and the API.',
            }),
          ),
          set_github_status: Type.Optional(
            Type.Boolean({
              description:
                "Report the status of every pushed commit to GitHub's status API. Updates reported per job.",
            }),
          ),
          setup_workflows: Type.Optional(
            Type.Boolean({
              description:
                'Enabling allows you to conditionally trigger configurations outside of the primary `.circleci` parent directory.',
            }),
          ),
          write_settings_requires_admin: Type.Optional(
            Type.Boolean({
              description:
                'Whether updating these settings requires a user to be an organization administrator. When disabled, updating settings can be done by any member.',
            }),
          ),
          pr_only_branch_overrides: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'This field is used in conjunction with the `build_prs_only`, it allows you to specify a list of branches that will always triger a build. The value passed will overwrite the existing value.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { ref: 'project_settings', additionalProperties: false },
)

export type ProjectSettings = Static<typeof ProjectSettingsSchema>

export const RestrictionCreatedSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'UUID of the project restriction' }),
    ),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Deprecated - For "project" restrictions read the project ID from\n"restriction_value" instead.\n\nUUID of the project used in a project restriction.\n',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Contains a human-readable reference for the restriction. For\n"project" restrictions this is the name of the project.\n\nMay be null.\n',
      }),
    ),
    restriction_type: Type.Optional(
      Type.Union([Type.Literal('project'), Type.Literal('expression'), Type.Literal('group')], {
        description: 'Type of the restriction',
      }),
    ),
    restriction_value: Type.Optional(
      Type.String({ description: 'Value used to evaluate the restriction' }),
    ),
  },
  { ref: 'restriction_created', additionalProperties: false },
)

export type RestrictionCreated = Static<typeof RestrictionCreatedSchema>

export const RestrictionDeletedSchema = Type.Object(
  { message: Type.Optional(Type.String({ description: 'Response message' })) },
  { ref: 'restriction_deleted', additionalProperties: false },
)

export type RestrictionDeleted = Static<typeof RestrictionDeletedSchema>

export const UsageExportJobSchema = Type.Object(
  {
    usage_export_job_id: Type.String({ format: 'uuid' }),
    state: Type.Union([
      Type.Literal('created'),
      Type.Literal('processing'),
      Type.Literal('failed'),
      Type.Literal('completed'),
    ]),
    start: Type.String({ format: 'date-time' }),
    end: Type.String({ format: 'date-time' }),
    download_urls: Type.Array(Type.String({ format: 'uri' }), {
      description:
        'A list of pre signed urls that the client can use to download the results of a Usage Export.',
    }),
  },
  { ref: 'usage_export_job', additionalProperties: false },
)

export type UsageExportJob = Static<typeof UsageExportJobSchema>

export const GetUsageExportJobStatusSchema = Type.Object(
  {
    usage_export_job_id: Type.String({ format: 'uuid' }),
    state: Type.Union([
      Type.Literal('created'),
      Type.Literal('processing'),
      Type.Literal('failed'),
      Type.Literal('completed'),
    ]),
    download_urls: Type.Array(Type.String({ format: 'uri' }), {
      description:
        'A list of pre signed urls that the client can use to download the results of a Usage Export.',
    }),
    error_reason: Type.Optional(Type.String()),
  },
  { ref: 'get_usage_export_job_status', additionalProperties: false },
)

export type GetUsageExportJobStatus = Static<typeof GetUsageExportJobStatusSchema>

export const TriggerPipelineRequestSchema = Type.Object(
  {
    definition_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The unique id for the pipeline definition. This can be found in the page Project Settings > Pipelines.',
        examples: ['2338d0ae-5541-4bbf-88a2-55e9f7281f80'],
      }),
    ),
    config: Type.Optional(
      Type.Object(
        {
          branch: Type.Optional(
            Type.String({
              description:
                'The branch that should be used to fetch the config file.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
              examples: ['main'],
            }),
          ),
          tag: Type.Optional(
            Type.String({
              description:
                'The tag that should be used to fetch the config file.\nThe commit that this tag points to is used for the pipeline.\nNote that branch and tag are mutually exclusive.\n',
              examples: ['v2'],
            }),
          ),
        },
        { additionalProperties: false, examples: [{ branch: 'main' }] },
      ),
    ),
    checkout: Type.Optional(
      Type.Object(
        {
          branch: Type.Optional(
            Type.String({
              description:
                'The branch that should be used to check out code on a checkout step.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
              examples: ['main'],
            }),
          ),
          tag: Type.Optional(
            Type.String({
              description:
                'The tag that should be used to check out code on a checkout step.\nThe commit that this tag points to is used for the pipeline. Note that branch and tag are mutually exclusive.\n',
              examples: ['v2'],
            }),
          ),
        },
        { additionalProperties: false, examples: [{ tag: 'v2' }] },
      ),
    ),
    parameters: Type.Optional(
      Type.Any({
        description:
          'An object containing pipeline parameters and their values.\nPipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.\n',
        examples: [{ example_param: 'my value', example_param2: true, example_param3: 3 }],
      }),
    ),
  },
  { ref: 'triggerPipelineRequest', additionalProperties: false },
)

export type TriggerPipelineRequest = Static<typeof TriggerPipelineRequestSchema>

export const PipelineNotTriggeredResponseSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({
        description: 'A message indicating the reason why a pipeline was not triggered',
        examples: ['Ignoring pipeline due to CI skip in the commit'],
      }),
    ),
  },
  { ref: 'pipelineNotTriggeredResponse', additionalProperties: false },
)

export type PipelineNotTriggeredResponse = Static<typeof PipelineNotTriggeredResponseSchema>

export const PipelineTriggeredResponseSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Union([
        Type.Literal('created'),
        Type.Literal('errored'),
        Type.Literal('setup-pending'),
        Type.Literal('setup'),
        Type.Literal('pending'),
      ]),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    number: Type.Optional(Type.Integer({ examples: [25] })),
    id: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'pipelineTriggeredResponse', additionalProperties: false },
)

export type PipelineTriggeredResponse = Static<typeof PipelineTriggeredResponseSchema>

export const PipelineDefinitionRepoSchema = Type.Object(
  {
    full_name: Type.Optional(
      Type.String({
        description: 'The fully-qualified name of the repository.',
        examples: ['some-org/some-repo-name'],
      }),
    ),
    external_id: Type.Optional(
      Type.String({
        description:
          'External identifier for the repository, as defined by the respective version control provider.',
        examples: ['some-repo-id'],
      }),
    ),
  },
  { ref: 'pipelineDefinitionRepo', additionalProperties: false },
)

export type PipelineDefinitionRepo = Static<typeof PipelineDefinitionRepoSchema>

export const PipelineDefinitionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'The unique ID of the pipeline definition.' }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the pipeline definition.',
        examples: ['some pipeline'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of the pipeline definition.',
        examples: ['some pipeline description'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time the pipeline definition was created.',
      }),
    ),
    config_source: Type.Optional(
      Type.Object(
        {
          provider: Type.Optional(
            Type.String({
              description: 'The integration provider for this resource.',
              examples: ['github_app'],
            }),
          ),
          repo: Type.Optional(PipelineDefinitionRepoSchema),
          file_path: Type.Optional(
            Type.String({
              description: 'Path to CircleCI config YAML file to use for this pipeline definition.',
              examples: ['.circleci/some-pipeline.yml'],
            }),
          ),
        },
        {
          additionalProperties: false,
          description:
            'The resource that stores the CircleCI config YAML used for this pipeline definition.',
        },
      ),
    ),
    checkout_source: Type.Optional(
      Type.Object(
        {
          provider: Type.Optional(
            Type.String({
              description: 'The integration provider for this resource.',
              examples: ['github_app'],
            }),
          ),
          repo: Type.Optional(PipelineDefinitionRepoSchema),
        },
        {
          additionalProperties: false,
          description: 'The resource to be used when running the `checkout` command.',
        },
      ),
    ),
  },
  { ref: 'pipelineDefinition', additionalProperties: false },
)

export type PipelineDefinition = Static<typeof PipelineDefinitionSchema>

export const PipelineDefinitionListSchema = Type.Object(
  { items: Type.Optional(Type.Array(PipelineDefinitionSchema)) },
  { ref: 'pipelineDefinitionList', additionalProperties: false },
)

export type PipelineDefinitionList = Static<typeof PipelineDefinitionListSchema>

export const CreatePipelineDefinitionRequestSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the pipeline definition.',
      examples: ['Some pipeline name'],
    }),
    description: Type.Optional(
      Type.String({
        description: 'The description of the pipeline definition.',
        examples: ['Some pipeline description'],
      }),
    ),
    config_source: Type.Union([
      Type.Object(
        {
          provider: Type.Union([Type.Literal('github_app'), Type.Literal('github_server')], {
            description:
              'The integration provider for this resource. Supported external providers are `github_app` and `github_server`.',
            examples: ['github_app'],
          }),
          repo: Type.Object(
            {
              external_id: Type.String({
                description:
                  'External identifier for the repository, as defined by the respective version control provider.',
                examples: ['some-repo-id'],
              }),
            },
            { additionalProperties: false },
          ),
          file_path: Type.String({
            description: 'Path to CircleCI config YAML file to use for this pipeline definition.',
            examples: ['.circleci/some-pipeline.yml'],
          }),
        },
        {
          additionalProperties: false,
          description: 'Config source for external providers (repo required)',
        },
      ),
      Type.Object(
        {
          provider: Type.Literal('circleci', {
            description: 'The integration provider for this resource.',
          }),
          file_path: Type.String({
            description: 'Path to CircleCI config YAML file to use for this pipeline definition.',
            examples: ['.circleci/some-pipeline.yml'],
          }),
        },
        {
          additionalProperties: false,
          description: 'Config source for CircleCI provider (no repo required)',
        },
      ),
    ]),
    checkout_source: Type.Object(
      {
        provider: Type.Union([Type.Literal('github_app'), Type.Literal('github_server')], {
          description:
            'The integration provider for this resource. Supported values are `github_app` and `github_server`.',
          examples: ['github_app'],
        }),
        repo: Type.Object(
          {
            external_id: Type.String({
              description:
                'External identifier for the repository, as defined by the respective version control provider.',
              examples: ['some-repo-id'],
            }),
          },
          { additionalProperties: false },
        ),
      },
      {
        additionalProperties: false,
        description: 'The resource to be used when running the `checkout` command.',
      },
    ),
  },
  { ref: 'createPipelineDefinitionRequest', additionalProperties: false },
)

export type CreatePipelineDefinitionRequest = Static<typeof CreatePipelineDefinitionRequestSchema>

export const UpdatePipelineDefinitionRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'The name of the pipeline definition.',
        examples: ['Some pipeline name'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of the pipeline definition.',
        examples: ['Some pipeline description'],
      }),
    ),
    config_source: Type.Optional(
      Type.Object(
        {
          file_path: Type.Optional(
            Type.String({
              description: 'Path to CircleCI config YAML file to use for this pipeline definition.',
              examples: ['.circleci/some-pipeline.yml'],
            }),
          ),
        },
        {
          additionalProperties: false,
          description:
            'The resource that stores the CircleCI config YAML used for this pipeline definition.',
        },
      ),
    ),
    checkout_source: Type.Optional(
      Type.Object(
        {
          provider: Type.Optional(
            Type.String({
              description:
                'The integration provider for this resource. Supported values include `github_app` and `github_server`.',
              examples: ['github_app'],
            }),
          ),
          repo: Type.Optional(
            Type.Object(
              {
                external_id: Type.Optional(
                  Type.String({
                    description:
                      'External identifier for the repository, as defined by the respective version control provider.',
                    examples: ['some-repo-id'],
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
        },
        {
          additionalProperties: false,
          description: 'The resource to be used when running the `checkout` command.',
        },
      ),
    ),
  },
  { ref: 'updatePipelineDefinitionRequest', additionalProperties: false },
)

export type UpdatePipelineDefinitionRequest = Static<typeof UpdatePipelineDefinitionRequestSchema>

export const PipelineDefinitionDeletedSchema = Type.Object(
  { message: Type.Optional(Type.String({ description: 'Response message' })) },
  { ref: 'pipelineDefinitionDeleted', additionalProperties: false },
)

export type PipelineDefinitionDeleted = Static<typeof PipelineDefinitionDeletedSchema>

export const TriggerEventPresetSchema = Type.Union(
  [
    Type.Literal('all-pushes'),
    Type.Literal('only-tags'),
    Type.Literal('default-branch-pushes'),
    Type.Literal('only-build-prs'),
    Type.Literal('only-open-prs'),
    Type.Literal('only-labeled-prs'),
    Type.Literal('only-merged-prs'),
    Type.Literal('only-ready-for-review-prs'),
    Type.Literal('only-build-pushes-to-non-draft-prs'),
    Type.Literal('only-merged-or-closed-prs'),
    Type.Literal('pr-comment-equals-run-ci'),
    Type.Literal('non-draft-pr-opened'),
    Type.Literal('pushes-to-merge-queues'),
  ],
  {
    ref: 'trigger_event_preset',
    description:
      'The name of the event preset to use when filtering events for this trigger.\n\nWhen `event_source.provider` is `github_app` or `github_server`, all preset values are supported.\n\nWhen `event_source.provider` is `github_oauth`, this field is **required** and only the following values are accepted: `all-pushes`, `only-build-prs`.\n\nNot applicable when `event_source.provider` is `webhook` or `schedule`.',
    examples: ['all-pushes'],
  },
)

export type TriggerEventPreset = Static<typeof TriggerEventPresetSchema>

export const TriggerSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ format: 'uuid', description: 'The unique ID of the trigger.' }),
    ),
    event_name: Type.Optional(
      Type.String({
        description: 'The name of the event that will trigger the pipeline.',
        examples: ['some event name'],
      }),
    ),
    event_source: Type.Optional(
      Type.Object(
        {
          provider: Type.Optional(
            Type.String({
              description:
                'The integration provider for this resource. One of `github_app`, `github_server`, `github_oauth`, `webhook`, or `schedule`.',
              examples: ['github_app'],
            }),
          ),
          repo: Type.Optional(
            Type.Object(
              {
                full_name: Type.Optional(
                  Type.String({
                    description: 'The fully-qualified name of the repository.',
                    examples: ['some-org/some-repo-name'],
                  }),
                ),
                external_id: Type.Optional(
                  Type.String({
                    description:
                      'External identifier for the repository, as defined by the respective version control provider.',
                    examples: ['some-repo-id'],
                  }),
                ),
              },
              {
                additionalProperties: false,
                description:
                  'Information pertaining to the repository used as a source of events for this trigger, if applicable.',
              },
            ),
          ),
          webhook: Type.Optional(
            Type.Object(
              {
                url: Type.Optional(
                  Type.String({
                    description: 'The URL to use when triggering this webhook.',
                    examples: ['https://some-webhook.invalid/some-endpoint?secret=some-secret'],
                  }),
                ),
                sender: Type.Optional(
                  Type.String({
                    description: 'The name of the webhook sender.',
                    examples: ['datadog'],
                  }),
                ),
              },
              {
                additionalProperties: false,
                description:
                  'Information pertaining to the custom webhook used as a source of events for this trigger, if applicable.',
              },
            ),
          ),
          schedule: Type.Optional(
            Type.Object(
              {
                cron_expression: Type.Optional(
                  Type.String({
                    description: 'The cron expression defining when this trigger fires.',
                    examples: ['*/5 * * * *'],
                  }),
                ),
                attribution_actor: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          format: 'uuid',
                          description:
                            'The unique ID of the user that pipeline runs are attributed to.',
                        }),
                      ),
                    },
                    {
                      additionalProperties: false,
                      description:
                        'The actor that pipeline runs from this trigger are attributed to. On creation, callers supply `current` or `system` as a string; the response returns the resolved actor as an object containing their user ID.',
                    },
                  ),
                ),
              },
              {
                additionalProperties: false,
                description:
                  'Information pertaining to the schedule used as a source of events for this trigger, if applicable.',
              },
            ),
          ),
        },
        {
          additionalProperties: false,
          description:
            'The source of events to use for this trigger. Will contain either a `repo`, `webhook`, or `schedule` object depending on the `provider`. (The `github_app`, `github_server`, and `github_oauth` providers imply a `repo`, `webhook` implies a `webhook`, and `schedule` implies a `schedule`.)',
        },
      ),
    ),
    event_preset: Type.Optional(TriggerEventPresetSchema),
    checkout_ref: Type.Optional(
      Type.String({
        description:
          'The ref to use when checking out code for pipeline runs created from this trigger. If empty, the ref provided in the trigger event is used.',
        examples: ['some-checkout-ref'],
      }),
    ),
    config_ref: Type.Optional(
      Type.String({
        description:
          'The ref to use when fetching config for pipeline runs created from this trigger. If empty, the ref provided in the trigger event is used.',
        examples: ['some-config-ref'],
      }),
    ),
    disabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the trigger is disabled. Not supported for triggers where `event_source.provider` is `github_oauth`.',
        examples: [false],
      }),
    ),
    parameters: Type.Optional(
      Type.Any({
        description:
          'Pipeline parameters passed when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
        examples: [{ deploy_env: 'staging' }],
      }),
    ),
  },
  { ref: 'trigger', additionalProperties: false },
)

export type Trigger = Static<typeof TriggerSchema>

export const TriggerListSchema = Type.Object(
  { items: Type.Optional(Type.Array(TriggerSchema)) },
  { ref: 'triggerList', additionalProperties: false },
)

export type TriggerList = Static<typeof TriggerListSchema>

export const CreateTriggerRequestSchema = Type.Object(
  {
    event_source: Type.Object(
      {
        provider: Type.String({
          description:
            'The integration provider for this resource. Currently `github_app`, `github_server`, `github_oauth`, `webhook`, and `schedule` are the only supported values.',
          examples: ['github_app'],
        }),
        repo: Type.Optional(
          Type.Object(
            {
              external_id: Type.String({
                description:
                  'External identifier for the repository, as defined by the respective version control provider.',
                examples: ['some-repo-id'],
              }),
            },
            {
              additionalProperties: false,
              description:
                'Information pertaining to the repository used as a source of events for this trigger, if applicable.',
            },
          ),
        ),
        webhook: Type.Optional(
          Type.Object(
            {
              sender: Type.Optional(
                Type.String({
                  description: 'The sender of the webhook.',
                  examples: ['some-webhook-sender'],
                }),
              ),
            },
            {
              additionalProperties: false,
              description:
                'Information pertaining to the custom webhook being used as a source of events for this trigger, if applicable.',
            },
          ),
        ),
        schedule: Type.Optional(
          Type.Object(
            {
              cron_expression: Type.Optional(
                Type.String({
                  description:
                    'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
                  examples: ['*/5 * * * *'],
                }),
              ),
              attribution_actor: Type.Optional(
                Type.Union([Type.Literal('current'), Type.Literal('system')], {
                  description:
                    'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who created the trigger, or `system` to attribute runs to the CircleCI system actor.',
                  examples: ['current'],
                }),
              ),
            },
            {
              additionalProperties: false,
              description:
                'Schedule configuration for this trigger. Only applicable when `provider` is `schedule`.',
            },
          ),
        ),
      },
      {
        additionalProperties: false,
        description:
          'The source of events to use for this trigger. The `repo` object must be specified when `provider` is `github_app`, `github_server`, or `github_oauth`, the `webhook` object may only be specified when `provider` is `webhook`, and the `schedule` object must be specified when `provider` is `schedule`.',
      },
    ),
    event_preset: Type.Optional(TriggerEventPresetSchema),
    checkout_ref: Type.Optional(
      Type.String({
        description:
          'The ref to use when checking out code for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the checkout source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
        examples: ['some-checkout-ref'],
      }),
    ),
    config_ref: Type.Optional(
      Type.String({
        description:
          'The ref to use when fetching config for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the config source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
        examples: ['some-config-ref'],
      }),
    ),
    event_name: Type.Optional(
      Type.String({
        description:
          'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
        examples: ['some-event-name'],
      }),
    ),
    disabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the trigger should be disabled upon creation. Not supported for triggers where `event_source.provider` is `github_oauth`.',
        examples: [false],
      }),
    ),
    parameters: Type.Optional(
      Type.Any({
        description:
          'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
        examples: [{ deploy_env: 'staging' }],
      }),
    ),
  },
  { ref: 'createTriggerRequest', additionalProperties: false },
)

export type CreateTriggerRequest = Static<typeof CreateTriggerRequestSchema>

export const UpdateTriggerRequestSchema = Type.Object(
  {
    event_preset: Type.Optional(TriggerEventPresetSchema),
    checkout_ref: Type.Optional(
      Type.String({
        description:
          'The ref to use when checking out code for pipeline runs created from this trigger.',
        examples: ['some-checkout-ref'],
      }),
    ),
    config_ref: Type.Optional(
      Type.String({
        description:
          'The ref to use when fetching config for pipeline runs created from this trigger.',
        examples: ['some-config-ref'],
      }),
    ),
    event_name: Type.Optional(
      Type.String({
        description:
          'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
        examples: ['some event name'],
      }),
    ),
    disabled: Type.Optional(
      Type.Boolean({
        description:
          'A flag indicating whether the trigger is disabled or not. Not supported for triggers where `event_source.provider` is `github_oauth`.',
        examples: [false],
      }),
    ),
    event_source: Type.Optional(
      Type.Object(
        {
          webhook: Type.Optional(
            Type.Object(
              {
                sender: Type.Optional(
                  Type.String({
                    description:
                      'The sender of the webhook. This can only be set for triggers where `provider` is `webhook`.',
                    examples: ['some sender'],
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          schedule: Type.Optional(
            Type.Object(
              {
                cron_expression: Type.Optional(
                  Type.String({
                    description:
                      'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
                    examples: ['*/5 * * * *'],
                  }),
                ),
                attribution_actor: Type.Optional(
                  Type.Union([Type.Literal('current'), Type.Literal('system')], {
                    description:
                      'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who sends this update request, or `system` to attribute runs to the CircleCI system actor.',
                    examples: ['current'],
                  }),
                ),
              },
              {
                additionalProperties: false,
                description:
                  'Schedule configuration to update for this trigger. Only applicable when `provider` is `schedule`.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    parameters: Type.Optional(
      Type.Any({
        description:
          'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
        examples: [{ deploy_env: 'staging' }],
      }),
    ),
  },
  { ref: 'updateTriggerRequest', additionalProperties: false },
)

export type UpdateTriggerRequest = Static<typeof UpdateTriggerRequestSchema>

export const TriggerDeletedSchema = Type.Object(
  { message: Type.Optional(Type.String({ description: 'Response message' })) },
  { ref: 'triggerDeleted', additionalProperties: false },
)

export type TriggerDeleted = Static<typeof TriggerDeletedSchema>

export const RollbackProjectRequestSchema = Type.Object(
  {
    component_name: Type.String({ description: 'The component name', examples: ['frontend'] }),
    current_version: Type.String({ description: 'The current version', examples: ['1.0.0'] }),
    environment_name: Type.String({
      description: 'The environment name',
      examples: ['production'],
    }),
    namespace: Type.Optional(Type.String({ description: 'The namespace', examples: ['default'] })),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: 'The extra parameters for the rollback pipeline',
        examples: [{ param1: 'value1', param2: 'value2' }],
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description: 'The reason for the rollback',
        examples: ['The component is down'],
      }),
    ),
    target_version: Type.String({ description: 'The target version', examples: ['1.0.1'] }),
  },
  { ref: 'rollbackProjectRequest', additionalProperties: false },
)

export type RollbackProjectRequest = Static<typeof RollbackProjectRequestSchema>

export const RollbackProjectResponseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The ID of the rollback pipeline or the command created to handle the rollback',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    ),
    rollback_type: Type.Optional(
      Type.String({ description: 'The type of the rollback', examples: ['PIPELINE'] }),
    ),
  },
  { ref: 'rollbackProjectResponse', additionalProperties: false },
)

export type RollbackProjectResponse = Static<typeof RollbackProjectResponseSchema>

export const LabelSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'The key of the label', examples: ['env'] })),
    value: Type.Optional(
      Type.String({ description: 'The value of the label', examples: ['prod'] }),
    ),
  },
  { ref: 'label', additionalProperties: false },
)

export type Label = Static<typeof LabelSchema>

export const ComponentSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The component ID',
        examples: ['123e4127-e89b-12d3-a456-426123417400'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The component name', examples: ['service-a'] }),
    ),
    project_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The project ID of the component',
        examples: ['123e4127-e89b-12d3-a456-426123417400'],
      }),
    ),
    labels: Type.Optional(
      Type.Array(LabelSchema, { description: 'The labels associated with the component' }),
    ),
    release_count: Type.Optional(
      Type.Integer({ description: 'The number of releases for this component', examples: [1] }),
    ),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The time when the component was created' }),
    ),
    updated_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The time when the component was updated' }),
    ),
  },
  { ref: 'component', additionalProperties: false },
)

export type Component = Static<typeof ComponentSchema>

export const PaginatedComponentListSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(ComponentSchema)),
    next_page_token: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The pagination token to use when fetching the next page in this result set.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'paginatedComponentList', additionalProperties: false },
)

export type PaginatedComponentList = Static<typeof PaginatedComponentListSchema>

export const VersionSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The version name', examples: ['1.0.0'] })),
    environment_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the environment in which the version has been deployed',
        examples: ['123e4127-e89b-12d3-a456-426123417400'],
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description: 'The namespace in which the version was deployed',
        examples: ['default'],
      }),
    ),
    is_live: Type.Optional(
      Type.Boolean({ description: 'Whether the version is live or not', examples: [true] }),
    ),
    pipeline_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the pipeline that deployed the version',
        examples: ['cc54a110-d03f-4916-96fc-ff36a1221ed7'],
      }),
    ),
    workflow_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the CircleCI workflow that deployed the version',
        examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
      }),
    ),
    job_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the CircleCI job that deployed the version',
        examples: ['f7e18b53-db27-4706-ad77-b16dc1e6fc53'],
      }),
    ),
    job_number: Type.Optional(
      Type.Integer({
        description: 'The number of the CircleCI job that deployed the version',
        examples: [123],
      }),
    ),
    last_deployed_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which the version was last deployed',
      }),
    ),
  },
  { ref: 'version', additionalProperties: false },
)

export type Version = Static<typeof VersionSchema>

export const PaginatedComponentVersionListSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(VersionSchema)),
    next_page_token: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The pagination token to use when fetching the next page in this result set.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'paginatedComponentVersionList', additionalProperties: false },
)

export type PaginatedComponentVersionList = Static<typeof PaginatedComponentVersionListSchema>

export const EnvironmentSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when the environment was created',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Short description given to the environment',
        examples: ['some description'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The environment ID',
        examples: ['123e4127-e89b-12d3-a456-426123417400'],
      }),
    ),
    labels: Type.Optional(
      Type.Array(LabelSchema, { description: 'The labels associated to the environment' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The environment name', examples: ['prod-app'] }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time when the environment was updated',
      }),
    ),
  },
  { ref: 'environment', additionalProperties: false },
)

export type Environment = Static<typeof EnvironmentSchema>

export const PaginatedEnvironmentListSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(EnvironmentSchema)),
    next_page_token: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The pagination token to use when fetching the next page in this result set.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'paginatedEnvironmentList', additionalProperties: false },
)

export type PaginatedEnvironmentList = Static<typeof PaginatedEnvironmentListSchema>

export const ExporterSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The exporter ID.',
        examples: ['123e4127-e89b-12d3-a456-426123417400'],
      }),
    ),
    org_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The organization ID that owns this exporter.',
        examples: ['b9291e0d-a11e-41fb-8517-c545388b5953'],
      }),
    ),
    endpoint: Type.Optional(
      Type.String({
        description: 'The OTLP endpoint to send spans to.',
        examples: ['otel.example.com:4317'],
      }),
    ),
    protocol: Type.Optional(
      Type.Union([Type.Literal('grpc'), Type.Literal('http')], {
        description: 'The OTLP transport to use when exporting data.',
        examples: ['grpc'],
      }),
    ),
    insecure: Type.Optional(
      Type.Boolean({
        description: 'Whether to use an insecure connection to the endpoint.',
        examples: [false],
      }),
    ),
    headers: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Additional headers to include in export requests. Header values are encrypted at rest and will appear redacted as "xxxx" in responses.',
      }),
    ),
    issues: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of validation issues detected with this exporter configuration, such as an endpoint that no longer resolves. Only present when issues are detected.',
      }),
    ),
  },
  { ref: 'exporter', additionalProperties: false },
)

export type Exporter = Static<typeof ExporterSchema>

export const ExporterListSchema = Type.Array(ExporterSchema, { ref: 'exporterList' })

export type ExporterList = Static<typeof ExporterListSchema>

export const CreateExporterRequestSchema = Type.Object(
  {
    org_id: Type.String({
      format: 'uuid',
      description: 'The organization ID to create the exporter for.',
      examples: ['b9291e0d-a11e-41fb-8517-c545388b5953'],
    }),
    endpoint: Type.String({
      description:
        "The OTLP endpoint to send spans to. Don't include https:// or grpc://. Just the hostname and port are required.",
      examples: ['otel.example.com:4317'],
    }),
    protocol: Type.Union([Type.Literal('grpc'), Type.Literal('http')], {
      description: 'The OTLP transport to use when exporting data.',
      examples: ['grpc'],
    }),
    insecure: Type.Optional(
      Type.Boolean({
        description: 'Whether to use an insecure connection to the endpoint.',
        examples: [false],
      }),
    ),
    headers: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Additional headers to include in export requests.',
      }),
    ),
  },
  { ref: 'createExporterRequest', additionalProperties: false },
)

export type CreateExporterRequest = Static<typeof CreateExporterRequestSchema>

export const WebhookScopeSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'ID of the scope being used (at the moment, only project ID is supported).',
      examples: ['39723015-b399-4601-9ff6-bd1bfbed8fa8'],
    }),
    type: Type.String({ description: 'Type of the scope being used.', examples: ['project'] }),
  },
  {
    ref: 'webhookScope',
    additionalProperties: false,
    description: 'The scope in which the relevant events that will trigger webhooks.',
  },
)

export type WebhookScope = Static<typeof WebhookScopeSchema>

export const WebhookSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description: 'The unique ID of the webhook.',
      examples: ['8d75ff3a-2b45-4d6e-9f1b-3c1e6f2a7b90'],
    }),
    name: Type.String({ description: 'Name of the webhook.', examples: ['my-webhook'] }),
    url: Type.String({
      description:
        'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
      examples: ['https://example.com/hooks/circleci'],
    }),
    verify_tls: Type.Boolean({
      description: 'Whether to enforce TLS certificate verification when delivering the webhook.',
      examples: [true],
    }),
    signing_secret: Type.String({
      description:
        'Masked value of the secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
      examples: ['********'],
    }),
    events: Type.Array(
      Type.Union([Type.Literal('workflow-completed'), Type.Literal('job-completed')]),
      {
        uniqueItems: true,
        description: 'Events that will trigger the webhook.',
        examples: [['workflow-completed', 'job-completed']],
      },
    ),
    scope: WebhookScopeSchema,
    is_enabled: Type.Boolean({ description: 'Whether the webhook is enabled.', examples: [true] }),
    auto_disabled_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          "The date and time CircleCI automatically disabled the webhook, or null if it has not. It can't be set through the API.",
      }),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time the webhook was created.',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date and time the webhook was last updated.',
    }),
  },
  { ref: 'webhook', additionalProperties: false },
)

export type Webhook = Static<typeof WebhookSchema>

export const WebhookListSchema = Type.Object(
  {
    items: Type.Array(WebhookSchema),
    next_page_token: Type.Union([
      Type.String({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'webhookList', additionalProperties: false },
)

export type WebhookList = Static<typeof WebhookListSchema>

export const CreateWebhookScopeSchema = Type.Object(
  {
    id: Type.String({
      description: 'ID of the scope being used (at the moment, only project ID is supported).',
      examples: ['39723015-b399-4601-9ff6-bd1bfbed8fa8'],
    }),
    type: Type.Literal('project', {
      description: 'Type of the scope being used.',
      examples: ['project'],
    }),
  },
  {
    ref: 'createWebhookScope',
    additionalProperties: false,
    description: 'The scope in which the relevant events that will trigger webhooks.',
  },
)

export type CreateWebhookScope = Static<typeof CreateWebhookScopeSchema>

export const CreateWebhookRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the webhook.', examples: ['my-webhook'] }),
    events: Type.Array(
      Type.Union([Type.Literal('workflow-completed'), Type.Literal('job-completed')]),
      {
        uniqueItems: true,
        description: 'Events that will trigger the webhook.',
        examples: [['workflow-completed', 'job-completed']],
      },
    ),
    url: Type.String({
      description:
        'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
      examples: ['https://example.com/hooks/circleci'],
    }),
    'verify-tls': Type.Boolean({
      description: 'Whether to enforce TLS certificate verification when delivering the webhook.',
      examples: [true],
    }),
    'signing-secret': Type.String({
      description:
        'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
      examples: ['super-secret-value'],
    }),
    'is-enabled': Type.Optional(
      Type.Boolean({
        description: 'Whether the webhook is enabled. Defaults to true.',
        examples: [true],
      }),
    ),
    scope: CreateWebhookScopeSchema,
  },
  {
    ref: 'createWebhookRequest',
    additionalProperties: false,
    description: 'The parameters for a create webhook request.',
  },
)

export type CreateWebhookRequest = Static<typeof CreateWebhookRequestSchema>

export const UpdateWebhookRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Name of the webhook.', examples: ['my-webhook'] }),
    ),
    events: Type.Optional(
      Type.Array(Type.Union([Type.Literal('workflow-completed'), Type.Literal('job-completed')]), {
        uniqueItems: true,
        description: 'Events that will trigger the webhook.',
        examples: [['workflow-completed', 'job-completed']],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
        examples: ['https://example.com/hooks/circleci'],
      }),
    ),
    'signing-secret': Type.Optional(
      Type.String({
        description:
          'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
        examples: ['super-secret-value'],
      }),
    ),
    'verify-tls': Type.Optional(
      Type.Boolean({
        description: 'Whether to enforce TLS certificate verification when delivering the webhook.',
        examples: [true],
      }),
    ),
    'is-enabled': Type.Optional(
      Type.Boolean({
        description: 'Whether the webhook is enabled. Omit it to keep the current value.',
        examples: [false],
      }),
    ),
  },
  {
    ref: 'updateWebhookRequest',
    additionalProperties: false,
    description: 'The parameters for an update webhook request.',
  },
)

export type UpdateWebhookRequest = Static<typeof UpdateWebhookRequestSchema>

export const WebhookDeletedSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'Response message.', examples: ['Webhook deleted.'] }),
    ),
  },
  { ref: 'webhookDeleted', additionalProperties: false },
)

export type WebhookDeleted = Static<typeof WebhookDeletedSchema>

export const PipelineValuesSchema = Type.Any({
  ref: 'pipelineValues',
  examples: [{ 'some.key': 'some-value', 'different.key': true, 'another.field': 1 }],
})

export type PipelineValues = Static<typeof PipelineValuesSchema>

export const WorkflowSchema = Type.Object(
  {
    pipeline_id: Type.String({
      format: 'uuid',
      description: 'The ID of the pipeline this workflow belongs to.',
      examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
    }),
    canceled_by: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the user who canceled the workflow.',
        examples: ['026a6d28-c22e-4aab-a8b4-bd7131a8ea35'],
      }),
    ),
    id: Type.String({
      format: 'uuid',
      description: 'The unique ID of the workflow.',
      examples: ['497f6eca-6276-4993-bfeb-53cbbbba6f08'],
    }),
    auto_rerun_number: Type.Optional(
      Type.Integer({
        description:
          'Present if this workflow was auto-rerun from a previous workflow. The Nth auto-rerun workflow will have auto_rerun_number N.',
        examples: [1],
      }),
    ),
    name: Type.String({ description: 'The name of the workflow.', examples: ['build-and-test'] }),
    project_slug: Type.String({
      description: 'The project-slug for the pipeline this workflow belongs to.',
      examples: ['gh/CircleCI-Public/api-preview-docs'],
    }),
    errored_by: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the user associated with the error on the workflow.',
        examples: ['c6e40f70-a80a-4ccc-af88-8d985a7bc622'],
      }),
    ),
    tag: Type.Optional(
      Type.Union([
        Type.Literal('setup', { description: 'Tag used for the workflow.', examples: ['setup'] }),
        Type.Null(),
      ]),
    ),
    status: Type.Union(
      [
        Type.Literal('success'),
        Type.Literal('canceled'),
        Type.Literal('error'),
        Type.Literal('failed'),
        Type.Literal('failing'),
        Type.Literal('not_run'),
        Type.Literal('on_hold'),
        Type.Literal('running'),
        Type.Literal('unauthorized'),
      ],
      { description: 'The current status of the workflow.' },
    ),
    started_by: Type.String({
      format: 'uuid',
      description: 'The ID of the user who started the workflow.',
      examples: ['03987f6a-4c27-4dc1-b6ab-c7e83bb3e713'],
    }),
    max_auto_reruns: Type.Optional(
      Type.Integer({
        description: 'The maximum number of auto reruns specified for the workflow.',
        examples: [5],
      }),
    ),
    pipeline_number: Type.Integer({
      description: 'The number of the pipeline this workflow belongs to.',
      examples: [25],
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time the workflow was created.',
    }),
    stopped_at: Type.Union([
      Type.String({ format: 'date-time', description: 'The date and time the workflow stopped.' }),
      Type.Null(),
    ]),
  },
  { ref: 'workflow', additionalProperties: false },
)

export type Workflow = Static<typeof WorkflowSchema>

export const GetJobResponseSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    name: Type.String(),
    job_number: Type.Optional(Type.Integer({ description: 'The number of the job.' })),
    type: Type.Optional(Type.String({ description: 'The type of the job.' })),
    status: Type.String(),
    project_id: Type.String({ format: 'uuid' }),
    pipeline_id: Type.String({ format: 'uuid' }),
    workflow_id: Type.String({ format: 'uuid' }),
    started_at: Type.Optional(Type.String({ format: 'date-time' })),
    stopped_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'getJobResponse', additionalProperties: false },
)

export type GetJobResponse = Static<typeof GetJobResponseSchema>

export const ClaimsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OrgIDParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const ProjectIDParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const ContextParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DecisionIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OwnerIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OwnerIdQueryParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const OwnerSlugQueryParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OwnerTypeQueryParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('account'), Type.Literal('organization')])),
)
export const PageTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ContextIdParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const EnvVarNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RestrictionIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const JobIdParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const ProviderParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('github'),
      Type.Literal('gh'),
      Type.Literal('bitbucket'),
      Type.Literal('bb'),
      Type.Literal('circleci'),
    ]),
  ),
)
export const OrganizationParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ProjectParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const JobNumberParamsSchema = resolver(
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
export const ProviderNoGitlabParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('github'),
      Type.Literal('gh'),
      Type.Literal('bitbucket'),
      Type.Literal('bb'),
      Type.Literal('circleci'),
    ]),
  ),
)
export const PipelineIdParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const ProjectIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PipelineDefinitionIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TriggerIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OrgIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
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
export const LimitParamsSchema = resolver(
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
export const UserIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PaginationLimitParamsSchema = resolver(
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
export const GroupIdParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const UsageExportJobIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const NamespaceParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const NameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OrbIdParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const VersionParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const NamespaceNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const NamespacePathParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const NamePathParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ScopeIdQueryParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const ScopeTypeQueryParamsSchema = resolver(toStandardSchemaV1(Type.Literal('project')))
export const IsEnabledQueryParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const WebhookIdParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const OrgIdQueryParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const OtelExporterIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const PageSizeParamsSchema = resolver(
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
export const EnvironmentIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const ProjectIdQueryParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const ComponentIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EnvironmentIdQueryParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'uuid' })),
)
export const WorkflowIdParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))

export const ApiKeyHeaderSecurityScheme = {
  type: 'apiKey',
  name: 'Circle-Token',
  in: 'header',
  description: 'Project API tokens are not supported for API v2. Use a personal API token.',
}
export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    '(Recommended) Bearer token authentication as defined in RFC 6750. Project API tokens are not supported for API v2. Use a personal API token.',
}
export const BasicAuthSecurityScheme = {
  description:
    'HTTP basic authentication. The username should be set as the circle-token value, and the password should be left blank. Note that project tokens are currently not supported on API v2.',
  type: 'http',
  scheme: 'basic',
}
export const ApiKeyQuerySecurityScheme = {
  type: 'apiKey',
  name: 'circle-token',
  in: 'query',
  description:
    'DEPRECATED - we will remove this option in the future. Project API tokens are not supported for API v2. Use a personal API token.',
}

export const BadRequestResponse = {
  description: 'The request is malformed (e.g, a given path parameter is invalid)\n',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ error: Type.String({ examples: ['OwnerID: must be a valid UUID.'] }) }),
        ),
      ),
    },
  },
}
export const ForbiddenResponse = {
  description: 'The user is forbidden from making this request\n',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ error: Type.String({ examples: ['Forbidden'] }) })),
      ),
    },
  },
}
export const InternalServerErrorResponse = {
  description: 'Something unexpected happened on the server.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ error: Type.String({ examples: ['internal server error'] }) }),
        ),
      ),
    },
  },
}
export const UnauthenticatedResponse = {
  description: 'The request is unauthenticated\n',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ error: Type.String({ examples: ['unauthenticated'] }) })),
      ),
    },
  },
}
export const UnauthorizedResponse = {
  description: 'The request is unauthorized\n',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ error: Type.String({ examples: ['Unauthorized'] }) })),
      ),
    },
  },
}
export const UnexpectedServerErrorResponse = {
  description: 'Something unexpected happened on the server.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ error: Type.String({ examples: ['unexpected server error'] }) }),
        ),
      ),
    },
  },
}
export const _401InvalidTokenResponse = {
  description: 'Credentials provided are invalid.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ message: Type.Optional(Type.String()) }, { additionalProperties: false }),
        ),
      ),
      examples: {
        invalid_token: {
          summary: 'Token is invalid.',
          value: { message: 'Invalid token provided.' },
        },
        old_token: {
          summary: 'Token was generated before 2023-06-23.',
          value: {
            message:
              'New format tokens are needed to authenticate this API endpoint. Create a new API token for access.',
          },
        },
        query_auth: {
          summary: 'Authentication attempted via query parameters.',
          value: {
            message:
              'Support for query parameter authentication has been deprecated to improve security. Please use a supported authentication method such as header-based, or basic authentication.',
          },
        },
      },
    },
  },
}
export const _404EntityNotFoundResponse = {
  description: 'Entity not found.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ message: Type.Optional(Type.String()) }, { additionalProperties: false }),
        ),
      ),
      examples: {
        context_not_found: {
          summary: 'Context not found.',
          value: { message: 'Context not found.' },
        },
        org_not_found: {
          summary: 'Organization not found.',
          value: { message: 'Organization does not exist.' },
        },
        user_not_found: { summary: 'User not found.', value: { message: 'User does not exist.' } },
        project_not_found: {
          summary: 'Project not found.',
          value: { message: 'Project does not exist.' },
        },
        group_not_found: {
          summary: 'Group not found.',
          value: { message: 'Group does not exist.' },
        },
        orb_not_found: { summary: 'Orb not found.', value: { message: 'Orb does not exist.' } },
      },
    },
  },
}
export const _429RateLimitExceededResponse = {
  description: 'API rate limits exceeded.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { message: Type.Optional(Type.String({ default: 'Rate limit exceeded.' })) },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const _500InternalServerErrorResponse = {
  description: 'Internal server error.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { message: Type.Optional(Type.String({ default: 'Internal server error.' })) },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const _400InvalidContextIdResponse = {
  description: 'Context ID provided is invalid.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { message: Type.Optional(Type.String({ default: 'context_id is invalid.' })) },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const _400InvalidRestrictionIdResponse = {
  description: 'Context restriction ID provided is invalid.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { message: Type.Optional(Type.String({ default: 'restriction_id is invalid.' })) },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const _400UnexpectedRequestBodyResponse = {
  description: 'Unexpected request body provided.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              message: Type.Optional(Type.String({ default: 'Unexpected request body provided.' })),
            },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const _400ImproperPayloadResponse = {
  description: 'JSON passed in the request does not adhere to the expected schema.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ message: Type.Optional(Type.String()) }, { additionalProperties: false }),
        ),
      ),
      examples: {
        incorrect_type: {
          summary: 'A field was passed with an incorrect type.',
          value: { message: "JSON field 'field_name' is of incorrect type." },
        },
        missing_field: {
          summary: 'A required field was not present.',
          value: { message: 'Missing one or more JSON fields.' },
        },
        unexpected_field: {
          summary: 'An unexpected JSON field was present.',
          value: { message: "Unexpected JSON field 'field_name'." },
        },
      },
    },
  },
}
export const _403PermissionDeniedResponse = {
  description: 'None or insufficient credentials provided.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { message: Type.Optional(Type.String({ default: 'Permission denied.' })) },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const _405CannotCreateStandaloneProjectResponse = {
  description:
    'Create projects using the API is currently supported for classic Github OAuth and Bitbucket projects only.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              message: Type.Optional(
                Type.String({
                  default:
                    'Create projects using the API is currently supported for classic Github OAuth and Bitbucket projects only.',
                }),
              ),
            },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const _404ProjectNotFoundResponse = {
  description:
    'Insufficient credentials for a private project, OR the organization, project, or repository does not exist.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { message: Type.Optional(Type.String({ default: 'Project not found.' })) },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const _409GroupConflictResponse = {
  description: 'A conflict has occurred while attempting to create the resource.\n',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ message: Type.Optional(Type.String()) }, { additionalProperties: false }),
        ),
      ),
      examples: {
        max_groups: {
          summary: 'Max number of groups reached',
          value: {
            message: 'Failed to create group, reached max number of groups for this organization.',
          },
        },
        name_already_taken: {
          summary: 'Group name already taken',
          value: { message: 'Failed to create group, group <group-name> already exists.' },
        },
      },
    },
  },
}
export const _400InvalidJobIdResponse = {
  description: 'Lock ID provided is invalid.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { message: Type.Optional(Type.String({ default: 'job_id is invalid.' })) },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const _400InvalidOrbIdResponse = {
  description: 'Orb ID provided is invalid.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { message: Type.Optional(Type.String({ default: 'orb_id is invalid.' })) },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const _409EntityConflictResponse = {
  description: 'A conflict has occurred while attempting to create the resource.\n',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { message: Type.Optional(Type.String({ default: 'Conflict creating entity.' })) },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
export const _400InvalidWorkflowIdResponse = {
  description: 'Workflow ID provided is invalid.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              message: Type.Optional(Type.String({ default: 'Workflow ID provided is invalid.' })),
            },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
