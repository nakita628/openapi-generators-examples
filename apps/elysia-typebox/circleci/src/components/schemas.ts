import { t } from 'elysia'

export const JSONDurationSchema = t.String({ pattern: '^([0-9]+(ms|s|m|h|d|w)){1,7}$' })

export const ClaimResponseSchema = t.Object({
  audience: t.Optional(t.Array(t.String())),
  audience_updated_at: t.Optional(t.Date()),
  org_id: t.String({ format: 'uuid' }),
  project_id: t.Optional(t.String({ format: 'uuid' })),
  ttl: t.Optional(JSONDurationSchema),
  ttl_updated_at: t.Optional(t.Date()),
})

export const PatchClaimsRequestSchema = t.Object({
  audience: t.Optional(t.Array(t.String())),
  ttl: t.Optional(JSONDurationSchema),
})

export const BundleDiffSchema = t.Object({
  created: t.Optional(t.Array(t.String({ description: 'policy names' }))),
  deleted: t.Optional(t.Array(t.String({ description: 'policy names' }))),
  modified: t.Optional(t.Array(t.String({ description: 'policy names' }))),
})

export const BundlePayloadSchema = t.Object({
  policies: t.Optional(t.Record(t.String(), t.String({ description: 'policy content' }))),
})

export const ViolationSchema = t.Object({ reason: t.String(), rule: t.String() })

export const DecisionSchema = t.Object({
  enabled_rules: t.Optional(t.Array(t.String())),
  hard_failures: t.Optional(t.Array(ViolationSchema)),
  reason: t.Optional(t.String()),
  soft_failures: t.Optional(t.Array(ViolationSchema)),
  status: t.String(),
})

export const DecisionLogSchema = t.Object({
  created_at: t.Optional(t.Date()),
  decision: t.Optional(DecisionSchema),
  id: t.Optional(t.String({ format: 'uuid' })),
  metadata: t.Optional(
    t.Object({
      build_number: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      project_id: t.Optional(t.String({ format: 'uuid' })),
      ssh_rerun: t.Optional(t.Boolean()),
      vcs: t.Optional(
        t.Object({
          branch: t.Optional(t.String()),
          origin_repository_url: t.Optional(t.String()),
          release_tag: t.Optional(t.String()),
          target_repository_url: t.Optional(t.String()),
        }),
      ),
    }),
  ),
  policies: t.Optional(
    t.Record(t.String(), t.String({ minLength: 128, maxLength: 128 }), {
      example: {
        policy_name1:
          '1f40fc92da241694750979ee6cf582f2d5d7d28e18335de05abc54d0560e0f5302860c652bf08d560252aa5e74210546f369fbbbce8c12cfc7957b2652fe9a75',
        policy_name2:
          '5267768822ee624d48fce15ec5ca79cbd602cb7f4c2157a516556991f22ef8c7b5ef7b18d1ff41c59370efb0858651d44a936c11b7b144c48fe04df3c6a3e8da',
      },
      description: 'policy-name-to-hash-map',
    }),
  ),
  time_taken_ms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const DecisionSettingsSchema = t.Object({ enabled: t.Optional(t.Boolean()) })

export const PolicySchema = t.Object({
  content: t.Optional(t.String()),
  created_at: t.Optional(t.Date()),
  created_by: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const PolicyBundleSchema = t.Record(t.String(), t.Array(PolicySchema))

export const GroupSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid', description: 'Unique identifier for group' })),
    name: t.Optional(t.String({ description: 'Name of group' })),
    description: t.Optional(t.String({ description: 'Description field on group' })),
  },
  { additionalProperties: false },
)

export const GroupsSchema = t.Object(
  {
    items: t.Optional(t.Array(GroupSchema)),
    next_page_token: t.Optional(t.Union([t.String(), t.Null()])),
    total_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const ContextListSchema = t.Object(
  {
    items: t.Array(
      t.Object(
        {
          id: t.String({ format: 'uuid', description: 'The unique ID of the context.' }),
          name: t.String({ description: 'The user defined name of the context.' }),
          created_at: t.Date({
            example: '2015-09-21T17:29:21.042Z',
            description: 'The date and time the context was created.',
          }),
        },
        { additionalProperties: false, title: 'Context' },
      ),
    ),
    next_page_token: t.Union([
      t.String({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
      t.Null(),
    ]),
  },
  { additionalProperties: false },
)

export const ContextCreatedSchema = t.Object(
  {
    name: t.String({ description: 'The user defined name of the context.' }),
    owner: t.Union([
      t.Object(
        {
          id: t.String({
            format: 'uuid',
            description:
              'The unique ID of the owner of the context. This is the organization ID. Specify either owner/organization ID or the owner/organization slug. Find the organization ID and slug in the CircleCI web app (Organization Settings > Overview). Owner/organization slug is not supported for CircleCI server.',
          }),
          type: t.Optional(
            t.UnionEnum(['account', 'organization'], {
              example: 'organization',
              description:
                'The type of the owner. Defaults to "organization". Use "account" if you are using CircleCI server.',
              default: undefined,
            }),
          ),
        },
        { additionalProperties: false },
      ),
      t.Object(
        {
          slug: t.String({
            description:
              'A string that represents an organization. This is the organization slug. Specify either this or organization/owner ID. Find the organization ID and slug in the CircleCI web app (Organization Settings > Overview). Owner/organization slug is not supported for CircleCI server.',
          }),
          type: t.Optional(
            t.Literal('organization', {
              description:
                'The type of owner. Defaults to "organization". Accounts are only used as context owners in server and must be specified by an id instead of a slug.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ]),
  },
  { additionalProperties: false },
)

export const DeleteContextResponseSchema = t.Object(
  { message: t.String({ description: 'A human-readable message' }) },
  { additionalProperties: false, title: 'MessageResponse', description: 'message response' },
)

export const ContextSchema = t.Object(
  {
    id: t.String({ format: 'uuid', description: 'The unique ID of the context.' }),
    name: t.String({ description: 'The user defined name of the context.' }),
    created_at: t.Date({
      example: '2015-09-21T17:29:21.042Z',
      description: 'The date and time the context was created.',
    }),
  },
  { additionalProperties: false, title: 'Context' },
)

export const ContextProjectRestrictionsListSchema = t.Object(
  {
    items: t.Optional(
      t.Array(
        t.Object(
          {
            context_id: t.Optional(
              t.String({ format: 'uuid', description: 'UUID of the context' }),
            ),
            id: t.Optional(t.String({ format: 'uuid', description: 'UUID of the restriction' })),
            project_id: t.Optional(
              t.String({
                format: 'uuid',
                description:
                  'Deprecated - For "project" restrictions read the project ID from\n"restriction_value" instead.\n\nUUID of the project used in a project restriction.\n',
                deprecated: true,
              }),
            ),
            name: t.Optional(
              t.String({
                description:
                  'Contains a human-readable reference for the restriction. For\n"project" restrictions this is the name of the project.\n\nMay be null.\n',
              }),
            ),
            restriction_type: t.Optional(
              t.UnionEnum(['project', 'expression', 'group'], {
                description: 'Type of the restriction',
                default: undefined,
              }),
            ),
            restriction_value: t.Optional(
              t.String({ description: 'Value used to evaluate the restriction' }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    next_page_token: t.Optional(
      t.Union([
        t.String({ description: 'Token that can be used to retrieve next page of results' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const EnvVarListSchema = t.Object(
  {
    items: t.Array(
      t.Object(
        {
          variable: t.String({
            example: 'POSTGRES_USER',
            description: 'The name of the environment variable',
          }),
          created_at: t.Date({
            example: '2015-09-21T17:29:21.042Z',
            description: 'The date and time the environment variable was created.',
          }),
          updated_at: t.Date({
            example: '2015-09-21T17:29:21.042Z',
            description: 'The date and time the environment variable was updated',
          }),
          context_id: t.String({ format: 'uuid', description: 'ID of the context (UUID)' }),
        },
        { additionalProperties: false },
      ),
    ),
    next_page_token: t.Union([
      t.String({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
      t.Null(),
    ]),
  },
  { additionalProperties: false },
)

export const DeleteEnvVarSchema = t.Object(
  { message: t.String({ description: 'A human-readable message' }) },
  { additionalProperties: false, title: 'MessageResponse', description: 'message response' },
)

export const UpdateEnvVarSchema = t.Union([
  t.Object(
    {
      variable: t.String({
        example: 'POSTGRES_USER',
        description: 'The name of the environment variable',
      }),
      created_at: t.Date({
        example: '2015-09-21T17:29:21.042Z',
        description: 'The date and time the environment variable was created.',
      }),
      updated_at: t.Date({
        example: '2015-09-21T17:29:21.042Z',
        description: 'The date and time the environment variable was updated',
      }),
      context_id: t.String({ format: 'uuid', description: 'ID of the context (UUID)' }),
    },
    { additionalProperties: false },
  ),
  t.Object(
    { message: t.String({ description: 'A human-readable message' }) },
    { additionalProperties: false, title: 'MessageResponse', description: 'message response' },
  ),
])

export const ProjectSettingsSchema = t.Object(
  {
    advanced: t.Optional(
      t.Object(
        {
          autocancel_builds: t.Optional(
            t.Boolean({
              description:
                'Except for the default branch, cancel running pipelines on a branch when a new pipeline starts on that branch.',
            }),
          ),
          build_fork_prs: t.Optional(
            t.Boolean({ description: 'Run builds for pull requests from forks.' }),
          ),
          build_prs_only: t.Optional(
            t.Boolean({
              description:
                'Once enabled, we will only build branches that have associated pull requests open.',
            }),
          ),
          disable_ssh: t.Optional(
            t.Boolean({
              description:
                'When set to true, job re-runs with SSH debugging access will be disabled for the project.',
            }),
          ),
          forks_receive_secret_env_vars: t.Optional(
            t.Boolean({
              description:
                "Run builds for forked pull requests with this project's configuration, environment variables, and secrets.",
            }),
          ),
          oss: t.Optional(
            t.Boolean({
              description:
                'Free and Open Source. Enabling this grants additional credits, and lets others see your builds, both through the web UI and the API.',
            }),
          ),
          set_github_status: t.Optional(
            t.Boolean({
              description:
                "Report the status of every pushed commit to GitHub's status API. Updates reported per job.",
            }),
          ),
          setup_workflows: t.Optional(
            t.Boolean({
              description:
                'Enabling allows you to conditionally trigger configurations outside of the primary `.circleci` parent directory.',
            }),
          ),
          write_settings_requires_admin: t.Optional(
            t.Boolean({
              description:
                'Whether updating these settings requires a user to be an organization administrator. When disabled, updating settings can be done by any member.',
            }),
          ),
          pr_only_branch_overrides: t.Optional(
            t.Array(t.String(), {
              description:
                'This field is used in conjunction with the `build_prs_only`, it allows you to specify a list of branches that will always triger a build. The value passed will overwrite the existing value.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  { additionalProperties: false },
)

export const RestrictionCreatedSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid', description: 'UUID of the project restriction' })),
    project_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Deprecated - For "project" restrictions read the project ID from\n"restriction_value" instead.\n\nUUID of the project used in a project restriction.\n',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Contains a human-readable reference for the restriction. For\n"project" restrictions this is the name of the project.\n\nMay be null.\n',
      }),
    ),
    restriction_type: t.Optional(
      t.UnionEnum(['project', 'expression', 'group'], {
        description: 'Type of the restriction',
        default: undefined,
      }),
    ),
    restriction_value: t.Optional(
      t.String({ description: 'Value used to evaluate the restriction' }),
    ),
  },
  { additionalProperties: false },
)

export const RestrictionDeletedSchema = t.Object(
  { message: t.Optional(t.String({ description: 'Response message' })) },
  { additionalProperties: false },
)

export const UsageExportJobSchema = t.Object(
  {
    usage_export_job_id: t.String({ format: 'uuid' }),
    state: t.UnionEnum(['created', 'processing', 'failed', 'completed'], { default: undefined }),
    start: t.Date(),
    end: t.Date(),
    download_urls: t.Array(t.String({ format: 'uri' }), {
      description:
        'A list of pre signed urls that the client can use to download the results of a Usage Export.',
    }),
  },
  { additionalProperties: false },
)

export const GetUsageExportJobStatusSchema = t.Object(
  {
    usage_export_job_id: t.String({ format: 'uuid' }),
    state: t.UnionEnum(['created', 'processing', 'failed', 'completed'], { default: undefined }),
    download_urls: t.Array(t.String({ format: 'uri' }), {
      description:
        'A list of pre signed urls that the client can use to download the results of a Usage Export.',
    }),
    error_reason: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const TriggerPipelineRequestSchema = t.Object(
  {
    definition_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '2338d0ae-5541-4bbf-88a2-55e9f7281f80',
        description:
          'The unique id for the pipeline definition. This can be found in the page Project Settings > Pipelines.',
      }),
    ),
    config: t.Optional(
      t.Object(
        {
          branch: t.Optional(
            t.String({
              example: 'main',
              description:
                'The branch that should be used to fetch the config file.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
            }),
          ),
          tag: t.Optional(
            t.String({
              example: 'v2',
              description:
                'The tag that should be used to fetch the config file.\nThe commit that this tag points to is used for the pipeline.\nNote that branch and tag are mutually exclusive.\n',
            }),
          ),
        },
        { additionalProperties: false, example: { branch: 'main' } },
      ),
    ),
    checkout: t.Optional(
      t.Object(
        {
          branch: t.Optional(
            t.String({
              example: 'main',
              description:
                'The branch that should be used to check out code on a checkout step.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
            }),
          ),
          tag: t.Optional(
            t.String({
              example: 'v2',
              description:
                'The tag that should be used to check out code on a checkout step.\nThe commit that this tag points to is used for the pipeline. Note that branch and tag are mutually exclusive.\n',
            }),
          ),
        },
        { additionalProperties: false, example: { tag: 'v2' } },
      ),
    ),
    parameters: t.Optional(
      t.Object(
        {},
        {
          example: { example_param: 'my value', example_param2: true, example_param3: 3 },
          description:
            'An object containing pipeline parameters and their values.\nPipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.\n',
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const PipelineNotTriggeredResponseSchema = t.Object(
  {
    message: t.Optional(
      t.String({
        example: 'Ignoring pipeline due to CI skip in the commit',
        description: 'A message indicating the reason why a pipeline was not triggered',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PipelineTriggeredResponseSchema = t.Object(
  {
    state: t.Optional(
      t.UnionEnum(['created', 'errored', 'setup-pending', 'setup', 'pending'], {
        default: undefined,
      }),
    ),
    created_at: t.Optional(t.Date()),
    number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 25 })),
    id: t.Optional(t.String({ format: 'uuid' })),
  },
  { additionalProperties: false },
)

export const PipelineDefinitionRepoSchema = t.Object(
  {
    full_name: t.Optional(
      t.String({
        example: 'some-org/some-repo-name',
        description: 'The fully-qualified name of the repository.',
      }),
    ),
    external_id: t.Optional(
      t.String({
        example: 'some-repo-id',
        description:
          'External identifier for the repository, as defined by the respective version control provider.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const PipelineDefinitionSchema = t.Object(
  {
    id: t.Optional(
      t.String({ format: 'uuid', description: 'The unique ID of the pipeline definition.' }),
    ),
    name: t.Optional(
      t.String({ example: 'some pipeline', description: 'The name of the pipeline definition.' }),
    ),
    description: t.Optional(
      t.String({
        example: 'some pipeline description',
        description: 'The description of the pipeline definition.',
      }),
    ),
    created_at: t.Optional(
      t.Date({ description: 'The date and time the pipeline definition was created.' }),
    ),
    config_source: t.Optional(
      t.Object(
        {
          provider: t.Optional(
            t.String({
              example: 'github_app',
              description: 'The integration provider for this resource.',
            }),
          ),
          repo: t.Optional(PipelineDefinitionRepoSchema),
          file_path: t.Optional(
            t.String({
              example: '.circleci/some-pipeline.yml',
              description: 'Path to CircleCI config YAML file to use for this pipeline definition.',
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
    checkout_source: t.Optional(
      t.Object(
        {
          provider: t.Optional(
            t.String({
              example: 'github_app',
              description: 'The integration provider for this resource.',
            }),
          ),
          repo: t.Optional(PipelineDefinitionRepoSchema),
        },
        {
          additionalProperties: false,
          description: 'The resource to be used when running the `checkout` command.',
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const PipelineDefinitionListSchema = t.Object(
  { items: t.Optional(t.Array(PipelineDefinitionSchema)) },
  { additionalProperties: false },
)

export const CreatePipelineDefinitionRequestSchema = t.Object(
  {
    name: t.String({
      example: 'Some pipeline name',
      description: 'The name of the pipeline definition.',
    }),
    description: t.Optional(
      t.String({
        example: 'Some pipeline description',
        description: 'The description of the pipeline definition.',
      }),
    ),
    config_source: t.Union([
      t.Object(
        {
          provider: t.UnionEnum(['github_app', 'github_server'], {
            example: 'github_app',
            description:
              'The integration provider for this resource. Supported external providers are `github_app` and `github_server`.',
            default: undefined,
          }),
          repo: t.Object(
            {
              external_id: t.String({
                example: 'some-repo-id',
                description:
                  'External identifier for the repository, as defined by the respective version control provider.',
              }),
            },
            { additionalProperties: false },
          ),
          file_path: t.String({
            example: '.circleci/some-pipeline.yml',
            description: 'Path to CircleCI config YAML file to use for this pipeline definition.',
          }),
        },
        {
          additionalProperties: false,
          description: 'Config source for external providers (repo required)',
        },
      ),
      t.Object(
        {
          provider: t.Literal('circleci', {
            description: 'The integration provider for this resource.',
          }),
          file_path: t.String({
            example: '.circleci/some-pipeline.yml',
            description: 'Path to CircleCI config YAML file to use for this pipeline definition.',
          }),
        },
        {
          additionalProperties: false,
          description: 'Config source for CircleCI provider (no repo required)',
        },
      ),
    ]),
    checkout_source: t.Object(
      {
        provider: t.UnionEnum(['github_app', 'github_server'], {
          example: 'github_app',
          description:
            'The integration provider for this resource. Supported values are `github_app` and `github_server`.',
          default: undefined,
        }),
        repo: t.Object(
          {
            external_id: t.String({
              example: 'some-repo-id',
              description:
                'External identifier for the repository, as defined by the respective version control provider.',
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
  { additionalProperties: false },
)

export const UpdatePipelineDefinitionRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        example: 'Some pipeline name',
        description: 'The name of the pipeline definition.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'Some pipeline description',
        description: 'The description of the pipeline definition.',
      }),
    ),
    config_source: t.Optional(
      t.Object(
        {
          file_path: t.Optional(
            t.String({
              example: '.circleci/some-pipeline.yml',
              description: 'Path to CircleCI config YAML file to use for this pipeline definition.',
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
    checkout_source: t.Optional(
      t.Object(
        {
          provider: t.Optional(
            t.String({
              example: 'github_app',
              description:
                'The integration provider for this resource. Supported values include `github_app` and `github_server`.',
            }),
          ),
          repo: t.Optional(
            t.Object(
              {
                external_id: t.Optional(
                  t.String({
                    example: 'some-repo-id',
                    description:
                      'External identifier for the repository, as defined by the respective version control provider.',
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
  { additionalProperties: false },
)

export const PipelineDefinitionDeletedSchema = t.Object(
  { message: t.Optional(t.String({ description: 'Response message' })) },
  { additionalProperties: false },
)

export const TriggerEventPresetSchema = t.UnionEnum(
  [
    'all-pushes',
    'only-tags',
    'default-branch-pushes',
    'only-build-prs',
    'only-open-prs',
    'only-labeled-prs',
    'only-merged-prs',
    'only-ready-for-review-prs',
    'only-build-pushes-to-non-draft-prs',
    'only-merged-or-closed-prs',
    'pr-comment-equals-run-ci',
    'non-draft-pr-opened',
    'pushes-to-merge-queues',
  ],
  {
    example: 'all-pushes',
    description:
      'The name of the event preset to use when filtering events for this trigger.\n\nWhen `event_source.provider` is `github_app` or `github_server`, all preset values are supported.\n\nWhen `event_source.provider` is `github_oauth`, this field is **required** and only the following values are accepted: `all-pushes`, `only-build-prs`.\n\nNot applicable when `event_source.provider` is `webhook` or `schedule`.',
    default: undefined,
  },
)

export const TriggerSchema = t.Object(
  {
    id: t.Optional(t.String({ format: 'uuid', description: 'The unique ID of the trigger.' })),
    event_name: t.Optional(
      t.String({
        example: 'some event name',
        description: 'The name of the event that will trigger the pipeline.',
      }),
    ),
    event_source: t.Optional(
      t.Object(
        {
          provider: t.Optional(
            t.String({
              example: 'github_app',
              description:
                'The integration provider for this resource. One of `github_app`, `github_server`, `github_oauth`, `webhook`, or `schedule`.',
            }),
          ),
          repo: t.Optional(
            t.Object(
              {
                full_name: t.Optional(
                  t.String({
                    example: 'some-org/some-repo-name',
                    description: 'The fully-qualified name of the repository.',
                  }),
                ),
                external_id: t.Optional(
                  t.String({
                    example: 'some-repo-id',
                    description:
                      'External identifier for the repository, as defined by the respective version control provider.',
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
          webhook: t.Optional(
            t.Object(
              {
                url: t.Optional(
                  t.String({
                    example: 'https://some-webhook.invalid/some-endpoint?secret=some-secret',
                    description: 'The URL to use when triggering this webhook.',
                  }),
                ),
                sender: t.Optional(
                  t.String({ example: 'datadog', description: 'The name of the webhook sender.' }),
                ),
              },
              {
                additionalProperties: false,
                description:
                  'Information pertaining to the custom webhook used as a source of events for this trigger, if applicable.',
              },
            ),
          ),
          schedule: t.Optional(
            t.Object(
              {
                cron_expression: t.Optional(
                  t.String({
                    example: '*/5 * * * *',
                    description: 'The cron expression defining when this trigger fires.',
                  }),
                ),
                attribution_actor: t.Optional(
                  t.Object(
                    {
                      id: t.Optional(
                        t.String({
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
    event_preset: t.Optional(TriggerEventPresetSchema),
    checkout_ref: t.Optional(
      t.String({
        example: 'some-checkout-ref',
        description:
          'The ref to use when checking out code for pipeline runs created from this trigger. If empty, the ref provided in the trigger event is used.',
      }),
    ),
    config_ref: t.Optional(
      t.String({
        example: 'some-config-ref',
        description:
          'The ref to use when fetching config for pipeline runs created from this trigger. If empty, the ref provided in the trigger event is used.',
      }),
    ),
    disabled: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the trigger is disabled. Not supported for triggers where `event_source.provider` is `github_oauth`.',
      }),
    ),
    parameters: t.Optional(
      t.Object(
        {},
        {
          example: { deploy_env: 'staging' },
          description:
            'Pipeline parameters passed when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const TriggerListSchema = t.Object(
  { items: t.Optional(t.Array(TriggerSchema)) },
  { additionalProperties: false },
)

export const CreateTriggerRequestSchema = t.Object(
  {
    event_source: t.Object(
      {
        provider: t.String({
          example: 'github_app',
          description:
            'The integration provider for this resource. Currently `github_app`, `github_server`, `github_oauth`, `webhook`, and `schedule` are the only supported values.',
        }),
        repo: t.Optional(
          t.Object(
            {
              external_id: t.String({
                example: 'some-repo-id',
                description:
                  'External identifier for the repository, as defined by the respective version control provider.',
              }),
            },
            {
              additionalProperties: false,
              description:
                'Information pertaining to the repository used as a source of events for this trigger, if applicable.',
            },
          ),
        ),
        webhook: t.Optional(
          t.Object(
            {
              sender: t.Optional(
                t.String({
                  example: 'some-webhook-sender',
                  description: 'The sender of the webhook.',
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
        schedule: t.Optional(
          t.Object(
            {
              cron_expression: t.Optional(
                t.String({
                  example: '*/5 * * * *',
                  description:
                    'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
                }),
              ),
              attribution_actor: t.Optional(
                t.UnionEnum(['current', 'system'], {
                  example: 'current',
                  description:
                    'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who created the trigger, or `system` to attribute runs to the CircleCI system actor.',
                  default: undefined,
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
    event_preset: t.Optional(TriggerEventPresetSchema),
    checkout_ref: t.Optional(
      t.String({
        example: 'some-checkout-ref',
        description:
          'The ref to use when checking out code for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the checkout source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
      }),
    ),
    config_ref: t.Optional(
      t.String({
        example: 'some-config-ref',
        description:
          'The ref to use when fetching config for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the config source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
      }),
    ),
    event_name: t.Optional(
      t.String({
        example: 'some-event-name',
        description:
          'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
      }),
    ),
    disabled: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the trigger should be disabled upon creation. Not supported for triggers where `event_source.provider` is `github_oauth`.',
      }),
    ),
    parameters: t.Optional(
      t.Object(
        {},
        {
          example: { deploy_env: 'staging' },
          description:
            'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const UpdateTriggerRequestSchema = t.Object(
  {
    event_preset: t.Optional(TriggerEventPresetSchema),
    checkout_ref: t.Optional(
      t.String({
        example: 'some-checkout-ref',
        description:
          'The ref to use when checking out code for pipeline runs created from this trigger.',
      }),
    ),
    config_ref: t.Optional(
      t.String({
        example: 'some-config-ref',
        description:
          'The ref to use when fetching config for pipeline runs created from this trigger.',
      }),
    ),
    event_name: t.Optional(
      t.String({
        example: 'some event name',
        description:
          'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
      }),
    ),
    disabled: t.Optional(
      t.Boolean({
        example: false,
        description:
          'A flag indicating whether the trigger is disabled or not. Not supported for triggers where `event_source.provider` is `github_oauth`.',
      }),
    ),
    event_source: t.Optional(
      t.Object(
        {
          webhook: t.Optional(
            t.Object(
              {
                sender: t.Optional(
                  t.String({
                    example: 'some sender',
                    description:
                      'The sender of the webhook. This can only be set for triggers where `provider` is `webhook`.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          schedule: t.Optional(
            t.Object(
              {
                cron_expression: t.Optional(
                  t.String({
                    example: '*/5 * * * *',
                    description:
                      'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
                  }),
                ),
                attribution_actor: t.Optional(
                  t.UnionEnum(['current', 'system'], {
                    example: 'current',
                    description:
                      'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who sends this update request, or `system` to attribute runs to the CircleCI system actor.',
                    default: undefined,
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
    parameters: t.Optional(
      t.Object(
        {},
        {
          example: { deploy_env: 'staging' },
          description:
            'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const TriggerDeletedSchema = t.Object(
  { message: t.Optional(t.String({ description: 'Response message' })) },
  { additionalProperties: false },
)

export const RollbackProjectRequestSchema = t.Object(
  {
    component_name: t.String({ example: 'frontend', description: 'The component name' }),
    current_version: t.String({ example: '1.0.0', description: 'The current version' }),
    environment_name: t.String({ example: 'production', description: 'The environment name' }),
    namespace: t.Optional(t.String({ example: 'default', description: 'The namespace' })),
    parameters: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        example: { param1: 'value1', param2: 'value2' },
        description: 'The extra parameters for the rollback pipeline',
      }),
    ),
    reason: t.Optional(
      t.String({ example: 'The component is down', description: 'The reason for the rollback' }),
    ),
    target_version: t.String({ example: '1.0.1', description: 'The target version' }),
  },
  { additionalProperties: false },
)

export const RollbackProjectResponseSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '123e4567-e89b-12d3-a456-426614174000',
        description:
          'The ID of the rollback pipeline or the command created to handle the rollback',
      }),
    ),
    rollback_type: t.Optional(
      t.String({ example: 'PIPELINE', description: 'The type of the rollback' }),
    ),
  },
  { additionalProperties: false },
)

export const LabelSchema = t.Object(
  {
    key: t.Optional(t.String({ example: 'env', description: 'The key of the label' })),
    value: t.Optional(t.String({ example: 'prod', description: 'The value of the label' })),
  },
  { additionalProperties: false },
)

export const ComponentSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '123e4127-e89b-12d3-a456-426123417400',
        description: 'The component ID',
      }),
    ),
    name: t.Optional(t.String({ example: 'service-a', description: 'The component name' })),
    project_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '123e4127-e89b-12d3-a456-426123417400',
        description: 'The project ID of the component',
      }),
    ),
    labels: t.Optional(
      t.Array(LabelSchema, { description: 'The labels associated with the component' }),
    ),
    release_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The number of releases for this component',
      }),
    ),
    created_at: t.Optional(t.Date({ description: 'The time when the component was created' })),
    updated_at: t.Optional(t.Date({ description: 'The time when the component was updated' })),
  },
  { additionalProperties: false },
)

export const PaginatedComponentListSchema = t.Object(
  {
    items: t.Optional(t.Array(ComponentSchema)),
    next_page_token: t.Optional(
      t.Union([
        t.String({
          description:
            'The pagination token to use when fetching the next page in this result set.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const VersionSchema = t.Object(
  {
    name: t.Optional(t.String({ example: '1.0.0', description: 'The version name' })),
    environment_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '123e4127-e89b-12d3-a456-426123417400',
        description: 'The ID of the environment in which the version has been deployed',
      }),
    ),
    namespace: t.Optional(
      t.String({
        example: 'default',
        description: 'The namespace in which the version was deployed',
      }),
    ),
    is_live: t.Optional(
      t.Boolean({ example: true, description: 'Whether the version is live or not' }),
    ),
    pipeline_id: t.Optional(
      t.String({
        format: 'uuid',
        example: 'cc54a110-d03f-4916-96fc-ff36a1221ed7',
        description: 'The ID of the pipeline that deployed the version',
      }),
    ),
    workflow_id: t.Optional(
      t.String({
        format: 'uuid',
        example: '5034460f-c7c4-4c43-9457-de07e2029e7b',
        description: 'The ID of the CircleCI workflow that deployed the version',
      }),
    ),
    job_id: t.Optional(
      t.String({
        format: 'uuid',
        example: 'f7e18b53-db27-4706-ad77-b16dc1e6fc53',
        description: 'The ID of the CircleCI job that deployed the version',
      }),
    ),
    job_number: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 123,
        description: 'The number of the CircleCI job that deployed the version',
      }),
    ),
    last_deployed_at: t.Optional(
      t.Date({ description: 'The time at which the version was last deployed' }),
    ),
  },
  { additionalProperties: false },
)

export const PaginatedComponentVersionListSchema = t.Object(
  {
    items: t.Optional(t.Array(VersionSchema)),
    next_page_token: t.Optional(
      t.Union([
        t.String({
          description:
            'The pagination token to use when fetching the next page in this result set.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const EnvironmentSchema = t.Object(
  {
    created_at: t.Optional(t.Date({ description: 'The time when the environment was created' })),
    description: t.Optional(
      t.String({
        example: 'some description',
        description: 'Short description given to the environment',
      }),
    ),
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '123e4127-e89b-12d3-a456-426123417400',
        description: 'The environment ID',
      }),
    ),
    labels: t.Optional(
      t.Array(LabelSchema, { description: 'The labels associated to the environment' }),
    ),
    name: t.Optional(t.String({ example: 'prod-app', description: 'The environment name' })),
    updated_at: t.Optional(t.Date({ description: 'The time when the environment was updated' })),
  },
  { additionalProperties: false },
)

export const PaginatedEnvironmentListSchema = t.Object(
  {
    items: t.Optional(t.Array(EnvironmentSchema)),
    next_page_token: t.Optional(
      t.Union([
        t.String({
          description:
            'The pagination token to use when fetching the next page in this result set.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ExporterSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        format: 'uuid',
        example: '123e4127-e89b-12d3-a456-426123417400',
        description: 'The exporter ID.',
      }),
    ),
    org_id: t.Optional(
      t.String({
        format: 'uuid',
        example: 'b9291e0d-a11e-41fb-8517-c545388b5953',
        description: 'The organization ID that owns this exporter.',
      }),
    ),
    endpoint: t.Optional(
      t.String({
        example: 'otel.example.com:4317',
        description: 'The OTLP endpoint to send spans to.',
      }),
    ),
    protocol: t.Optional(
      t.UnionEnum(['grpc', 'http'], {
        example: 'grpc',
        description: 'The OTLP transport to use when exporting data.',
        default: undefined,
      }),
    ),
    insecure: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether to use an insecure connection to the endpoint.',
      }),
    ),
    headers: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Additional headers to include in export requests. Header values are encrypted at rest and will appear redacted as "xxxx" in responses.',
      }),
    ),
    issues: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of validation issues detected with this exporter configuration, such as an endpoint that no longer resolves. Only present when issues are detected.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ExporterListSchema = t.Array(ExporterSchema)

export const CreateExporterRequestSchema = t.Object(
  {
    org_id: t.String({
      format: 'uuid',
      example: 'b9291e0d-a11e-41fb-8517-c545388b5953',
      description: 'The organization ID to create the exporter for.',
    }),
    endpoint: t.String({
      example: 'otel.example.com:4317',
      description:
        "The OTLP endpoint to send spans to. Don't include https:// or grpc://. Just the hostname and port are required.",
    }),
    protocol: t.UnionEnum(['grpc', 'http'], {
      example: 'grpc',
      description: 'The OTLP transport to use when exporting data.',
      default: undefined,
    }),
    insecure: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether to use an insecure connection to the endpoint.',
      }),
    ),
    headers: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Additional headers to include in export requests.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const WebhookScopeSchema = t.Object(
  {
    id: t.String({
      format: 'uuid',
      example: '39723015-b399-4601-9ff6-bd1bfbed8fa8',
      description: 'ID of the scope being used (at the moment, only project ID is supported).',
    }),
    type: t.String({ example: 'project', description: 'Type of the scope being used.' }),
  },
  {
    additionalProperties: false,
    description: 'The scope in which the relevant events that will trigger webhooks.',
  },
)

export const WebhookSchema = t.Object(
  {
    id: t.String({
      format: 'uuid',
      example: '8d75ff3a-2b45-4d6e-9f1b-3c1e6f2a7b90',
      description: 'The unique ID of the webhook.',
    }),
    name: t.String({ example: 'my-webhook', description: 'Name of the webhook.' }),
    url: t.String({
      example: 'https://example.com/hooks/circleci',
      description:
        'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
    }),
    verify_tls: t.Boolean({
      example: true,
      description: 'Whether to enforce TLS certificate verification when delivering the webhook.',
    }),
    signing_secret: t.String({
      example: '********',
      description:
        'Masked value of the secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
    }),
    events: t.Array(t.UnionEnum(['workflow-completed', 'job-completed'], { default: undefined }), {
      uniqueItems: true,
      example: ['workflow-completed', 'job-completed'],
      description: 'Events that will trigger the webhook.',
    }),
    scope: WebhookScopeSchema,
    is_enabled: t.Boolean({ example: true, description: 'Whether the webhook is enabled.' }),
    auto_disabled_at: t.Union([
      t.Date({
        description:
          "The date and time CircleCI automatically disabled the webhook, or null if it has not. It can't be set through the API.",
      }),
      t.Null(),
    ]),
    created_at: t.Date({ description: 'The date and time the webhook was created.' }),
    updated_at: t.Date({ description: 'The date and time the webhook was last updated.' }),
  },
  { additionalProperties: false, title: 'Webhook' },
)

export const WebhookListSchema = t.Object(
  {
    items: t.Array(WebhookSchema),
    next_page_token: t.Union([
      t.String({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
      t.Null(),
    ]),
  },
  { additionalProperties: false },
)

export const CreateWebhookScopeSchema = t.Object(
  {
    id: t.String({
      example: '39723015-b399-4601-9ff6-bd1bfbed8fa8',
      description: 'ID of the scope being used (at the moment, only project ID is supported).',
    }),
    type: t.Literal('project', {
      example: 'project',
      description: 'Type of the scope being used.',
    }),
  },
  {
    additionalProperties: false,
    description: 'The scope in which the relevant events that will trigger webhooks.',
  },
)

export const CreateWebhookRequestSchema = t.Object(
  {
    name: t.String({ example: 'my-webhook', description: 'Name of the webhook.' }),
    events: t.Array(t.UnionEnum(['workflow-completed', 'job-completed'], { default: undefined }), {
      uniqueItems: true,
      example: ['workflow-completed', 'job-completed'],
      description: 'Events that will trigger the webhook.',
    }),
    url: t.String({
      example: 'https://example.com/hooks/circleci',
      description:
        'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
    }),
    'verify-tls': t.Boolean({
      example: true,
      description: 'Whether to enforce TLS certificate verification when delivering the webhook.',
    }),
    'signing-secret': t.String({
      example: 'super-secret-value',
      description:
        'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
    }),
    'is-enabled': t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the webhook is enabled. Defaults to true.',
      }),
    ),
    scope: CreateWebhookScopeSchema,
  },
  { additionalProperties: false, description: 'The parameters for a create webhook request.' },
)

export const UpdateWebhookRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ example: 'my-webhook', description: 'Name of the webhook.' })),
    events: t.Optional(
      t.Array(t.UnionEnum(['workflow-completed', 'job-completed'], { default: undefined }), {
        uniqueItems: true,
        example: ['workflow-completed', 'job-completed'],
        description: 'Events that will trigger the webhook.',
      }),
    ),
    url: t.Optional(
      t.String({
        example: 'https://example.com/hooks/circleci',
        description:
          'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
      }),
    ),
    'signing-secret': t.Optional(
      t.String({
        example: 'super-secret-value',
        description:
          'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
      }),
    ),
    'verify-tls': t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether to enforce TLS certificate verification when delivering the webhook.',
      }),
    ),
    'is-enabled': t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether the webhook is enabled. Omit it to keep the current value.',
      }),
    ),
  },
  { additionalProperties: false, description: 'The parameters for an update webhook request.' },
)

export const WebhookDeletedSchema = t.Object(
  {
    message: t.Optional(
      t.String({ example: 'Webhook deleted.', description: 'Response message.' }),
    ),
  },
  { additionalProperties: false },
)

export const PipelineValuesSchema = t.Object(
  {},
  { example: { 'some.key': 'some-value', 'different.key': true, 'another.field': 1 } },
)

export const WorkflowSchema = t.Object(
  {
    pipeline_id: t.String({
      format: 'uuid',
      example: '5034460f-c7c4-4c43-9457-de07e2029e7b',
      description: 'The ID of the pipeline this workflow belongs to.',
    }),
    canceled_by: t.Optional(
      t.String({
        format: 'uuid',
        example: '026a6d28-c22e-4aab-a8b4-bd7131a8ea35',
        description: 'The ID of the user who canceled the workflow.',
      }),
    ),
    id: t.String({
      format: 'uuid',
      example: '497f6eca-6276-4993-bfeb-53cbbbba6f08',
      description: 'The unique ID of the workflow.',
    }),
    auto_rerun_number: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'Present if this workflow was auto-rerun from a previous workflow. The Nth auto-rerun workflow will have auto_rerun_number N.',
      }),
    ),
    name: t.String({ example: 'build-and-test', description: 'The name of the workflow.' }),
    project_slug: t.String({
      example: 'gh/CircleCI-Public/api-preview-docs',
      description: 'The project-slug for the pipeline this workflow belongs to.',
    }),
    errored_by: t.Optional(
      t.String({
        format: 'uuid',
        example: 'c6e40f70-a80a-4ccc-af88-8d985a7bc622',
        description: 'The ID of the user associated with the error on the workflow.',
      }),
    ),
    tag: t.Optional(
      t.Union([
        t.Literal('setup', { example: 'setup', description: 'Tag used for the workflow.' }),
        t.Null(),
      ]),
    ),
    status: t.UnionEnum(
      [
        'success',
        'canceled',
        'error',
        'failed',
        'failing',
        'not_run',
        'on_hold',
        'running',
        'unauthorized',
      ],
      { description: 'The current status of the workflow.', default: undefined },
    ),
    started_by: t.String({
      format: 'uuid',
      example: '03987f6a-4c27-4dc1-b6ab-c7e83bb3e713',
      description: 'The ID of the user who started the workflow.',
    }),
    max_auto_reruns: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        description: 'The maximum number of auto reruns specified for the workflow.',
      }),
    ),
    pipeline_number: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 25,
      description: 'The number of the pipeline this workflow belongs to.',
    }),
    created_at: t.Date({ description: 'The date and time the workflow was created.' }),
    stopped_at: t.Union([
      t.Date({ description: 'The date and time the workflow stopped.' }),
      t.Null(),
    ]),
  },
  { additionalProperties: false },
)

export const GetJobResponseSchema = t.Object(
  {
    id: t.String({ format: 'uuid' }),
    name: t.String(),
    job_number: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of the job.',
      }),
    ),
    type: t.Optional(t.String({ description: 'The type of the job.' })),
    status: t.String(),
    project_id: t.String({ format: 'uuid' }),
    pipeline_id: t.String({ format: 'uuid' }),
    workflow_id: t.String({ format: 'uuid' }),
    started_at: t.Optional(t.Date()),
    stopped_at: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)
