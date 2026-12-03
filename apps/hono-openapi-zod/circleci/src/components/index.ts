import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const JSONDurationSchema = z
  .string()
  .regex(/^([0-9]+(ms|s|m|h|d|w)){1,7}$/)
  .meta({ ref: 'JSONDuration' })

export type JSONDuration = z.infer<typeof JSONDurationSchema>

export const ClaimResponseSchema = z
  .object({
    audience: z.array(z.string()).exactOptional(),
    audience_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    org_id: z.uuid(),
    project_id: z.uuid().exactOptional(),
    ttl: JSONDurationSchema.exactOptional(),
    ttl_updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'ClaimResponse' })

export type ClaimResponse = z.infer<typeof ClaimResponseSchema>

export const PatchClaimsRequestSchema = z
  .object({
    audience: z.array(z.string()).exactOptional(),
    ttl: JSONDurationSchema.exactOptional(),
  })
  .meta({ ref: 'PatchClaimsRequest' })

export type PatchClaimsRequest = z.infer<typeof PatchClaimsRequestSchema>

export const BundleDiffSchema = z
  .object({
    created: z.array(z.string().meta({ description: 'policy names' })).exactOptional(),
    deleted: z.array(z.string().meta({ description: 'policy names' })).exactOptional(),
    modified: z.array(z.string().meta({ description: 'policy names' })).exactOptional(),
  })
  .meta({ ref: 'BundleDiff' })

export type BundleDiff = z.infer<typeof BundleDiffSchema>

export const BundlePayloadSchema = z
  .object({
    policies: z
      .record(z.string(), z.string().meta({ description: 'policy content' }))
      .exactOptional(),
  })
  .meta({ ref: 'BundlePayload' })

export type BundlePayload = z.infer<typeof BundlePayloadSchema>

export const ViolationSchema = z
  .object({ reason: z.string(), rule: z.string() })
  .meta({ ref: 'Violation' })

export type Violation = z.infer<typeof ViolationSchema>

export const DecisionSchema = z
  .object({
    enabled_rules: z.array(z.string()).exactOptional(),
    hard_failures: z.array(ViolationSchema).exactOptional(),
    reason: z.string().exactOptional(),
    soft_failures: z.array(ViolationSchema).exactOptional(),
    status: z.string(),
  })
  .meta({ ref: 'Decision' })

export type Decision = z.infer<typeof DecisionSchema>

export const DecisionLogSchema = z
  .object({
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
  .meta({ ref: 'DecisionLog' })

export type DecisionLog = z.infer<typeof DecisionLogSchema>

export const DecisionSettingsSchema = z
  .object({ enabled: z.boolean().exactOptional() })
  .meta({ ref: 'DecisionSettings' })

export type DecisionSettings = z.infer<typeof DecisionSettingsSchema>

export const PolicySchema = z
  .object({
    content: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    created_by: z.string().exactOptional(),
    name: z.string().exactOptional(),
  })
  .meta({ ref: 'Policy' })

export type Policy = z.infer<typeof PolicySchema>

export const PolicyBundleSchema = z.record(z.string(), z.any()).meta({ ref: 'PolicyBundle' })

export type PolicyBundle = z.infer<typeof PolicyBundleSchema>

export const GroupSchema = z
  .strictObject({
    id: z.uuid().meta({ description: 'Unique identifier for group' }).exactOptional(),
    name: z.string().meta({ description: 'Name of group' }).exactOptional(),
    description: z.string().meta({ description: 'Description field on group' }).exactOptional(),
  })
  .meta({ ref: 'group' })

export type Group = z.infer<typeof GroupSchema>

export const GroupsSchema = z
  .strictObject({
    items: z.array(GroupSchema).exactOptional(),
    next_page_token: z.string().nullable().exactOptional(),
    total_count: z.int().exactOptional(),
  })
  .meta({ ref: 'groups' })

export type Groups = z.infer<typeof GroupsSchema>

export const ContextListSchema = z
  .strictObject({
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
  .meta({ ref: 'context_list' })

export type ContextList = z.infer<typeof ContextListSchema>

export const ContextCreatedSchema = z
  .strictObject({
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
  .meta({ ref: 'context_created' })

export type ContextCreated = z.infer<typeof ContextCreatedSchema>

export const DeleteContextResponseSchema = z
  .strictObject({ message: z.string().meta({ description: 'A human-readable message' }) })
  .meta({ description: 'message response' })
  .meta({ ref: 'delete_context_response' })

export type DeleteContextResponse = z.infer<typeof DeleteContextResponseSchema>

export const ContextSchema = z
  .strictObject({
    id: z.uuid().meta({ description: 'The unique ID of the context.' }),
    name: z.string().meta({ description: 'The user defined name of the context.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time the context was created.',
        examples: ['2015-09-21T17:29:21.042Z'],
      }),
  })
  .meta({ ref: 'context' })

export type Context = z.infer<typeof ContextSchema>

export const ContextProjectRestrictionsListSchema = z
  .strictObject({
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
  .meta({ ref: 'context_project_restrictions_list' })

export type ContextProjectRestrictionsList = z.infer<typeof ContextProjectRestrictionsListSchema>

export const EnvVarListSchema = z
  .strictObject({
    items: z.array(
      z.strictObject({
        variable: z
          .string()
          .meta({
            description: 'The name of the environment variable',
            examples: ['POSTGRES_USER'],
          }),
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
  .meta({ ref: 'env_var_list' })

export type EnvVarList = z.infer<typeof EnvVarListSchema>

export const DeleteEnvVarSchema = z
  .strictObject({ message: z.string().meta({ description: 'A human-readable message' }) })
  .meta({ description: 'message response' })
  .meta({ ref: 'delete_env_var' })

export type DeleteEnvVar = z.infer<typeof DeleteEnvVarSchema>

export const UpdateEnvVarSchema = z
  .union([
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
  .meta({ ref: 'update_env_var' })

export type UpdateEnvVar = z.infer<typeof UpdateEnvVarSchema>

export const ProjectSettingsSchema = z
  .strictObject({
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
  .meta({ ref: 'project_settings' })

export type ProjectSettings = z.infer<typeof ProjectSettingsSchema>

export const RestrictionCreatedSchema = z
  .strictObject({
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
  .meta({ ref: 'restriction_created' })

export type RestrictionCreated = z.infer<typeof RestrictionCreatedSchema>

export const RestrictionDeletedSchema = z
  .strictObject({ message: z.string().meta({ description: 'Response message' }).exactOptional() })
  .meta({ ref: 'restriction_deleted' })

export type RestrictionDeleted = z.infer<typeof RestrictionDeletedSchema>

export const UsageExportJobSchema = z
  .strictObject({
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
  .meta({ ref: 'usage_export_job' })

export type UsageExportJob = z.infer<typeof UsageExportJobSchema>

export const GetUsageExportJobStatusSchema = z
  .strictObject({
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
  .meta({ ref: 'get_usage_export_job_status' })

export type GetUsageExportJobStatus = z.infer<typeof GetUsageExportJobStatusSchema>

export const TriggerPipelineRequestSchema = z
  .strictObject({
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
  .meta({ ref: 'triggerPipelineRequest' })

export type TriggerPipelineRequest = z.infer<typeof TriggerPipelineRequestSchema>

export const PipelineNotTriggeredResponseSchema = z
  .strictObject({
    message: z
      .string()
      .meta({
        description: 'A message indicating the reason why a pipeline was not triggered',
        examples: ['Ignoring pipeline due to CI skip in the commit'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'pipelineNotTriggeredResponse' })

export type PipelineNotTriggeredResponse = z.infer<typeof PipelineNotTriggeredResponseSchema>

export const PipelineTriggeredResponseSchema = z
  .strictObject({
    state: z.enum(['created', 'errored', 'setup-pending', 'setup', 'pending']).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    number: z
      .int()
      .meta({ examples: [25] })
      .exactOptional(),
    id: z.uuid().exactOptional(),
  })
  .meta({ ref: 'pipelineTriggeredResponse' })

export type PipelineTriggeredResponse = z.infer<typeof PipelineTriggeredResponseSchema>

export const PipelineDefinitionRepoSchema = z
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
  .meta({ ref: 'pipelineDefinitionRepo' })

export type PipelineDefinitionRepo = z.infer<typeof PipelineDefinitionRepoSchema>

export const PipelineDefinitionSchema = z
  .strictObject({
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
  .meta({ ref: 'pipelineDefinition' })

export type PipelineDefinition = z.infer<typeof PipelineDefinitionSchema>

export const PipelineDefinitionListSchema = z
  .strictObject({ items: z.array(PipelineDefinitionSchema).exactOptional() })
  .meta({ ref: 'pipelineDefinitionList' })

export type PipelineDefinitionList = z.infer<typeof PipelineDefinitionListSchema>

export const CreatePipelineDefinitionRequestSchema = z
  .strictObject({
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
  .meta({ ref: 'createPipelineDefinitionRequest' })

export type CreatePipelineDefinitionRequest = z.infer<typeof CreatePipelineDefinitionRequestSchema>

export const UpdatePipelineDefinitionRequestSchema = z
  .strictObject({
    name: z
      .string()
      .meta({
        description: 'The name of the pipeline definition.',
        examples: ['Some pipeline name'],
      })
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
  .meta({ ref: 'updatePipelineDefinitionRequest' })

export type UpdatePipelineDefinitionRequest = z.infer<typeof UpdatePipelineDefinitionRequestSchema>

export const PipelineDefinitionDeletedSchema = z
  .strictObject({ message: z.string().meta({ description: 'Response message' }).exactOptional() })
  .meta({ ref: 'pipelineDefinitionDeleted' })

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
  .meta({ ref: 'trigger_event_preset' })

export type TriggerEventPreset = z.infer<typeof TriggerEventPresetSchema>

export const TriggerSchema = z
  .strictObject({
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
  .meta({ ref: 'trigger' })

export type Trigger = z.infer<typeof TriggerSchema>

export const TriggerListSchema = z
  .strictObject({ items: z.array(TriggerSchema).exactOptional() })
  .meta({ ref: 'triggerList' })

export type TriggerList = z.infer<typeof TriggerListSchema>

export const CreateTriggerRequestSchema = z
  .strictObject({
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
              .meta({
                description: 'The sender of the webhook.',
                examples: ['some-webhook-sender'],
              })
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
  .meta({ ref: 'createTriggerRequest' })

export type CreateTriggerRequest = z.infer<typeof CreateTriggerRequestSchema>

export const UpdateTriggerRequestSchema = z
  .strictObject({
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
  .meta({ ref: 'updateTriggerRequest' })

export type UpdateTriggerRequest = z.infer<typeof UpdateTriggerRequestSchema>

export const TriggerDeletedSchema = z
  .strictObject({ message: z.string().meta({ description: 'Response message' }).exactOptional() })
  .meta({ ref: 'triggerDeleted' })

export type TriggerDeleted = z.infer<typeof TriggerDeletedSchema>

export const RollbackProjectRequestSchema = z
  .strictObject({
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
  .meta({ ref: 'rollbackProjectRequest' })

export type RollbackProjectRequest = z.infer<typeof RollbackProjectRequestSchema>

export const RollbackProjectResponseSchema = z
  .strictObject({
    id: z
      .uuid()
      .meta({
        description:
          'The ID of the rollback pipeline or the command created to handle the rollback',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      })
      .exactOptional(),
    rollback_type: z
      .string()
      .meta({ description: 'The type of the rollback', examples: ['PIPELINE'] })
      .exactOptional(),
  })
  .meta({ ref: 'rollbackProjectResponse' })

export type RollbackProjectResponse = z.infer<typeof RollbackProjectResponseSchema>

export const LabelSchema = z
  .strictObject({
    key: z
      .string()
      .meta({ description: 'The key of the label', examples: ['env'] })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The value of the label', examples: ['prod'] })
      .exactOptional(),
  })
  .meta({ ref: 'label' })

export type Label = z.infer<typeof LabelSchema>

export const ComponentSchema = z
  .strictObject({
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
  .meta({ ref: 'component' })

export type Component = z.infer<typeof ComponentSchema>

export const PaginatedComponentListSchema = z
  .strictObject({
    items: z.array(ComponentSchema).exactOptional(),
    next_page_token: z
      .string()
      .nullable()
      .meta({
        description: 'The pagination token to use when fetching the next page in this result set.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'paginatedComponentList' })

export type PaginatedComponentList = z.infer<typeof PaginatedComponentListSchema>

export const VersionSchema = z
  .strictObject({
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
      .meta({
        description: 'The namespace in which the version was deployed',
        examples: ['default'],
      })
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
  .meta({ ref: 'version' })

export type Version = z.infer<typeof VersionSchema>

export const PaginatedComponentVersionListSchema = z
  .strictObject({
    items: z.array(VersionSchema).exactOptional(),
    next_page_token: z
      .string()
      .nullable()
      .meta({
        description: 'The pagination token to use when fetching the next page in this result set.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'paginatedComponentVersionList' })

export type PaginatedComponentVersionList = z.infer<typeof PaginatedComponentVersionListSchema>

export const EnvironmentSchema = z
  .strictObject({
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
      .meta({
        description: 'The environment ID',
        examples: ['123e4127-e89b-12d3-a456-426123417400'],
      })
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
  .meta({ ref: 'environment' })

export type Environment = z.infer<typeof EnvironmentSchema>

export const PaginatedEnvironmentListSchema = z
  .strictObject({
    items: z.array(EnvironmentSchema).exactOptional(),
    next_page_token: z
      .string()
      .nullable()
      .meta({
        description: 'The pagination token to use when fetching the next page in this result set.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'paginatedEnvironmentList' })

export type PaginatedEnvironmentList = z.infer<typeof PaginatedEnvironmentListSchema>

export const ExporterSchema = z
  .strictObject({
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
  .meta({ ref: 'exporter' })

export type Exporter = z.infer<typeof ExporterSchema>

export const ExporterListSchema = z.array(ExporterSchema).meta({ ref: 'exporterList' })

export type ExporterList = z.infer<typeof ExporterListSchema>

export const CreateExporterRequestSchema = z
  .strictObject({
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
  .meta({ ref: 'createExporterRequest' })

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
  .meta({ ref: 'webhookScope' })

export type WebhookScope = z.infer<typeof WebhookScopeSchema>

export const WebhookSchema = z
  .strictObject({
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
  .meta({ ref: 'webhook' })

export type Webhook = z.infer<typeof WebhookSchema>

export const WebhookListSchema = z
  .strictObject({
    items: z.array(WebhookSchema),
    next_page_token: z
      .string()
      .nullable()
      .meta({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
  })
  .meta({ ref: 'webhookList' })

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
  .meta({ ref: 'createWebhookScope' })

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
  .meta({ ref: 'createWebhookRequest' })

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
  .meta({ ref: 'updateWebhookRequest' })

export type UpdateWebhookRequest = z.infer<typeof UpdateWebhookRequestSchema>

export const WebhookDeletedSchema = z
  .strictObject({
    message: z
      .string()
      .meta({ description: 'Response message.', examples: ['Webhook deleted.'] })
      .exactOptional(),
  })
  .meta({ ref: 'webhookDeleted' })

export type WebhookDeleted = z.infer<typeof WebhookDeletedSchema>

export const PipelineValuesSchema = z
  .any()
  .meta({ examples: [{ 'some.key': 'some-value', 'different.key': true, 'another.field': 1 }] })
  .meta({ ref: 'pipelineValues' })

export type PipelineValues = z.infer<typeof PipelineValuesSchema>

export const WorkflowSchema = z
  .strictObject({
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
    name: z
      .string()
      .meta({ description: 'The name of the workflow.', examples: ['build-and-test'] }),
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
      .meta({
        description: 'The number of the pipeline this workflow belongs to.',
        examples: [25],
      }),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time the workflow was created.' }),
    stopped_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The date and time the workflow stopped.' }),
  })
  .meta({ ref: 'workflow' })

export type Workflow = z.infer<typeof WorkflowSchema>

export const GetJobResponseSchema = z
  .strictObject({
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
  .meta({ ref: 'getJobResponse' })

export type GetJobResponse = z.infer<typeof GetJobResponseSchema>

export const ClaimsParamsSchema = resolver(z.string())
export const OrgIDParamsSchema = resolver(z.uuid())
export const ProjectIDParamsSchema = resolver(z.uuid())
export const ContextParamsSchema = resolver(z.string())
export const DecisionIDParamsSchema = resolver(z.string())
export const OwnerIDParamsSchema = resolver(z.string())
export const OwnerIdQueryParamsSchema = resolver(z.uuid())
export const OwnerSlugQueryParamsSchema = resolver(z.string())
export const OwnerTypeQueryParamsSchema = resolver(z.enum(['account', 'organization']))
export const PageTokenParamsSchema = resolver(z.string())
export const ContextIdParamsSchema = resolver(z.uuid())
export const EnvVarNameParamsSchema = resolver(z.string())
export const RestrictionIdParamsSchema = resolver(z.string())
export const JobIdParamsSchema = resolver(z.uuid())
export const ProviderParamsSchema = resolver(
  z.enum(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
)
export const OrganizationParamsSchema = resolver(z.string())
export const ProjectParamsSchema = resolver(z.string())
export const JobNumberParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const ProviderNoGitlabParamsSchema = resolver(
  z.enum(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
)
export const PipelineIdParamsSchema = resolver(z.uuid())
export const ProjectIdParamsSchema = resolver(z.string())
export const PipelineDefinitionIdParamsSchema = resolver(z.string())
export const TriggerIdParamsSchema = resolver(z.string())
export const OrgIdParamsSchema = resolver(z.string())
export const PageParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const LimitParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const UserIdParamsSchema = resolver(z.string())
export const PaginationLimitParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const GroupIdParamsSchema = resolver(z.uuid())
export const UsageExportJobIdParamsSchema = resolver(z.uuid())
export const NamespaceParamsSchema = resolver(z.string())
export const NameParamsSchema = resolver(z.string())
export const OrbIdParamsSchema = resolver(z.uuid())
export const VersionParamsSchema = resolver(z.string())
export const NamespaceNameParamsSchema = resolver(z.string())
export const NamespacePathParamsSchema = resolver(z.string())
export const NamePathParamsSchema = resolver(z.string())
export const ScopeIdQueryParamsSchema = resolver(z.uuid())
export const ScopeTypeQueryParamsSchema = resolver(z.literal('project'))
export const IsEnabledQueryParamsSchema = resolver(z.stringbool())
export const WebhookIdParamsSchema = resolver(z.uuid())
export const OrgIdQueryParamsSchema = resolver(z.uuid())
export const OtelExporterIdParamsSchema = resolver(z.uuid())
export const PageSizeParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const EnvironmentIdParamsSchema = resolver(z.uuid())
export const ProjectIdQueryParamsSchema = resolver(z.uuid())
export const ComponentIdParamsSchema = resolver(z.string())
export const EnvironmentIdQueryParamsSchema = resolver(z.uuid())
export const WorkflowIdParamsSchema = resolver(z.uuid())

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
        z.object({ error: z.string().meta({ examples: ['OwnerID: must be a valid UUID.'] }) }),
      ),
    },
  },
}
export const ForbiddenResponse = {
  description: 'The user is forbidden from making this request\n',
  content: {
    'application/json': {
      schema: resolver(z.object({ error: z.string().meta({ examples: ['Forbidden'] }) })),
    },
  },
}
export const InternalServerErrorResponse = {
  description: 'Something unexpected happened on the server.',
  content: {
    'application/json': {
      schema: resolver(
        z.object({ error: z.string().meta({ examples: ['internal server error'] }) }),
      ),
    },
  },
}
export const UnauthenticatedResponse = {
  description: 'The request is unauthenticated\n',
  content: {
    'application/json': {
      schema: resolver(z.object({ error: z.string().meta({ examples: ['unauthenticated'] }) })),
    },
  },
}
export const UnauthorizedResponse = {
  description: 'The request is unauthorized\n',
  content: {
    'application/json': {
      schema: resolver(z.object({ error: z.string().meta({ examples: ['Unauthorized'] }) })),
    },
  },
}
export const UnexpectedServerErrorResponse = {
  description: 'Something unexpected happened on the server.',
  content: {
    'application/json': {
      schema: resolver(
        z.object({ error: z.string().meta({ examples: ['unexpected server error'] }) }),
      ),
    },
  },
}
export const _401InvalidTokenResponse = {
  description: 'Credentials provided are invalid.',
  content: {
    'application/json': {
      schema: resolver(z.strictObject({ message: z.string().exactOptional() })),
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
      schema: resolver(z.strictObject({ message: z.string().exactOptional() })),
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
        z.strictObject({ message: z.string().default('Rate limit exceeded.').exactOptional() }),
      ),
    },
  },
}
export const _500InternalServerErrorResponse = {
  description: 'Internal server error.',
  content: {
    'application/json': {
      schema: resolver(
        z.strictObject({ message: z.string().default('Internal server error.').exactOptional() }),
      ),
    },
  },
}
export const _400InvalidContextIdResponse = {
  description: 'Context ID provided is invalid.',
  content: {
    'application/json': {
      schema: resolver(
        z.strictObject({ message: z.string().default('context_id is invalid.').exactOptional() }),
      ),
    },
  },
}
export const _400InvalidRestrictionIdResponse = {
  description: 'Context restriction ID provided is invalid.',
  content: {
    'application/json': {
      schema: resolver(
        z.strictObject({
          message: z.string().default('restriction_id is invalid.').exactOptional(),
        }),
      ),
    },
  },
}
export const _400UnexpectedRequestBodyResponse = {
  description: 'Unexpected request body provided.',
  content: {
    'application/json': {
      schema: resolver(
        z.strictObject({
          message: z.string().default('Unexpected request body provided.').exactOptional(),
        }),
      ),
    },
  },
}
export const _400ImproperPayloadResponse = {
  description: 'JSON passed in the request does not adhere to the expected schema.',
  content: {
    'application/json': {
      schema: resolver(z.strictObject({ message: z.string().exactOptional() })),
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
        z.strictObject({ message: z.string().default('Permission denied.').exactOptional() }),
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
        z.strictObject({
          message: z
            .string()
            .default(
              'Create projects using the API is currently supported for classic Github OAuth and Bitbucket projects only.',
            )
            .exactOptional(),
        }),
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
        z.strictObject({ message: z.string().default('Project not found.').exactOptional() }),
      ),
    },
  },
}
export const _409GroupConflictResponse = {
  description: 'A conflict has occurred while attempting to create the resource.\n',
  content: {
    'application/json': {
      schema: resolver(z.strictObject({ message: z.string().exactOptional() })),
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
        z.strictObject({ message: z.string().default('job_id is invalid.').exactOptional() }),
      ),
    },
  },
}
export const _400InvalidOrbIdResponse = {
  description: 'Orb ID provided is invalid.',
  content: {
    'application/json': {
      schema: resolver(
        z.strictObject({ message: z.string().default('orb_id is invalid.').exactOptional() }),
      ),
    },
  },
}
export const _409EntityConflictResponse = {
  description: 'A conflict has occurred while attempting to create the resource.\n',
  content: {
    'application/json': {
      schema: resolver(
        z.strictObject({
          message: z.string().default('Conflict creating entity.').exactOptional(),
        }),
      ),
    },
  },
}
export const _400InvalidWorkflowIdResponse = {
  description: 'Workflow ID provided is invalid.',
  content: {
    'application/json': {
      schema: resolver(
        z.strictObject({
          message: z.string().default('Workflow ID provided is invalid.').exactOptional(),
        }),
      ),
    },
  },
}
