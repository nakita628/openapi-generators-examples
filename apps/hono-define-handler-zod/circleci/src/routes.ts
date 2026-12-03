import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const JSONDurationSchema = z.string().regex(/^([0-9]+(ms|s|m|h|d|w)){1,7}$/)

export type JSONDuration = z.infer<typeof JSONDurationSchema>

export const ClaimResponseSchema = z.object({
  audience: z.array(z.string()).exactOptional(),
  audience_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  org_id: z.uuid(),
  project_id: z.uuid().exactOptional(),
  ttl: JSONDurationSchema.exactOptional(),
  ttl_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
})

export type ClaimResponse = z.infer<typeof ClaimResponseSchema>

export const PatchClaimsRequestSchema = z.object({
  audience: z.array(z.string()).exactOptional(),
  ttl: JSONDurationSchema.exactOptional(),
})

export type PatchClaimsRequest = z.infer<typeof PatchClaimsRequestSchema>

export const BundleDiffSchema = z.object({
  created: z.array(z.string().meta({ description: 'policy names' })).exactOptional(),
  deleted: z.array(z.string().meta({ description: 'policy names' })).exactOptional(),
  modified: z.array(z.string().meta({ description: 'policy names' })).exactOptional(),
})

export type BundleDiff = z.infer<typeof BundleDiffSchema>

export const BundlePayloadSchema = z.object({
  policies: z
    .record(z.string(), z.string().meta({ description: 'policy content' }))
    .exactOptional(),
})

export type BundlePayload = z.infer<typeof BundlePayloadSchema>

export const ViolationSchema = z.object({ reason: z.string(), rule: z.string() })

export type Violation = z.infer<typeof ViolationSchema>

export const DecisionSchema = z.object({
  enabled_rules: z.array(z.string()).exactOptional(),
  hard_failures: z.array(ViolationSchema).exactOptional(),
  reason: z.string().exactOptional(),
  soft_failures: z.array(ViolationSchema).exactOptional(),
  status: z.string(),
})

export type Decision = z.infer<typeof DecisionSchema>

export const DecisionLogSchema = z.object({
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  decision: DecisionSchema.exactOptional(),
  id: z.uuid().exactOptional(),
  metadata: z
    .object({
      build_number: z.int().exactOptional(),
      project_id: z.uuid().exactOptional(),
      ssh_rerun: z.boolean().exactOptional(),
      vcs: z
        .object({
          branch: z.string().exactOptional(),
          origin_repository_url: z.string().exactOptional(),
          release_tag: z.string().exactOptional(),
          target_repository_url: z.string().exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  policies: z
    .record(z.string(), z.string().length(128))
    .meta({
      description: 'policy-name-to-hash-map',
      examples: [
        {
          policy_name1:
            '1f40fc92da241694750979ee6cf582f2d5d7d28e18335de05abc54d0560e0f5302860c652bf08d560252aa5e74210546f369fbbbce8c12cfc7957b2652fe9a75',
          policy_name2:
            '5267768822ee624d48fce15ec5ca79cbd602cb7f4c2157a516556991f22ef8c7b5ef7b18d1ff41c59370efb0858651d44a936c11b7b144c48fe04df3c6a3e8da',
        },
      ],
    })
    .exactOptional(),
  time_taken_ms: z.int().exactOptional(),
})

export type DecisionLog = z.infer<typeof DecisionLogSchema>

export const DecisionSettingsSchema = z.object({ enabled: z.boolean().exactOptional() })

export type DecisionSettings = z.infer<typeof DecisionSettingsSchema>

export const PolicySchema = z.object({
  content: z.string().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  created_by: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type Policy = z.infer<typeof PolicySchema>

export const PolicyBundleSchema = z.record(z.string(), z.any())

export type PolicyBundle = z.infer<typeof PolicyBundleSchema>

export const GroupSchema = z.strictObject({
  id: z.uuid().meta({ description: 'Unique identifier for group' }).exactOptional(),
  name: z.string().meta({ description: 'Name of group' }).exactOptional(),
  description: z.string().meta({ description: 'Description field on group' }).exactOptional(),
})

export type Group = z.infer<typeof GroupSchema>

export const GroupsSchema = z.strictObject({
  items: z.array(GroupSchema).exactOptional(),
  next_page_token: z.string().nullable().exactOptional(),
  total_count: z.int().exactOptional(),
})

export type Groups = z.infer<typeof GroupsSchema>

export const ContextListSchema = z.strictObject({
  items: z.array(
    z.strictObject({
      id: z.uuid().meta({ description: 'The unique ID of the context.' }),
      name: z.string().meta({ description: 'The user defined name of the context.' }),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The date and time the context was created.',
          examples: ['2015-09-21T17:29:21.042Z'],
        }),
    }),
  ),
  next_page_token: z
    .string()
    .nullable()
    .meta({
      description:
        'A token to pass as a `page-token` query parameter to return the next page of results.',
    }),
})

export type ContextList = z.infer<typeof ContextListSchema>

export const ContextCreatedSchema = z.strictObject({
  name: z.string().meta({ description: 'The user defined name of the context.' }),
  owner: z.xor([
    z.strictObject({
      id: z
        .uuid()
        .meta({
          description:
            'The unique ID of the owner of the context. This is the organization ID. Specify either owner/organization ID or the owner/organization slug. Find the organization ID and slug in the CircleCI web app (Organization Settings > Overview). Owner/organization slug is not supported for CircleCI server.',
        }),
      type: z
        .enum(['account', 'organization'])
        .meta({
          description:
            'The type of the owner. Defaults to "organization". Use "account" if you are using CircleCI server.',
          examples: ['organization'],
        })
        .exactOptional(),
    }),
    z.strictObject({
      slug: z
        .string()
        .meta({
          description:
            'A string that represents an organization. This is the organization slug. Specify either this or organization/owner ID. Find the organization ID and slug in the CircleCI web app (Organization Settings > Overview). Owner/organization slug is not supported for CircleCI server.',
        }),
      type: z
        .literal('organization')
        .meta({
          description:
            'The type of owner. Defaults to "organization". Accounts are only used as context owners in server and must be specified by an id instead of a slug.',
        })
        .exactOptional(),
    }),
  ]),
})

export type ContextCreated = z.infer<typeof ContextCreatedSchema>

export const DeleteContextResponseSchema = z
  .strictObject({ message: z.string().meta({ description: 'A human-readable message' }) })
  .meta({ description: 'message response' })

export type DeleteContextResponse = z.infer<typeof DeleteContextResponseSchema>

export const ContextSchema = z.strictObject({
  id: z.uuid().meta({ description: 'The unique ID of the context.' }),
  name: z.string().meta({ description: 'The user defined name of the context.' }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date and time the context was created.',
      examples: ['2015-09-21T17:29:21.042Z'],
    }),
})

export type Context = z.infer<typeof ContextSchema>

export const ContextProjectRestrictionsListSchema = z.strictObject({
  items: z
    .array(
      z.strictObject({
        context_id: z.uuid().meta({ description: 'UUID of the context' }).exactOptional(),
        id: z.uuid().meta({ description: 'UUID of the restriction' }).exactOptional(),
        project_id: z
          .uuid()
          .meta({
            description:
              'Deprecated - For "project" restrictions read the project ID from\n"restriction_value" instead.\n\nUUID of the project used in a project restriction.\n',
            deprecated: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Contains a human-readable reference for the restriction. For\n"project" restrictions this is the name of the project.\n\nMay be null.\n',
          })
          .exactOptional(),
        restriction_type: z
          .enum(['project', 'expression', 'group'])
          .meta({ description: 'Type of the restriction' })
          .exactOptional(),
        restriction_value: z
          .string()
          .meta({ description: 'Value used to evaluate the restriction' })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  next_page_token: z
    .string()
    .nullable()
    .meta({ description: 'Token that can be used to retrieve next page of results' })
    .exactOptional(),
})

export type ContextProjectRestrictionsList = z.infer<typeof ContextProjectRestrictionsListSchema>

export const EnvVarListSchema = z.strictObject({
  items: z.array(
    z.strictObject({
      variable: z
        .string()
        .meta({ description: 'The name of the environment variable', examples: ['POSTGRES_USER'] }),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The date and time the environment variable was created.',
          examples: ['2015-09-21T17:29:21.042Z'],
        }),
      updated_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The date and time the environment variable was updated',
          examples: ['2015-09-21T17:29:21.042Z'],
        }),
      context_id: z.uuid().meta({ description: 'ID of the context (UUID)' }),
    }),
  ),
  next_page_token: z
    .string()
    .nullable()
    .meta({
      description:
        'A token to pass as a `page-token` query parameter to return the next page of results.',
    }),
})

export type EnvVarList = z.infer<typeof EnvVarListSchema>

export const DeleteEnvVarSchema = z
  .strictObject({ message: z.string().meta({ description: 'A human-readable message' }) })
  .meta({ description: 'message response' })

export type DeleteEnvVar = z.infer<typeof DeleteEnvVarSchema>

export const UpdateEnvVarSchema = z.union([
  z.strictObject({
    variable: z
      .string()
      .meta({ description: 'The name of the environment variable', examples: ['POSTGRES_USER'] }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time the environment variable was created.',
        examples: ['2015-09-21T17:29:21.042Z'],
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time the environment variable was updated',
        examples: ['2015-09-21T17:29:21.042Z'],
      }),
    context_id: z.uuid().meta({ description: 'ID of the context (UUID)' }),
  }),
  z
    .strictObject({ message: z.string().meta({ description: 'A human-readable message' }) })
    .meta({ description: 'message response' }),
])

export type UpdateEnvVar = z.infer<typeof UpdateEnvVarSchema>

export const ProjectSettingsSchema = z.strictObject({
  advanced: z
    .strictObject({
      autocancel_builds: z
        .boolean()
        .meta({
          description:
            'Except for the default branch, cancel running pipelines on a branch when a new pipeline starts on that branch.',
        })
        .exactOptional(),
      build_fork_prs: z
        .boolean()
        .meta({ description: 'Run builds for pull requests from forks.' })
        .exactOptional(),
      build_prs_only: z
        .boolean()
        .meta({
          description:
            'Once enabled, we will only build branches that have associated pull requests open.',
        })
        .exactOptional(),
      disable_ssh: z
        .boolean()
        .meta({
          description:
            'When set to true, job re-runs with SSH debugging access will be disabled for the project.',
        })
        .exactOptional(),
      forks_receive_secret_env_vars: z
        .boolean()
        .meta({
          description:
            "Run builds for forked pull requests with this project's configuration, environment variables, and secrets.",
        })
        .exactOptional(),
      oss: z
        .boolean()
        .meta({
          description:
            'Free and Open Source. Enabling this grants additional credits, and lets others see your builds, both through the web UI and the API.',
        })
        .exactOptional(),
      set_github_status: z
        .boolean()
        .meta({
          description:
            "Report the status of every pushed commit to GitHub's status API. Updates reported per job.",
        })
        .exactOptional(),
      setup_workflows: z
        .boolean()
        .meta({
          description:
            'Enabling allows you to conditionally trigger configurations outside of the primary `.circleci` parent directory.',
        })
        .exactOptional(),
      write_settings_requires_admin: z
        .boolean()
        .meta({
          description:
            'Whether updating these settings requires a user to be an organization administrator. When disabled, updating settings can be done by any member.',
        })
        .exactOptional(),
      pr_only_branch_overrides: z
        .array(z.string())
        .meta({
          description:
            'This field is used in conjunction with the `build_prs_only`, it allows you to specify a list of branches that will always triger a build. The value passed will overwrite the existing value.',
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ProjectSettings = z.infer<typeof ProjectSettingsSchema>

export const RestrictionCreatedSchema = z.strictObject({
  id: z.uuid().meta({ description: 'UUID of the project restriction' }).exactOptional(),
  project_id: z
    .uuid()
    .meta({
      description:
        'Deprecated - For "project" restrictions read the project ID from\n"restriction_value" instead.\n\nUUID of the project used in a project restriction.\n',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Contains a human-readable reference for the restriction. For\n"project" restrictions this is the name of the project.\n\nMay be null.\n',
    })
    .exactOptional(),
  restriction_type: z
    .enum(['project', 'expression', 'group'])
    .meta({ description: 'Type of the restriction' })
    .exactOptional(),
  restriction_value: z
    .string()
    .meta({ description: 'Value used to evaluate the restriction' })
    .exactOptional(),
})

export type RestrictionCreated = z.infer<typeof RestrictionCreatedSchema>

export const RestrictionDeletedSchema = z.strictObject({
  message: z.string().meta({ description: 'Response message' }).exactOptional(),
})

export type RestrictionDeleted = z.infer<typeof RestrictionDeletedSchema>

export const UsageExportJobSchema = z.strictObject({
  usage_export_job_id: z.uuid(),
  state: z.enum(['created', 'processing', 'failed', 'completed']),
  start: z.iso.datetime({ offset: true }),
  end: z.iso.datetime({ offset: true }),
  download_urls: z
    .array(z.url())
    .meta({
      description:
        'A list of pre signed urls that the client can use to download the results of a Usage Export.',
    }),
})

export type UsageExportJob = z.infer<typeof UsageExportJobSchema>

export const GetUsageExportJobStatusSchema = z.strictObject({
  usage_export_job_id: z.uuid(),
  state: z.enum(['created', 'processing', 'failed', 'completed']),
  download_urls: z
    .array(z.url())
    .meta({
      description:
        'A list of pre signed urls that the client can use to download the results of a Usage Export.',
    }),
  error_reason: z.string().exactOptional(),
})

export type GetUsageExportJobStatus = z.infer<typeof GetUsageExportJobStatusSchema>

export const TriggerPipelineRequestSchema = z.strictObject({
  definition_id: z
    .uuid()
    .meta({
      description:
        'The unique id for the pipeline definition. This can be found in the page Project Settings > Pipelines.',
      examples: ['2338d0ae-5541-4bbf-88a2-55e9f7281f80'],
    })
    .exactOptional(),
  config: z
    .strictObject({
      branch: z
        .string()
        .meta({
          description:
            'The branch that should be used to fetch the config file.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
          examples: ['main'],
        })
        .exactOptional(),
      tag: z
        .string()
        .meta({
          description:
            'The tag that should be used to fetch the config file.\nThe commit that this tag points to is used for the pipeline.\nNote that branch and tag are mutually exclusive.\n',
          examples: ['v2'],
        })
        .exactOptional(),
    })
    .meta({ examples: [{ branch: 'main' }] })
    .exactOptional(),
  checkout: z
    .strictObject({
      branch: z
        .string()
        .meta({
          description:
            'The branch that should be used to check out code on a checkout step.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
          examples: ['main'],
        })
        .exactOptional(),
      tag: z
        .string()
        .meta({
          description:
            'The tag that should be used to check out code on a checkout step.\nThe commit that this tag points to is used for the pipeline. Note that branch and tag are mutually exclusive.\n',
          examples: ['v2'],
        })
        .exactOptional(),
    })
    .meta({ examples: [{ tag: 'v2' }] })
    .exactOptional(),
  parameters: z
    .any()
    .meta({
      description:
        'An object containing pipeline parameters and their values.\nPipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.\n',
      examples: [{ example_param: 'my value', example_param2: true, example_param3: 3 }],
    })
    .exactOptional(),
})

export type TriggerPipelineRequest = z.infer<typeof TriggerPipelineRequestSchema>

export const PipelineNotTriggeredResponseSchema = z.strictObject({
  message: z
    .string()
    .meta({
      description: 'A message indicating the reason why a pipeline was not triggered',
      examples: ['Ignoring pipeline due to CI skip in the commit'],
    })
    .exactOptional(),
})

export type PipelineNotTriggeredResponse = z.infer<typeof PipelineNotTriggeredResponseSchema>

export const PipelineTriggeredResponseSchema = z.strictObject({
  state: z.enum(['created', 'errored', 'setup-pending', 'setup', 'pending']).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  number: z
    .int()
    .meta({ examples: [25] })
    .exactOptional(),
  id: z.uuid().exactOptional(),
})

export type PipelineTriggeredResponse = z.infer<typeof PipelineTriggeredResponseSchema>

export const PipelineDefinitionRepoSchema = z.strictObject({
  full_name: z
    .string()
    .meta({
      description: 'The fully-qualified name of the repository.',
      examples: ['some-org/some-repo-name'],
    })
    .exactOptional(),
  external_id: z
    .string()
    .meta({
      description:
        'External identifier for the repository, as defined by the respective version control provider.',
      examples: ['some-repo-id'],
    })
    .exactOptional(),
})

export type PipelineDefinitionRepo = z.infer<typeof PipelineDefinitionRepoSchema>

export const PipelineDefinitionSchema = z.strictObject({
  id: z.uuid().meta({ description: 'The unique ID of the pipeline definition.' }).exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the pipeline definition.', examples: ['some pipeline'] })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'The description of the pipeline definition.',
      examples: ['some pipeline description'],
    })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time the pipeline definition was created.' })
    .exactOptional(),
  config_source: z
    .strictObject({
      provider: z
        .string()
        .meta({
          description: 'The integration provider for this resource.',
          examples: ['github_app'],
        })
        .exactOptional(),
      repo: PipelineDefinitionRepoSchema.exactOptional(),
      file_path: z
        .string()
        .meta({
          description: 'Path to CircleCI config YAML file to use for this pipeline definition.',
          examples: ['.circleci/some-pipeline.yml'],
        })
        .exactOptional(),
    })
    .meta({
      description:
        'The resource that stores the CircleCI config YAML used for this pipeline definition.',
    })
    .exactOptional(),
  checkout_source: z
    .strictObject({
      provider: z
        .string()
        .meta({
          description: 'The integration provider for this resource.',
          examples: ['github_app'],
        })
        .exactOptional(),
      repo: PipelineDefinitionRepoSchema.exactOptional(),
    })
    .meta({ description: 'The resource to be used when running the `checkout` command.' })
    .exactOptional(),
})

export type PipelineDefinition = z.infer<typeof PipelineDefinitionSchema>

export const PipelineDefinitionListSchema = z.strictObject({
  items: z.array(PipelineDefinitionSchema).exactOptional(),
})

export type PipelineDefinitionList = z.infer<typeof PipelineDefinitionListSchema>

export const CreatePipelineDefinitionRequestSchema = z.strictObject({
  name: z
    .string()
    .meta({
      description: 'The name of the pipeline definition.',
      examples: ['Some pipeline name'],
    }),
  description: z
    .string()
    .meta({
      description: 'The description of the pipeline definition.',
      examples: ['Some pipeline description'],
    })
    .exactOptional(),
  config_source: z.xor([
    z
      .strictObject({
        provider: z
          .enum(['github_app', 'github_server'])
          .meta({
            description:
              'The integration provider for this resource. Supported external providers are `github_app` and `github_server`.',
            examples: ['github_app'],
          }),
        repo: z.strictObject({
          external_id: z
            .string()
            .meta({
              description:
                'External identifier for the repository, as defined by the respective version control provider.',
              examples: ['some-repo-id'],
            }),
        }),
        file_path: z
          .string()
          .meta({
            description: 'Path to CircleCI config YAML file to use for this pipeline definition.',
            examples: ['.circleci/some-pipeline.yml'],
          }),
      })
      .meta({ description: 'Config source for external providers (repo required)' }),
    z
      .strictObject({
        provider: z
          .literal('circleci')
          .meta({ description: 'The integration provider for this resource.' }),
        file_path: z
          .string()
          .meta({
            description: 'Path to CircleCI config YAML file to use for this pipeline definition.',
            examples: ['.circleci/some-pipeline.yml'],
          }),
      })
      .meta({ description: 'Config source for CircleCI provider (no repo required)' }),
  ]),
  checkout_source: z
    .strictObject({
      provider: z
        .enum(['github_app', 'github_server'])
        .meta({
          description:
            'The integration provider for this resource. Supported values are `github_app` and `github_server`.',
          examples: ['github_app'],
        }),
      repo: z.strictObject({
        external_id: z
          .string()
          .meta({
            description:
              'External identifier for the repository, as defined by the respective version control provider.',
            examples: ['some-repo-id'],
          }),
      }),
    })
    .meta({ description: 'The resource to be used when running the `checkout` command.' }),
})

export type CreatePipelineDefinitionRequest = z.infer<typeof CreatePipelineDefinitionRequestSchema>

export const UpdatePipelineDefinitionRequestSchema = z.strictObject({
  name: z
    .string()
    .meta({ description: 'The name of the pipeline definition.', examples: ['Some pipeline name'] })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'The description of the pipeline definition.',
      examples: ['Some pipeline description'],
    })
    .exactOptional(),
  config_source: z
    .strictObject({
      file_path: z
        .string()
        .meta({
          description: 'Path to CircleCI config YAML file to use for this pipeline definition.',
          examples: ['.circleci/some-pipeline.yml'],
        })
        .exactOptional(),
    })
    .meta({
      description:
        'The resource that stores the CircleCI config YAML used for this pipeline definition.',
    })
    .exactOptional(),
  checkout_source: z
    .strictObject({
      provider: z
        .string()
        .meta({
          description:
            'The integration provider for this resource. Supported values include `github_app` and `github_server`.',
          examples: ['github_app'],
        })
        .exactOptional(),
      repo: z
        .strictObject({
          external_id: z
            .string()
            .meta({
              description:
                'External identifier for the repository, as defined by the respective version control provider.',
              examples: ['some-repo-id'],
            })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .meta({ description: 'The resource to be used when running the `checkout` command.' })
    .exactOptional(),
})

export type UpdatePipelineDefinitionRequest = z.infer<typeof UpdatePipelineDefinitionRequestSchema>

export const PipelineDefinitionDeletedSchema = z.strictObject({
  message: z.string().meta({ description: 'Response message' }).exactOptional(),
})

export type PipelineDefinitionDeleted = z.infer<typeof PipelineDefinitionDeletedSchema>

export const TriggerEventPresetSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'The name of the event preset to use when filtering events for this trigger.\n\nWhen `event_source.provider` is `github_app` or `github_server`, all preset values are supported.\n\nWhen `event_source.provider` is `github_oauth`, this field is **required** and only the following values are accepted: `all-pushes`, `only-build-prs`.\n\nNot applicable when `event_source.provider` is `webhook` or `schedule`.',
    examples: ['all-pushes'],
  })

export type TriggerEventPreset = z.infer<typeof TriggerEventPresetSchema>

export const TriggerSchema = z.strictObject({
  id: z.uuid().meta({ description: 'The unique ID of the trigger.' }).exactOptional(),
  event_name: z
    .string()
    .meta({
      description: 'The name of the event that will trigger the pipeline.',
      examples: ['some event name'],
    })
    .exactOptional(),
  event_source: z
    .strictObject({
      provider: z
        .string()
        .meta({
          description:
            'The integration provider for this resource. One of `github_app`, `github_server`, `github_oauth`, `webhook`, or `schedule`.',
          examples: ['github_app'],
        })
        .exactOptional(),
      repo: z
        .strictObject({
          full_name: z
            .string()
            .meta({
              description: 'The fully-qualified name of the repository.',
              examples: ['some-org/some-repo-name'],
            })
            .exactOptional(),
          external_id: z
            .string()
            .meta({
              description:
                'External identifier for the repository, as defined by the respective version control provider.',
              examples: ['some-repo-id'],
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Information pertaining to the repository used as a source of events for this trigger, if applicable.',
        })
        .exactOptional(),
      webhook: z
        .strictObject({
          url: z
            .string()
            .meta({
              description: 'The URL to use when triggering this webhook.',
              examples: ['https://some-webhook.invalid/some-endpoint?secret=some-secret'],
            })
            .exactOptional(),
          sender: z
            .string()
            .meta({ description: 'The name of the webhook sender.', examples: ['datadog'] })
            .exactOptional(),
        })
        .meta({
          description:
            'Information pertaining to the custom webhook used as a source of events for this trigger, if applicable.',
        })
        .exactOptional(),
      schedule: z
        .strictObject({
          cron_expression: z
            .string()
            .meta({
              description: 'The cron expression defining when this trigger fires.',
              examples: ['*/5 * * * *'],
            })
            .exactOptional(),
          attribution_actor: z
            .strictObject({
              id: z
                .uuid()
                .meta({
                  description: 'The unique ID of the user that pipeline runs are attributed to.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'The actor that pipeline runs from this trigger are attributed to. On creation, callers supply `current` or `system` as a string; the response returns the resolved actor as an object containing their user ID.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Information pertaining to the schedule used as a source of events for this trigger, if applicable.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'The source of events to use for this trigger. Will contain either a `repo`, `webhook`, or `schedule` object depending on the `provider`. (The `github_app`, `github_server`, and `github_oauth` providers imply a `repo`, `webhook` implies a `webhook`, and `schedule` implies a `schedule`.)',
    })
    .exactOptional(),
  event_preset: TriggerEventPresetSchema.exactOptional(),
  checkout_ref: z
    .string()
    .meta({
      description:
        'The ref to use when checking out code for pipeline runs created from this trigger. If empty, the ref provided in the trigger event is used.',
      examples: ['some-checkout-ref'],
    })
    .exactOptional(),
  config_ref: z
    .string()
    .meta({
      description:
        'The ref to use when fetching config for pipeline runs created from this trigger. If empty, the ref provided in the trigger event is used.',
      examples: ['some-config-ref'],
    })
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({
      description:
        'Whether the trigger is disabled. Not supported for triggers where `event_source.provider` is `github_oauth`.',
      examples: [false],
    })
    .exactOptional(),
  parameters: z
    .any()
    .meta({
      description:
        'Pipeline parameters passed when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
      examples: [{ deploy_env: 'staging' }],
    })
    .exactOptional(),
})

export type Trigger = z.infer<typeof TriggerSchema>

export const TriggerListSchema = z.strictObject({ items: z.array(TriggerSchema).exactOptional() })

export type TriggerList = z.infer<typeof TriggerListSchema>

export const CreateTriggerRequestSchema = z.strictObject({
  event_source: z
    .strictObject({
      provider: z
        .string()
        .meta({
          description:
            'The integration provider for this resource. Currently `github_app`, `github_server`, `github_oauth`, `webhook`, and `schedule` are the only supported values.',
          examples: ['github_app'],
        }),
      repo: z
        .strictObject({
          external_id: z
            .string()
            .meta({
              description:
                'External identifier for the repository, as defined by the respective version control provider.',
              examples: ['some-repo-id'],
            }),
        })
        .meta({
          description:
            'Information pertaining to the repository used as a source of events for this trigger, if applicable.',
        })
        .exactOptional(),
      webhook: z
        .strictObject({
          sender: z
            .string()
            .meta({ description: 'The sender of the webhook.', examples: ['some-webhook-sender'] })
            .exactOptional(),
        })
        .meta({
          description:
            'Information pertaining to the custom webhook being used as a source of events for this trigger, if applicable.',
        })
        .exactOptional(),
      schedule: z
        .strictObject({
          cron_expression: z
            .string()
            .meta({
              description:
                'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
              examples: ['*/5 * * * *'],
            })
            .exactOptional(),
          attribution_actor: z
            .enum(['current', 'system'])
            .meta({
              description:
                'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who created the trigger, or `system` to attribute runs to the CircleCI system actor.',
              examples: ['current'],
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Schedule configuration for this trigger. Only applicable when `provider` is `schedule`.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'The source of events to use for this trigger. The `repo` object must be specified when `provider` is `github_app`, `github_server`, or `github_oauth`, the `webhook` object may only be specified when `provider` is `webhook`, and the `schedule` object must be specified when `provider` is `schedule`.',
    }),
  event_preset: TriggerEventPresetSchema.meta({
    description:
      'The event preset to use for this trigger.\n\n- **`github_app` / `github_server`**: Optional. All preset values are supported.\n- **`github_oauth`**: **Required.** Only `all-pushes` and `only-build-prs` are accepted.\n- **`webhook` / `schedule`**: Not applicable. Must be omitted.',
  }).exactOptional(),
  checkout_ref: z
    .string()
    .meta({
      description:
        'The ref to use when checking out code for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the checkout source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
      examples: ['some-checkout-ref'],
    })
    .exactOptional(),
  config_ref: z
    .string()
    .meta({
      description:
        'The ref to use when fetching config for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the config source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
      examples: ['some-config-ref'],
    })
    .exactOptional(),
  event_name: z
    .string()
    .meta({
      description:
        'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
      examples: ['some-event-name'],
    })
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({
      description:
        'Whether the trigger should be disabled upon creation. Not supported for triggers where `event_source.provider` is `github_oauth`.',
      examples: [false],
    })
    .exactOptional(),
  parameters: z
    .any()
    .meta({
      description:
        'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
      examples: [{ deploy_env: 'staging' }],
    })
    .exactOptional(),
})

export type CreateTriggerRequest = z.infer<typeof CreateTriggerRequestSchema>

export const UpdateTriggerRequestSchema = z.strictObject({
  event_preset: TriggerEventPresetSchema.exactOptional(),
  checkout_ref: z
    .string()
    .meta({
      description:
        'The ref to use when checking out code for pipeline runs created from this trigger.',
      examples: ['some-checkout-ref'],
    })
    .exactOptional(),
  config_ref: z
    .string()
    .meta({
      description:
        'The ref to use when fetching config for pipeline runs created from this trigger.',
      examples: ['some-config-ref'],
    })
    .exactOptional(),
  event_name: z
    .string()
    .meta({
      description:
        'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
      examples: ['some event name'],
    })
    .exactOptional(),
  disabled: z
    .boolean()
    .meta({
      description:
        'A flag indicating whether the trigger is disabled or not. Not supported for triggers where `event_source.provider` is `github_oauth`.',
      examples: [false],
    })
    .exactOptional(),
  event_source: z
    .strictObject({
      webhook: z
        .strictObject({
          sender: z
            .string()
            .meta({
              description:
                'The sender of the webhook. This can only be set for triggers where `provider` is `webhook`.',
              examples: ['some sender'],
            })
            .exactOptional(),
        })
        .exactOptional(),
      schedule: z
        .strictObject({
          cron_expression: z
            .string()
            .meta({
              description:
                'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
              examples: ['*/5 * * * *'],
            })
            .exactOptional(),
          attribution_actor: z
            .enum(['current', 'system'])
            .meta({
              description:
                'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who sends this update request, or `system` to attribute runs to the CircleCI system actor.',
              examples: ['current'],
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Schedule configuration to update for this trigger. Only applicable when `provider` is `schedule`.',
        })
        .exactOptional(),
    })
    .exactOptional(),
  parameters: z
    .any()
    .meta({
      description:
        'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
      examples: [{ deploy_env: 'staging' }],
    })
    .exactOptional(),
})

export type UpdateTriggerRequest = z.infer<typeof UpdateTriggerRequestSchema>

export const TriggerDeletedSchema = z.strictObject({
  message: z.string().meta({ description: 'Response message' }).exactOptional(),
})

export type TriggerDeleted = z.infer<typeof TriggerDeletedSchema>

export const RollbackProjectRequestSchema = z.strictObject({
  component_name: z.string().meta({ description: 'The component name', examples: ['frontend'] }),
  current_version: z.string().meta({ description: 'The current version', examples: ['1.0.0'] }),
  environment_name: z
    .string()
    .meta({ description: 'The environment name', examples: ['production'] }),
  namespace: z
    .string()
    .meta({ description: 'The namespace', examples: ['default'] })
    .exactOptional(),
  parameters: z
    .record(z.string(), z.any())
    .meta({
      description: 'The extra parameters for the rollback pipeline',
      examples: [{ param1: 'value1', param2: 'value2' }],
    })
    .exactOptional(),
  reason: z
    .string()
    .meta({ description: 'The reason for the rollback', examples: ['The component is down'] })
    .exactOptional(),
  target_version: z.string().meta({ description: 'The target version', examples: ['1.0.1'] }),
})

export type RollbackProjectRequest = z.infer<typeof RollbackProjectRequestSchema>

export const RollbackProjectResponseSchema = z.strictObject({
  id: z
    .uuid()
    .meta({
      description: 'The ID of the rollback pipeline or the command created to handle the rollback',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    })
    .exactOptional(),
  rollback_type: z
    .string()
    .meta({ description: 'The type of the rollback', examples: ['PIPELINE'] })
    .exactOptional(),
})

export type RollbackProjectResponse = z.infer<typeof RollbackProjectResponseSchema>

export const LabelSchema = z.strictObject({
  key: z
    .string()
    .meta({ description: 'The key of the label', examples: ['env'] })
    .exactOptional(),
  value: z
    .string()
    .meta({ description: 'The value of the label', examples: ['prod'] })
    .exactOptional(),
})

export type Label = z.infer<typeof LabelSchema>

export const ComponentSchema = z.strictObject({
  id: z
    .uuid()
    .meta({ description: 'The component ID', examples: ['123e4127-e89b-12d3-a456-426123417400'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The component name', examples: ['service-a'] })
    .exactOptional(),
  project_id: z
    .uuid()
    .meta({
      description: 'The project ID of the component',
      examples: ['123e4127-e89b-12d3-a456-426123417400'],
    })
    .exactOptional(),
  labels: z
    .array(LabelSchema)
    .meta({ description: 'The labels associated with the component' })
    .exactOptional(),
  release_count: z
    .int()
    .meta({ description: 'The number of releases for this component', examples: [1] })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The time when the component was created' })
    .exactOptional(),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The time when the component was updated' })
    .exactOptional(),
})

export type Component = z.infer<typeof ComponentSchema>

export const PaginatedComponentListSchema = z.strictObject({
  items: z.array(ComponentSchema).exactOptional(),
  next_page_token: z
    .string()
    .nullable()
    .meta({
      description: 'The pagination token to use when fetching the next page in this result set.',
    })
    .exactOptional(),
})

export type PaginatedComponentList = z.infer<typeof PaginatedComponentListSchema>

export const VersionSchema = z.strictObject({
  name: z
    .string()
    .meta({ description: 'The version name', examples: ['1.0.0'] })
    .exactOptional(),
  environment_id: z
    .uuid()
    .meta({
      description: 'The ID of the environment in which the version has been deployed',
      examples: ['123e4127-e89b-12d3-a456-426123417400'],
    })
    .exactOptional(),
  namespace: z
    .string()
    .meta({ description: 'The namespace in which the version was deployed', examples: ['default'] })
    .exactOptional(),
  is_live: z
    .boolean()
    .meta({ description: 'Whether the version is live or not', examples: [true] })
    .exactOptional(),
  pipeline_id: z
    .uuid()
    .meta({
      description: 'The ID of the pipeline that deployed the version',
      examples: ['cc54a110-d03f-4916-96fc-ff36a1221ed7'],
    })
    .exactOptional(),
  workflow_id: z
    .uuid()
    .meta({
      description: 'The ID of the CircleCI workflow that deployed the version',
      examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
    })
    .exactOptional(),
  job_id: z
    .uuid()
    .meta({
      description: 'The ID of the CircleCI job that deployed the version',
      examples: ['f7e18b53-db27-4706-ad77-b16dc1e6fc53'],
    })
    .exactOptional(),
  job_number: z
    .int()
    .meta({
      description: 'The number of the CircleCI job that deployed the version',
      examples: [123],
    })
    .exactOptional(),
  last_deployed_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The time at which the version was last deployed' })
    .exactOptional(),
})

export type Version = z.infer<typeof VersionSchema>

export const PaginatedComponentVersionListSchema = z.strictObject({
  items: z.array(VersionSchema).exactOptional(),
  next_page_token: z
    .string()
    .nullable()
    .meta({
      description: 'The pagination token to use when fetching the next page in this result set.',
    })
    .exactOptional(),
})

export type PaginatedComponentVersionList = z.infer<typeof PaginatedComponentVersionListSchema>

export const EnvironmentSchema = z.strictObject({
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The time when the environment was created' })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'Short description given to the environment',
      examples: ['some description'],
    })
    .exactOptional(),
  id: z
    .uuid()
    .meta({ description: 'The environment ID', examples: ['123e4127-e89b-12d3-a456-426123417400'] })
    .exactOptional(),
  labels: z
    .array(LabelSchema)
    .meta({ description: 'The labels associated to the environment' })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'The environment name', examples: ['prod-app'] })
    .exactOptional(),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The time when the environment was updated' })
    .exactOptional(),
})

export type Environment = z.infer<typeof EnvironmentSchema>

export const PaginatedEnvironmentListSchema = z.strictObject({
  items: z.array(EnvironmentSchema).exactOptional(),
  next_page_token: z
    .string()
    .nullable()
    .meta({
      description: 'The pagination token to use when fetching the next page in this result set.',
    })
    .exactOptional(),
})

export type PaginatedEnvironmentList = z.infer<typeof PaginatedEnvironmentListSchema>

export const ExporterSchema = z.strictObject({
  id: z
    .uuid()
    .meta({ description: 'The exporter ID.', examples: ['123e4127-e89b-12d3-a456-426123417400'] })
    .exactOptional(),
  org_id: z
    .uuid()
    .meta({
      description: 'The organization ID that owns this exporter.',
      examples: ['b9291e0d-a11e-41fb-8517-c545388b5953'],
    })
    .exactOptional(),
  endpoint: z
    .string()
    .meta({
      description: 'The OTLP endpoint to send spans to.',
      examples: ['otel.example.com:4317'],
    })
    .exactOptional(),
  protocol: z
    .enum(['grpc', 'http'])
    .meta({ description: 'The OTLP transport to use when exporting data.', examples: ['grpc'] })
    .exactOptional(),
  insecure: z
    .boolean()
    .meta({
      description: 'Whether to use an insecure connection to the endpoint.',
      examples: [false],
    })
    .exactOptional(),
  headers: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Additional headers to include in export requests. Header values are encrypted at rest and will appear redacted as "xxxx" in responses.',
    })
    .exactOptional(),
  issues: z
    .array(z.string())
    .meta({
      description:
        'A list of validation issues detected with this exporter configuration, such as an endpoint that no longer resolves. Only present when issues are detected.',
    })
    .exactOptional(),
})

export type Exporter = z.infer<typeof ExporterSchema>

export const ExporterListSchema = z.array(ExporterSchema)

export type ExporterList = z.infer<typeof ExporterListSchema>

export const CreateExporterRequestSchema = z.strictObject({
  org_id: z
    .uuid()
    .meta({
      description: 'The organization ID to create the exporter for.',
      examples: ['b9291e0d-a11e-41fb-8517-c545388b5953'],
    }),
  endpoint: z
    .string()
    .meta({
      description:
        "The OTLP endpoint to send spans to. Don't include https:// or grpc://. Just the hostname and port are required.",
      examples: ['otel.example.com:4317'],
    }),
  protocol: z
    .enum(['grpc', 'http'])
    .meta({ description: 'The OTLP transport to use when exporting data.', examples: ['grpc'] }),
  insecure: z
    .boolean()
    .meta({
      description: 'Whether to use an insecure connection to the endpoint.',
      examples: [false],
    })
    .exactOptional(),
  headers: z
    .record(z.string(), z.string())
    .meta({ description: 'Additional headers to include in export requests.' })
    .exactOptional(),
})

export type CreateExporterRequest = z.infer<typeof CreateExporterRequestSchema>

export const WebhookScopeSchema = z
  .strictObject({
    id: z
      .uuid()
      .meta({
        description: 'ID of the scope being used (at the moment, only project ID is supported).',
        examples: ['39723015-b399-4601-9ff6-bd1bfbed8fa8'],
      }),
    type: z.string().meta({ description: 'Type of the scope being used.', examples: ['project'] }),
  })
  .meta({ description: 'The scope in which the relevant events that will trigger webhooks.' })

export type WebhookScope = z.infer<typeof WebhookScopeSchema>

export const WebhookSchema = z.strictObject({
  id: z
    .uuid()
    .meta({
      description: 'The unique ID of the webhook.',
      examples: ['8d75ff3a-2b45-4d6e-9f1b-3c1e6f2a7b90'],
    }),
  name: z.string().meta({ description: 'Name of the webhook.', examples: ['my-webhook'] }),
  url: z
    .string()
    .meta({
      description:
        'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
      examples: ['https://example.com/hooks/circleci'],
    }),
  verify_tls: z
    .boolean()
    .meta({
      description: 'Whether to enforce TLS certificate verification when delivering the webhook.',
      examples: [true],
    }),
  signing_secret: z
    .string()
    .meta({
      description:
        'Masked value of the secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
      examples: ['********'],
    }),
  events: z
    .array(z.enum(['workflow-completed', 'job-completed']))
    .refine((val) => new Set(val).size === val.length)
    .meta({
      description: 'Events that will trigger the webhook.',
      examples: [['workflow-completed', 'job-completed']],
    }),
  scope: WebhookScopeSchema,
  is_enabled: z
    .boolean()
    .meta({ description: 'Whether the webhook is enabled.', examples: [true] }),
  auto_disabled_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        "The date and time CircleCI automatically disabled the webhook, or null if it has not. It can't be set through the API.",
    }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time the webhook was created.' }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time the webhook was last updated.' }),
})

export type Webhook = z.infer<typeof WebhookSchema>

export const WebhookListSchema = z.strictObject({
  items: z.array(WebhookSchema),
  next_page_token: z
    .string()
    .nullable()
    .meta({
      description:
        'A token to pass as a `page-token` query parameter to return the next page of results.',
    }),
})

export type WebhookList = z.infer<typeof WebhookListSchema>

export const CreateWebhookScopeSchema = z
  .strictObject({
    id: z
      .string()
      .meta({
        description: 'ID of the scope being used (at the moment, only project ID is supported).',
        examples: ['39723015-b399-4601-9ff6-bd1bfbed8fa8'],
      }),
    type: z
      .literal('project')
      .meta({ description: 'Type of the scope being used.', examples: ['project'] }),
  })
  .meta({ description: 'The scope in which the relevant events that will trigger webhooks.' })

export type CreateWebhookScope = z.infer<typeof CreateWebhookScopeSchema>

export const CreateWebhookRequestSchema = z
  .strictObject({
    name: z.string().meta({ description: 'Name of the webhook.', examples: ['my-webhook'] }),
    events: z
      .array(z.enum(['workflow-completed', 'job-completed']))
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'Events that will trigger the webhook.',
        examples: [['workflow-completed', 'job-completed']],
      }),
    url: z
      .string()
      .meta({
        description:
          'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
        examples: ['https://example.com/hooks/circleci'],
      }),
    'verify-tls': z
      .boolean()
      .meta({
        description: 'Whether to enforce TLS certificate verification when delivering the webhook.',
        examples: [true],
      }),
    'signing-secret': z
      .string()
      .meta({
        description:
          'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
        examples: ['super-secret-value'],
      }),
    'is-enabled': z
      .boolean()
      .meta({ description: 'Whether the webhook is enabled. Defaults to true.', examples: [true] })
      .exactOptional(),
    scope: CreateWebhookScopeSchema,
  })
  .meta({ description: 'The parameters for a create webhook request.' })

export type CreateWebhookRequest = z.infer<typeof CreateWebhookRequestSchema>

export const UpdateWebhookRequestSchema = z
  .strictObject({
    name: z
      .string()
      .meta({ description: 'Name of the webhook.', examples: ['my-webhook'] })
      .exactOptional(),
    events: z
      .array(z.enum(['workflow-completed', 'job-completed']))
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description: 'Events that will trigger the webhook.',
        examples: [['workflow-completed', 'job-completed']],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
        examples: ['https://example.com/hooks/circleci'],
      })
      .exactOptional(),
    'signing-secret': z
      .string()
      .meta({
        description:
          'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
        examples: ['super-secret-value'],
      })
      .exactOptional(),
    'verify-tls': z
      .boolean()
      .meta({
        description: 'Whether to enforce TLS certificate verification when delivering the webhook.',
        examples: [true],
      })
      .exactOptional(),
    'is-enabled': z
      .boolean()
      .meta({
        description: 'Whether the webhook is enabled. Omit it to keep the current value.',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ description: 'The parameters for an update webhook request.' })

export type UpdateWebhookRequest = z.infer<typeof UpdateWebhookRequestSchema>

export const WebhookDeletedSchema = z.strictObject({
  message: z
    .string()
    .meta({ description: 'Response message.', examples: ['Webhook deleted.'] })
    .exactOptional(),
})

export type WebhookDeleted = z.infer<typeof WebhookDeletedSchema>

export const PipelineValuesSchema = z
  .any()
  .meta({ examples: [{ 'some.key': 'some-value', 'different.key': true, 'another.field': 1 }] })

export type PipelineValues = z.infer<typeof PipelineValuesSchema>

export const WorkflowSchema = z.strictObject({
  pipeline_id: z
    .uuid()
    .meta({
      description: 'The ID of the pipeline this workflow belongs to.',
      examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
    }),
  canceled_by: z
    .uuid()
    .meta({
      description: 'The ID of the user who canceled the workflow.',
      examples: ['026a6d28-c22e-4aab-a8b4-bd7131a8ea35'],
    })
    .exactOptional(),
  id: z
    .uuid()
    .meta({
      description: 'The unique ID of the workflow.',
      examples: ['497f6eca-6276-4993-bfeb-53cbbbba6f08'],
    }),
  auto_rerun_number: z
    .int()
    .meta({
      description:
        'Present if this workflow was auto-rerun from a previous workflow. The Nth auto-rerun workflow will have auto_rerun_number N.',
      examples: [1],
    })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the workflow.', examples: ['build-and-test'] }),
  project_slug: z
    .string()
    .meta({
      description: 'The project-slug for the pipeline this workflow belongs to.',
      examples: ['gh/CircleCI-Public/api-preview-docs'],
    }),
  errored_by: z
    .uuid()
    .meta({
      description: 'The ID of the user associated with the error on the workflow.',
      examples: ['c6e40f70-a80a-4ccc-af88-8d985a7bc622'],
    })
    .exactOptional(),
  tag: z
    .literal('setup')
    .nullable()
    .meta({ description: 'Tag used for the workflow.', examples: ['setup'] })
    .exactOptional(),
  status: z
    .enum([
      'success',
      'canceled',
      'error',
      'failed',
      'failing',
      'not_run',
      'on_hold',
      'running',
      'unauthorized',
    ])
    .meta({ description: 'The current status of the workflow.' }),
  started_by: z
    .uuid()
    .meta({
      description: 'The ID of the user who started the workflow.',
      examples: ['03987f6a-4c27-4dc1-b6ab-c7e83bb3e713'],
    }),
  max_auto_reruns: z
    .int()
    .meta({
      description: 'The maximum number of auto reruns specified for the workflow.',
      examples: [5],
    })
    .exactOptional(),
  pipeline_number: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The number of the pipeline this workflow belongs to.', examples: [25] }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time the workflow was created.' }),
  stopped_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'The date and time the workflow stopped.' }),
})

export type Workflow = z.infer<typeof WorkflowSchema>

export const GetJobResponseSchema = z.strictObject({
  id: z.uuid(),
  name: z.string(),
  job_number: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The number of the job.' })
    .exactOptional(),
  type: z.string().meta({ description: 'The type of the job.' }).exactOptional(),
  status: z.string(),
  project_id: z.uuid(),
  pipeline_id: z.uuid(),
  workflow_id: z.uuid(),
  started_at: z.iso.datetime({ offset: true }).exactOptional(),
  stopped_at: z.iso.datetime({ offset: true }).exactOptional(),
})

export type GetJobResponse = z.infer<typeof GetJobResponseSchema>

export const ClaimsParamsSchema = z.string()
export const OrgIDParamsSchema = z.uuid()
export const ProjectIDParamsSchema = z.uuid()
export const ContextParamsSchema = z.string()
export const DecisionIDParamsSchema = z.string()
export const OwnerIDParamsSchema = z.string()
export const OwnerIdQueryParamsSchema = z.uuid()
export const OwnerSlugQueryParamsSchema = z.string()
export const OwnerTypeQueryParamsSchema = z.enum(['account', 'organization'])
export const PageTokenParamsSchema = z.string()
export const ContextIdParamsSchema = z.uuid()
export const EnvVarNameParamsSchema = z.string()
export const RestrictionIdParamsSchema = z.string()
export const JobIdParamsSchema = z.uuid()
export const ProviderParamsSchema = z.enum(['github', 'gh', 'bitbucket', 'bb', 'circleci'])
export const OrganizationParamsSchema = z.string()
export const ProjectParamsSchema = z.string()
export const JobNumberParamsSchema = z.coerce.bigint().pipe(z.int64())
export const ProviderNoGitlabParamsSchema = z.enum(['github', 'gh', 'bitbucket', 'bb', 'circleci'])
export const PipelineIdParamsSchema = z.uuid()
export const ProjectIdParamsSchema = z.string()
export const PipelineDefinitionIdParamsSchema = z.string()
export const TriggerIdParamsSchema = z.string()
export const OrgIdParamsSchema = z.string()
export const PageParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const LimitParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const UserIdParamsSchema = z.string()
export const PaginationLimitParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const GroupIdParamsSchema = z.uuid()
export const UsageExportJobIdParamsSchema = z.uuid()
export const NamespaceParamsSchema = z.string()
export const NameParamsSchema = z.string()
export const OrbIdParamsSchema = z.uuid()
export const VersionParamsSchema = z.string()
export const NamespaceNameParamsSchema = z.string()
export const NamespacePathParamsSchema = z.string()
export const NamePathParamsSchema = z.string()
export const ScopeIdQueryParamsSchema = z.uuid()
export const ScopeTypeQueryParamsSchema = z.literal('project')
export const IsEnabledQueryParamsSchema = z.stringbool()
export const WebhookIdParamsSchema = z.uuid()
export const OrgIdQueryParamsSchema = z.uuid()
export const OtelExporterIdParamsSchema = z.uuid()
export const PageSizeParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const EnvironmentIdParamsSchema = z.uuid()
export const ProjectIdQueryParamsSchema = z.uuid()
export const ComponentIdParamsSchema = z.string()
export const EnvironmentIdQueryParamsSchema = z.uuid()
export const WorkflowIdParamsSchema = z.uuid()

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
      schema: z.object({
        error: z.string().meta({ examples: ['OwnerID: must be a valid UUID.'] }),
      }),
    },
  },
}
export const ForbiddenResponse = {
  description: 'The user is forbidden from making this request\n',
  content: {
    'application/json': {
      schema: z.object({ error: z.string().meta({ examples: ['Forbidden'] }) }),
    },
  },
}
export const InternalServerErrorResponse = {
  description: 'Something unexpected happened on the server.',
  content: {
    'application/json': {
      schema: z.object({ error: z.string().meta({ examples: ['internal server error'] }) }),
    },
  },
}
export const UnauthenticatedResponse = {
  description: 'The request is unauthenticated\n',
  content: {
    'application/json': {
      schema: z.object({ error: z.string().meta({ examples: ['unauthenticated'] }) }),
    },
  },
}
export const UnauthorizedResponse = {
  description: 'The request is unauthorized\n',
  content: {
    'application/json': {
      schema: z.object({ error: z.string().meta({ examples: ['Unauthorized'] }) }),
    },
  },
}
export const UnexpectedServerErrorResponse = {
  description: 'Something unexpected happened on the server.',
  content: {
    'application/json': {
      schema: z.object({ error: z.string().meta({ examples: ['unexpected server error'] }) }),
    },
  },
}
export const _401InvalidTokenResponse = {
  description: 'Credentials provided are invalid.',
  content: {
    'application/json': {
      schema: z.strictObject({ message: z.string().exactOptional() }),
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
      schema: z.strictObject({ message: z.string().exactOptional() }),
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
      schema: z.strictObject({
        message: z.string().default('Rate limit exceeded.').exactOptional(),
      }),
    },
  },
}
export const _500InternalServerErrorResponse = {
  description: 'Internal server error.',
  content: {
    'application/json': {
      schema: z.strictObject({
        message: z.string().default('Internal server error.').exactOptional(),
      }),
    },
  },
}
export const _400InvalidContextIdResponse = {
  description: 'Context ID provided is invalid.',
  content: {
    'application/json': {
      schema: z.strictObject({
        message: z.string().default('context_id is invalid.').exactOptional(),
      }),
    },
  },
}
export const _400InvalidRestrictionIdResponse = {
  description: 'Context restriction ID provided is invalid.',
  content: {
    'application/json': {
      schema: z.strictObject({
        message: z.string().default('restriction_id is invalid.').exactOptional(),
      }),
    },
  },
}
export const _400UnexpectedRequestBodyResponse = {
  description: 'Unexpected request body provided.',
  content: {
    'application/json': {
      schema: z.strictObject({
        message: z.string().default('Unexpected request body provided.').exactOptional(),
      }),
    },
  },
}
export const _400ImproperPayloadResponse = {
  description: 'JSON passed in the request does not adhere to the expected schema.',
  content: {
    'application/json': {
      schema: z.strictObject({ message: z.string().exactOptional() }),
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
      schema: z.strictObject({ message: z.string().default('Permission denied.').exactOptional() }),
    },
  },
}
export const _405CannotCreateStandaloneProjectResponse = {
  description:
    'Create projects using the API is currently supported for classic Github OAuth and Bitbucket projects only.',
  content: {
    'application/json': {
      schema: z.strictObject({
        message: z
          .string()
          .default(
            'Create projects using the API is currently supported for classic Github OAuth and Bitbucket projects only.',
          )
          .exactOptional(),
      }),
    },
  },
}
export const _404ProjectNotFoundResponse = {
  description:
    'Insufficient credentials for a private project, OR the organization, project, or repository does not exist.',
  content: {
    'application/json': {
      schema: z.strictObject({ message: z.string().default('Project not found.').exactOptional() }),
    },
  },
}
export const _409GroupConflictResponse = {
  description: 'A conflict has occurred while attempting to create the resource.\n',
  content: {
    'application/json': {
      schema: z.strictObject({ message: z.string().exactOptional() }),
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
      schema: z.strictObject({ message: z.string().default('job_id is invalid.').exactOptional() }),
    },
  },
}
export const _400InvalidOrbIdResponse = {
  description: 'Orb ID provided is invalid.',
  content: {
    'application/json': {
      schema: z.strictObject({ message: z.string().default('orb_id is invalid.').exactOptional() }),
    },
  },
}
export const _409EntityConflictResponse = {
  description: 'A conflict has occurred while attempting to create the resource.\n',
  content: {
    'application/json': {
      schema: z.strictObject({
        message: z.string().default('Conflict creating entity.').exactOptional(),
      }),
    },
  },
}
export const _400InvalidWorkflowIdResponse = {
  description: 'Workflow ID provided is invalid.',
  content: {
    'application/json': {
      schema: z.strictObject({
        message: z.string().default('Workflow ID provided is invalid.').exactOptional(),
      }),
    },
  },
}

export const getInsightsPagesProjectSlugSummaryHandler = defineHandler({
  param: z.object({ 'project-slug': z.string() }),
  query: z.object({
    'reporting-window': z
      .enum(['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'])
      .exactOptional(),
    branches: z.object({}).exactOptional(),
    'workflow-names': z.object({}).exactOptional(),
  }),
  response: z.object({
    org_id: z.any().meta({ description: 'The unique ID of the organization' }).exactOptional(),
    project_id: z.any().meta({ description: 'The unique ID of the project' }).exactOptional(),
    project_data: z
      .object({
        metrics: z
          .object({
            total_runs: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(0n))
              .meta({
                description:
                  'The total number of runs, including runs that are still on-hold or running.',
              }),
            total_duration_secs: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(0n))
              .meta({ description: 'Total duration, in seconds.' }),
            total_credits_used: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(0n))
              .meta({
                description: 'The total credits consumed over the current timeseries interval.',
              }),
            success_rate: z.float32(),
            throughput: z.float32().meta({ description: 'The average number of runs per day.' }),
          })
          .meta({
            description: 'Metrics aggregated across all workflows and branches for a project.',
          }),
        trends: z
          .object({
            total_runs: z
              .float32()
              .meta({ description: 'The trend value for total number of runs.' }),
            total_duration_secs: z
              .float32()
              .meta({ description: 'Trend value for total duration.' }),
            total_credits_used: z
              .float32()
              .meta({ description: 'The trend value for total credits consumed.' }),
            success_rate: z
              .float32()
              .meta({ description: 'The trend value for the success rate.' }),
            throughput: z
              .float32()
              .meta({ description: 'Trend value for the average number of runs per day.' }),
          })
          .meta({
            description:
              'Metric trends aggregated across all workflows and branches for a project.',
          }),
      })
      .meta({ description: 'Metrics and trends data aggregated for a given project.' })
      .exactOptional(),
    project_workflow_data: z
      .array(
        z.object({
          workflow_name: z
            .string()
            .meta({ description: 'The name of the workflow.', examples: ['build-and-test'] }),
          metrics: z
            .object({
              total_credits_used: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n))
                .meta({
                  description: 'The total credits consumed over the current timeseries interval.',
                }),
              p95_duration_secs: z
                .float32()
                .meta({
                  description: 'The 95th percentile duration among a group of workflow runs.',
                }),
              total_runs: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n))
                .meta({
                  description:
                    'The total number of runs, including runs that are still on-hold or running.',
                }),
              success_rate: z.float32(),
            })
            .meta({ description: 'Metrics aggregated across a workflow or branchfor a project.' }),
          trends: z
            .object({
              total_credits_used: z
                .float32()
                .meta({ description: 'The trend value for total credits consumed.' }),
              p95_duration_secs: z
                .float32()
                .meta({
                  description: 'The 95th percentile duration among a group of workflow runs.',
                }),
              total_runs: z
                .float32()
                .meta({ description: 'The trend value for total number of runs.' }),
              success_rate: z
                .float32()
                .meta({ description: 'The trend value for the success rate.' }),
            })
            .meta({ description: 'Trends aggregated across a workflow or branch for a project.' }),
        }),
      )
      .meta({ description: 'A list of metrics and trends data for workflows for a given project.' })
      .exactOptional(),
    project_workflow_branch_data: z
      .array(
        z.object({
          workflow_name: z
            .string()
            .meta({ description: 'The name of the workflow.', examples: ['build-and-test'] }),
          branch: z
            .string()
            .meta({ description: "The VCS branch of a workflow's trigger.", examples: ['main'] }),
          metrics: z
            .object({
              total_credits_used: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n))
                .meta({
                  description: 'The total credits consumed over the current timeseries interval.',
                }),
              p95_duration_secs: z
                .float32()
                .meta({
                  description: 'The 95th percentile duration among a group of workflow runs.',
                }),
              total_runs: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n))
                .meta({
                  description:
                    'The total number of runs, including runs that are still on-hold or running.',
                }),
              success_rate: z.float32(),
            })
            .meta({ description: 'Metrics aggregated across a workflow or branchfor a project.' }),
          trends: z
            .object({
              total_credits_used: z
                .float32()
                .meta({ description: 'The trend value for total credits consumed.' }),
              p95_duration_secs: z
                .float32()
                .meta({
                  description: 'The 95th percentile duration among a group of workflow runs.',
                }),
              total_runs: z
                .float32()
                .meta({ description: 'The trend value for total number of runs.' }),
              success_rate: z
                .float32()
                .meta({ description: 'The trend value for the success rate.' }),
            })
            .meta({ description: 'Trends aggregated across a workflow or branch for a project.' }),
        }),
      )
      .meta({ description: 'A list of metrics and trends data for branches for a given project.' })
      .exactOptional(),
    all_branches: z
      .array(
        z
          .string()
          .meta({ description: "The VCS branch of a workflow's trigger.", examples: ['main'] }),
      )
      .meta({ description: 'A list of all the branches for a given project.' })
      .exactOptional(),
    all_workflows: z
      .array(
        z.string().meta({ description: 'The name of the workflow.', examples: ['build-and-test'] }),
      )
      .meta({ description: 'A list of all the workflows for a given project.' })
      .exactOptional(),
  }),
})

export const postInsightsPagesProjectSlugSummaryHandler = defineHandler({
  param: z.object({ 'project-slug': z.string() }),
  json: z
    .object({
      'reporting-window': z
        .enum(['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'])
        .meta({
          description:
            'The time window used to calculate summary metrics. If not provided, defaults to last-90-days',
          examples: ['last-90-days'],
        })
        .exactOptional(),
      branches: z
        .array(z.string())
        .meta({
          description:
            "The names of VCS branches to include in branch-level workflow metrics. If empty or not provided, defaults to the project's default branch.",
          examples: [['main', 'feature']],
        })
        .exactOptional(),
      'workflow-names': z
        .array(z.string())
        .meta({
          description:
            'The names of workflows to include in workflow-level metrics. If empty or not provided, includes all workflows.',
          examples: [['build', 'test-and-deploy']],
        })
        .exactOptional(),
    })
    .meta({ description: 'Filters for the project summary metrics and trends.' }),
  response: z.object({
    org_id: z.any().meta({ description: 'The unique ID of the organization' }).exactOptional(),
    project_id: z.any().meta({ description: 'The unique ID of the project' }).exactOptional(),
    project_data: z
      .object({
        metrics: z
          .object({
            total_runs: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(0n))
              .meta({
                description:
                  'The total number of runs, including runs that are still on-hold or running.',
              }),
            total_duration_secs: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(0n))
              .meta({ description: 'Total duration, in seconds.' }),
            total_credits_used: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(0n))
              .meta({
                description: 'The total credits consumed over the current timeseries interval.',
              }),
            success_rate: z.float32(),
            throughput: z.float32().meta({ description: 'The average number of runs per day.' }),
          })
          .meta({
            description: 'Metrics aggregated across all workflows and branches for a project.',
          }),
        trends: z
          .object({
            total_runs: z
              .float32()
              .meta({ description: 'The trend value for total number of runs.' }),
            total_duration_secs: z
              .float32()
              .meta({ description: 'Trend value for total duration.' }),
            total_credits_used: z
              .float32()
              .meta({ description: 'The trend value for total credits consumed.' }),
            success_rate: z
              .float32()
              .meta({ description: 'The trend value for the success rate.' }),
            throughput: z
              .float32()
              .meta({ description: 'Trend value for the average number of runs per day.' }),
          })
          .meta({
            description:
              'Metric trends aggregated across all workflows and branches for a project.',
          }),
      })
      .meta({ description: 'Metrics and trends data aggregated for a given project.' })
      .exactOptional(),
    project_workflow_data: z
      .array(
        z.object({
          workflow_name: z
            .string()
            .meta({ description: 'The name of the workflow.', examples: ['build-and-test'] }),
          metrics: z
            .object({
              total_credits_used: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n))
                .meta({
                  description: 'The total credits consumed over the current timeseries interval.',
                }),
              p95_duration_secs: z
                .float32()
                .meta({
                  description: 'The 95th percentile duration among a group of workflow runs.',
                }),
              total_runs: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n))
                .meta({
                  description:
                    'The total number of runs, including runs that are still on-hold or running.',
                }),
              success_rate: z.float32(),
            })
            .meta({ description: 'Metrics aggregated across a workflow or branchfor a project.' }),
          trends: z
            .object({
              total_credits_used: z
                .float32()
                .meta({ description: 'The trend value for total credits consumed.' }),
              p95_duration_secs: z
                .float32()
                .meta({
                  description: 'The 95th percentile duration among a group of workflow runs.',
                }),
              total_runs: z
                .float32()
                .meta({ description: 'The trend value for total number of runs.' }),
              success_rate: z
                .float32()
                .meta({ description: 'The trend value for the success rate.' }),
            })
            .meta({ description: 'Trends aggregated across a workflow or branch for a project.' }),
        }),
      )
      .meta({ description: 'A list of metrics and trends data for workflows for a given project.' })
      .exactOptional(),
    project_workflow_branch_data: z
      .array(
        z.object({
          workflow_name: z
            .string()
            .meta({ description: 'The name of the workflow.', examples: ['build-and-test'] }),
          branch: z
            .string()
            .meta({ description: "The VCS branch of a workflow's trigger.", examples: ['main'] }),
          metrics: z
            .object({
              total_credits_used: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n))
                .meta({
                  description: 'The total credits consumed over the current timeseries interval.',
                }),
              p95_duration_secs: z
                .float32()
                .meta({
                  description: 'The 95th percentile duration among a group of workflow runs.',
                }),
              total_runs: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n))
                .meta({
                  description:
                    'The total number of runs, including runs that are still on-hold or running.',
                }),
              success_rate: z.float32(),
            })
            .meta({ description: 'Metrics aggregated across a workflow or branchfor a project.' }),
          trends: z
            .object({
              total_credits_used: z
                .float32()
                .meta({ description: 'The trend value for total credits consumed.' }),
              p95_duration_secs: z
                .float32()
                .meta({
                  description: 'The 95th percentile duration among a group of workflow runs.',
                }),
              total_runs: z
                .float32()
                .meta({ description: 'The trend value for total number of runs.' }),
              success_rate: z
                .float32()
                .meta({ description: 'The trend value for the success rate.' }),
            })
            .meta({ description: 'Trends aggregated across a workflow or branch for a project.' }),
        }),
      )
      .meta({ description: 'A list of metrics and trends data for branches for a given project.' })
      .exactOptional(),
    all_branches: z
      .array(
        z
          .string()
          .meta({ description: "The VCS branch of a workflow's trigger.", examples: ['main'] }),
      )
      .meta({ description: 'A list of all the branches for a given project.' })
      .exactOptional(),
    all_workflows: z
      .array(
        z.string().meta({ description: 'The name of the workflow.', examples: ['build-and-test'] }),
      )
      .meta({ description: 'A list of all the workflows for a given project.' })
      .exactOptional(),
  }),
})

export const getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsHandler = defineHandler({
  param: z.object({ 'project-slug': z.string(), 'workflow-name': z.string() }),
  query: z.object({
    branch: z.string().exactOptional(),
    granularity: z.enum(['daily', 'hourly']).exactOptional(),
    'start-date': z.iso.datetime({ offset: true }).exactOptional(),
    'end-date': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z
    .object({
      next_page_token: z
        .string()
        .meta({
          description:
            'A token to pass as a `page-token` query parameter to return the next page of results.',
        }),
      items: z
        .array(
          z.object({
            name: z
              .string()
              .meta({ description: 'The name of the workflow.', examples: ['build-and-test'] }),
            min_started_at: z.iso
              .datetime({ offset: true })
              .meta({
                description: 'The start time for the earliest execution included in the metrics.',
              }),
            max_ended_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'The end time of the last execution included in the metrics.' }),
            timestamp: z.iso
              .datetime({ offset: true })
              .meta({ description: 'The start of the interval for timeseries metrics.' }),
            metrics: z
              .object({
                total_runs: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({
                    description:
                      'The total number of runs, including runs that are still on-hold or running.',
                  }),
                failed_runs: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({ description: 'The number of failed runs.' }),
                successful_runs: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({ description: 'The number of successful runs.' }),
                throughput: z
                  .float32()
                  .meta({ description: 'The average number of runs per day.' }),
                median_credits_used: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({
                    description:
                      'The median credits consumed over the current timeseries interval.',
                  }),
                total_credits_used: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({
                    description: 'The total credits consumed over the current timeseries interval.',
                  }),
                duration_metrics: z
                  .object({
                    min: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description: 'The minimum duration, in seconds, among a group of runs.',
                      }),
                    median: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description: 'The median duration, in seconds, among a group of runs.',
                      }),
                    max: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description: 'The max duration, in seconds, among a group of runs.',
                      }),
                    p95: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description:
                          'The 95th percentile duration, in seconds, among a group of runs.',
                      }),
                    total: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description:
                          'The total duration, in seconds, added across a group of runs.',
                      }),
                  })
                  .meta({
                    description: 'Metrics relating to the duration of runs for a workflow.',
                  }),
              })
              .meta({ description: "Metrics relating to a workflow's runs." }),
          }),
        )
        .meta({ description: 'Aggregate metrics for a workflow at a time granularity' }),
    })
    .meta({ description: 'Project level timeseries metrics response' }),
})

export const getInsightsOrgSlugSummaryHandler = defineHandler({
  param: z.object({ 'org-slug': z.string() }),
  query: z.object({
    'reporting-window': z
      .enum(['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'])
      .exactOptional(),
    'project-names': z.object({}).exactOptional(),
  }),
  response: z
    .object({
      org_data: z
        .object({
          metrics: z
            .object({
              total_runs: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n))
                .meta({
                  description:
                    'The total number of runs, including runs that are still on-hold or running.',
                }),
              total_duration_secs: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n))
                .meta({ description: 'Total duration, in seconds.' }),
              total_credits_used: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n))
                .meta({
                  description: 'The total credits consumed over the current timeseries interval.',
                }),
              success_rate: z.float32(),
              throughput: z.float32().meta({ description: 'The average number of runs per day.' }),
            })
            .meta({ description: 'Metrics for a single org metrics.' }),
          trends: z
            .object({
              total_runs: z
                .float32()
                .meta({ description: 'The trend value for total number of runs.' }),
              total_duration_secs: z
                .float32()
                .meta({ description: 'Trend value for total duration.' }),
              total_credits_used: z
                .float32()
                .meta({ description: 'The trend value for total credits consumed.' }),
              success_rate: z
                .float32()
                .meta({ description: 'The trend value for the success rate.' }),
              throughput: z
                .float32()
                .meta({ description: 'Trend value for the average number of runs per day.' }),
            })
            .meta({ description: 'Trends for a single org.' }),
        })
        .meta({ description: 'Aggregated metrics for an org, with trends.' }),
      org_project_data: z
        .array(
          z.object({
            project_name: z
              .string()
              .meta({ description: 'The name of the project.', examples: ['api-preview-docs'] }),
            metrics: z
              .object({
                total_credits_used: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({
                    description: 'The total credits consumed over the current timeseries interval.',
                  }),
                total_duration_secs: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({ description: 'Total duration, in seconds.' }),
                total_runs: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({
                    description:
                      'The total number of runs, including runs that are still on-hold or running.',
                  }),
                success_rate: z.float32(),
              })
              .meta({ description: 'Metrics for a single project, across all branches.' }),
            trends: z
              .object({
                total_credits_used: z
                  .float32()
                  .meta({ description: 'The trend value for total credits consumed.' }),
                total_duration_secs: z
                  .float32()
                  .meta({ description: 'Trend value for total duration.' }),
                total_runs: z
                  .float32()
                  .meta({ description: 'The trend value for total number of runs.' }),
                success_rate: z
                  .float32()
                  .meta({ description: 'The trend value for the success rate.' }),
              })
              .meta({ description: 'Trends for a single project, across all branches.' }),
          }),
        )
        .meta({ description: 'Metrics for a single project, across all branches' }),
      all_projects: z
        .array(z.string())
        .meta({ description: 'A list of all the project names in the organization.' }),
    })
    .meta({ description: 'Summary metrics with trends for the entire org, and for each project.' }),
})

export const getInsightsProjectSlugBranchesHandler = defineHandler({
  param: z.object({ 'project-slug': z.string() }),
  query: z.object({ 'workflow-name': z.string().exactOptional() }),
  response: z
    .object({
      org_id: z.any().meta({ description: 'The unique ID of the organization' }),
      project_id: z.any().meta({ description: 'The unique ID of the project' }),
      branches: z
        .array(
          z
            .string()
            .meta({ description: "The VCS branch of a workflow's trigger.", examples: ['main'] }),
        )
        .meta({ description: 'A list of all the branches for a given project.' }),
    })
    .meta({ description: 'Project branches response.' }),
})

export const getInsightsProjectSlugFlakyTestsHandler = defineHandler({
  param: z.object({ 'project-slug': z.string() }),
  response: z
    .object({
      'flaky-tests': z
        .array(
          z.object({
            'time-wasted': z
              .intersection(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64()),
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n)),
              )
              .exactOptional(),
            'workflow-created-at': z
              .string()
              .meta({ description: 'The date and time when workflow was created.' }),
            'workflow-id': z
              .any()
              .meta({
                description: 'The ID of the workflow associated with the provided test counts',
              }),
            classname: z.string().meta({ description: 'The class the test belongs to.' }),
            'pipeline-number': z
              .intersection(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64()),
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n)),
              )
              .meta({ description: 'The number of the pipeline.' }),
            'workflow-name': z.string().meta({ description: 'The name of the workflow.' }),
            'test-name': z.string().meta({ description: 'The name of the test.' }),
            'job-name': z.string().meta({ description: 'The name of the job.' }),
            'job-number': z
              .intersection(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64()),
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n)),
              )
              .meta({ description: 'The number of the job.' }),
            'times-flaked': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(0n))
              .meta({ description: 'The number of times the test flaked.' }),
            source: z.string().meta({ description: 'The source of the test.' }),
            file: z.string().meta({ description: 'The file the test belongs to.' }),
          }),
        )
        .meta({
          description:
            'A list of all instances of flakes. Note that a test is no longer considered flaky after 2 weeks have passed without a flake. Each flake resets this timer.',
        }),
      'total-flaky-tests': z
        .number()
        .meta({
          description:
            'A count of unique tests that have failed. If your project has N tests that have flaked multiple times each, this will be equal to N.',
          examples: [5],
        }),
    })
    .meta({ description: 'Flaky tests response' }),
})

export const getInsightsProjectSlugWorkflowsHandler = defineHandler({
  param: z.object({ 'project-slug': z.string() }),
  query: z.object({
    'page-token': z.string().exactOptional(),
    'all-branches': z.stringbool().exactOptional(),
    branch: z.string().exactOptional(),
    'reporting-window': z
      .enum(['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'])
      .exactOptional(),
  }),
  response: z
    .object({
      items: z
        .array(
          z.object({
            name: z
              .string()
              .meta({ description: 'The name of the workflow.', examples: ['build-and-test'] }),
            metrics: z
              .object({
                total_runs: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({
                    description:
                      'The total number of runs, including runs that are still on-hold or running.',
                  }),
                successful_runs: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({ description: 'The number of successful runs.' }),
                mttr: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({
                    description:
                      'The mean time to recovery (mean time between failures and their next success) in seconds.',
                  }),
                total_credits_used: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({
                    description:
                      'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                  }),
                failed_runs: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({ description: 'The number of failed runs.' }),
                success_rate: z.float32(),
                duration_metrics: z
                  .object({
                    min: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description: 'The minimum duration, in seconds, among a group of runs.',
                      }),
                    mean: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description: 'The mean duration, in seconds, among a group of runs.',
                      }),
                    median: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description: 'The median duration, in seconds, among a group of runs.',
                      }),
                    p95: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description:
                          'The 95th percentile duration, in seconds, among a group of runs.',
                      }),
                    max: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description: 'The max duration, in seconds, among a group of runs.',
                      }),
                    standard_deviation: z
                      .float32()
                      .meta({
                        description: 'The standard deviation, in seconds, among a group of runs.',
                      }),
                  })
                  .meta({
                    description: 'Metrics relating to the duration of runs for a workflow.',
                  }),
                total_recoveries: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({ description: 'The number of recovered workflow executions per day.' }),
                throughput: z
                  .float32()
                  .meta({ description: 'The average number of runs per day.' }),
              })
              .meta({ description: "Metrics relating to a workflow's runs." }),
            window_start: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The timestamp of the first build within the requested reporting window.',
              }),
            window_end: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The timestamp of the last build within the requested reporting window.',
              }),
            project_id: z.any().meta({ description: 'The unique ID of the project' }),
          }),
        )
        .meta({ description: 'Workflow summary metrics.' }),
      next_page_token: z
        .string()
        .meta({
          description:
            'A token to pass as a `page-token` query parameter to return the next page of results.',
        }),
    })
    .meta({ description: 'Paginated workflow summary metrics.' }),
})

export const getInsightsProjectSlugWorkflowsWorkflowNameHandler = defineHandler({
  param: z.object({ 'project-slug': z.string(), 'workflow-name': z.string() }),
  query: z.object({
    'all-branches': z.stringbool().exactOptional(),
    branch: z.string().exactOptional(),
    'page-token': z.string().exactOptional(),
    'start-date': z.iso.datetime({ offset: true }).exactOptional(),
    'end-date': z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z
    .object({
      items: z
        .array(
          z.object({
            id: z.uuid().meta({ description: 'The unique ID of the workflow.' }),
            branch: z
              .string()
              .meta({ description: "The VCS branch of a Workflow's trigger.", examples: ['main'] }),
            duration: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(0n))
              .meta({ description: 'The duration in seconds of a run.' }),
            created_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'The date and time the workflow was created.' }),
            stopped_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'The date and time the workflow stopped.' }),
            credits_used: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(0n))
              .meta({
                description:
                  'The number of credits used during execution. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
              }),
            status: z
              .enum(['success', 'failed', 'error', 'canceled', 'unauthorized'])
              .meta({ description: 'Workflow status.' }),
            is_approval: z
              .boolean()
              .meta({
                description:
                  'Describes if the job is an approval job or not. Approval jobs are intermediary jobs that are created to pause the workflow until approved.',
                examples: [false],
              }),
          }),
        )
        .meta({ description: 'Recent workflow runs.' }),
      next_page_token: z
        .string()
        .meta({
          description:
            'A token to pass as a `page-token` query parameter to return the next page of results.',
        }),
    })
    .meta({ description: 'Paginated recent workflow runs.' }),
})

export const getInsightsProjectSlugWorkflowsWorkflowNameJobsHandler = defineHandler({
  param: z.object({ 'project-slug': z.string(), 'workflow-name': z.string() }),
  query: z.object({
    'page-token': z.string().exactOptional(),
    'all-branches': z.stringbool().exactOptional(),
    branch: z.string().exactOptional(),
    'reporting-window': z
      .enum(['last-7-days', 'last-90-days', 'last-24-hours', 'last-30-days', 'last-60-days'])
      .exactOptional(),
    'job-name': z.string().exactOptional(),
  }),
  response: z
    .object({
      items: z
        .array(
          z.object({
            name: z.string().meta({ description: 'The name of the job.' }),
            metrics: z
              .object({
                total_runs: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({
                    description:
                      'The total number of runs, including runs that are still on-hold or running.',
                  }),
                failed_runs: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({ description: 'The number of failed runs.' }),
                successful_runs: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({ description: 'The number of successful runs.' }),
                duration_metrics: z
                  .object({
                    min: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description: 'The minimum duration, in seconds, among a group of runs.',
                      }),
                    mean: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description: 'The mean duration, in seconds, among a group of runs.',
                      }),
                    median: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description: 'The median duration, in seconds, among a group of runs.',
                      }),
                    p95: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description:
                          'The 95th percentile duration, in seconds, among a group of runs.',
                      }),
                    max: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64().min(0n))
                      .meta({
                        description: 'The max duration, in seconds, among a group of runs.',
                      }),
                    standard_deviation: z
                      .float32()
                      .meta({
                        description: 'The standard deviation, in seconds, among a group of runs.',
                      }),
                  })
                  .meta({
                    description: 'Metrics relating to the duration of runs for a workflow job.',
                  }),
                success_rate: z.float32(),
                total_credits_used: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({
                    description:
                      'The total credits consumed by the job in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                  }),
                throughput: z
                  .float32()
                  .meta({ description: 'The average number of runs per day.' }),
              })
              .meta({ description: "Metrics relating to a workflow job's runs." }),
            window_start: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The timestamp of the first build within the requested reporting window.',
              }),
            window_end: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'The timestamp of the last build within the requested reporting window.',
              }),
          }),
        )
        .meta({ description: 'Job summary metrics.' }),
      next_page_token: z
        .string()
        .meta({
          description:
            'A token to pass as a `page-token` query parameter to return the next page of results.',
        }),
    })
    .meta({ description: 'Paginated workflow job summary metrics.' }),
})

export const getInsightsProjectSlugWorkflowsWorkflowNameSummaryHandler = defineHandler({
  param: z.object({ 'project-slug': z.string(), 'workflow-name': z.string() }),
  query: z.object({
    'all-branches': z.stringbool().exactOptional(),
    branch: z.string().exactOptional(),
  }),
  response: z
    .object({
      metrics: z
        .object({
          total_runs: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(0n))
            .meta({
              description:
                'The total number of runs, including runs that are still on-hold or running.',
            }),
          successful_runs: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(0n))
            .meta({ description: 'The number of successful runs.' }),
          mttr: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(0n))
            .meta({
              description:
                'The mean time to recovery (mean time between failures and their next success) in seconds.',
            }),
          total_credits_used: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(0n))
            .meta({
              description:
                'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
            }),
          failed_runs: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(0n))
            .meta({ description: 'The number of failed runs.' }),
          success_rate: z.float32(),
          completed_runs: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(0n))
            .meta({
              description:
                'The number of runs that ran to completion within the aggregation window',
            }),
          window_start: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The timestamp of the first build within the requested reporting window.',
            }),
          duration_metrics: z
            .object({
              min: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n))
                .meta({ description: 'The minimum duration, in seconds, among a group of runs.' }),
              mean: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n))
                .meta({ description: 'The mean duration, in seconds, among a group of runs.' }),
              median: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n))
                .meta({ description: 'The median duration, in seconds, among a group of runs.' }),
              p95: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n))
                .meta({
                  description: 'The 95th percentile duration, in seconds, among a group of runs.',
                }),
              max: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n))
                .meta({ description: 'The max duration, in seconds, among a group of runs.' }),
              standard_deviation: z
                .float32()
                .meta({
                  description: 'The standard deviation, in seconds, among a group of runs.',
                }),
            })
            .meta({ description: 'Metrics relating to the duration of runs for a workflow.' }),
          window_end: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The timestamp of the last build within the requested reporting window.',
            }),
          throughput: z.float32().meta({ description: 'The average number of runs per day.' }),
        })
        .meta({ description: 'Metrics aggregated across a workflow for a given time window.' }),
      trends: z
        .object({
          total_runs: z
            .float32()
            .meta({ description: 'The trend value for total number of runs.' }),
          failed_runs: z
            .float32()
            .meta({ description: 'The trend value for number of failed runs.' }),
          success_rate: z.float32().meta({ description: 'The trend value for the success rate.' }),
          p95_duration_secs: z
            .float32()
            .meta({
              description:
                'Trend value for the 95th percentile duration for a workflow for a given time window.',
            }),
          median_duration_secs: z
            .float32()
            .meta({
              description:
                'Trend value for the 50th percentile duration for a workflow for a given time window.',
            }),
          total_credits_used: z
            .float32()
            .meta({ description: 'The trend value for total credits consumed.' }),
          mttr: z
            .float32()
            .meta({
              description:
                'trend for mean time to recovery (mean time between failures and their next success).',
            }),
          throughput: z
            .float32()
            .meta({ description: 'Trend value for the average number of runs per day.' }),
        })
        .meta({
          description: 'Trends for aggregated metrics across a workflow for a given time window.',
        }),
      workflow_names: z
        .array(z.string())
        .meta({ description: 'A list of all the workflow names for a given project.' }),
    })
    .meta({ description: 'Workflow level aggregated metrics and trends response' }),
})

export const getInsightsProjectSlugWorkflowsWorkflowNameTestMetricsHandler = defineHandler({
  param: z.object({ 'project-slug': z.string(), 'workflow-name': z.string() }),
  query: z.object({
    branch: z.string().exactOptional(),
    'all-branches': z.stringbool().exactOptional(),
  }),
  response: z
    .object({
      average_test_count: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n))
        .meta({ description: 'The average number of tests executed per run' }),
      most_failed_tests: z
        .array(
          z.object({
            p95_duration: z
              .number()
              .meta({
                description:
                  'The 95th percentile duration, in seconds, among a group of test runs.',
              }),
            total_runs: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(0n))
              .meta({ description: 'The total number of times the test was run.' }),
            classname: z.string().meta({ description: 'The class the test belongs to.' }),
            failed_runs: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(0n))
              .meta({ description: 'The number of times the test failed' }),
            flaky: z.boolean().meta({ description: 'Whether the test is flaky.' }),
            source: z.string().meta({ description: 'The source of the test.' }),
            file: z.string().meta({ description: 'The file the test belongs to.' }),
            job_name: z.string().meta({ description: 'The name of the job.' }),
            test_name: z.string().meta({ description: 'The name of the test.' }),
          }),
        )
        .meta({ description: 'Metrics for the most frequently failing tests' }),
      most_failed_tests_extra: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n))
        .meta({
          description:
            'The number of tests with the same success rate being omitted from most_failed_tests',
        }),
      slowest_tests: z
        .array(
          z.object({
            p95_duration: z
              .number()
              .meta({
                description:
                  'The 95th percentile duration, in seconds, among a group of test runs.',
              }),
            total_runs: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(0n))
              .meta({ description: 'The total number of times the test was run.' }),
            classname: z.string().meta({ description: 'The class the test belongs to.' }),
            failed_runs: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(0n))
              .meta({ description: 'The number of times the test failed' }),
            flaky: z.boolean().meta({ description: 'Whether the test is flaky.' }),
            source: z.string().meta({ description: 'The source of the test.' }),
            file: z.string().meta({ description: 'The file the test belongs to.' }),
            job_name: z.string().meta({ description: 'The name of the job.' }),
            test_name: z.string().meta({ description: 'The name of the test.' }),
          }),
        )
        .meta({ description: 'Metrics for the slowest running tests' }),
      slowest_tests_extra: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n))
        .meta({
          description:
            'The number of tests with the same duration rate being omitted from slowest_tests',
        }),
      total_test_runs: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n))
        .meta({ description: 'The total number of test runs' }),
      test_runs: z
        .array(
          z.object({
            pipeline_number: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(0n))
              .meta({
                description: 'The number of the pipeline associated with the provided test counts',
              }),
            workflow_id: z
              .any()
              .meta({
                description: 'The ID of the workflow associated with the provided test counts',
              }),
            success_rate: z
              .float32()
              .meta({ description: 'The success rate calculated from test counts' }),
            test_counts: z
              .object({
                error: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({ description: 'The number of tests with the error status' }),
                failure: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({ description: 'The number of tests with the failure status' }),
                skipped: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({ description: 'The number of tests with the skipped status' }),
                success: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({ description: 'The number of tests with the success status' }),
                total: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n))
                  .meta({ description: 'The total number of tests' }),
              })
              .meta({ description: 'Test counts for a given pipeline number' }),
          }),
        )
        .meta({ description: 'Test counts grouped by pipeline number and workflow id' }),
    })
    .meta({ description: 'Project level test metrics response' }),
})

export const postJobsJobIdCancelHandler = defineHandler({
  param: z.object({ 'job-id': z.uuid() }),
  response: z
    .object({ message: z.string().meta({ description: 'A human-readable message' }) })
    .meta({ description: 'message response' }),
})

export const getJobsJobIdHandler = defineHandler({
  param: z.object({ job_id: z.uuid() }),
  response: GetJobResponseSchema,
})

export const getMeHandler = defineHandler({
  response: z.object({
    avatar_url: z.string().meta({ description: "URL to the user's avatar on the VCS" }),
    id: z.uuid().meta({ description: 'The unique ID of the user.' }),
    login: z.string().meta({ description: 'The login information for the user on the VCS.' }),
    name: z.string().meta({ description: 'The name of the user.' }),
  }),
})

export const getMeCollaborationsHandler = defineHandler({
  response: z.array(
    z.object({
      id: z.uuid().meta({ description: 'The UUID of the organization' }),
      'vcs-type': z.string().meta({ description: 'The VCS provider' }),
      name: z.string().meta({ description: 'The name of the organization' }),
      avatar_url: z.string().meta({ description: "URL to the user's avatar on the VCS" }),
      slug: z.string().meta({ description: 'The slug of the organization' }),
    }),
  ),
})

export const postOrganizationHandler = defineHandler({
  json: z.object({
    name: z.string().meta({ description: 'The name of the organization.' }),
    vcs_type: z
      .enum(['github', 'bitbucket', 'circleci'])
      .meta({
        description: 'The version control system type for the organization.',
        examples: ['github'],
      }),
  }),
  response: z.object({
    id: z.string().meta({ description: 'The unique ID of the organization.' }),
    name: z.string().meta({ description: 'The name of the organization.' }),
    slug: z
      .string()
      .meta({
        description:
          'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
      }),
    vcs_type: z
      .enum(['github', 'bitbucket', 'circleci'])
      .meta({
        description: 'The version control system type for the organization.',
        examples: ['github'],
      }),
    avatar_url: z
      .string()
      .meta({ description: 'The URL for the avatar for the organization.' })
      .exactOptional(),
  }),
})

export const getOrganizationOrgSlugOrIdHandler = defineHandler({
  param: z.object({ 'org-slug-or-id': z.string() }),
  response: z.object({
    id: z.string().meta({ description: 'The unique ID of the organization.' }),
    name: z.string().meta({ description: 'The name of the organization.' }),
    slug: z
      .string()
      .meta({
        description:
          'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
      }),
    vcs_type: z
      .enum(['github', 'bitbucket', 'circleci'])
      .meta({
        description: 'The version control system type for the organization.',
        examples: ['github'],
      }),
    avatar_url: z
      .string()
      .meta({ description: 'The URL for the avatar for the organization.' })
      .exactOptional(),
  }),
})

export const deleteOrganizationOrgSlugOrIdHandler = defineHandler({
  param: z.object({ 'org-slug-or-id': z.string() }),
  response: z
    .object({ message: z.string().meta({ description: 'A human-readable message' }) })
    .meta({ description: 'message response' }),
})

export const postOrganizationOrgSlugOrIdProjectHandler = defineHandler({
  param: z.object({ 'org-slug-or-id': z.string() }),
  json: z.object({
    name: z
      .string()
      .meta({ description: 'The name of the project', examples: ['api-preview-docs'] }),
  }),
  response: z
    .object({
      slug: z
        .string()
        .meta({
          description:
            'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
          examples: ['gh/CircleCI-Public/api-preview-docs'],
        }),
      name: z
        .string()
        .meta({ description: 'The name of the project', examples: ['api-preview-docs'] }),
      id: z.uuid(),
      organization_name: z
        .string()
        .meta({
          description: 'The name of the organization the project belongs to',
          examples: ['CircleCI-Public'],
        }),
      organization_slug: z
        .string()
        .meta({
          description: 'The slug of the organization the project belongs to',
          examples: ['gh/CircleCI-Public'],
        }),
      organization_id: z
        .uuid()
        .meta({
          description: 'The id of the organization the project belongs to',
          examples: ['ec6887ec-7d44-4b31-b468-7e552408ee32'],
        }),
      vcs_info: z
        .object({
          vcs_url: z
            .string()
            .meta({
              description: "URL to the repository hosting the project's code",
              examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
            }),
          provider: z
            .enum(['Bitbucket', 'CircleCI', 'GitHub'])
            .meta({ description: 'The VCS provider' }),
          default_branch: z.string().meta({ examples: ['main'] }),
        })
        .meta({ description: 'Information about the VCS that hosts the project source code.' }),
    })
    .meta({ description: 'NOTE: The definition of Project is subject to change.' }),
})

export const getOrganizationOrgSlugOrIdUrlOrbAllowListHandler = defineHandler({
  param: z.object({ 'org-slug-or-id': z.string() }),
  response: z.object({
    items: z.array(
      z.object({
        id: z
          .string()
          .meta({
            description: 'URL orb allow-list entry UUID.',
            examples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'],
          }),
        name: z
          .string()
          .meta({
            description: 'Name of the URL orb allow-list entry.',
            examples: ['Allow URL orbs from raw.githubusercontent.com/CircleCI-Public'],
          }),
        prefix: z
          .any()
          .meta({
            description:
              'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
            examples: ['https://raw.githubusercontent.com/CircleCI-Public/orbs/refs/heads/main/'],
          }),
        auth: z
          .enum(['github-oauth', 'none', 'bitbucket-oauth', 'github-app'])
          .meta({
            description:
              'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
            examples: ['github-app'],
          }),
      }),
    ),
  }),
})

export const postOrganizationOrgSlugOrIdUrlOrbAllowListHandler = defineHandler({
  param: z.object({ 'org-slug-or-id': z.string() }),
  json: z.object({
    name: z
      .string()
      .meta({
        description: 'Name of the URL orb allow-list entry.',
        examples: ['Allow URL orbs from raw.githubusercontent.com/CircleCI-Public'],
      }),
    prefix: z
      .any()
      .meta({
        description:
          'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
        examples: ['https://raw.githubusercontent.com/CircleCI-Public/orbs/refs/heads/main/'],
      }),
    auth: z
      .enum(['github-oauth', 'none', 'bitbucket-oauth', 'github-app'])
      .meta({
        description:
          'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
        examples: ['github-app'],
      }),
  }),
  response: z.object({
    id: z
      .string()
      .meta({
        description: 'URL orb allow-list entry UUID.',
        examples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'],
      }),
    message: z
      .string()
      .meta({
        description: 'Message describing the outcome of an operation',
        examples: ['Created.'],
      }),
  }),
})

export const deleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryIdHandler = defineHandler({
  param: z.object({ 'org-slug-or-id': z.string(), 'allow-list-entry-id': z.string() }),
  response: z.object({
    id: z
      .string()
      .meta({
        description: 'URL orb allow-list entry UUID.',
        examples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'],
      }),
    message: z
      .string()
      .meta({
        description: 'Message describing the outcome of an operation',
        examples: ['Created.'],
      }),
  }),
})

export const getPipelineHandler = defineHandler({
  query: z.object({
    'org-slug': z.string().exactOptional(),
    'page-token': z.string().exactOptional(),
    mine: z.stringbool().exactOptional(),
  }),
  response: z
    .object({
      items: z.array(
        z
          .object({
            id: z
              .uuid()
              .meta({
                description: 'The unique ID of the pipeline.',
                examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
              }),
            errors: z
              .array(
                z
                  .object({
                    type: z
                      .enum([
                        'config',
                        'invalid-trigger-setup',
                        'config-fetch',
                        'timeout',
                        'permission',
                        'other',
                        'trigger-rule',
                        'plan',
                      ])
                      .meta({ description: 'The type of error.' }),
                    message: z.string().meta({ description: 'A human-readable error message.' }),
                  })
                  .meta({ description: 'An error with a type and message.' }),
              )
              .meta({
                description: 'A sequence of errors that have occurred within the pipeline.',
              }),
            project_slug: z
              .string()
              .meta({
                description: 'The project-slug for the pipeline.',
                examples: ['gh/CircleCI-Public/api-preview-docs'],
              }),
            updated_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'The date and time the pipeline was last updated.' })
              .exactOptional(),
            number: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The number of the pipeline.', examples: [25] }),
            trigger_parameters: z
              .record(
                z.string(),
                z.union([
                  z.string(),
                  z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64()),
                  z.boolean(),
                  z.object({}),
                ]),
              )
              .exactOptional(),
            state: z
              .enum(['created', 'errored', 'setup-pending', 'setup', 'pending'])
              .meta({ description: 'The current state of the pipeline.' }),
            created_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'The date and time the pipeline was created.' }),
            warnings: z
              .array(
                z
                  .object({
                    type: z.string().meta({ description: 'The type of warning.' }),
                    message: z.string().meta({ description: 'A human-readable warning message.' }),
                    description: z
                      .string()
                      .meta({ description: 'A short description of the warning type.' }),
                    url: z
                      .string()
                      .meta({ description: 'A URL with more information about the warning.' })
                      .exactOptional(),
                  })
                  .meta({ description: 'A warning with a type and message.' }),
              )
              .meta({
                description: 'A sequence of warnings that have occurred within the pipeline.',
              }),
            trigger: z
              .object({
                type: z
                  .enum(['scheduled_pipeline', 'explicit', 'api', 'webhook'])
                  .meta({ description: 'The type of trigger.' }),
                received_at: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'The date and time the trigger was received.' }),
                actor: z
                  .object({
                    login: z
                      .string()
                      .meta({ description: 'The login information for the user on the VCS.' }),
                    avatar_url: z
                      .string()
                      .meta({ description: "URL to the user's avatar on the VCS" }),
                  })
                  .meta({ description: 'The user who triggered the Pipeline.' }),
              })
              .meta({ description: 'A summary of the trigger.' }),
            vcs: z
              .object({
                provider_name: z
                  .string()
                  .meta({
                    description: 'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                    examples: ['GitHub'],
                  }),
                target_repository_url: z
                  .string()
                  .meta({
                    description:
                      'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                    examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                  }),
                branch: z
                  .string()
                  .meta({
                    description:
                      'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                    examples: ['feature/design-new-api'],
                  })
                  .exactOptional(),
                review_id: z
                  .string()
                  .meta({ description: 'The code review id.', examples: ['123'] })
                  .exactOptional(),
                review_url: z
                  .string()
                  .meta({
                    description: 'The code review URL.',
                    examples: ['https://github.com/CircleCI-Public/api-preview-docs/pull/123'],
                  })
                  .exactOptional(),
                revision: z
                  .string()
                  .meta({
                    description: 'The code revision the pipeline ran.',
                    examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
                  }),
                tag: z
                  .string()
                  .meta({
                    description:
                      'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                    examples: ['v3.1.4159'],
                  })
                  .exactOptional(),
                commit: z
                  .object({
                    subject: z.string().meta({ description: 'The subject of the commit message.' }),
                    body: z.string().meta({ description: 'The body of the commit message.' }),
                  })
                  .meta({ description: 'The latest commit in the pipeline.' })
                  .exactOptional(),
                origin_repository_url: z
                  .string()
                  .meta({
                    description:
                      'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                    examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                  }),
              })
              .meta({ description: 'VCS information for the pipeline.' })
              .exactOptional(),
          })
          .meta({ description: 'A pipeline response.' }),
      ),
      next_page_token: z
        .string()
        .meta({
          description:
            'A token to pass as a `page-token` query parameter to return the next page of results.',
        }),
    })
    .meta({ description: 'List of pipelines' }),
})

export const postPipelineContinueHandler = defineHandler({
  json: z.object({
    'continuation-key': z.string().meta({ description: 'A pipeline continuation key.' }),
    configuration: z.string().meta({ description: 'A configuration string for the pipeline.' }),
    parameters: z
      .record(z.string(), z.union([z.int(), z.string(), z.boolean()]))
      .meta({
        description:
          'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
        examples: [{ deploy_prod: true }],
      })
      .exactOptional(),
  }),
  response: z
    .object({ message: z.string().meta({ description: 'A human-readable message' }) })
    .meta({ description: 'message response' }),
})

export const getPipelinePipelineIdHandler = defineHandler({
  param: z.object({ 'pipeline-id': z.uuid() }),
  response: z
    .object({
      id: z
        .uuid()
        .meta({
          description: 'The unique ID of the pipeline.',
          examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
        }),
      errors: z
        .array(
          z
            .object({
              type: z
                .enum([
                  'config',
                  'invalid-trigger-setup',
                  'config-fetch',
                  'timeout',
                  'permission',
                  'other',
                  'trigger-rule',
                  'plan',
                ])
                .meta({ description: 'The type of error.' }),
              message: z.string().meta({ description: 'A human-readable error message.' }),
            })
            .meta({ description: 'An error with a type and message.' }),
        )
        .meta({ description: 'A sequence of errors that have occurred within the pipeline.' }),
      project_slug: z
        .string()
        .meta({
          description: 'The project-slug for the pipeline.',
          examples: ['gh/CircleCI-Public/api-preview-docs'],
        }),
      updated_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date and time the pipeline was last updated.' })
        .exactOptional(),
      number: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The number of the pipeline.', examples: [25] }),
      trigger_parameters: z
        .record(
          z.string(),
          z.union([
            z.string(),
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            z.boolean(),
            z.object({}),
          ]),
        )
        .exactOptional(),
      state: z
        .enum(['created', 'errored', 'setup-pending', 'setup', 'pending'])
        .meta({ description: 'The current state of the pipeline.' }),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date and time the pipeline was created.' }),
      warnings: z
        .array(
          z
            .object({
              type: z.string().meta({ description: 'The type of warning.' }),
              message: z.string().meta({ description: 'A human-readable warning message.' }),
              description: z
                .string()
                .meta({ description: 'A short description of the warning type.' }),
              url: z
                .string()
                .meta({ description: 'A URL with more information about the warning.' })
                .exactOptional(),
            })
            .meta({ description: 'A warning with a type and message.' }),
        )
        .meta({ description: 'A sequence of warnings that have occurred within the pipeline.' }),
      trigger: z
        .object({
          type: z
            .enum(['scheduled_pipeline', 'explicit', 'api', 'webhook'])
            .meta({ description: 'The type of trigger.' }),
          received_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The date and time the trigger was received.' }),
          actor: z
            .object({
              login: z
                .string()
                .meta({ description: 'The login information for the user on the VCS.' }),
              avatar_url: z.string().meta({ description: "URL to the user's avatar on the VCS" }),
            })
            .meta({ description: 'The user who triggered the Pipeline.' }),
        })
        .meta({ description: 'A summary of the trigger.' }),
      vcs: z
        .object({
          provider_name: z
            .string()
            .meta({
              description: 'Name of the VCS provider (e.g. GitHub, Bitbucket).',
              examples: ['GitHub'],
            }),
          target_repository_url: z
            .string()
            .meta({
              description:
                'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
              examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
            }),
          branch: z
            .string()
            .meta({
              description:
                'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
              examples: ['feature/design-new-api'],
            })
            .exactOptional(),
          review_id: z
            .string()
            .meta({ description: 'The code review id.', examples: ['123'] })
            .exactOptional(),
          review_url: z
            .string()
            .meta({
              description: 'The code review URL.',
              examples: ['https://github.com/CircleCI-Public/api-preview-docs/pull/123'],
            })
            .exactOptional(),
          revision: z
            .string()
            .meta({
              description: 'The code revision the pipeline ran.',
              examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
            }),
          tag: z
            .string()
            .meta({
              description:
                'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
              examples: ['v3.1.4159'],
            })
            .exactOptional(),
          commit: z
            .object({
              subject: z.string().meta({ description: 'The subject of the commit message.' }),
              body: z.string().meta({ description: 'The body of the commit message.' }),
            })
            .meta({ description: 'The latest commit in the pipeline.' })
            .exactOptional(),
          origin_repository_url: z
            .string()
            .meta({
              description:
                'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
              examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
            }),
        })
        .meta({ description: 'VCS information for the pipeline.' })
        .exactOptional(),
    })
    .meta({ description: 'A pipeline response.' }),
})

export const getPipelinePipelineIdConfigHandler = defineHandler({
  param: z.object({ 'pipeline-id': z.uuid() }),
  response: z
    .object({
      source: z
        .string()
        .meta({
          description:
            'The source configuration for the pipeline, before any config compilation has been performed. If there is no config, then this field will be empty.',
        }),
      compiled: z
        .string()
        .meta({
          description:
            "The compiled configuration for the pipeline, after all orb expansion has been performed. If there were errors processing the pipeline's configuration, then this field may be empty.",
        }),
      'setup-config': z
        .string()
        .meta({
          description:
            "The setup configuration for the pipeline used for Setup Workflows. If there were errors processing the pipeline's configuration or if setup workflows are not enabled, then this field should not exist",
        })
        .exactOptional(),
      'compiled-setup-config': z
        .string()
        .meta({
          description:
            "The compiled setup configuration for the pipeline, after all orb expansion has been performed. If there were errors processing the pipeline's setup workflows, then this field may be empty.",
        })
        .exactOptional(),
    })
    .meta({ description: 'The configuration strings for the pipeline.' }),
})

export const getPipelinePipelineIdWorkflowHandler = defineHandler({
  param: z.object({ 'pipeline-id': z.uuid() }),
  query: z.object({ 'page-token': z.string().exactOptional() }),
  response: z
    .object({
      items: z
        .array(
          z
            .object({
              pipeline_id: z
                .uuid()
                .meta({
                  description: 'The ID of the pipeline this workflow belongs to.',
                  examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
                }),
              canceled_by: z.uuid().exactOptional(),
              id: z.uuid().meta({ description: 'The unique ID of the workflow.' }),
              auto_rerun_number: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(1n))
                .meta({
                  description:
                    'Present if this workflow was auto-rerun from a previous workflow. The Nth auto-rerun workflow will have auto_rerun_number N',
                  examples: [1],
                })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'The name of the workflow.', examples: ['build-and-test'] }),
              project_slug: z
                .string()
                .meta({
                  description: 'The project-slug for the pipeline this workflow belongs to.',
                  examples: ['gh/CircleCI-Public/api-preview-docs'],
                }),
              errored_by: z.uuid().exactOptional(),
              tag: z
                .literal('setup')
                .meta({ description: 'Tag used for the workflow', examples: ['setup'] })
                .exactOptional(),
              status: z
                .enum([
                  'success',
                  'running',
                  'not_run',
                  'failed',
                  'error',
                  'failing',
                  'on_hold',
                  'canceled',
                  'unauthorized',
                ])
                .meta({ description: 'The current status of the workflow.' }),
              started_by: z.uuid(),
              max_auto_reruns: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(1n))
                .meta({
                  description: 'The maximum number of auto reruns specified for the workflow.',
                  examples: [5],
                })
                .exactOptional(),
              pipeline_number: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description: 'The number of the pipeline this workflow belongs to.',
                  examples: [25],
                }),
              created_at: z.iso
                .datetime({ offset: true })
                .meta({ description: 'The date and time the workflow was created.' }),
              stopped_at: z.iso
                .datetime({ offset: true })
                .meta({ description: 'The date and time the workflow stopped.' }),
            })
            .meta({ description: 'A workflow' }),
        )
        .meta({ description: 'A list of workflows.' }),
      next_page_token: z
        .string()
        .meta({
          description:
            'A token to pass as a `page-token` query parameter to return the next page of results.',
        }),
    })
    .meta({ description: 'A list of workflows and associated pagination token.' }),
})

export const getPipelinePipelineIdValuesHandler = defineHandler({
  param: z.object({ pipeline_id: z.uuid() }),
  response: PipelineValuesSchema,
})

export const getProjectProjectSlugHandler = defineHandler({
  param: z.object({ 'project-slug': z.string() }),
  response: z
    .object({
      slug: z
        .string()
        .meta({
          description:
            'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
          examples: ['gh/CircleCI-Public/api-preview-docs'],
        }),
      name: z
        .string()
        .meta({ description: 'The name of the project', examples: ['api-preview-docs'] }),
      id: z.uuid(),
      organization_name: z
        .string()
        .meta({
          description: 'The name of the organization the project belongs to',
          examples: ['CircleCI-Public'],
        }),
      organization_slug: z
        .string()
        .meta({
          description: 'The slug of the organization the project belongs to',
          examples: ['gh/CircleCI-Public'],
        }),
      organization_id: z
        .uuid()
        .meta({
          description: 'The id of the organization the project belongs to',
          examples: ['ec6887ec-7d44-4b31-b468-7e552408ee32'],
        }),
      vcs_info: z
        .object({
          vcs_url: z
            .string()
            .meta({
              description: "URL to the repository hosting the project's code",
              examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
            }),
          provider: z
            .enum(['Bitbucket', 'CircleCI', 'GitHub'])
            .meta({ description: 'The VCS provider' }),
          default_branch: z.string().meta({ examples: ['main'] }),
        })
        .meta({ description: 'Information about the VCS that hosts the project source code.' }),
    })
    .meta({ description: 'NOTE: The definition of Project is subject to change.' }),
})

export const deleteProjectProjectSlugHandler = defineHandler({
  param: z.object({ 'project-slug': z.string() }),
  response: z
    .object({ message: z.string().meta({ description: 'A human-readable message' }) })
    .meta({ description: 'message response' }),
})

export const getProjectProjectSlugCheckoutKeyHandler = defineHandler({
  param: z.object({ 'project-slug': z.string() }),
  query: z.object({ digest: z.enum(['sha256', 'md5']).exactOptional() }),
  response: z.object({
    items: z.array(
      z
        .object({
          'public-key': z
            .string()
            .meta({ description: 'A public SSH key.', examples: ['ssh-rsa ...'] }),
          type: z
            .enum(['deploy-key', 'github-user-key'])
            .meta({
              description:
                'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
              examples: ['deploy-key'],
            }),
          fingerprint: z
            .string()
            .meta({
              description: 'An SSH key fingerprint.',
              examples: ['c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f'],
            }),
          preferred: z
            .boolean()
            .meta({
              description: 'A boolean value that indicates if this key is preferred.',
              examples: [true],
            }),
          'created-at': z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The date and time the checkout key was created.',
              examples: ['2015-09-21T17:29:21.042Z'],
            }),
        })
        .meta({ description: 'A checkout key' }),
    ),
    next_page_token: z
      .string()
      .meta({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
  }),
})

export const postProjectProjectSlugCheckoutKeyHandler = defineHandler({
  param: z.object({ 'project-slug': z.string() }),
  json: z.object({
    type: z
      .enum(['user-key', 'deploy-key'])
      .meta({
        description:
          'The type of checkout key to create. This may be either `deploy-key` or `user-key`.',
        examples: ['deploy-key'],
      }),
  }),
  response: z
    .object({
      'public-key': z
        .string()
        .meta({ description: 'A public SSH key.', examples: ['ssh-rsa ...'] }),
      type: z
        .enum(['deploy-key', 'github-user-key'])
        .meta({
          description:
            'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
          examples: ['deploy-key'],
        }),
      fingerprint: z
        .string()
        .meta({
          description: 'An SSH key fingerprint.',
          examples: ['c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f'],
        }),
      preferred: z
        .boolean()
        .meta({
          description: 'A boolean value that indicates if this key is preferred.',
          examples: [true],
        }),
      'created-at': z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The date and time the checkout key was created.',
          examples: ['2015-09-21T17:29:21.042Z'],
        }),
    })
    .meta({ description: 'A checkout key' }),
})

export const getProjectProjectSlugCheckoutKeyFingerprintHandler = defineHandler({
  param: z.object({ 'project-slug': z.string(), fingerprint: z.string() }),
  response: z
    .object({
      'public-key': z
        .string()
        .meta({ description: 'A public SSH key.', examples: ['ssh-rsa ...'] }),
      type: z
        .enum(['deploy-key', 'github-user-key'])
        .meta({
          description:
            'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
          examples: ['deploy-key'],
        }),
      fingerprint: z
        .string()
        .meta({
          description: 'An SSH key fingerprint.',
          examples: ['c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f'],
        }),
      preferred: z
        .boolean()
        .meta({
          description: 'A boolean value that indicates if this key is preferred.',
          examples: [true],
        }),
      'created-at': z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The date and time the checkout key was created.',
          examples: ['2015-09-21T17:29:21.042Z'],
        }),
    })
    .meta({ description: 'A checkout key' }),
})

export const deleteProjectProjectSlugCheckoutKeyFingerprintHandler = defineHandler({
  param: z.object({ 'project-slug': z.string(), fingerprint: z.string() }),
  response: z
    .object({ message: z.string().meta({ description: 'A human-readable message' }) })
    .meta({ description: 'message response' }),
})

export const getProjectProjectSlugEnvvarHandler = defineHandler({
  param: z.object({ 'project-slug': z.string() }),
  response: z.object({
    items: z.array(
      z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the environment variable.', examples: ['foo'] }),
          value: z
            .string()
            .meta({
              description: 'The value of the environment variable.',
              examples: ['xxxx1234'],
            }),
          'created-at': z
            .any()
            .meta({
              description: 'The creation timestamp of the environment variable.',
              examples: ['#joda/inst 2023-04-14T21:20:14+0000'],
            })
            .exactOptional(),
        })
        .meta({
          description:
            'An environment variable is a map containing a value and an optional timestamp.',
        }),
    ),
    next_page_token: z
      .string()
      .meta({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
  }),
})

export const postProjectProjectSlugEnvvarHandler = defineHandler({
  param: z.object({ 'project-slug': z.string() }),
  json: z
    .object({
      name: z
        .string()
        .meta({ description: 'The name of the environment variable.', examples: ['foo'] }),
      value: z
        .string()
        .meta({ description: 'The value of the environment variable.', examples: ['xxxx1234'] }),
    })
    .meta({ description: 'An environment variable request requires a name and a value' }),
  response: z
    .object({
      name: z
        .string()
        .meta({ description: 'The name of the environment variable.', examples: ['foo'] }),
      value: z
        .string()
        .meta({ description: 'The value of the environment variable.', examples: ['xxxx1234'] }),
      'created-at': z
        .any()
        .meta({
          description: 'The creation timestamp of the environment variable.',
          examples: ['#joda/inst 2023-04-14T21:20:14+0000'],
        })
        .exactOptional(),
    })
    .meta({
      description: 'An environment variable is a map containing a value and an optional timestamp.',
    }),
})

export const getProjectProjectSlugEnvvarNameHandler = defineHandler({
  param: z.object({ 'project-slug': z.string(), name: z.string() }),
  response: z
    .object({
      name: z
        .string()
        .meta({ description: 'The name of the environment variable.', examples: ['foo'] }),
      value: z
        .string()
        .meta({ description: 'The value of the environment variable.', examples: ['xxxx1234'] }),
      'created-at': z
        .any()
        .meta({
          description: 'The creation timestamp of the environment variable.',
          examples: ['#joda/inst 2023-04-14T21:20:14+0000'],
        })
        .exactOptional(),
    })
    .meta({
      description: 'An environment variable is a map containing a value and an optional timestamp.',
    }),
})

export const deleteProjectProjectSlugEnvvarNameHandler = defineHandler({
  param: z.object({ 'project-slug': z.string(), name: z.string() }),
  response: z
    .object({ message: z.string().meta({ description: 'A human-readable message' }) })
    .meta({ description: 'message response' }),
})

export const postProjectProjectSlugJobJobNumberCancelHandler = defineHandler({
  param: z.object({ 'job-number': z.any(), 'project-slug': z.string() }),
  response: z
    .object({ message: z.string().meta({ description: 'A human-readable message' }) })
    .meta({ description: 'message response' }),
})

export const getProjectProjectSlugPipelineHandler = defineHandler({
  param: z.object({ 'project-slug': z.string() }),
  query: z.object({ branch: z.string().exactOptional(), 'page-token': z.string().exactOptional() }),
  response: z
    .object({
      items: z.array(
        z
          .object({
            id: z
              .uuid()
              .meta({
                description: 'The unique ID of the pipeline.',
                examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
              }),
            errors: z
              .array(
                z
                  .object({
                    type: z
                      .enum([
                        'config',
                        'invalid-trigger-setup',
                        'config-fetch',
                        'timeout',
                        'permission',
                        'other',
                        'trigger-rule',
                        'plan',
                      ])
                      .meta({ description: 'The type of error.' }),
                    message: z.string().meta({ description: 'A human-readable error message.' }),
                  })
                  .meta({ description: 'An error with a type and message.' }),
              )
              .meta({
                description: 'A sequence of errors that have occurred within the pipeline.',
              }),
            project_slug: z
              .string()
              .meta({
                description: 'The project-slug for the pipeline.',
                examples: ['gh/CircleCI-Public/api-preview-docs'],
              }),
            updated_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'The date and time the pipeline was last updated.' })
              .exactOptional(),
            number: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The number of the pipeline.', examples: [25] }),
            trigger_parameters: z
              .record(
                z.string(),
                z.union([
                  z.string(),
                  z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64()),
                  z.boolean(),
                  z.object({}),
                ]),
              )
              .exactOptional(),
            state: z
              .enum(['created', 'errored', 'setup-pending', 'setup', 'pending'])
              .meta({ description: 'The current state of the pipeline.' }),
            created_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'The date and time the pipeline was created.' }),
            warnings: z
              .array(
                z
                  .object({
                    type: z.string().meta({ description: 'The type of warning.' }),
                    message: z.string().meta({ description: 'A human-readable warning message.' }),
                    description: z
                      .string()
                      .meta({ description: 'A short description of the warning type.' }),
                    url: z
                      .string()
                      .meta({ description: 'A URL with more information about the warning.' })
                      .exactOptional(),
                  })
                  .meta({ description: 'A warning with a type and message.' }),
              )
              .meta({
                description: 'A sequence of warnings that have occurred within the pipeline.',
              }),
            trigger: z
              .object({
                type: z
                  .enum(['scheduled_pipeline', 'explicit', 'api', 'webhook'])
                  .meta({ description: 'The type of trigger.' }),
                received_at: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'The date and time the trigger was received.' }),
                actor: z
                  .object({
                    login: z
                      .string()
                      .meta({ description: 'The login information for the user on the VCS.' }),
                    avatar_url: z
                      .string()
                      .meta({ description: "URL to the user's avatar on the VCS" }),
                  })
                  .meta({ description: 'The user who triggered the Pipeline.' }),
              })
              .meta({ description: 'A summary of the trigger.' }),
            vcs: z
              .object({
                provider_name: z
                  .string()
                  .meta({
                    description: 'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                    examples: ['GitHub'],
                  }),
                target_repository_url: z
                  .string()
                  .meta({
                    description:
                      'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                    examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                  }),
                branch: z
                  .string()
                  .meta({
                    description:
                      'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                    examples: ['feature/design-new-api'],
                  })
                  .exactOptional(),
                review_id: z
                  .string()
                  .meta({ description: 'The code review id.', examples: ['123'] })
                  .exactOptional(),
                review_url: z
                  .string()
                  .meta({
                    description: 'The code review URL.',
                    examples: ['https://github.com/CircleCI-Public/api-preview-docs/pull/123'],
                  })
                  .exactOptional(),
                revision: z
                  .string()
                  .meta({
                    description: 'The code revision the pipeline ran.',
                    examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
                  }),
                tag: z
                  .string()
                  .meta({
                    description:
                      'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                    examples: ['v3.1.4159'],
                  })
                  .exactOptional(),
                commit: z
                  .object({
                    subject: z.string().meta({ description: 'The subject of the commit message.' }),
                    body: z.string().meta({ description: 'The body of the commit message.' }),
                  })
                  .meta({ description: 'The latest commit in the pipeline.' })
                  .exactOptional(),
                origin_repository_url: z
                  .string()
                  .meta({
                    description:
                      'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                    examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                  }),
              })
              .meta({ description: 'VCS information for the pipeline.' })
              .exactOptional(),
          })
          .meta({ description: 'A pipeline response.' }),
      ),
      next_page_token: z
        .string()
        .meta({
          description:
            'A token to pass as a `page-token` query parameter to return the next page of results.',
        }),
    })
    .meta({ description: 'List of pipelines' }),
})

export const postProjectProjectSlugPipelineHandler = defineHandler({
  param: z.object({ 'project-slug': z.string() }),
  json: z
    .object({
      branch: z
        .string()
        .meta({
          description:
            'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
          examples: ['feature/design-new-api'],
        })
        .exactOptional(),
      tag: z
        .string()
        .meta({
          description:
            'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
          examples: ['v3.1.4159'],
        })
        .exactOptional(),
      parameters: z
        .record(z.string(), z.union([z.int(), z.string(), z.boolean()]))
        .meta({
          description:
            'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
          examples: [{ deploy_prod: true }],
        })
        .exactOptional(),
    })
    .meta({ description: 'The information you can supply when triggering a pipeline.' }),
  response: z
    .object({
      id: z
        .uuid()
        .meta({
          description: 'The unique ID of the pipeline.',
          examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
        }),
      state: z
        .enum(['created', 'errored', 'setup-pending', 'setup', 'pending'])
        .meta({ description: 'The current state of the pipeline.' }),
      number: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The number of the pipeline.', examples: [25] }),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date and time the pipeline was created.' }),
    })
    .meta({ description: 'A pipeline creation response.' }),
})

export const getProjectProjectSlugPipelineMineHandler = defineHandler({
  param: z.object({ 'project-slug': z.string() }),
  query: z.object({ 'page-token': z.string().exactOptional() }),
  response: z
    .object({
      items: z.array(
        z
          .object({
            id: z
              .uuid()
              .meta({
                description: 'The unique ID of the pipeline.',
                examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
              }),
            errors: z
              .array(
                z
                  .object({
                    type: z
                      .enum([
                        'config',
                        'invalid-trigger-setup',
                        'config-fetch',
                        'timeout',
                        'permission',
                        'other',
                        'trigger-rule',
                        'plan',
                      ])
                      .meta({ description: 'The type of error.' }),
                    message: z.string().meta({ description: 'A human-readable error message.' }),
                  })
                  .meta({ description: 'An error with a type and message.' }),
              )
              .meta({
                description: 'A sequence of errors that have occurred within the pipeline.',
              }),
            project_slug: z
              .string()
              .meta({
                description: 'The project-slug for the pipeline.',
                examples: ['gh/CircleCI-Public/api-preview-docs'],
              }),
            updated_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'The date and time the pipeline was last updated.' })
              .exactOptional(),
            number: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'The number of the pipeline.', examples: [25] }),
            trigger_parameters: z
              .record(
                z.string(),
                z.union([
                  z.string(),
                  z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64()),
                  z.boolean(),
                  z.object({}),
                ]),
              )
              .exactOptional(),
            state: z
              .enum(['created', 'errored', 'setup-pending', 'setup', 'pending'])
              .meta({ description: 'The current state of the pipeline.' }),
            created_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'The date and time the pipeline was created.' }),
            warnings: z
              .array(
                z
                  .object({
                    type: z.string().meta({ description: 'The type of warning.' }),
                    message: z.string().meta({ description: 'A human-readable warning message.' }),
                    description: z
                      .string()
                      .meta({ description: 'A short description of the warning type.' }),
                    url: z
                      .string()
                      .meta({ description: 'A URL with more information about the warning.' })
                      .exactOptional(),
                  })
                  .meta({ description: 'A warning with a type and message.' }),
              )
              .meta({
                description: 'A sequence of warnings that have occurred within the pipeline.',
              }),
            trigger: z
              .object({
                type: z
                  .enum(['scheduled_pipeline', 'explicit', 'api', 'webhook'])
                  .meta({ description: 'The type of trigger.' }),
                received_at: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'The date and time the trigger was received.' }),
                actor: z
                  .object({
                    login: z
                      .string()
                      .meta({ description: 'The login information for the user on the VCS.' }),
                    avatar_url: z
                      .string()
                      .meta({ description: "URL to the user's avatar on the VCS" }),
                  })
                  .meta({ description: 'The user who triggered the Pipeline.' }),
              })
              .meta({ description: 'A summary of the trigger.' }),
            vcs: z
              .object({
                provider_name: z
                  .string()
                  .meta({
                    description: 'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                    examples: ['GitHub'],
                  }),
                target_repository_url: z
                  .string()
                  .meta({
                    description:
                      'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                    examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                  }),
                branch: z
                  .string()
                  .meta({
                    description:
                      'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                    examples: ['feature/design-new-api'],
                  })
                  .exactOptional(),
                review_id: z
                  .string()
                  .meta({ description: 'The code review id.', examples: ['123'] })
                  .exactOptional(),
                review_url: z
                  .string()
                  .meta({
                    description: 'The code review URL.',
                    examples: ['https://github.com/CircleCI-Public/api-preview-docs/pull/123'],
                  })
                  .exactOptional(),
                revision: z
                  .string()
                  .meta({
                    description: 'The code revision the pipeline ran.',
                    examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
                  }),
                tag: z
                  .string()
                  .meta({
                    description:
                      'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                    examples: ['v3.1.4159'],
                  })
                  .exactOptional(),
                commit: z
                  .object({
                    subject: z.string().meta({ description: 'The subject of the commit message.' }),
                    body: z.string().meta({ description: 'The body of the commit message.' }),
                  })
                  .meta({ description: 'The latest commit in the pipeline.' })
                  .exactOptional(),
                origin_repository_url: z
                  .string()
                  .meta({
                    description:
                      'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                    examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                  }),
              })
              .meta({ description: 'VCS information for the pipeline.' })
              .exactOptional(),
          })
          .meta({ description: 'A pipeline response.' }),
      ),
      next_page_token: z
        .string()
        .meta({
          description:
            'A token to pass as a `page-token` query parameter to return the next page of results.',
        }),
    })
    .meta({ description: 'List of pipelines' }),
})

export const getProjectProjectSlugPipelinePipelineNumberHandler = defineHandler({
  param: z.object({ 'project-slug': z.string(), 'pipeline-number': z.any() }),
  response: z
    .object({
      id: z
        .uuid()
        .meta({
          description: 'The unique ID of the pipeline.',
          examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
        }),
      errors: z
        .array(
          z
            .object({
              type: z
                .enum([
                  'config',
                  'invalid-trigger-setup',
                  'config-fetch',
                  'timeout',
                  'permission',
                  'other',
                  'trigger-rule',
                  'plan',
                ])
                .meta({ description: 'The type of error.' }),
              message: z.string().meta({ description: 'A human-readable error message.' }),
            })
            .meta({ description: 'An error with a type and message.' }),
        )
        .meta({ description: 'A sequence of errors that have occurred within the pipeline.' }),
      project_slug: z
        .string()
        .meta({
          description: 'The project-slug for the pipeline.',
          examples: ['gh/CircleCI-Public/api-preview-docs'],
        }),
      updated_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date and time the pipeline was last updated.' })
        .exactOptional(),
      number: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The number of the pipeline.', examples: [25] }),
      trigger_parameters: z
        .record(
          z.string(),
          z.union([
            z.string(),
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            z.boolean(),
            z.object({}),
          ]),
        )
        .exactOptional(),
      state: z
        .enum(['created', 'errored', 'setup-pending', 'setup', 'pending'])
        .meta({ description: 'The current state of the pipeline.' }),
      created_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date and time the pipeline was created.' }),
      warnings: z
        .array(
          z
            .object({
              type: z.string().meta({ description: 'The type of warning.' }),
              message: z.string().meta({ description: 'A human-readable warning message.' }),
              description: z
                .string()
                .meta({ description: 'A short description of the warning type.' }),
              url: z
                .string()
                .meta({ description: 'A URL with more information about the warning.' })
                .exactOptional(),
            })
            .meta({ description: 'A warning with a type and message.' }),
        )
        .meta({ description: 'A sequence of warnings that have occurred within the pipeline.' }),
      trigger: z
        .object({
          type: z
            .enum(['scheduled_pipeline', 'explicit', 'api', 'webhook'])
            .meta({ description: 'The type of trigger.' }),
          received_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The date and time the trigger was received.' }),
          actor: z
            .object({
              login: z
                .string()
                .meta({ description: 'The login information for the user on the VCS.' }),
              avatar_url: z.string().meta({ description: "URL to the user's avatar on the VCS" }),
            })
            .meta({ description: 'The user who triggered the Pipeline.' }),
        })
        .meta({ description: 'A summary of the trigger.' }),
      vcs: z
        .object({
          provider_name: z
            .string()
            .meta({
              description: 'Name of the VCS provider (e.g. GitHub, Bitbucket).',
              examples: ['GitHub'],
            }),
          target_repository_url: z
            .string()
            .meta({
              description:
                'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
              examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
            }),
          branch: z
            .string()
            .meta({
              description:
                'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
              examples: ['feature/design-new-api'],
            })
            .exactOptional(),
          review_id: z
            .string()
            .meta({ description: 'The code review id.', examples: ['123'] })
            .exactOptional(),
          review_url: z
            .string()
            .meta({
              description: 'The code review URL.',
              examples: ['https://github.com/CircleCI-Public/api-preview-docs/pull/123'],
            })
            .exactOptional(),
          revision: z
            .string()
            .meta({
              description: 'The code revision the pipeline ran.',
              examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
            }),
          tag: z
            .string()
            .meta({
              description:
                'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
              examples: ['v3.1.4159'],
            })
            .exactOptional(),
          commit: z
            .object({
              subject: z.string().meta({ description: 'The subject of the commit message.' }),
              body: z.string().meta({ description: 'The body of the commit message.' }),
            })
            .meta({ description: 'The latest commit in the pipeline.' })
            .exactOptional(),
          origin_repository_url: z
            .string()
            .meta({
              description:
                'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
              examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
            }),
        })
        .meta({ description: 'VCS information for the pipeline.' })
        .exactOptional(),
    })
    .meta({ description: 'A pipeline response.' }),
})

export const getProjectProjectSlugScheduleHandler = defineHandler({
  param: z.object({ 'project-slug': z.string() }),
  query: z.object({ 'page-token': z.string().exactOptional() }),
  response: z
    .object({
      items: z.array(
        z
          .object({
            id: z.uuid().meta({ description: 'The unique ID of the schedule.' }),
            timetable: z
              .union([
                z.object({
                  'per-hour': z
                    .int()
                    .meta({
                      description:
                        'Number of times a schedule triggers per hour, value must be between 1 and 60',
                    }),
                  'hours-of-day': z
                    .array(
                      z
                        .int()
                        .meta({
                          description: 'Hour in a day in UTC, value must be between 0 and 24',
                        }),
                    )
                    .meta({ description: 'Hours in a day in which the schedule triggers.' }),
                  'days-of-week': z
                    .array(
                      z
                        .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                        .meta({ description: 'Day in a week, in three letters format' }),
                    )
                    .meta({ description: 'Days in a week in which the schedule triggers.' }),
                  'days-of-month': z
                    .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
                    .meta({
                      description:
                        'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                    })
                    .exactOptional(),
                  months: z
                    .array(
                      z
                        .enum([
                          'MAR',
                          'NOV',
                          'DEC',
                          'JUN',
                          'MAY',
                          'OCT',
                          'FEB',
                          'APR',
                          'SEP',
                          'AUG',
                          'JAN',
                          'JUL',
                        ])
                        .meta({ description: 'Month, in three letters format.' }),
                    )
                    .meta({ description: 'Months in which the schedule triggers.' })
                    .exactOptional(),
                }),
                z.object({
                  'per-hour': z
                    .int()
                    .meta({
                      description:
                        'Number of times a schedule triggers per hour, value must be between 1 and 60',
                    }),
                  'hours-of-day': z
                    .array(
                      z
                        .int()
                        .meta({
                          description: 'Hour in a day in UTC, value must be between 0 and 24',
                        }),
                    )
                    .meta({ description: 'Hours in a day in which the schedule triggers.' }),
                  'days-of-month': z
                    .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
                    .meta({
                      description:
                        'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                    }),
                  'days-of-week': z
                    .array(
                      z
                        .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                        .meta({ description: 'Day in a week, in three letters format' }),
                    )
                    .meta({ description: 'Days in a week in which the schedule triggers.' })
                    .exactOptional(),
                  months: z
                    .array(
                      z
                        .enum([
                          'MAR',
                          'NOV',
                          'DEC',
                          'JUN',
                          'MAY',
                          'OCT',
                          'FEB',
                          'APR',
                          'SEP',
                          'AUG',
                          'JAN',
                          'JUL',
                        ])
                        .meta({ description: 'Month, in three letters format.' }),
                    )
                    .meta({ description: 'Months in which the schedule triggers.' })
                    .exactOptional(),
                }),
              ])
              .meta({ description: 'Timetable that specifies when a schedule triggers.' }),
            'updated-at': z.iso
              .datetime({ offset: true })
              .meta({ description: 'The date and time the pipeline was last updated.' }),
            name: z.string().meta({ description: 'Name of the schedule.' }),
            'created-at': z.iso
              .datetime({ offset: true })
              .meta({ description: 'The date and time the pipeline was created.' }),
            'project-slug': z
              .string()
              .meta({
                description: 'The project-slug for the schedule',
                examples: ['gh/CircleCI-Public/api-preview-docs'],
              }),
            parameters: z
              .record(z.string(), z.union([z.int(), z.string(), z.boolean()]))
              .meta({
                description:
                  'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
                examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
              }),
            actor: z
              .object({
                avatar_url: z.string().meta({ description: "URL to the user's avatar on the VCS" }),
                id: z.uuid().meta({ description: 'The unique ID of the user.' }),
                login: z
                  .string()
                  .meta({ description: 'The login information for the user on the VCS.' }),
                name: z.string().meta({ description: 'The name of the user.' }),
              })
              .meta({ description: 'The attribution actor who will run the scheduled pipeline.' }),
            description: z.string().meta({ description: 'Description of the schedule.' }),
          })
          .meta({ description: 'A schedule response' }),
      ),
      next_page_token: z
        .string()
        .meta({
          description:
            'A token to pass as a `page-token` query parameter to return the next page of results.',
        }),
    })
    .meta({ description: 'A sequence of schedules' }),
})

export const postProjectProjectSlugScheduleHandler = defineHandler({
  param: z.object({ 'project-slug': z.string() }),
  json: z
    .object({
      name: z.string().meta({ description: 'Name of the schedule.' }),
      timetable: z
        .union([
          z.object({
            'per-hour': z
              .int()
              .meta({
                description:
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
              }),
            'hours-of-day': z
              .array(
                z
                  .int()
                  .meta({ description: 'Hour in a day in UTC, value must be between 0 and 24' }),
              )
              .meta({ description: 'Hours in a day in which the schedule triggers.' }),
            'days-of-week': z
              .array(
                z
                  .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                  .meta({ description: 'Day in a week, in three letters format' }),
              )
              .meta({ description: 'Days in a week in which the schedule triggers.' }),
            'days-of-month': z
              .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
              .meta({
                description:
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              })
              .exactOptional(),
            months: z
              .array(
                z
                  .enum([
                    'MAR',
                    'NOV',
                    'DEC',
                    'JUN',
                    'MAY',
                    'OCT',
                    'FEB',
                    'APR',
                    'SEP',
                    'AUG',
                    'JAN',
                    'JUL',
                  ])
                  .meta({ description: 'Month, in three letters format.' }),
              )
              .meta({ description: 'Months in which the schedule triggers.' })
              .exactOptional(),
          }),
          z.object({
            'per-hour': z
              .int()
              .meta({
                description:
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
              }),
            'hours-of-day': z
              .array(
                z
                  .int()
                  .meta({ description: 'Hour in a day in UTC, value must be between 0 and 24' }),
              )
              .meta({ description: 'Hours in a day in which the schedule triggers.' }),
            'days-of-month': z
              .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
              .meta({
                description:
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              }),
            'days-of-week': z
              .array(
                z
                  .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                  .meta({ description: 'Day in a week, in three letters format' }),
              )
              .meta({ description: 'Days in a week in which the schedule triggers.' })
              .exactOptional(),
            months: z
              .array(
                z
                  .enum([
                    'MAR',
                    'NOV',
                    'DEC',
                    'JUN',
                    'MAY',
                    'OCT',
                    'FEB',
                    'APR',
                    'SEP',
                    'AUG',
                    'JAN',
                    'JUL',
                  ])
                  .meta({ description: 'Month, in three letters format.' }),
              )
              .meta({ description: 'Months in which the schedule triggers.' })
              .exactOptional(),
          }),
        ])
        .meta({ description: 'Timetable that specifies when a schedule triggers.' }),
      'attribution-actor': z
        .enum(['current', 'system'])
        .meta({
          description: 'The attribution-actor of the scheduled pipeline.',
          examples: ['current'],
        }),
      parameters: z
        .record(z.string(), z.union([z.int(), z.string(), z.boolean()]))
        .meta({
          description:
            'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
          examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
        }),
      description: z.string().meta({ description: 'Description of the schedule.' }).exactOptional(),
    })
    .meta({ description: 'The parameters for a create schedule request' }),
  response: z
    .object({
      id: z.uuid().meta({ description: 'The unique ID of the schedule.' }),
      timetable: z
        .union([
          z.object({
            'per-hour': z
              .int()
              .meta({
                description:
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
              }),
            'hours-of-day': z
              .array(
                z
                  .int()
                  .meta({ description: 'Hour in a day in UTC, value must be between 0 and 24' }),
              )
              .meta({ description: 'Hours in a day in which the schedule triggers.' }),
            'days-of-week': z
              .array(
                z
                  .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                  .meta({ description: 'Day in a week, in three letters format' }),
              )
              .meta({ description: 'Days in a week in which the schedule triggers.' }),
            'days-of-month': z
              .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
              .meta({
                description:
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              })
              .exactOptional(),
            months: z
              .array(
                z
                  .enum([
                    'MAR',
                    'NOV',
                    'DEC',
                    'JUN',
                    'MAY',
                    'OCT',
                    'FEB',
                    'APR',
                    'SEP',
                    'AUG',
                    'JAN',
                    'JUL',
                  ])
                  .meta({ description: 'Month, in three letters format.' }),
              )
              .meta({ description: 'Months in which the schedule triggers.' })
              .exactOptional(),
          }),
          z.object({
            'per-hour': z
              .int()
              .meta({
                description:
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
              }),
            'hours-of-day': z
              .array(
                z
                  .int()
                  .meta({ description: 'Hour in a day in UTC, value must be between 0 and 24' }),
              )
              .meta({ description: 'Hours in a day in which the schedule triggers.' }),
            'days-of-month': z
              .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
              .meta({
                description:
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              }),
            'days-of-week': z
              .array(
                z
                  .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                  .meta({ description: 'Day in a week, in three letters format' }),
              )
              .meta({ description: 'Days in a week in which the schedule triggers.' })
              .exactOptional(),
            months: z
              .array(
                z
                  .enum([
                    'MAR',
                    'NOV',
                    'DEC',
                    'JUN',
                    'MAY',
                    'OCT',
                    'FEB',
                    'APR',
                    'SEP',
                    'AUG',
                    'JAN',
                    'JUL',
                  ])
                  .meta({ description: 'Month, in three letters format.' }),
              )
              .meta({ description: 'Months in which the schedule triggers.' })
              .exactOptional(),
          }),
        ])
        .meta({ description: 'Timetable that specifies when a schedule triggers.' }),
      'updated-at': z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date and time the pipeline was last updated.' }),
      name: z.string().meta({ description: 'Name of the schedule.' }),
      'created-at': z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date and time the pipeline was created.' }),
      'project-slug': z
        .string()
        .meta({
          description: 'The project-slug for the schedule',
          examples: ['gh/CircleCI-Public/api-preview-docs'],
        }),
      parameters: z
        .record(z.string(), z.union([z.int(), z.string(), z.boolean()]))
        .meta({
          description:
            'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
          examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
        }),
      actor: z
        .object({
          avatar_url: z.string().meta({ description: "URL to the user's avatar on the VCS" }),
          id: z.uuid().meta({ description: 'The unique ID of the user.' }),
          login: z.string().meta({ description: 'The login information for the user on the VCS.' }),
          name: z.string().meta({ description: 'The name of the user.' }),
        })
        .meta({ description: 'The attribution actor who will run the scheduled pipeline.' }),
      description: z.string().meta({ description: 'Description of the schedule.' }),
    })
    .meta({ description: 'A schedule response' }),
})

export const getProjectProviderOrganizationProjectSettingsHandler = defineHandler({
  param: z.object({
    provider: z.enum(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
    organization: z.string(),
    project: z.string(),
  }),
  response: ProjectSettingsSchema,
})

export const patchProjectProviderOrganizationProjectSettingsHandler = defineHandler({
  param: z.object({
    provider: z.enum(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
    organization: z.string(),
    project: z.string(),
  }),
  json: ProjectSettingsSchema,
  response: ProjectSettingsSchema,
})

export const postProjectProviderOrganizationProjectPipelineRunHandler = defineHandler({
  param: z.object({
    provider: z.enum(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
    organization: z.string(),
    project: z.string(),
  }),
  json: TriggerPipelineRequestSchema,
  response: z.union([PipelineNotTriggeredResponseSchema, PipelineTriggeredResponseSchema]),
})

export const getScheduleScheduleIdHandler = defineHandler({
  param: z.object({ 'schedule-id': z.uuid() }),
  response: z
    .object({
      id: z.uuid().meta({ description: 'The unique ID of the schedule.' }),
      timetable: z
        .union([
          z.object({
            'per-hour': z
              .int()
              .meta({
                description:
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
              }),
            'hours-of-day': z
              .array(
                z
                  .int()
                  .meta({ description: 'Hour in a day in UTC, value must be between 0 and 24' }),
              )
              .meta({ description: 'Hours in a day in which the schedule triggers.' }),
            'days-of-week': z
              .array(
                z
                  .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                  .meta({ description: 'Day in a week, in three letters format' }),
              )
              .meta({ description: 'Days in a week in which the schedule triggers.' }),
            'days-of-month': z
              .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
              .meta({
                description:
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              })
              .exactOptional(),
            months: z
              .array(
                z
                  .enum([
                    'MAR',
                    'NOV',
                    'DEC',
                    'JUN',
                    'MAY',
                    'OCT',
                    'FEB',
                    'APR',
                    'SEP',
                    'AUG',
                    'JAN',
                    'JUL',
                  ])
                  .meta({ description: 'Month, in three letters format.' }),
              )
              .meta({ description: 'Months in which the schedule triggers.' })
              .exactOptional(),
          }),
          z.object({
            'per-hour': z
              .int()
              .meta({
                description:
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
              }),
            'hours-of-day': z
              .array(
                z
                  .int()
                  .meta({ description: 'Hour in a day in UTC, value must be between 0 and 24' }),
              )
              .meta({ description: 'Hours in a day in which the schedule triggers.' }),
            'days-of-month': z
              .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
              .meta({
                description:
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              }),
            'days-of-week': z
              .array(
                z
                  .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                  .meta({ description: 'Day in a week, in three letters format' }),
              )
              .meta({ description: 'Days in a week in which the schedule triggers.' })
              .exactOptional(),
            months: z
              .array(
                z
                  .enum([
                    'MAR',
                    'NOV',
                    'DEC',
                    'JUN',
                    'MAY',
                    'OCT',
                    'FEB',
                    'APR',
                    'SEP',
                    'AUG',
                    'JAN',
                    'JUL',
                  ])
                  .meta({ description: 'Month, in three letters format.' }),
              )
              .meta({ description: 'Months in which the schedule triggers.' })
              .exactOptional(),
          }),
        ])
        .meta({ description: 'Timetable that specifies when a schedule triggers.' }),
      'updated-at': z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date and time the pipeline was last updated.' }),
      name: z.string().meta({ description: 'Name of the schedule.' }),
      'created-at': z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date and time the pipeline was created.' }),
      'project-slug': z
        .string()
        .meta({
          description: 'The project-slug for the schedule',
          examples: ['gh/CircleCI-Public/api-preview-docs'],
        }),
      parameters: z
        .record(z.string(), z.union([z.int(), z.string(), z.boolean()]))
        .meta({
          description:
            'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
          examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
        }),
      actor: z
        .object({
          avatar_url: z.string().meta({ description: "URL to the user's avatar on the VCS" }),
          id: z.uuid().meta({ description: 'The unique ID of the user.' }),
          login: z.string().meta({ description: 'The login information for the user on the VCS.' }),
          name: z.string().meta({ description: 'The name of the user.' }),
        })
        .meta({ description: 'The attribution actor who will run the scheduled pipeline.' }),
      description: z.string().meta({ description: 'Description of the schedule.' }),
    })
    .meta({ description: 'A schedule response' }),
})

export const deleteScheduleScheduleIdHandler = defineHandler({
  param: z.object({ 'schedule-id': z.uuid() }),
  response: z
    .object({ message: z.string().meta({ description: 'A human-readable message' }) })
    .meta({ description: 'message response' }),
})

export const patchScheduleScheduleIdHandler = defineHandler({
  param: z.object({ 'schedule-id': z.uuid() }),
  json: z
    .object({
      description: z.string().meta({ description: 'Description of the schedule.' }).exactOptional(),
      name: z.string().meta({ description: 'Name of the schedule.' }).exactOptional(),
      timetable: z
        .object({
          'per-hour': z
            .int()
            .meta({
              description:
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
            })
            .exactOptional(),
          'hours-of-day': z
            .array(
              z.int().meta({ description: 'Hour in a day in UTC, value must be between 0 and 24' }),
            )
            .meta({ description: 'Hours in a day in which the schedule triggers.' })
            .exactOptional(),
          'days-of-week': z
            .array(
              z
                .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                .meta({ description: 'Day in a week, in three letters format' }),
            )
            .meta({ description: 'Days in a week in which the schedule triggers.' })
            .exactOptional(),
          'days-of-month': z
            .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
            .meta({
              description:
                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
            })
            .exactOptional(),
          months: z
            .array(
              z
                .enum([
                  'MAR',
                  'NOV',
                  'DEC',
                  'JUN',
                  'MAY',
                  'OCT',
                  'FEB',
                  'APR',
                  'SEP',
                  'AUG',
                  'JAN',
                  'JUL',
                ])
                .meta({ description: 'Month, in three letters format.' }),
            )
            .meta({ description: 'Months in which the schedule triggers.' })
            .exactOptional(),
        })
        .meta({ description: 'Timetable that specifies when a schedule triggers.' })
        .exactOptional(),
      'attribution-actor': z
        .enum(['current', 'system'])
        .meta({
          description: 'The attribution-actor of the scheduled pipeline.',
          examples: ['current'],
        })
        .exactOptional(),
      parameters: z
        .record(z.string(), z.union([z.int(), z.string(), z.boolean()]))
        .meta({
          description:
            'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
          examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
        })
        .exactOptional(),
    })
    .meta({ description: 'The parameters for an update schedule request' }),
  response: z
    .object({
      id: z.uuid().meta({ description: 'The unique ID of the schedule.' }),
      timetable: z
        .union([
          z.object({
            'per-hour': z
              .int()
              .meta({
                description:
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
              }),
            'hours-of-day': z
              .array(
                z
                  .int()
                  .meta({ description: 'Hour in a day in UTC, value must be between 0 and 24' }),
              )
              .meta({ description: 'Hours in a day in which the schedule triggers.' }),
            'days-of-week': z
              .array(
                z
                  .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                  .meta({ description: 'Day in a week, in three letters format' }),
              )
              .meta({ description: 'Days in a week in which the schedule triggers.' }),
            'days-of-month': z
              .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
              .meta({
                description:
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              })
              .exactOptional(),
            months: z
              .array(
                z
                  .enum([
                    'MAR',
                    'NOV',
                    'DEC',
                    'JUN',
                    'MAY',
                    'OCT',
                    'FEB',
                    'APR',
                    'SEP',
                    'AUG',
                    'JAN',
                    'JUL',
                  ])
                  .meta({ description: 'Month, in three letters format.' }),
              )
              .meta({ description: 'Months in which the schedule triggers.' })
              .exactOptional(),
          }),
          z.object({
            'per-hour': z
              .int()
              .meta({
                description:
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
              }),
            'hours-of-day': z
              .array(
                z
                  .int()
                  .meta({ description: 'Hour in a day in UTC, value must be between 0 and 24' }),
              )
              .meta({ description: 'Hours in a day in which the schedule triggers.' }),
            'days-of-month': z
              .array(z.int().meta({ description: 'Day in a month, between 1 and 31.' }))
              .meta({
                description:
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              }),
            'days-of-week': z
              .array(
                z
                  .enum(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI'])
                  .meta({ description: 'Day in a week, in three letters format' }),
              )
              .meta({ description: 'Days in a week in which the schedule triggers.' })
              .exactOptional(),
            months: z
              .array(
                z
                  .enum([
                    'MAR',
                    'NOV',
                    'DEC',
                    'JUN',
                    'MAY',
                    'OCT',
                    'FEB',
                    'APR',
                    'SEP',
                    'AUG',
                    'JAN',
                    'JUL',
                  ])
                  .meta({ description: 'Month, in three letters format.' }),
              )
              .meta({ description: 'Months in which the schedule triggers.' })
              .exactOptional(),
          }),
        ])
        .meta({ description: 'Timetable that specifies when a schedule triggers.' }),
      'updated-at': z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date and time the pipeline was last updated.' }),
      name: z.string().meta({ description: 'Name of the schedule.' }),
      'created-at': z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date and time the pipeline was created.' }),
      'project-slug': z
        .string()
        .meta({
          description: 'The project-slug for the schedule',
          examples: ['gh/CircleCI-Public/api-preview-docs'],
        }),
      parameters: z
        .record(z.string(), z.union([z.int(), z.string(), z.boolean()]))
        .meta({
          description:
            'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
          examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
        }),
      actor: z
        .object({
          avatar_url: z.string().meta({ description: "URL to the user's avatar on the VCS" }),
          id: z.uuid().meta({ description: 'The unique ID of the user.' }),
          login: z.string().meta({ description: 'The login information for the user on the VCS.' }),
          name: z.string().meta({ description: 'The name of the user.' }),
        })
        .meta({ description: 'The attribution actor who will run the scheduled pipeline.' }),
      description: z.string().meta({ description: 'Description of the schedule.' }),
    })
    .meta({ description: 'A schedule response' }),
})

export const getUserIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.object({
    avatar_url: z.string().meta({ description: "URL to the user's avatar on the VCS" }),
    id: z.uuid().meta({ description: 'The unique ID of the user.' }),
    login: z.string().meta({ description: 'The login information for the user on the VCS.' }),
    name: z.string().meta({ description: 'The name of the user.' }),
  }),
})

export const postWorkflowIdApproveApprovalRequestIdHandler = defineHandler({
  param: z.object({ approval_request_id: z.uuid(), id: z.uuid() }),
  response: z
    .object({ message: z.string().meta({ description: 'A human-readable message' }) })
    .meta({ description: 'message response' }),
})

export const postWorkflowIdCancelHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z
    .object({ message: z.string().meta({ description: 'A human-readable message' }) })
    .meta({ description: 'message response' }),
})

export const getWorkflowIdJobHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.object({
    items: z.array(
      z
        .object({
          canceled_by: z.uuid().meta({ description: 'The unique ID of the user.' }).exactOptional(),
          dependencies: z
            .array(z.uuid().meta({ description: 'The unique ID of the job.' }))
            .meta({
              description:
                'A sequence of the unique job IDs for the jobs that this job depends upon in the workflow.',
            }),
          job_number: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The number of the job.', examples: [1] })
            .exactOptional(),
          id: z.uuid().meta({ description: 'The unique ID of the job.' }),
          started_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The date and time the job started.' }),
          name: z.string().meta({ description: 'The name of the job.' }),
          approved_by: z.uuid().meta({ description: 'The unique ID of the user.' }).exactOptional(),
          project_slug: z
            .string()
            .meta({
              description: 'The project-slug for the job.',
              examples: ['gh/CircleCI-Public/api-preview-docs'],
            }),
          status: z
            .enum([
              'success',
              'running',
              'not_run',
              'failed',
              'retried',
              'queued',
              'not_running',
              'infrastructure_fail',
              'timedout',
              'on_hold',
              'terminated-unknown',
              'blocked',
              'canceled',
              'unauthorized',
            ])
            .meta({ description: 'The current status of the job.' }),
          type: z.enum(['build', 'approval']).meta({ description: 'The type of job.' }),
          requires: z
            .record(
              z.string(),
              z
                .array(z.enum(['success', 'not_run', 'failed', 'canceled', 'unauthorized']))
                .meta({
                  description:
                    'A sequence of statuses that the job must have one of to satisfy a dependency.',
                }),
            )
            .meta({
              description:
                'A sequence of the unique jobs and required statuses that this job depends upon in the workflow.',
              examples: [
                {
                  'd212e286-9962-4ed7-92e2-8699622ed720': ['success'],
                  '74be7583-44de-42a6-be75-8344de52a6f2': ['failed', 'canceled'],
                  'a3349b77-90f7-4a39-b49b-7790f7da3943': ['success', 'failed', 'canceled'],
                },
              ],
            })
            .exactOptional(),
          stopped_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The time when the job stopped.' })
            .exactOptional(),
          approval_request_id: z
            .uuid()
            .meta({ description: 'The unique ID of the job.' })
            .exactOptional(),
        })
        .meta({ description: 'Job' }),
    ),
    next_page_token: z
      .string()
      .meta({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
  }),
})

export const postWorkflowIdRerunHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  json: z
    .object({
      enable_ssh: z
        .boolean()
        .meta({
          description:
            'Whether to enable SSH access for the triggering user on the newly-rerun job. Requires the jobs parameter to be used and so is mutually exclusive with the from_failed parameter.',
          examples: [false],
        })
        .exactOptional(),
      from_failed: z
        .boolean()
        .meta({
          description:
            'Whether to rerun the workflow from the failed job. Mutually exclusive with the jobs parameter.',
          examples: [false],
        })
        .exactOptional(),
      jobs: z
        .array(z.uuid())
        .meta({
          description: 'A list of job IDs to rerun.',
          examples: [
            ['c65b68ef-e73b-4bf2-be9a-7a322a9df150', '5e957edd-5e8c-4985-9178-5d0d69561822'],
          ],
        })
        .exactOptional(),
      sparse_tree: z
        .boolean()
        .meta({
          description:
            'Completes rerun using sparse trees logic, an optimization for workflows that have disconnected subgraphs. Requires jobs parameter and so is mutually exclusive with the from_failed parameter.',
          examples: [false],
        })
        .exactOptional(),
    })
    .meta({
      description: 'The information you can supply when rerunning a workflow.',
      examples: [{ enable_ssh: true, jobs: ['c65b68ef-e73b-4bf2-be9a-7a322a9df150'] }],
    }),
  response: z
    .object({
      workflow_id: z
        .uuid()
        .meta({
          description: 'The ID of the newly-created workflow.',
          examples: ['0e53027b-521a-4c40-9042-47e72b3c63a3'],
        }),
    })
    .meta({ description: 'A response to rerunning a workflow' }),
})

export const getWorkflowIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: WorkflowSchema,
})

export const getOrgOrgIDOidcCustomClaimsHandler = defineHandler({
  param: z.object({ orgID: z.uuid() }),
  response: ClaimResponseSchema,
})

export const deleteOrgOrgIDOidcCustomClaimsHandler = defineHandler({
  param: z.object({ orgID: z.uuid() }),
  query: z.object({ claims: z.string() }),
  response: ClaimResponseSchema,
})

export const patchOrgOrgIDOidcCustomClaimsHandler = defineHandler({
  param: z.object({ orgID: z.uuid() }),
  json: PatchClaimsRequestSchema,
  response: ClaimResponseSchema,
})

export const getOrgOrgIDProjectProjectIDOidcCustomClaimsHandler = defineHandler({
  param: z.object({ orgID: z.uuid(), projectID: z.uuid() }),
  response: ClaimResponseSchema,
})

export const deleteOrgOrgIDProjectProjectIDOidcCustomClaimsHandler = defineHandler({
  param: z.object({ orgID: z.uuid(), projectID: z.uuid() }),
  query: z.object({ claims: z.string() }),
  response: ClaimResponseSchema,
})

export const patchOrgOrgIDProjectProjectIDOidcCustomClaimsHandler = defineHandler({
  param: z.object({ orgID: z.uuid(), projectID: z.uuid() }),
  json: PatchClaimsRequestSchema,
  response: ClaimResponseSchema,
})

export const getOwnerOwnerIDContextContextDecisionHandler = defineHandler({
  param: z.object({ ownerID: z.string(), context: z.string() }),
  query: z.object({
    status: z.string().exactOptional(),
    after: z.iso.datetime({ offset: true }).exactOptional(),
    before: z.iso.datetime({ offset: true }).exactOptional(),
    branch: z.string().exactOptional(),
    project_id: z.string().exactOptional(),
    build_number: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(DecisionLogSchema),
})

export const postOwnerOwnerIDContextContextDecisionHandler = defineHandler({
  param: z.object({ ownerID: z.string(), context: z.string() }),
  json: z.object({ input: z.string(), metadata: z.object({}).exactOptional() }),
  response: DecisionSchema,
})

export const getOwnerOwnerIDContextContextDecisionSettingsHandler = defineHandler({
  param: z.object({ ownerID: z.string(), context: z.string() }),
  response: DecisionSettingsSchema,
})

export const patchOwnerOwnerIDContextContextDecisionSettingsHandler = defineHandler({
  param: z.object({ ownerID: z.string(), context: z.string() }),
  json: DecisionSettingsSchema,
  response: DecisionSettingsSchema,
})

export const getOwnerOwnerIDContextContextDecisionDecisionIDHandler = defineHandler({
  param: z.object({ ownerID: z.string(), context: z.string(), decisionID: z.string() }),
  response: DecisionLogSchema,
})

export const getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleHandler = defineHandler({
  param: z.object({ ownerID: z.string(), context: z.string(), decisionID: z.string() }),
  response: PolicyBundleSchema,
})

export const getOwnerOwnerIDContextContextPolicyBundleHandler = defineHandler({
  param: z.object({ ownerID: z.string(), context: z.string() }),
  response: PolicyBundleSchema,
})

export const postOwnerOwnerIDContextContextPolicyBundleHandler = defineHandler({
  param: z.object({ ownerID: z.string(), context: z.string() }),
  query: z.object({ dry: z.stringbool().exactOptional() }),
  json: BundlePayloadSchema,
  response: BundleDiffSchema,
})

export const getOwnerOwnerIDContextContextPolicyBundlePolicyNameHandler = defineHandler({
  param: z.object({ ownerID: z.string(), context: z.string(), policyName: z.string() }),
  response: PolicySchema,
})

export const getContextHandler = defineHandler({
  query: z.object({
    'owner-id': z.uuid().exactOptional(),
    'owner-slug': z.string().exactOptional(),
    'owner-type': z.enum(['account', 'organization']).exactOptional(),
    'page-token': z.string().exactOptional(),
  }),
  response: ContextListSchema,
})

export const postContextHandler = defineHandler({
  json: ContextCreatedSchema,
  response: z.strictObject({
    id: z.uuid().meta({ description: 'The unique ID of the context.' }),
    name: z.string().meta({ description: 'The user-defined name of the context.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time the context was created.',
        examples: ['2015-09-21T17:29:21.042Z'],
      }),
  }),
})

export const getContextContextIdHandler = defineHandler({
  param: z.object({ context_id: z.uuid() }),
  response: ContextSchema,
})

export const deleteContextContextIdHandler = defineHandler({
  param: z.object({ context_id: z.uuid() }),
  response: DeleteContextResponseSchema,
})

export const getContextContextIdEnvironmentVariableHandler = defineHandler({
  param: z.object({ context_id: z.uuid() }),
  query: z.object({ 'page-token': z.string().exactOptional() }),
  response: EnvVarListSchema,
})

export const putContextContextIdEnvironmentVariableEnvVarNameHandler = defineHandler({
  param: z.object({ context_id: z.uuid(), env_var_name: z.string() }),
  json: z.strictObject({
    value: z
      .string()
      .meta({
        description: 'The value of the environment variable',
        examples: ['some-secret-value'],
      }),
  }),
  response: UpdateEnvVarSchema,
})

export const deleteContextContextIdEnvironmentVariableEnvVarNameHandler = defineHandler({
  param: z.object({ context_id: z.uuid(), env_var_name: z.string() }),
  response: DeleteEnvVarSchema,
})

export const getContextContextIdRestrictionsHandler = defineHandler({
  param: z.object({ context_id: z.uuid() }),
  response: ContextProjectRestrictionsListSchema,
})

export const postContextContextIdRestrictionsHandler = defineHandler({
  param: z.object({ context_id: z.uuid() }),
  json: z.strictObject({
    restriction_type: z
      .enum(['project', 'expression', 'group'])
      .meta({ description: 'Type of the restriction.' })
      .exactOptional(),
    restriction_value: z
      .string()
      .meta({
        description:
          'Value used to evaluate the restriction. If the `restriction_type`\nis `project`, this will be the project UUID. If the `restriction_type`\nis `expression`, this will be the expression rule.\n',
      })
      .exactOptional(),
  }),
  response: RestrictionCreatedSchema,
})

export const deleteContextContextIdRestrictionsRestrictionIdHandler = defineHandler({
  param: z.object({ context_id: z.uuid(), restriction_id: z.string() }),
  response: RestrictionDeletedSchema,
})

export const getOrganizationsOrgIdGroupsHandler = defineHandler({
  param: z.object({ org_id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'page-token': z.string().exactOptional(),
  }),
  response: GroupsSchema,
})

export const postOrganizationsOrgIdGroupsHandler = defineHandler({
  param: z.object({ org_id: z.string() }),
  json: z.strictObject({
    name: z.string().meta({ description: 'Name of the group' }),
    description: z
      .string()
      .meta({ description: 'Description to describe the group' })
      .exactOptional(),
  }),
  response: GroupSchema,
})

export const getOrganizationsOrgIdGroupsGroupIdHandler = defineHandler({
  param: z.object({ org_id: z.string(), group_id: z.uuid() }),
  response: GroupSchema,
})

export const deleteOrganizationsOrgIdGroupsGroupIdHandler = defineHandler({
  param: z.object({ org_id: z.string(), group_id: z.uuid() }),
  response: z.strictObject({ message: z.string().default('Group deleted.').exactOptional() }),
})

export const postOrganizationsOrgIdUsageExportJobHandler = defineHandler({
  param: z.object({ org_id: z.string() }),
  json: z.strictObject({
    start: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The start date & time (inclusive) of the range from which data will be pulled. Must be no more than one year ago.',
      }),
    end: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The end date & time (inclusive) of the range from which data will be pulled. Must be no more than 31 days after `start`.',
      }),
    shared_org_ids: z
      .array(
        z
          .uuid()
          .meta({
            description:
              'Additional shared org IDs to to include data for in the generated usage export.',
          }),
      )
      .exactOptional(),
  }),
  response: UsageExportJobSchema,
})

export const getOrganizationsOrgIdUsageExportJobUsageExportJobIdHandler = defineHandler({
  param: z.object({ org_id: z.string(), usage_export_job_id: z.uuid() }),
  response: GetUsageExportJobStatusSchema,
})

export const getProjectsProjectIdPipelineDefinitionsHandler = defineHandler({
  param: z.object({ project_id: z.string() }),
  response: PipelineDefinitionListSchema,
})

export const postProjectsProjectIdPipelineDefinitionsHandler = defineHandler({
  param: z.object({ project_id: z.string() }),
  json: CreatePipelineDefinitionRequestSchema,
  response: PipelineDefinitionSchema,
})

export const getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdHandler = defineHandler({
  param: z.object({ project_id: z.string(), pipeline_definition_id: z.string() }),
  response: PipelineDefinitionSchema,
})

export const deleteProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdHandler = defineHandler({
  param: z.object({ project_id: z.string(), pipeline_definition_id: z.string() }),
  response: PipelineDefinitionDeletedSchema,
})

export const patchProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdHandler = defineHandler({
  param: z.object({ project_id: z.string(), pipeline_definition_id: z.string() }),
  json: UpdatePipelineDefinitionRequestSchema,
  response: PipelineDefinitionSchema,
})

export const getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersHandler =
  defineHandler({
    param: z.object({ project_id: z.string(), pipeline_definition_id: z.string() }),
    response: TriggerListSchema,
  })

export const postProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersHandler =
  defineHandler({
    param: z.object({ project_id: z.string(), pipeline_definition_id: z.string() }),
    json: CreateTriggerRequestSchema,
    response: TriggerSchema,
  })

export const getProjectsProjectIdTriggersTriggerIdHandler = defineHandler({
  param: z.object({ project_id: z.string(), trigger_id: z.string() }),
  response: TriggerSchema,
})

export const deleteProjectsProjectIdTriggersTriggerIdHandler = defineHandler({
  param: z.object({ project_id: z.string(), trigger_id: z.string() }),
  response: TriggerDeletedSchema,
})

export const patchProjectsProjectIdTriggersTriggerIdHandler = defineHandler({
  param: z.object({ project_id: z.string(), trigger_id: z.string() }),
  json: UpdateTriggerRequestSchema,
  response: TriggerSchema,
})

export const postProjectsProjectIdRollbackHandler = defineHandler({
  param: z.object({ project_id: z.string() }),
  json: RollbackProjectRequestSchema,
  response: RollbackProjectResponseSchema,
})

export const getDeployEnvironmentsHandler = defineHandler({
  query: z.object({
    'org-id': z.uuid(),
    'page-size': z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    'page-token': z.string().exactOptional(),
  }),
  response: PaginatedEnvironmentListSchema,
})

export const getDeployEnvironmentsEnvironmentIdHandler = defineHandler({
  param: z.object({ environment_id: z.uuid() }),
  response: EnvironmentSchema,
})

export const getDeployComponentsHandler = defineHandler({
  query: z.object({
    'org-id': z.uuid(),
    'project-id': z.uuid().exactOptional(),
    'page-size': z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    'page-token': z.string().exactOptional(),
  }),
  response: PaginatedComponentListSchema,
})

export const getDeployComponentsComponentIdHandler = defineHandler({
  param: z.object({ component_id: z.string() }),
  response: ComponentSchema,
})

export const getDeployComponentsComponentIdVersionsHandler = defineHandler({
  param: z.object({ component_id: z.string() }),
  query: z.object({ 'environment-id': z.uuid().exactOptional() }),
  response: PaginatedComponentVersionListSchema,
})

export const getWebhookHandler = defineHandler({
  query: z.object({
    'scope-id': z.uuid(),
    'scope-type': z.literal('project'),
    'is-enabled': z.stringbool().exactOptional(),
  }),
  response: WebhookListSchema,
})

export const postWebhookHandler = defineHandler({
  json: CreateWebhookRequestSchema,
  response: WebhookSchema,
})

export const getWebhookWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.uuid() }),
  response: WebhookSchema,
})

export const putWebhookWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.uuid() }),
  json: UpdateWebhookRequestSchema,
  response: WebhookSchema,
})

export const deleteWebhookWebhookIdHandler = defineHandler({
  param: z.object({ webhook_id: z.uuid() }),
  response: WebhookDeletedSchema,
})

export const getOtelExportersHandler = defineHandler({
  query: z.object({ 'org-id': z.uuid() }),
  response: ExporterListSchema,
})

export const postOtelExportersHandler = defineHandler({
  json: CreateExporterRequestSchema,
  response: ExporterSchema,
})

export const deleteOtelExportersOtelExporterIdHandler = defineHandler({
  param: z.object({ otel_exporter_id: z.uuid() }),
})
