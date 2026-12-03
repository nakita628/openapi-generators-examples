import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const JSONDurationSchema = type('string').and(/^([0-9]+(ms|s|m|h|d|w)){1,7}$/)

export type JSONDuration = typeof JSONDurationSchema.infer

export const ClaimResponseSchema = type({
  'audience?': 'string[]',
  'audience_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  org_id: 'string.uuid',
  'project_id?': 'string.uuid',
  'ttl?': JSONDurationSchema,
  'ttl_updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type ClaimResponse = typeof ClaimResponseSchema.infer

export const PatchClaimsRequestSchema = type({
  'audience?': 'string[]',
  'ttl?': JSONDurationSchema,
})

export type PatchClaimsRequest = typeof PatchClaimsRequestSchema.infer

export const BundleDiffSchema = type({
  'created?': type(type('string').describe('policy names')).array(),
  'deleted?': type(type('string').describe('policy names')).array(),
  'modified?': type(type('string').describe('policy names')).array(),
})

export type BundleDiff = typeof BundleDiffSchema.infer

export const BundlePayloadSchema = type({
  'policies?': type({ '[string]': type('string').describe('policy content') }),
})

export type BundlePayload = typeof BundlePayloadSchema.infer

export const ViolationSchema = type({ reason: 'string', rule: 'string' })

export type Violation = typeof ViolationSchema.infer

export const DecisionSchema = type({
  'enabled_rules?': 'string[]',
  'hard_failures?': type(ViolationSchema).array(),
  'reason?': 'string',
  'soft_failures?': type(ViolationSchema).array(),
  status: 'string',
})

export type Decision = typeof DecisionSchema.infer

export const DecisionLogSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'decision?': DecisionSchema,
  'id?': 'string.uuid',
  'metadata?': type({
    'build_number?': 'number.integer',
    'project_id?': 'string.uuid',
    'ssh_rerun?': 'boolean',
    'vcs?': type({
      'branch?': 'string',
      'origin_repository_url?': 'string',
      'release_tag?': 'string',
      'target_repository_url?': 'string',
    }),
  }),
  'policies?': type({
    '[string]': type('string').narrow(
      (data, ctx) => [...data].length === 128 || ctx.mustBe('exactly 128 characters'),
    ),
  }).describe('policy-name-to-hash-map'),
  'time_taken_ms?': 'number.integer',
})

export type DecisionLog = typeof DecisionLogSchema.infer

export const DecisionSettingsSchema = type({ 'enabled?': 'boolean' })

export type DecisionSettings = typeof DecisionSettingsSchema.infer

export const PolicySchema = type({
  'content?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string',
  'name?': 'string',
})

export type Policy = typeof PolicySchema.infer

export const PolicyBundleSchema = type({ '[string]': 'unknown' })

export type PolicyBundle = typeof PolicyBundleSchema.infer

export const GroupSchema = type({
  'id?': type('string.uuid').describe('Unique identifier for group'),
  'name?': type('string').describe('Name of group'),
  'description?': type('string').describe('Description field on group'),
  '+': 'reject',
})

export type Group = typeof GroupSchema.infer

export const GroupsSchema = type({
  'items?': type(GroupSchema).array(),
  'next_page_token?': 'string | null',
  'total_count?': 'number.integer',
  '+': 'reject',
})

export type Groups = typeof GroupsSchema.infer

export const ContextListSchema = type({
  items: type(
    type({
      id: type('string.uuid').describe('The unique ID of the context.'),
      name: type('string').describe('The user defined name of the context.'),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time the context was created.'),
      '+': 'reject',
    }),
  ).array(),
  next_page_token: type('string | null').describe(
    'A token to pass as a `page-token` query parameter to return the next page of results.',
  ),
  '+': 'reject',
})

export type ContextList = typeof ContextListSchema.infer

export const ContextCreatedSchema = type({
  name: type('string').describe('The user defined name of the context.'),
  owner: type(
    type({
      id: type('string.uuid').describe(
        'The unique ID of the owner of the context. This is the organization ID. Specify either owner/organization ID or the owner/organization slug. Find the organization ID and slug in the CircleCI web app (Organization Settings > Overview). Owner/organization slug is not supported for CircleCI server.',
      ),
      'type?': type("'account' | 'organization'").describe(
        'The type of the owner. Defaults to "organization". Use "account" if you are using CircleCI server.',
      ),
      '+': 'reject',
    }),
  ).or(
    type({
      slug: type('string').describe(
        'A string that represents an organization. This is the organization slug. Specify either this or organization/owner ID. Find the organization ID and slug in the CircleCI web app (Organization Settings > Overview). Owner/organization slug is not supported for CircleCI server.',
      ),
      'type?': type("'organization'").describe(
        'The type of owner. Defaults to "organization". Accounts are only used as context owners in server and must be specified by an id instead of a slug.',
      ),
      '+': 'reject',
    }),
  ),
  '+': 'reject',
})

export type ContextCreated = typeof ContextCreatedSchema.infer

export const DeleteContextResponseSchema = type({
  message: type('string').describe('A human-readable message'),
  '+': 'reject',
}).describe('message response')

export type DeleteContextResponse = typeof DeleteContextResponseSchema.infer

export const ContextSchema = type({
  id: type('string.uuid').describe('The unique ID of the context.'),
  name: type('string').describe('The user defined name of the context.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the context was created.'),
  '+': 'reject',
})

export type Context = typeof ContextSchema.infer

export const ContextProjectRestrictionsListSchema = type({
  'items?': type(
    type({
      'context_id?': type('string.uuid').describe('UUID of the context'),
      'id?': type('string.uuid').describe('UUID of the restriction'),
      'project_id?': type('string.uuid').describe(
        'Deprecated - For "project" restrictions read the project ID from\n"restriction_value" instead.\n\nUUID of the project used in a project restriction.\n',
      ),
      'name?': type('string').describe(
        'Contains a human-readable reference for the restriction. For\n"project" restrictions this is the name of the project.\n\nMay be null.\n',
      ),
      'restriction_type?': type("'project' | 'expression' | 'group'").describe(
        'Type of the restriction',
      ),
      'restriction_value?': type('string').describe('Value used to evaluate the restriction'),
      '+': 'reject',
    }),
  ).array(),
  'next_page_token?': type('string | null').describe(
    'Token that can be used to retrieve next page of results',
  ),
  '+': 'reject',
})

export type ContextProjectRestrictionsList = typeof ContextProjectRestrictionsListSchema.infer

export const EnvVarListSchema = type({
  items: type(
    type({
      variable: type('string').describe('The name of the environment variable'),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time the environment variable was created.'),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time the environment variable was updated'),
      context_id: type('string.uuid').describe('ID of the context (UUID)'),
      '+': 'reject',
    }),
  ).array(),
  next_page_token: type('string | null').describe(
    'A token to pass as a `page-token` query parameter to return the next page of results.',
  ),
  '+': 'reject',
})

export type EnvVarList = typeof EnvVarListSchema.infer

export const DeleteEnvVarSchema = type({
  message: type('string').describe('A human-readable message'),
  '+': 'reject',
}).describe('message response')

export type DeleteEnvVar = typeof DeleteEnvVarSchema.infer

export const UpdateEnvVarSchema = type(
  type({
    variable: type('string').describe('The name of the environment variable'),
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date and time the environment variable was created.'),
    updated_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date and time the environment variable was updated'),
    context_id: type('string.uuid').describe('ID of the context (UUID)'),
    '+': 'reject',
  }),
).or(
  type({ message: type('string').describe('A human-readable message'), '+': 'reject' }).describe(
    'message response',
  ),
)

export type UpdateEnvVar = typeof UpdateEnvVarSchema.infer

export const ProjectSettingsSchema = type({
  'advanced?': type({
    'autocancel_builds?': type('boolean').describe(
      'Except for the default branch, cancel running pipelines on a branch when a new pipeline starts on that branch.',
    ),
    'build_fork_prs?': type('boolean').describe('Run builds for pull requests from forks.'),
    'build_prs_only?': type('boolean').describe(
      'Once enabled, we will only build branches that have associated pull requests open.',
    ),
    'disable_ssh?': type('boolean').describe(
      'When set to true, job re-runs with SSH debugging access will be disabled for the project.',
    ),
    'forks_receive_secret_env_vars?': type('boolean').describe(
      "Run builds for forked pull requests with this project's configuration, environment variables, and secrets.",
    ),
    'oss?': type('boolean').describe(
      'Free and Open Source. Enabling this grants additional credits, and lets others see your builds, both through the web UI and the API.',
    ),
    'set_github_status?': type('boolean').describe(
      "Report the status of every pushed commit to GitHub's status API. Updates reported per job.",
    ),
    'setup_workflows?': type('boolean').describe(
      'Enabling allows you to conditionally trigger configurations outside of the primary `.circleci` parent directory.',
    ),
    'write_settings_requires_admin?': type('boolean').describe(
      'Whether updating these settings requires a user to be an organization administrator. When disabled, updating settings can be done by any member.',
    ),
    'pr_only_branch_overrides?': type('string[]').describe(
      'This field is used in conjunction with the `build_prs_only`, it allows you to specify a list of branches that will always triger a build. The value passed will overwrite the existing value.',
    ),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type ProjectSettings = typeof ProjectSettingsSchema.infer

export const RestrictionCreatedSchema = type({
  'id?': type('string.uuid').describe('UUID of the project restriction'),
  'project_id?': type('string.uuid').describe(
    'Deprecated - For "project" restrictions read the project ID from\n"restriction_value" instead.\n\nUUID of the project used in a project restriction.\n',
  ),
  'name?': type('string').describe(
    'Contains a human-readable reference for the restriction. For\n"project" restrictions this is the name of the project.\n\nMay be null.\n',
  ),
  'restriction_type?': type("'project' | 'expression' | 'group'").describe(
    'Type of the restriction',
  ),
  'restriction_value?': type('string').describe('Value used to evaluate the restriction'),
  '+': 'reject',
})

export type RestrictionCreated = typeof RestrictionCreatedSchema.infer

export const RestrictionDeletedSchema = type({
  'message?': type('string').describe('Response message'),
  '+': 'reject',
})

export type RestrictionDeleted = typeof RestrictionDeletedSchema.infer

export const UsageExportJobSchema = type({
  usage_export_job_id: 'string.uuid',
  state: "'created' | 'processing' | 'failed' | 'completed'",
  start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  end: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  download_urls: type('string.url[]').describe(
    'A list of pre signed urls that the client can use to download the results of a Usage Export.',
  ),
  '+': 'reject',
})

export type UsageExportJob = typeof UsageExportJobSchema.infer

export const GetUsageExportJobStatusSchema = type({
  usage_export_job_id: 'string.uuid',
  state: "'created' | 'processing' | 'failed' | 'completed'",
  download_urls: type('string.url[]').describe(
    'A list of pre signed urls that the client can use to download the results of a Usage Export.',
  ),
  'error_reason?': 'string',
  '+': 'reject',
})

export type GetUsageExportJobStatus = typeof GetUsageExportJobStatusSchema.infer

export const TriggerPipelineRequestSchema = type({
  'definition_id?': type('string.uuid').describe(
    'The unique id for the pipeline definition. This can be found in the page Project Settings > Pipelines.',
  ),
  'config?': type({
    'branch?': type('string').describe(
      'The branch that should be used to fetch the config file.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
    ),
    'tag?': type('string').describe(
      'The tag that should be used to fetch the config file.\nThe commit that this tag points to is used for the pipeline.\nNote that branch and tag are mutually exclusive.\n',
    ),
    '+': 'reject',
  }),
  'checkout?': type({
    'branch?': type('string').describe(
      'The branch that should be used to check out code on a checkout step.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
    ),
    'tag?': type('string').describe(
      'The tag that should be used to check out code on a checkout step.\nThe commit that this tag points to is used for the pipeline. Note that branch and tag are mutually exclusive.\n',
    ),
    '+': 'reject',
  }),
  'parameters?': type('unknown').describe(
    'An object containing pipeline parameters and their values.\nPipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.\n',
  ),
  '+': 'reject',
})

export type TriggerPipelineRequest = typeof TriggerPipelineRequestSchema.infer

export const PipelineNotTriggeredResponseSchema = type({
  'message?': type('string').describe(
    'A message indicating the reason why a pipeline was not triggered',
  ),
  '+': 'reject',
})

export type PipelineNotTriggeredResponse = typeof PipelineNotTriggeredResponseSchema.infer

export const PipelineTriggeredResponseSchema = type({
  'state?': "'created' | 'errored' | 'setup-pending' | 'setup' | 'pending'",
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'number?': 'number.integer',
  'id?': 'string.uuid',
  '+': 'reject',
})

export type PipelineTriggeredResponse = typeof PipelineTriggeredResponseSchema.infer

export const PipelineDefinitionRepoSchema = type({
  'full_name?': type('string').describe('The fully-qualified name of the repository.'),
  'external_id?': type('string').describe(
    'External identifier for the repository, as defined by the respective version control provider.',
  ),
  '+': 'reject',
})

export type PipelineDefinitionRepo = typeof PipelineDefinitionRepoSchema.infer

export const PipelineDefinitionSchema = type({
  'id?': type('string.uuid').describe('The unique ID of the pipeline definition.'),
  'name?': type('string').describe('The name of the pipeline definition.'),
  'description?': type('string').describe('The description of the pipeline definition.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the pipeline definition was created.'),
  'config_source?': type({
    'provider?': type('string').describe('The integration provider for this resource.'),
    'repo?': PipelineDefinitionRepoSchema,
    'file_path?': type('string').describe(
      'Path to CircleCI config YAML file to use for this pipeline definition.',
    ),
    '+': 'reject',
  }).describe(
    'The resource that stores the CircleCI config YAML used for this pipeline definition.',
  ),
  'checkout_source?': type({
    'provider?': type('string').describe('The integration provider for this resource.'),
    'repo?': PipelineDefinitionRepoSchema,
    '+': 'reject',
  }).describe('The resource to be used when running the `checkout` command.'),
  '+': 'reject',
})

export type PipelineDefinition = typeof PipelineDefinitionSchema.infer

export const PipelineDefinitionListSchema = type({
  'items?': type(PipelineDefinitionSchema).array(),
  '+': 'reject',
})

export type PipelineDefinitionList = typeof PipelineDefinitionListSchema.infer

export const CreatePipelineDefinitionRequestSchema = type({
  name: type('string').describe('The name of the pipeline definition.'),
  'description?': type('string').describe('The description of the pipeline definition.'),
  config_source: type(
    type({
      provider: type("'github_app' | 'github_server'").describe(
        'The integration provider for this resource. Supported external providers are `github_app` and `github_server`.',
      ),
      repo: type({
        external_id: type('string').describe(
          'External identifier for the repository, as defined by the respective version control provider.',
        ),
        '+': 'reject',
      }),
      file_path: type('string').describe(
        'Path to CircleCI config YAML file to use for this pipeline definition.',
      ),
      '+': 'reject',
    }).describe('Config source for external providers (repo required)'),
  ).or(
    type({
      provider: type("'circleci'").describe('The integration provider for this resource.'),
      file_path: type('string').describe(
        'Path to CircleCI config YAML file to use for this pipeline definition.',
      ),
      '+': 'reject',
    }).describe('Config source for CircleCI provider (no repo required)'),
  ),
  checkout_source: type({
    provider: type("'github_app' | 'github_server'").describe(
      'The integration provider for this resource. Supported values are `github_app` and `github_server`.',
    ),
    repo: type({
      external_id: type('string').describe(
        'External identifier for the repository, as defined by the respective version control provider.',
      ),
      '+': 'reject',
    }),
    '+': 'reject',
  }).describe('The resource to be used when running the `checkout` command.'),
  '+': 'reject',
})

export type CreatePipelineDefinitionRequest = typeof CreatePipelineDefinitionRequestSchema.infer

export const UpdatePipelineDefinitionRequestSchema = type({
  'name?': type('string').describe('The name of the pipeline definition.'),
  'description?': type('string').describe('The description of the pipeline definition.'),
  'config_source?': type({
    'file_path?': type('string').describe(
      'Path to CircleCI config YAML file to use for this pipeline definition.',
    ),
    '+': 'reject',
  }).describe(
    'The resource that stores the CircleCI config YAML used for this pipeline definition.',
  ),
  'checkout_source?': type({
    'provider?': type('string').describe(
      'The integration provider for this resource. Supported values include `github_app` and `github_server`.',
    ),
    'repo?': type({
      'external_id?': type('string').describe(
        'External identifier for the repository, as defined by the respective version control provider.',
      ),
      '+': 'reject',
    }),
    '+': 'reject',
  }).describe('The resource to be used when running the `checkout` command.'),
  '+': 'reject',
})

export type UpdatePipelineDefinitionRequest = typeof UpdatePipelineDefinitionRequestSchema.infer

export const PipelineDefinitionDeletedSchema = type({
  'message?': type('string').describe('Response message'),
  '+': 'reject',
})

export type PipelineDefinitionDeleted = typeof PipelineDefinitionDeletedSchema.infer

export const TriggerEventPresetSchema = type(
  "'all-pushes' | 'only-tags' | 'default-branch-pushes' | 'only-build-prs' | 'only-open-prs' | 'only-labeled-prs' | 'only-merged-prs' | 'only-ready-for-review-prs' | 'only-build-pushes-to-non-draft-prs' | 'only-merged-or-closed-prs' | 'pr-comment-equals-run-ci' | 'non-draft-pr-opened' | 'pushes-to-merge-queues'",
).describe(
  'The name of the event preset to use when filtering events for this trigger.\n\nWhen `event_source.provider` is `github_app` or `github_server`, all preset values are supported.\n\nWhen `event_source.provider` is `github_oauth`, this field is **required** and only the following values are accepted: `all-pushes`, `only-build-prs`.\n\nNot applicable when `event_source.provider` is `webhook` or `schedule`.',
)

export type TriggerEventPreset = typeof TriggerEventPresetSchema.infer

export const TriggerSchema = type({
  'id?': type('string.uuid').describe('The unique ID of the trigger.'),
  'event_name?': type('string').describe('The name of the event that will trigger the pipeline.'),
  'event_source?': type({
    'provider?': type('string').describe(
      'The integration provider for this resource. One of `github_app`, `github_server`, `github_oauth`, `webhook`, or `schedule`.',
    ),
    'repo?': type({
      'full_name?': type('string').describe('The fully-qualified name of the repository.'),
      'external_id?': type('string').describe(
        'External identifier for the repository, as defined by the respective version control provider.',
      ),
      '+': 'reject',
    }).describe(
      'Information pertaining to the repository used as a source of events for this trigger, if applicable.',
    ),
    'webhook?': type({
      'url?': type('string').describe('The URL to use when triggering this webhook.'),
      'sender?': type('string').describe('The name of the webhook sender.'),
      '+': 'reject',
    }).describe(
      'Information pertaining to the custom webhook used as a source of events for this trigger, if applicable.',
    ),
    'schedule?': type({
      'cron_expression?': type('string').describe(
        'The cron expression defining when this trigger fires.',
      ),
      'attribution_actor?': type({
        'id?': type('string.uuid').describe(
          'The unique ID of the user that pipeline runs are attributed to.',
        ),
        '+': 'reject',
      }).describe(
        'The actor that pipeline runs from this trigger are attributed to. On creation, callers supply `current` or `system` as a string; the response returns the resolved actor as an object containing their user ID.',
      ),
      '+': 'reject',
    }).describe(
      'Information pertaining to the schedule used as a source of events for this trigger, if applicable.',
    ),
    '+': 'reject',
  }).describe(
    'The source of events to use for this trigger. Will contain either a `repo`, `webhook`, or `schedule` object depending on the `provider`. (The `github_app`, `github_server`, and `github_oauth` providers imply a `repo`, `webhook` implies a `webhook`, and `schedule` implies a `schedule`.)',
  ),
  'event_preset?': TriggerEventPresetSchema,
  'checkout_ref?': type('string').describe(
    'The ref to use when checking out code for pipeline runs created from this trigger. If empty, the ref provided in the trigger event is used.',
  ),
  'config_ref?': type('string').describe(
    'The ref to use when fetching config for pipeline runs created from this trigger. If empty, the ref provided in the trigger event is used.',
  ),
  'disabled?': type('boolean').describe(
    'Whether the trigger is disabled. Not supported for triggers where `event_source.provider` is `github_oauth`.',
  ),
  'parameters?': type('unknown').describe(
    'Pipeline parameters passed when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
  ),
  '+': 'reject',
})

export type Trigger = typeof TriggerSchema.infer

export const TriggerListSchema = type({ 'items?': type(TriggerSchema).array(), '+': 'reject' })

export type TriggerList = typeof TriggerListSchema.infer

export const CreateTriggerRequestSchema = type({
  event_source: type({
    provider: type('string').describe(
      'The integration provider for this resource. Currently `github_app`, `github_server`, `github_oauth`, `webhook`, and `schedule` are the only supported values.',
    ),
    'repo?': type({
      external_id: type('string').describe(
        'External identifier for the repository, as defined by the respective version control provider.',
      ),
      '+': 'reject',
    }).describe(
      'Information pertaining to the repository used as a source of events for this trigger, if applicable.',
    ),
    'webhook?': type({
      'sender?': type('string').describe('The sender of the webhook.'),
      '+': 'reject',
    }).describe(
      'Information pertaining to the custom webhook being used as a source of events for this trigger, if applicable.',
    ),
    'schedule?': type({
      'cron_expression?': type('string').describe(
        'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
      ),
      'attribution_actor?': type("'current' | 'system'").describe(
        'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who created the trigger, or `system` to attribute runs to the CircleCI system actor.',
      ),
      '+': 'reject',
    }).describe(
      'Schedule configuration for this trigger. Only applicable when `provider` is `schedule`.',
    ),
    '+': 'reject',
  }).describe(
    'The source of events to use for this trigger. The `repo` object must be specified when `provider` is `github_app`, `github_server`, or `github_oauth`, the `webhook` object may only be specified when `provider` is `webhook`, and the `schedule` object must be specified when `provider` is `schedule`.',
  ),
  'event_preset?': TriggerEventPresetSchema.describe(
    'The event preset to use for this trigger.\n\n- **`github_app` / `github_server`**: Optional. All preset values are supported.\n- **`github_oauth`**: **Required.** Only `all-pushes` and `only-build-prs` are accepted.\n- **`webhook` / `schedule`**: Not applicable. Must be omitted.',
  ),
  'checkout_ref?': type('string').describe(
    'The ref to use when checking out code for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the checkout source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
  ),
  'config_ref?': type('string').describe(
    'The ref to use when fetching config for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the config source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
  ),
  'event_name?': type('string').describe(
    'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
  ),
  'disabled?': type('boolean').describe(
    'Whether the trigger should be disabled upon creation. Not supported for triggers where `event_source.provider` is `github_oauth`.',
  ),
  'parameters?': type('unknown').describe(
    'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
  ),
  '+': 'reject',
})

export type CreateTriggerRequest = typeof CreateTriggerRequestSchema.infer

export const UpdateTriggerRequestSchema = type({
  'event_preset?': TriggerEventPresetSchema,
  'checkout_ref?': type('string').describe(
    'The ref to use when checking out code for pipeline runs created from this trigger.',
  ),
  'config_ref?': type('string').describe(
    'The ref to use when fetching config for pipeline runs created from this trigger.',
  ),
  'event_name?': type('string').describe(
    'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
  ),
  'disabled?': type('boolean').describe(
    'A flag indicating whether the trigger is disabled or not. Not supported for triggers where `event_source.provider` is `github_oauth`.',
  ),
  'event_source?': type({
    'webhook?': type({
      'sender?': type('string').describe(
        'The sender of the webhook. This can only be set for triggers where `provider` is `webhook`.',
      ),
      '+': 'reject',
    }),
    'schedule?': type({
      'cron_expression?': type('string').describe(
        'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
      ),
      'attribution_actor?': type("'current' | 'system'").describe(
        'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who sends this update request, or `system` to attribute runs to the CircleCI system actor.',
      ),
      '+': 'reject',
    }).describe(
      'Schedule configuration to update for this trigger. Only applicable when `provider` is `schedule`.',
    ),
    '+': 'reject',
  }),
  'parameters?': type('unknown').describe(
    'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
  ),
  '+': 'reject',
})

export type UpdateTriggerRequest = typeof UpdateTriggerRequestSchema.infer

export const TriggerDeletedSchema = type({
  'message?': type('string').describe('Response message'),
  '+': 'reject',
})

export type TriggerDeleted = typeof TriggerDeletedSchema.infer

export const RollbackProjectRequestSchema = type({
  component_name: type('string').describe('The component name'),
  current_version: type('string').describe('The current version'),
  environment_name: type('string').describe('The environment name'),
  'namespace?': type('string').describe('The namespace'),
  'parameters?': type({ '[string]': 'unknown' }).describe(
    'The extra parameters for the rollback pipeline',
  ),
  'reason?': type('string').describe('The reason for the rollback'),
  target_version: type('string').describe('The target version'),
  '+': 'reject',
})

export type RollbackProjectRequest = typeof RollbackProjectRequestSchema.infer

export const RollbackProjectResponseSchema = type({
  'id?': type('string.uuid').describe(
    'The ID of the rollback pipeline or the command created to handle the rollback',
  ),
  'rollback_type?': type('string').describe('The type of the rollback'),
  '+': 'reject',
})

export type RollbackProjectResponse = typeof RollbackProjectResponseSchema.infer

export const LabelSchema = type({
  'key?': type('string').describe('The key of the label'),
  'value?': type('string').describe('The value of the label'),
  '+': 'reject',
})

export type Label = typeof LabelSchema.infer

export const ComponentSchema = type({
  'id?': type('string.uuid').describe('The component ID'),
  'name?': type('string').describe('The component name'),
  'project_id?': type('string.uuid').describe('The project ID of the component'),
  'labels?': type(LabelSchema).array().describe('The labels associated with the component'),
  'release_count?': type('number.integer').describe('The number of releases for this component'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the component was created'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the component was updated'),
  '+': 'reject',
})

export type Component = typeof ComponentSchema.infer

export const PaginatedComponentListSchema = type({
  'items?': type(ComponentSchema).array(),
  'next_page_token?': type('string | null').describe(
    'The pagination token to use when fetching the next page in this result set.',
  ),
  '+': 'reject',
})

export type PaginatedComponentList = typeof PaginatedComponentListSchema.infer

export const VersionSchema = type({
  'name?': type('string').describe('The version name'),
  'environment_id?': type('string.uuid').describe(
    'The ID of the environment in which the version has been deployed',
  ),
  'namespace?': type('string').describe('The namespace in which the version was deployed'),
  'is_live?': type('boolean').describe('Whether the version is live or not'),
  'pipeline_id?': type('string.uuid').describe('The ID of the pipeline that deployed the version'),
  'workflow_id?': type('string.uuid').describe(
    'The ID of the CircleCI workflow that deployed the version',
  ),
  'job_id?': type('string.uuid').describe('The ID of the CircleCI job that deployed the version'),
  'job_number?': type('number.integer').describe(
    'The number of the CircleCI job that deployed the version',
  ),
  'last_deployed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which the version was last deployed'),
  '+': 'reject',
})

export type Version = typeof VersionSchema.infer

export const PaginatedComponentVersionListSchema = type({
  'items?': type(VersionSchema).array(),
  'next_page_token?': type('string | null').describe(
    'The pagination token to use when fetching the next page in this result set.',
  ),
  '+': 'reject',
})

export type PaginatedComponentVersionList = typeof PaginatedComponentVersionListSchema.infer

export const EnvironmentSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the environment was created'),
  'description?': type('string').describe('Short description given to the environment'),
  'id?': type('string.uuid').describe('The environment ID'),
  'labels?': type(LabelSchema).array().describe('The labels associated to the environment'),
  'name?': type('string').describe('The environment name'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the environment was updated'),
  '+': 'reject',
})

export type Environment = typeof EnvironmentSchema.infer

export const PaginatedEnvironmentListSchema = type({
  'items?': type(EnvironmentSchema).array(),
  'next_page_token?': type('string | null').describe(
    'The pagination token to use when fetching the next page in this result set.',
  ),
  '+': 'reject',
})

export type PaginatedEnvironmentList = typeof PaginatedEnvironmentListSchema.infer

export const ExporterSchema = type({
  'id?': type('string.uuid').describe('The exporter ID.'),
  'org_id?': type('string.uuid').describe('The organization ID that owns this exporter.'),
  'endpoint?': type('string').describe('The OTLP endpoint to send spans to.'),
  'protocol?': type("'grpc' | 'http'").describe('The OTLP transport to use when exporting data.'),
  'insecure?': type('boolean').describe('Whether to use an insecure connection to the endpoint.'),
  'headers?': type({ '[string]': 'string' }).describe(
    'Additional headers to include in export requests. Header values are encrypted at rest and will appear redacted as "xxxx" in responses.',
  ),
  'issues?': type('string[]').describe(
    'A list of validation issues detected with this exporter configuration, such as an endpoint that no longer resolves. Only present when issues are detected.',
  ),
  '+': 'reject',
})

export type Exporter = typeof ExporterSchema.infer

export const ExporterListSchema = type(ExporterSchema).array()

export type ExporterList = typeof ExporterListSchema.infer

export const CreateExporterRequestSchema = type({
  org_id: type('string.uuid').describe('The organization ID to create the exporter for.'),
  endpoint: type('string').describe(
    "The OTLP endpoint to send spans to. Don't include https:// or grpc://. Just the hostname and port are required.",
  ),
  protocol: type("'grpc' | 'http'").describe('The OTLP transport to use when exporting data.'),
  'insecure?': type('boolean').describe('Whether to use an insecure connection to the endpoint.'),
  'headers?': type({ '[string]': 'string' }).describe(
    'Additional headers to include in export requests.',
  ),
  '+': 'reject',
})

export type CreateExporterRequest = typeof CreateExporterRequestSchema.infer

export const WebhookScopeSchema = type({
  id: type('string.uuid').describe(
    'ID of the scope being used (at the moment, only project ID is supported).',
  ),
  type: type('string').describe('Type of the scope being used.'),
  '+': 'reject',
}).describe('The scope in which the relevant events that will trigger webhooks.')

export type WebhookScope = typeof WebhookScopeSchema.infer

export const WebhookSchema = type({
  id: type('string.uuid').describe('The unique ID of the webhook.'),
  name: type('string').describe('Name of the webhook.'),
  url: type('string').describe(
    'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
  ),
  verify_tls: type('boolean').describe(
    'Whether to enforce TLS certificate verification when delivering the webhook.',
  ),
  signing_secret: type('string').describe(
    'Masked value of the secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
  ),
  events: type("'workflow-completed' | 'job-completed'")
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Events that will trigger the webhook.'),
  scope: WebhookScopeSchema,
  is_enabled: type('boolean').describe('Whether the webhook is enabled.'),
  auto_disabled_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "The date and time CircleCI automatically disabled the webhook, or null if it has not. It can't be set through the API.",
    ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the webhook was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the webhook was last updated.'),
  '+': 'reject',
})

export type Webhook = typeof WebhookSchema.infer

export const WebhookListSchema = type({
  items: type(WebhookSchema).array(),
  next_page_token: type('string | null').describe(
    'A token to pass as a `page-token` query parameter to return the next page of results.',
  ),
  '+': 'reject',
})

export type WebhookList = typeof WebhookListSchema.infer

export const CreateWebhookScopeSchema = type({
  id: type('string').describe(
    'ID of the scope being used (at the moment, only project ID is supported).',
  ),
  type: type("'project'").describe('Type of the scope being used.'),
  '+': 'reject',
}).describe('The scope in which the relevant events that will trigger webhooks.')

export type CreateWebhookScope = typeof CreateWebhookScopeSchema.infer

export const CreateWebhookRequestSchema = type({
  name: type('string').describe('Name of the webhook.'),
  events: type("'workflow-completed' | 'job-completed'")
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Events that will trigger the webhook.'),
  url: type('string').describe(
    'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
  ),
  'verify-tls': type('boolean').describe(
    'Whether to enforce TLS certificate verification when delivering the webhook.',
  ),
  'signing-secret': type('string').describe(
    'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
  ),
  'is-enabled?': type('boolean').describe('Whether the webhook is enabled. Defaults to true.'),
  scope: CreateWebhookScopeSchema,
  '+': 'reject',
}).describe('The parameters for a create webhook request.')

export type CreateWebhookRequest = typeof CreateWebhookRequestSchema.infer

export const UpdateWebhookRequestSchema = type({
  'name?': type('string').describe('Name of the webhook.'),
  'events?': type("'workflow-completed' | 'job-completed'")
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Events that will trigger the webhook.'),
  'url?': type('string').describe(
    'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
  ),
  'signing-secret?': type('string').describe(
    'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
  ),
  'verify-tls?': type('boolean').describe(
    'Whether to enforce TLS certificate verification when delivering the webhook.',
  ),
  'is-enabled?': type('boolean').describe(
    'Whether the webhook is enabled. Omit it to keep the current value.',
  ),
  '+': 'reject',
}).describe('The parameters for an update webhook request.')

export type UpdateWebhookRequest = typeof UpdateWebhookRequestSchema.infer

export const WebhookDeletedSchema = type({
  'message?': type('string').describe('Response message.'),
  '+': 'reject',
})

export type WebhookDeleted = typeof WebhookDeletedSchema.infer

export const PipelineValuesSchema = type('unknown')

export type PipelineValues = typeof PipelineValuesSchema.infer

export const WorkflowSchema = type({
  pipeline_id: type('string.uuid').describe('The ID of the pipeline this workflow belongs to.'),
  'canceled_by?': type('string.uuid').describe('The ID of the user who canceled the workflow.'),
  id: type('string.uuid').describe('The unique ID of the workflow.'),
  'auto_rerun_number?': type('number.integer').describe(
    'Present if this workflow was auto-rerun from a previous workflow. The Nth auto-rerun workflow will have auto_rerun_number N.',
  ),
  name: type('string').describe('The name of the workflow.'),
  project_slug: type('string').describe(
    'The project-slug for the pipeline this workflow belongs to.',
  ),
  'errored_by?': type('string.uuid').describe(
    'The ID of the user associated with the error on the workflow.',
  ),
  'tag?': type("'setup' | null").describe('Tag used for the workflow.'),
  status: type(
    "'success' | 'canceled' | 'error' | 'failed' | 'failing' | 'not_run' | 'on_hold' | 'running' | 'unauthorized'",
  ).describe('The current status of the workflow.'),
  started_by: type('string.uuid').describe('The ID of the user who started the workflow.'),
  'max_auto_reruns?': type('number.integer').describe(
    'The maximum number of auto reruns specified for the workflow.',
  ),
  pipeline_number: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of the pipeline this workflow belongs to.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the workflow was created.'),
  stopped_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time the workflow stopped.'),
  '+': 'reject',
})

export type Workflow = typeof WorkflowSchema.infer

export const GetJobResponseSchema = type({
  id: 'string.uuid',
  name: 'string',
  'job_number?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of the job.'),
  'type?': type('string').describe('The type of the job.'),
  status: 'string',
  project_id: 'string.uuid',
  pipeline_id: 'string.uuid',
  workflow_id: 'string.uuid',
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'stopped_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type GetJobResponse = typeof GetJobResponseSchema.infer

export const ClaimsParamsSchema = type('string')
export const OrgIDParamsSchema = type('string.uuid')
export const ProjectIDParamsSchema = type('string.uuid')
export const ContextParamsSchema = type('string')
export const DecisionIDParamsSchema = type('string')
export const OwnerIDParamsSchema = type('string')
export const OwnerIdQueryParamsSchema = type('string.uuid')
export const OwnerSlugQueryParamsSchema = type('string')
export const OwnerTypeQueryParamsSchema = type("'account' | 'organization'")
export const PageTokenParamsSchema = type('string')
export const ContextIdParamsSchema = type('string.uuid')
export const EnvVarNameParamsSchema = type('string')
export const RestrictionIdParamsSchema = type('string')
export const JobIdParamsSchema = type('string.uuid')
export const ProviderParamsSchema = type("'github' | 'gh' | 'bitbucket' | 'bb' | 'circleci'")
export const OrganizationParamsSchema = type('string')
export const ProjectParamsSchema = type('string')
export const JobNumberParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const ProviderNoGitlabParamsSchema = type(
  "'github' | 'gh' | 'bitbucket' | 'bb' | 'circleci'",
)
export const PipelineIdParamsSchema = type('string.uuid')
export const ProjectIdParamsSchema = type('string')
export const PipelineDefinitionIdParamsSchema = type('string')
export const TriggerIdParamsSchema = type('string')
export const OrgIdParamsSchema = type('string')
export const PageParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const LimitParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const UserIdParamsSchema = type('string')
export const PaginationLimitParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const GroupIdParamsSchema = type('string.uuid')
export const UsageExportJobIdParamsSchema = type('string.uuid')
export const NamespaceParamsSchema = type('string')
export const NameParamsSchema = type('string')
export const OrbIdParamsSchema = type('string.uuid')
export const VersionParamsSchema = type('string')
export const NamespaceNameParamsSchema = type('string')
export const NamespacePathParamsSchema = type('string')
export const NamePathParamsSchema = type('string')
export const ScopeIdQueryParamsSchema = type('string.uuid')
export const ScopeTypeQueryParamsSchema = type("'project'")
export const IsEnabledQueryParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const WebhookIdParamsSchema = type('string.uuid')
export const OrgIdQueryParamsSchema = type('string.uuid')
export const OtelExporterIdParamsSchema = type('string.uuid')
export const PageSizeParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const EnvironmentIdParamsSchema = type('string.uuid')
export const ProjectIdQueryParamsSchema = type('string.uuid')
export const ComponentIdParamsSchema = type('string')
export const EnvironmentIdQueryParamsSchema = type('string.uuid')
export const WorkflowIdParamsSchema = type('string.uuid')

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
  content: { 'application/json': { schema: type({ error: 'string' }) } },
}
export const ForbiddenResponse = {
  description: 'The user is forbidden from making this request\n',
  content: { 'application/json': { schema: type({ error: 'string' }) } },
}
export const InternalServerErrorResponse = {
  description: 'Something unexpected happened on the server.',
  content: { 'application/json': { schema: type({ error: 'string' }) } },
}
export const UnauthenticatedResponse = {
  description: 'The request is unauthenticated\n',
  content: { 'application/json': { schema: type({ error: 'string' }) } },
}
export const UnauthorizedResponse = {
  description: 'The request is unauthorized\n',
  content: { 'application/json': { schema: type({ error: 'string' }) } },
}
export const UnexpectedServerErrorResponse = {
  description: 'Something unexpected happened on the server.',
  content: { 'application/json': { schema: type({ error: 'string' }) } },
}
export const _401InvalidTokenResponse = {
  description: 'Credentials provided are invalid.',
  content: {
    'application/json': {
      schema: type({ 'message?': 'string', '+': 'reject' }),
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
      schema: type({ 'message?': 'string', '+': 'reject' }),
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
  content: { 'application/json': { schema: type({ 'message?': 'string', '+': 'reject' }) } },
}
export const _500InternalServerErrorResponse = {
  description: 'Internal server error.',
  content: { 'application/json': { schema: type({ 'message?': 'string', '+': 'reject' }) } },
}
export const _400InvalidContextIdResponse = {
  description: 'Context ID provided is invalid.',
  content: { 'application/json': { schema: type({ 'message?': 'string', '+': 'reject' }) } },
}
export const _400InvalidRestrictionIdResponse = {
  description: 'Context restriction ID provided is invalid.',
  content: { 'application/json': { schema: type({ 'message?': 'string', '+': 'reject' }) } },
}
export const _400UnexpectedRequestBodyResponse = {
  description: 'Unexpected request body provided.',
  content: { 'application/json': { schema: type({ 'message?': 'string', '+': 'reject' }) } },
}
export const _400ImproperPayloadResponse = {
  description: 'JSON passed in the request does not adhere to the expected schema.',
  content: {
    'application/json': {
      schema: type({ 'message?': 'string', '+': 'reject' }),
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
  content: { 'application/json': { schema: type({ 'message?': 'string', '+': 'reject' }) } },
}
export const _405CannotCreateStandaloneProjectResponse = {
  description:
    'Create projects using the API is currently supported for classic Github OAuth and Bitbucket projects only.',
  content: { 'application/json': { schema: type({ 'message?': 'string', '+': 'reject' }) } },
}
export const _404ProjectNotFoundResponse = {
  description:
    'Insufficient credentials for a private project, OR the organization, project, or repository does not exist.',
  content: { 'application/json': { schema: type({ 'message?': 'string', '+': 'reject' }) } },
}
export const _409GroupConflictResponse = {
  description: 'A conflict has occurred while attempting to create the resource.\n',
  content: {
    'application/json': {
      schema: type({ 'message?': 'string', '+': 'reject' }),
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
  content: { 'application/json': { schema: type({ 'message?': 'string', '+': 'reject' }) } },
}
export const _400InvalidOrbIdResponse = {
  description: 'Orb ID provided is invalid.',
  content: { 'application/json': { schema: type({ 'message?': 'string', '+': 'reject' }) } },
}
export const _409EntityConflictResponse = {
  description: 'A conflict has occurred while attempting to create the resource.\n',
  content: { 'application/json': { schema: type({ 'message?': 'string', '+': 'reject' }) } },
}
export const _400InvalidWorkflowIdResponse = {
  description: 'Workflow ID provided is invalid.',
  content: { 'application/json': { schema: type({ 'message?': 'string', '+': 'reject' }) } },
}

export const getInsightsPagesProjectSlugSummaryHandler = defineHandler({
  param: { '~standard': type({ 'project-slug': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'reporting-window?':
        "'last-7-days' | 'last-90-days' | 'last-24-hours' | 'last-30-days' | 'last-60-days'",
      'branches?': type({}),
      'workflow-names?': type({}),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'org_id?': type('unknown').describe('The unique ID of the organization'),
      'project_id?': type('unknown').describe('The unique ID of the project'),
      'project_data?': type({
        metrics: type({
          total_runs: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe(
              'The total number of runs, including runs that are still on-hold or running.',
            ),
          total_duration_secs: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe('Total duration, in seconds.'),
          total_credits_used: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe('The total credits consumed over the current timeseries interval.'),
          success_rate: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          throughput: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The average number of runs per day.'),
        }).describe('Metrics aggregated across all workflows and branches for a project.'),
        trends: type({
          total_runs: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The trend value for total number of runs.'),
          total_duration_secs: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Trend value for total duration.'),
          total_credits_used: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The trend value for total credits consumed.'),
          success_rate: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The trend value for the success rate.'),
          throughput: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Trend value for the average number of runs per day.'),
        }).describe('Metric trends aggregated across all workflows and branches for a project.'),
      }).describe('Metrics and trends data aggregated for a given project.'),
      'project_workflow_data?': type(
        type({
          workflow_name: type('string').describe('The name of the workflow.'),
          metrics: type({
            total_credits_used: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The total credits consumed over the current timeseries interval.'),
            p95_duration_secs: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The 95th percentile duration among a group of workflow runs.'),
            total_runs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe(
                'The total number of runs, including runs that are still on-hold or running.',
              ),
            success_rate: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
          }).describe('Metrics aggregated across a workflow or branchfor a project.'),
          trends: type({
            total_credits_used: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The trend value for total credits consumed.'),
            p95_duration_secs: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The 95th percentile duration among a group of workflow runs.'),
            total_runs: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The trend value for total number of runs.'),
            success_rate: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The trend value for the success rate.'),
          }).describe('Trends aggregated across a workflow or branch for a project.'),
        }),
      )
        .array()
        .describe('A list of metrics and trends data for workflows for a given project.'),
      'project_workflow_branch_data?': type(
        type({
          workflow_name: type('string').describe('The name of the workflow.'),
          branch: type('string').describe("The VCS branch of a workflow's trigger."),
          metrics: type({
            total_credits_used: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The total credits consumed over the current timeseries interval.'),
            p95_duration_secs: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The 95th percentile duration among a group of workflow runs.'),
            total_runs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe(
                'The total number of runs, including runs that are still on-hold or running.',
              ),
            success_rate: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
          }).describe('Metrics aggregated across a workflow or branchfor a project.'),
          trends: type({
            total_credits_used: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The trend value for total credits consumed.'),
            p95_duration_secs: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The 95th percentile duration among a group of workflow runs.'),
            total_runs: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The trend value for total number of runs.'),
            success_rate: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The trend value for the success rate.'),
          }).describe('Trends aggregated across a workflow or branch for a project.'),
        }),
      )
        .array()
        .describe('A list of metrics and trends data for branches for a given project.'),
      'all_branches?': type(type('string').describe("The VCS branch of a workflow's trigger."))
        .array()
        .describe('A list of all the branches for a given project.'),
      'all_workflows?': type(type('string').describe('The name of the workflow.'))
        .array()
        .describe('A list of all the workflows for a given project.'),
    })['~standard'],
  },
})

export const postInsightsPagesProjectSlugSummaryHandler = defineHandler({
  param: { '~standard': type({ 'project-slug': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'reporting-window?': type(
        "'last-7-days' | 'last-90-days' | 'last-24-hours' | 'last-30-days' | 'last-60-days'",
      ).describe(
        'The time window used to calculate summary metrics. If not provided, defaults to last-90-days',
      ),
      'branches?': type('string[]').describe(
        "The names of VCS branches to include in branch-level workflow metrics. If empty or not provided, defaults to the project's default branch.",
      ),
      'workflow-names?': type('string[]').describe(
        'The names of workflows to include in workflow-level metrics. If empty or not provided, includes all workflows.',
      ),
    }).describe('Filters for the project summary metrics and trends.')['~standard'],
  },
  response: {
    '~standard': type({
      'org_id?': type('unknown').describe('The unique ID of the organization'),
      'project_id?': type('unknown').describe('The unique ID of the project'),
      'project_data?': type({
        metrics: type({
          total_runs: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe(
              'The total number of runs, including runs that are still on-hold or running.',
            ),
          total_duration_secs: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe('Total duration, in seconds.'),
          total_credits_used: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe('The total credits consumed over the current timeseries interval.'),
          success_rate: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          throughput: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The average number of runs per day.'),
        }).describe('Metrics aggregated across all workflows and branches for a project.'),
        trends: type({
          total_runs: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The trend value for total number of runs.'),
          total_duration_secs: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Trend value for total duration.'),
          total_credits_used: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The trend value for total credits consumed.'),
          success_rate: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The trend value for the success rate.'),
          throughput: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Trend value for the average number of runs per day.'),
        }).describe('Metric trends aggregated across all workflows and branches for a project.'),
      }).describe('Metrics and trends data aggregated for a given project.'),
      'project_workflow_data?': type(
        type({
          workflow_name: type('string').describe('The name of the workflow.'),
          metrics: type({
            total_credits_used: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The total credits consumed over the current timeseries interval.'),
            p95_duration_secs: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The 95th percentile duration among a group of workflow runs.'),
            total_runs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe(
                'The total number of runs, including runs that are still on-hold or running.',
              ),
            success_rate: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
          }).describe('Metrics aggregated across a workflow or branchfor a project.'),
          trends: type({
            total_credits_used: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The trend value for total credits consumed.'),
            p95_duration_secs: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The 95th percentile duration among a group of workflow runs.'),
            total_runs: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The trend value for total number of runs.'),
            success_rate: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The trend value for the success rate.'),
          }).describe('Trends aggregated across a workflow or branch for a project.'),
        }),
      )
        .array()
        .describe('A list of metrics and trends data for workflows for a given project.'),
      'project_workflow_branch_data?': type(
        type({
          workflow_name: type('string').describe('The name of the workflow.'),
          branch: type('string').describe("The VCS branch of a workflow's trigger."),
          metrics: type({
            total_credits_used: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The total credits consumed over the current timeseries interval.'),
            p95_duration_secs: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The 95th percentile duration among a group of workflow runs.'),
            total_runs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe(
                'The total number of runs, including runs that are still on-hold or running.',
              ),
            success_rate: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
          }).describe('Metrics aggregated across a workflow or branchfor a project.'),
          trends: type({
            total_credits_used: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The trend value for total credits consumed.'),
            p95_duration_secs: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The 95th percentile duration among a group of workflow runs.'),
            total_runs: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The trend value for total number of runs.'),
            success_rate: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The trend value for the success rate.'),
          }).describe('Trends aggregated across a workflow or branch for a project.'),
        }),
      )
        .array()
        .describe('A list of metrics and trends data for branches for a given project.'),
      'all_branches?': type(type('string').describe("The VCS branch of a workflow's trigger."))
        .array()
        .describe('A list of all the branches for a given project.'),
      'all_workflows?': type(type('string').describe('The name of the workflow.'))
        .array()
        .describe('A list of all the workflows for a given project.'),
    })['~standard'],
  },
})

export const getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsHandler = defineHandler({
  param: {
    '~standard': type({ 'project-slug': 'string', 'workflow-name': 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'branch?': 'string',
      'granularity?': "'daily' | 'hourly'",
      'start-date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end-date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      next_page_token: type('string').describe(
        'A token to pass as a `page-token` query parameter to return the next page of results.',
      ),
      items: type(
        type({
          name: type('string').describe('The name of the workflow.'),
          min_started_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The start time for the earliest execution included in the metrics.'),
          max_ended_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The end time of the last execution included in the metrics.'),
          timestamp: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The start of the interval for timeseries metrics.'),
          metrics: type({
            total_runs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe(
                'The total number of runs, including runs that are still on-hold or running.',
              ),
            failed_runs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The number of failed runs.'),
            successful_runs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The number of successful runs.'),
            throughput: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The average number of runs per day.'),
            median_credits_used: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The median credits consumed over the current timeseries interval.'),
            total_credits_used: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The total credits consumed over the current timeseries interval.'),
            duration_metrics: type({
              min: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The minimum duration, in seconds, among a group of runs.'),
              median: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The median duration, in seconds, among a group of runs.'),
              max: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The max duration, in seconds, among a group of runs.'),
              p95: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The 95th percentile duration, in seconds, among a group of runs.'),
              total: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The total duration, in seconds, added across a group of runs.'),
            }).describe('Metrics relating to the duration of runs for a workflow.'),
          }).describe("Metrics relating to a workflow's runs."),
        }),
      )
        .array()
        .describe('Aggregate metrics for a workflow at a time granularity'),
    }).describe('Project level timeseries metrics response')['~standard'],
  },
})

export const getInsightsOrgSlugSummaryHandler = defineHandler({
  param: { '~standard': type({ 'org-slug': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'reporting-window?':
        "'last-7-days' | 'last-90-days' | 'last-24-hours' | 'last-30-days' | 'last-60-days'",
      'project-names?': type({}),
    })['~standard'],
  },
  response: {
    '~standard': type({
      org_data: type({
        metrics: type({
          total_runs: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe(
              'The total number of runs, including runs that are still on-hold or running.',
            ),
          total_duration_secs: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe('Total duration, in seconds.'),
          total_credits_used: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe('The total credits consumed over the current timeseries interval.'),
          success_rate: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          throughput: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The average number of runs per day.'),
        }).describe('Metrics for a single org metrics.'),
        trends: type({
          total_runs: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The trend value for total number of runs.'),
          total_duration_secs: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Trend value for total duration.'),
          total_credits_used: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The trend value for total credits consumed.'),
          success_rate: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The trend value for the success rate.'),
          throughput: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Trend value for the average number of runs per day.'),
        }).describe('Trends for a single org.'),
      }).describe('Aggregated metrics for an org, with trends.'),
      org_project_data: type(
        type({
          project_name: type('string').describe('The name of the project.'),
          metrics: type({
            total_credits_used: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The total credits consumed over the current timeseries interval.'),
            total_duration_secs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('Total duration, in seconds.'),
            total_runs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe(
                'The total number of runs, including runs that are still on-hold or running.',
              ),
            success_rate: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
          }).describe('Metrics for a single project, across all branches.'),
          trends: type({
            total_credits_used: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The trend value for total credits consumed.'),
            total_duration_secs: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('Trend value for total duration.'),
            total_runs: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The trend value for total number of runs.'),
            success_rate: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The trend value for the success rate.'),
          }).describe('Trends for a single project, across all branches.'),
        }),
      )
        .array()
        .describe('Metrics for a single project, across all branches'),
      all_projects: type('string[]').describe(
        'A list of all the project names in the organization.',
      ),
    }).describe('Summary metrics with trends for the entire org, and for each project.')[
      '~standard'
    ],
  },
})

export const getInsightsProjectSlugBranchesHandler = defineHandler({
  param: { '~standard': type({ 'project-slug': 'string' })['~standard'] },
  query: { '~standard': type({ 'workflow-name?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      org_id: type('unknown').describe('The unique ID of the organization'),
      project_id: type('unknown').describe('The unique ID of the project'),
      branches: type(type('string').describe("The VCS branch of a workflow's trigger."))
        .array()
        .describe('A list of all the branches for a given project.'),
    }).describe('Project branches response.')['~standard'],
  },
})

export const getInsightsProjectSlugFlakyTestsHandler = defineHandler({
  param: { '~standard': type({ 'project-slug': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'flaky-tests': type(
        type({
          'time-wasted?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).and(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          ),
          'workflow-created-at': type('string').describe(
            'The date and time when workflow was created.',
          ),
          'workflow-id': type('unknown').describe(
            'The ID of the workflow associated with the provided test counts',
          ),
          classname: type('string').describe('The class the test belongs to.'),
          'pipeline-number': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .and(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
            )
            .describe('The number of the pipeline.'),
          'workflow-name': type('string').describe('The name of the workflow.'),
          'test-name': type('string').describe('The name of the test.'),
          'job-name': type('string').describe('The name of the job.'),
          'job-number': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .and(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
            )
            .describe('The number of the job.'),
          'times-flaked': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe('The number of times the test flaked.'),
          source: type('string').describe('The source of the test.'),
          file: type('string').describe('The file the test belongs to.'),
        }),
      )
        .array()
        .describe(
          'A list of all instances of flakes. Note that a test is no longer considered flaky after 2 weeks have passed without a flake. Each flake resets this timer.',
        ),
      'total-flaky-tests': type('number').describe(
        'A count of unique tests that have failed. If your project has N tests that have flaked multiple times each, this will be equal to N.',
      ),
    }).describe('Flaky tests response')['~standard'],
  },
})

export const getInsightsProjectSlugWorkflowsHandler = defineHandler({
  param: { '~standard': type({ 'project-slug': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page-token?': 'string',
      'all-branches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'branch?': 'string',
      'reporting-window?':
        "'last-7-days' | 'last-90-days' | 'last-24-hours' | 'last-30-days' | 'last-60-days'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      items: type(
        type({
          name: type('string').describe('The name of the workflow.'),
          metrics: type({
            total_runs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe(
                'The total number of runs, including runs that are still on-hold or running.',
              ),
            successful_runs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The number of successful runs.'),
            mttr: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe(
                'The mean time to recovery (mean time between failures and their next success) in seconds.',
              ),
            total_credits_used: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe(
                'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
              ),
            failed_runs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The number of failed runs.'),
            success_rate: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            duration_metrics: type({
              min: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The minimum duration, in seconds, among a group of runs.'),
              mean: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The mean duration, in seconds, among a group of runs.'),
              median: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The median duration, in seconds, among a group of runs.'),
              p95: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The 95th percentile duration, in seconds, among a group of runs.'),
              max: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The max duration, in seconds, among a group of runs.'),
              standard_deviation: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The standard deviation, in seconds, among a group of runs.'),
            }).describe('Metrics relating to the duration of runs for a workflow.'),
            total_recoveries: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The number of recovered workflow executions per day.'),
            throughput: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The average number of runs per day.'),
          }).describe("Metrics relating to a workflow's runs."),
          window_start: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The timestamp of the first build within the requested reporting window.'),
          window_end: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The timestamp of the last build within the requested reporting window.'),
          project_id: type('unknown').describe('The unique ID of the project'),
        }),
      )
        .array()
        .describe('Workflow summary metrics.'),
      next_page_token: type('string').describe(
        'A token to pass as a `page-token` query parameter to return the next page of results.',
      ),
    }).describe('Paginated workflow summary metrics.')['~standard'],
  },
})

export const getInsightsProjectSlugWorkflowsWorkflowNameHandler = defineHandler({
  param: {
    '~standard': type({ 'project-slug': 'string', 'workflow-name': 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'all-branches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'branch?': 'string',
      'page-token?': 'string',
      'start-date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end-date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      items: type(
        type({
          id: type('string.uuid').describe('The unique ID of the workflow.'),
          branch: type('string').describe("The VCS branch of a Workflow's trigger."),
          duration: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe('The duration in seconds of a run.'),
          created_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date and time the workflow was created.'),
          stopped_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date and time the workflow stopped.'),
          credits_used: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe(
              'The number of credits used during execution. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
            ),
          status: type("'success' | 'failed' | 'error' | 'canceled' | 'unauthorized'").describe(
            'Workflow status.',
          ),
          is_approval: type('boolean').describe(
            'Describes if the job is an approval job or not. Approval jobs are intermediary jobs that are created to pause the workflow until approved.',
          ),
        }),
      )
        .array()
        .describe('Recent workflow runs.'),
      next_page_token: type('string').describe(
        'A token to pass as a `page-token` query parameter to return the next page of results.',
      ),
    }).describe('Paginated recent workflow runs.')['~standard'],
  },
})

export const getInsightsProjectSlugWorkflowsWorkflowNameJobsHandler = defineHandler({
  param: {
    '~standard': type({ 'project-slug': 'string', 'workflow-name': 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'page-token?': 'string',
      'all-branches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'branch?': 'string',
      'reporting-window?':
        "'last-7-days' | 'last-90-days' | 'last-24-hours' | 'last-30-days' | 'last-60-days'",
      'job-name?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      items: type(
        type({
          name: type('string').describe('The name of the job.'),
          metrics: type({
            total_runs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe(
                'The total number of runs, including runs that are still on-hold or running.',
              ),
            failed_runs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The number of failed runs.'),
            successful_runs: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The number of successful runs.'),
            duration_metrics: type({
              min: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The minimum duration, in seconds, among a group of runs.'),
              mean: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The mean duration, in seconds, among a group of runs.'),
              median: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The median duration, in seconds, among a group of runs.'),
              p95: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The 95th percentile duration, in seconds, among a group of runs.'),
              max: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
                .describe('The max duration, in seconds, among a group of runs.'),
              standard_deviation: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('The standard deviation, in seconds, among a group of runs.'),
            }).describe('Metrics relating to the duration of runs for a workflow job.'),
            success_rate: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            total_credits_used: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe(
                'The total credits consumed by the job in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
              ),
            throughput: type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe('The average number of runs per day.'),
          }).describe("Metrics relating to a workflow job's runs."),
          window_start: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The timestamp of the first build within the requested reporting window.'),
          window_end: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The timestamp of the last build within the requested reporting window.'),
        }),
      )
        .array()
        .describe('Job summary metrics.'),
      next_page_token: type('string').describe(
        'A token to pass as a `page-token` query parameter to return the next page of results.',
      ),
    }).describe('Paginated workflow job summary metrics.')['~standard'],
  },
})

export const getInsightsProjectSlugWorkflowsWorkflowNameSummaryHandler = defineHandler({
  param: {
    '~standard': type({ 'project-slug': 'string', 'workflow-name': 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'all-branches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'branch?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      metrics: type({
        total_runs: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('The total number of runs, including runs that are still on-hold or running.'),
        successful_runs: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('The number of successful runs.'),
        mttr: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe(
            'The mean time to recovery (mean time between failures and their next success) in seconds.',
          ),
        total_credits_used: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe(
            'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
          ),
        failed_runs: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('The number of failed runs.'),
        success_rate: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        completed_runs: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('The number of runs that ran to completion within the aggregation window'),
        window_start: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The timestamp of the first build within the requested reporting window.'),
        duration_metrics: type({
          min: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe('The minimum duration, in seconds, among a group of runs.'),
          mean: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe('The mean duration, in seconds, among a group of runs.'),
          median: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe('The median duration, in seconds, among a group of runs.'),
          p95: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe('The 95th percentile duration, in seconds, among a group of runs.'),
          max: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe('The max duration, in seconds, among a group of runs.'),
          standard_deviation: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The standard deviation, in seconds, among a group of runs.'),
        }).describe('Metrics relating to the duration of runs for a workflow.'),
        window_end: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The timestamp of the last build within the requested reporting window.'),
        throughput: type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The average number of runs per day.'),
      }).describe('Metrics aggregated across a workflow for a given time window.'),
      trends: type({
        total_runs: type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The trend value for total number of runs.'),
        failed_runs: type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The trend value for number of failed runs.'),
        success_rate: type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The trend value for the success rate.'),
        p95_duration_secs: type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'Trend value for the 95th percentile duration for a workflow for a given time window.',
          ),
        median_duration_secs: type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'Trend value for the 50th percentile duration for a workflow for a given time window.',
          ),
        total_credits_used: type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The trend value for total credits consumed.'),
        mttr: type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'trend for mean time to recovery (mean time between failures and their next success).',
          ),
        throughput: type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Trend value for the average number of runs per day.'),
      }).describe('Trends for aggregated metrics across a workflow for a given time window.'),
      workflow_names: type('string[]').describe(
        'A list of all the workflow names for a given project.',
      ),
    }).describe('Workflow level aggregated metrics and trends response')['~standard'],
  },
})

export const getInsightsProjectSlugWorkflowsWorkflowNameTestMetricsHandler = defineHandler({
  param: {
    '~standard': type({ 'project-slug': 'string', 'workflow-name': 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'branch?': 'string',
      'all-branches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      average_test_count: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('The average number of tests executed per run'),
      most_failed_tests: type(
        type({
          p95_duration: type('number').describe(
            'The 95th percentile duration, in seconds, among a group of test runs.',
          ),
          total_runs: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe('The total number of times the test was run.'),
          classname: type('string').describe('The class the test belongs to.'),
          failed_runs: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe('The number of times the test failed'),
          flaky: type('boolean').describe('Whether the test is flaky.'),
          source: type('string').describe('The source of the test.'),
          file: type('string').describe('The file the test belongs to.'),
          job_name: type('string').describe('The name of the job.'),
          test_name: type('string').describe('The name of the test.'),
        }),
      )
        .array()
        .describe('Metrics for the most frequently failing tests'),
      most_failed_tests_extra: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe(
          'The number of tests with the same success rate being omitted from most_failed_tests',
        ),
      slowest_tests: type(
        type({
          p95_duration: type('number').describe(
            'The 95th percentile duration, in seconds, among a group of test runs.',
          ),
          total_runs: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe('The total number of times the test was run.'),
          classname: type('string').describe('The class the test belongs to.'),
          failed_runs: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe('The number of times the test failed'),
          flaky: type('boolean').describe('Whether the test is flaky.'),
          source: type('string').describe('The source of the test.'),
          file: type('string').describe('The file the test belongs to.'),
          job_name: type('string').describe('The name of the job.'),
          test_name: type('string').describe('The name of the test.'),
        }),
      )
        .array()
        .describe('Metrics for the slowest running tests'),
      slowest_tests_extra: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe(
          'The number of tests with the same duration rate being omitted from slowest_tests',
        ),
      total_test_runs: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe('The total number of test runs'),
      test_runs: type(
        type({
          pipeline_number: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .describe('The number of the pipeline associated with the provided test counts'),
          workflow_id: type('unknown').describe(
            'The ID of the workflow associated with the provided test counts',
          ),
          success_rate: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('The success rate calculated from test counts'),
          test_counts: type({
            error: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The number of tests with the error status'),
            failure: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The number of tests with the failure status'),
            skipped: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The number of tests with the skipped status'),
            success: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The number of tests with the success status'),
            total: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .describe('The total number of tests'),
          }).describe('Test counts for a given pipeline number'),
        }),
      )
        .array()
        .describe('Test counts grouped by pipeline number and workflow id'),
    }).describe('Project level test metrics response')['~standard'],
  },
})

export const postJobsJobIdCancelHandler = defineHandler({
  param: { '~standard': type({ 'job-id': 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({ message: type('string').describe('A human-readable message') }).describe(
      'message response',
    )['~standard'],
  },
})

export const getJobsJobIdHandler = defineHandler({
  param: { '~standard': type({ job_id: 'string.uuid' })['~standard'] },
  response: { '~standard': GetJobResponseSchema['~standard'] },
})

export const getMeHandler = defineHandler({
  response: {
    '~standard': type({
      avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
      id: type('string.uuid').describe('The unique ID of the user.'),
      login: type('string').describe('The login information for the user on the VCS.'),
      name: type('string').describe('The name of the user.'),
    })['~standard'],
  },
})

export const getMeCollaborationsHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        id: type('string.uuid').describe('The UUID of the organization'),
        'vcs-type': type('string').describe('The VCS provider'),
        name: type('string').describe('The name of the organization'),
        avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
        slug: type('string').describe('The slug of the organization'),
      }),
    ).array()['~standard'],
  },
})

export const postOrganizationHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string').describe('The name of the organization.'),
      vcs_type: type("'github' | 'bitbucket' | 'circleci'").describe(
        'The version control system type for the organization.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: type('string').describe('The unique ID of the organization.'),
      name: type('string').describe('The name of the organization.'),
      slug: type('string').describe(
        'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
      ),
      vcs_type: type("'github' | 'bitbucket' | 'circleci'").describe(
        'The version control system type for the organization.',
      ),
      'avatar_url?': type('string').describe('The URL for the avatar for the organization.'),
    })['~standard'],
  },
})

export const getOrganizationOrgSlugOrIdHandler = defineHandler({
  param: { '~standard': type({ 'org-slug-or-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      id: type('string').describe('The unique ID of the organization.'),
      name: type('string').describe('The name of the organization.'),
      slug: type('string').describe(
        'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
      ),
      vcs_type: type("'github' | 'bitbucket' | 'circleci'").describe(
        'The version control system type for the organization.',
      ),
      'avatar_url?': type('string').describe('The URL for the avatar for the organization.'),
    })['~standard'],
  },
})

export const deleteOrganizationOrgSlugOrIdHandler = defineHandler({
  param: { '~standard': type({ 'org-slug-or-id': 'string' })['~standard'] },
  response: {
    '~standard': type({ message: type('string').describe('A human-readable message') }).describe(
      'message response',
    )['~standard'],
  },
})

export const postOrganizationOrgSlugOrIdProjectHandler = defineHandler({
  param: { '~standard': type({ 'org-slug-or-id': 'string' })['~standard'] },
  json: {
    '~standard': type({ name: type('string').describe('The name of the project') })['~standard'],
  },
  response: {
    '~standard': type({
      slug: type('string').describe(
        'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
      ),
      name: type('string').describe('The name of the project'),
      id: 'string.uuid',
      organization_name: type('string').describe(
        'The name of the organization the project belongs to',
      ),
      organization_slug: type('string').describe(
        'The slug of the organization the project belongs to',
      ),
      organization_id: type('string.uuid').describe(
        'The id of the organization the project belongs to',
      ),
      vcs_info: type({
        vcs_url: type('string').describe("URL to the repository hosting the project's code"),
        provider: type("'Bitbucket' | 'CircleCI' | 'GitHub'").describe('The VCS provider'),
        default_branch: 'string',
      }).describe('Information about the VCS that hosts the project source code.'),
    }).describe('NOTE: The definition of Project is subject to change.')['~standard'],
  },
})

export const getOrganizationOrgSlugOrIdUrlOrbAllowListHandler = defineHandler({
  param: { '~standard': type({ 'org-slug-or-id': 'string' })['~standard'] },
  response: {
    '~standard': type({
      items: type(
        type({
          id: type('string').describe('URL orb allow-list entry UUID.'),
          name: type('string').describe('Name of the URL orb allow-list entry.'),
          prefix: type('unknown').describe(
            'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
          ),
          auth: type("'github-oauth' | 'none' | 'bitbucket-oauth' | 'github-app'").describe(
            'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
          ),
        }),
      ).array(),
    })['~standard'],
  },
})

export const postOrganizationOrgSlugOrIdUrlOrbAllowListHandler = defineHandler({
  param: { '~standard': type({ 'org-slug-or-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('Name of the URL orb allow-list entry.'),
      prefix: type('unknown').describe(
        'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
      ),
      auth: type("'github-oauth' | 'none' | 'bitbucket-oauth' | 'github-app'").describe(
        'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: type('string').describe('URL orb allow-list entry UUID.'),
      message: type('string').describe('Message describing the outcome of an operation'),
    })['~standard'],
  },
})

export const deleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryIdHandler = defineHandler({
  param: {
    '~standard': type({ 'org-slug-or-id': 'string', 'allow-list-entry-id': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      id: type('string').describe('URL orb allow-list entry UUID.'),
      message: type('string').describe('Message describing the outcome of an operation'),
    })['~standard'],
  },
})

export const getPipelineHandler = defineHandler({
  query: {
    '~standard': type({
      'org-slug?': 'string',
      'page-token?': 'string',
      'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      items: type(
        type({
          id: type('string.uuid').describe('The unique ID of the pipeline.'),
          errors: type(
            type({
              type: type(
                "'config' | 'invalid-trigger-setup' | 'config-fetch' | 'timeout' | 'permission' | 'other' | 'trigger-rule' | 'plan'",
              ).describe('The type of error.'),
              message: type('string').describe('A human-readable error message.'),
            }).describe('An error with a type and message.'),
          )
            .array()
            .describe('A sequence of errors that have occurred within the pipeline.'),
          project_slug: type('string').describe('The project-slug for the pipeline.'),
          'updated_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date and time the pipeline was last updated.'),
          number: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The number of the pipeline.'),
          'trigger_parameters?': type({
            '[string]': type(
              type(
                type('string').or(
                  type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ),
              ).or('boolean'),
            ).or(type({})),
          }),
          state: type("'created' | 'errored' | 'setup-pending' | 'setup' | 'pending'").describe(
            'The current state of the pipeline.',
          ),
          created_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date and time the pipeline was created.'),
          warnings: type(
            type({
              type: type('string').describe('The type of warning.'),
              message: type('string').describe('A human-readable warning message.'),
              description: type('string').describe('A short description of the warning type.'),
              'url?': type('string').describe('A URL with more information about the warning.'),
            }).describe('A warning with a type and message.'),
          )
            .array()
            .describe('A sequence of warnings that have occurred within the pipeline.'),
          trigger: type({
            type: type("'scheduled_pipeline' | 'explicit' | 'api' | 'webhook'").describe(
              'The type of trigger.',
            ),
            received_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the trigger was received.'),
            actor: type({
              login: type('string').describe('The login information for the user on the VCS.'),
              avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
            }).describe('The user who triggered the Pipeline.'),
          }).describe('A summary of the trigger.'),
          'vcs?': type({
            provider_name: type('string').describe(
              'Name of the VCS provider (e.g. GitHub, Bitbucket).',
            ),
            target_repository_url: type('string').describe(
              'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
            ),
            'branch?': type('string').describe(
              'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
            ),
            'review_id?': type('string').describe('The code review id.'),
            'review_url?': type('string').describe('The code review URL.'),
            revision: type('string').describe('The code revision the pipeline ran.'),
            'tag?': type('string').describe(
              'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
            ),
            'commit?': type({
              subject: type('string').describe('The subject of the commit message.'),
              body: type('string').describe('The body of the commit message.'),
            }).describe('The latest commit in the pipeline.'),
            origin_repository_url: type('string').describe(
              'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
            ),
          }).describe('VCS information for the pipeline.'),
        }).describe('A pipeline response.'),
      ).array(),
      next_page_token: type('string').describe(
        'A token to pass as a `page-token` query parameter to return the next page of results.',
      ),
    }).describe('List of pipelines')['~standard'],
  },
})

export const postPipelineContinueHandler = defineHandler({
  json: {
    '~standard': type({
      'continuation-key': type('string').describe('A pipeline continuation key.'),
      configuration: type('string').describe('A configuration string for the pipeline.'),
      'parameters?': type({ '[string]': 'number.integer | string | boolean' }).describe(
        'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ message: type('string').describe('A human-readable message') }).describe(
      'message response',
    )['~standard'],
  },
})

export const getPipelinePipelineIdHandler = defineHandler({
  param: { '~standard': type({ 'pipeline-id': 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      id: type('string.uuid').describe('The unique ID of the pipeline.'),
      errors: type(
        type({
          type: type(
            "'config' | 'invalid-trigger-setup' | 'config-fetch' | 'timeout' | 'permission' | 'other' | 'trigger-rule' | 'plan'",
          ).describe('The type of error.'),
          message: type('string').describe('A human-readable error message.'),
        }).describe('An error with a type and message.'),
      )
        .array()
        .describe('A sequence of errors that have occurred within the pipeline.'),
      project_slug: type('string').describe('The project-slug for the pipeline.'),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time the pipeline was last updated.'),
      number: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of the pipeline.'),
      'trigger_parameters?': type({
        '[string]': type(
          type(
            type('string').or(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
            ),
          ).or('boolean'),
        ).or(type({})),
      }),
      state: type("'created' | 'errored' | 'setup-pending' | 'setup' | 'pending'").describe(
        'The current state of the pipeline.',
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time the pipeline was created.'),
      warnings: type(
        type({
          type: type('string').describe('The type of warning.'),
          message: type('string').describe('A human-readable warning message.'),
          description: type('string').describe('A short description of the warning type.'),
          'url?': type('string').describe('A URL with more information about the warning.'),
        }).describe('A warning with a type and message.'),
      )
        .array()
        .describe('A sequence of warnings that have occurred within the pipeline.'),
      trigger: type({
        type: type("'scheduled_pipeline' | 'explicit' | 'api' | 'webhook'").describe(
          'The type of trigger.',
        ),
        received_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the trigger was received.'),
        actor: type({
          login: type('string').describe('The login information for the user on the VCS.'),
          avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
        }).describe('The user who triggered the Pipeline.'),
      }).describe('A summary of the trigger.'),
      'vcs?': type({
        provider_name: type('string').describe(
          'Name of the VCS provider (e.g. GitHub, Bitbucket).',
        ),
        target_repository_url: type('string').describe(
          'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
        ),
        'branch?': type('string').describe(
          'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
        ),
        'review_id?': type('string').describe('The code review id.'),
        'review_url?': type('string').describe('The code review URL.'),
        revision: type('string').describe('The code revision the pipeline ran.'),
        'tag?': type('string').describe(
          'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
        ),
        'commit?': type({
          subject: type('string').describe('The subject of the commit message.'),
          body: type('string').describe('The body of the commit message.'),
        }).describe('The latest commit in the pipeline.'),
        origin_repository_url: type('string').describe(
          'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
        ),
      }).describe('VCS information for the pipeline.'),
    }).describe('A pipeline response.')['~standard'],
  },
})

export const getPipelinePipelineIdConfigHandler = defineHandler({
  param: { '~standard': type({ 'pipeline-id': 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      source: type('string').describe(
        'The source configuration for the pipeline, before any config compilation has been performed. If there is no config, then this field will be empty.',
      ),
      compiled: type('string').describe(
        "The compiled configuration for the pipeline, after all orb expansion has been performed. If there were errors processing the pipeline's configuration, then this field may be empty.",
      ),
      'setup-config?': type('string').describe(
        "The setup configuration for the pipeline used for Setup Workflows. If there were errors processing the pipeline's configuration or if setup workflows are not enabled, then this field should not exist",
      ),
      'compiled-setup-config?': type('string').describe(
        "The compiled setup configuration for the pipeline, after all orb expansion has been performed. If there were errors processing the pipeline's setup workflows, then this field may be empty.",
      ),
    }).describe('The configuration strings for the pipeline.')['~standard'],
  },
})

export const getPipelinePipelineIdWorkflowHandler = defineHandler({
  param: { '~standard': type({ 'pipeline-id': 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'page-token?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      items: type(
        type({
          pipeline_id: type('string.uuid').describe(
            'The ID of the pipeline this workflow belongs to.',
          ),
          'canceled_by?': 'string.uuid',
          id: type('string.uuid').describe('The unique ID of the workflow.'),
          'auto_rerun_number?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .describe(
              'Present if this workflow was auto-rerun from a previous workflow. The Nth auto-rerun workflow will have auto_rerun_number N',
            ),
          name: type('string').describe('The name of the workflow.'),
          project_slug: type('string').describe(
            'The project-slug for the pipeline this workflow belongs to.',
          ),
          'errored_by?': 'string.uuid',
          'tag?': type("'setup'").describe('Tag used for the workflow'),
          status: type(
            "'success' | 'running' | 'not_run' | 'failed' | 'error' | 'failing' | 'on_hold' | 'canceled' | 'unauthorized'",
          ).describe('The current status of the workflow.'),
          started_by: 'string.uuid',
          'max_auto_reruns?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .describe('The maximum number of auto reruns specified for the workflow.'),
          pipeline_number: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The number of the pipeline this workflow belongs to.'),
          created_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date and time the workflow was created.'),
          stopped_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date and time the workflow stopped.'),
        }).describe('A workflow'),
      )
        .array()
        .describe('A list of workflows.'),
      next_page_token: type('string').describe(
        'A token to pass as a `page-token` query parameter to return the next page of results.',
      ),
    }).describe('A list of workflows and associated pagination token.')['~standard'],
  },
})

export const getPipelinePipelineIdValuesHandler = defineHandler({
  param: { '~standard': type({ pipeline_id: 'string.uuid' })['~standard'] },
  response: { '~standard': PipelineValuesSchema['~standard'] },
})

export const getProjectProjectSlugHandler = defineHandler({
  param: { '~standard': type({ 'project-slug': 'string' })['~standard'] },
  response: {
    '~standard': type({
      slug: type('string').describe(
        'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
      ),
      name: type('string').describe('The name of the project'),
      id: 'string.uuid',
      organization_name: type('string').describe(
        'The name of the organization the project belongs to',
      ),
      organization_slug: type('string').describe(
        'The slug of the organization the project belongs to',
      ),
      organization_id: type('string.uuid').describe(
        'The id of the organization the project belongs to',
      ),
      vcs_info: type({
        vcs_url: type('string').describe("URL to the repository hosting the project's code"),
        provider: type("'Bitbucket' | 'CircleCI' | 'GitHub'").describe('The VCS provider'),
        default_branch: 'string',
      }).describe('Information about the VCS that hosts the project source code.'),
    }).describe('NOTE: The definition of Project is subject to change.')['~standard'],
  },
})

export const deleteProjectProjectSlugHandler = defineHandler({
  param: { '~standard': type({ 'project-slug': 'string' })['~standard'] },
  response: {
    '~standard': type({ message: type('string').describe('A human-readable message') }).describe(
      'message response',
    )['~standard'],
  },
})

export const getProjectProjectSlugCheckoutKeyHandler = defineHandler({
  param: { '~standard': type({ 'project-slug': 'string' })['~standard'] },
  query: { '~standard': type({ 'digest?': "'sha256' | 'md5'" })['~standard'] },
  response: {
    '~standard': type({
      items: type(
        type({
          'public-key': type('string').describe('A public SSH key.'),
          type: type("'deploy-key' | 'github-user-key'").describe(
            'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
          ),
          fingerprint: type('string').describe('An SSH key fingerprint.'),
          preferred: type('boolean').describe(
            'A boolean value that indicates if this key is preferred.',
          ),
          'created-at': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date and time the checkout key was created.'),
        }).describe('A checkout key'),
      ).array(),
      next_page_token: type('string').describe(
        'A token to pass as a `page-token` query parameter to return the next page of results.',
      ),
    })['~standard'],
  },
})

export const postProjectProjectSlugCheckoutKeyHandler = defineHandler({
  param: { '~standard': type({ 'project-slug': 'string' })['~standard'] },
  json: {
    '~standard': type({
      type: type("'user-key' | 'deploy-key'").describe(
        'The type of checkout key to create. This may be either `deploy-key` or `user-key`.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'public-key': type('string').describe('A public SSH key.'),
      type: type("'deploy-key' | 'github-user-key'").describe(
        'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
      ),
      fingerprint: type('string').describe('An SSH key fingerprint.'),
      preferred: type('boolean').describe(
        'A boolean value that indicates if this key is preferred.',
      ),
      'created-at': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time the checkout key was created.'),
    }).describe('A checkout key')['~standard'],
  },
})

export const getProjectProjectSlugCheckoutKeyFingerprintHandler = defineHandler({
  param: { '~standard': type({ 'project-slug': 'string', fingerprint: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'public-key': type('string').describe('A public SSH key.'),
      type: type("'deploy-key' | 'github-user-key'").describe(
        'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
      ),
      fingerprint: type('string').describe('An SSH key fingerprint.'),
      preferred: type('boolean').describe(
        'A boolean value that indicates if this key is preferred.',
      ),
      'created-at': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time the checkout key was created.'),
    }).describe('A checkout key')['~standard'],
  },
})

export const deleteProjectProjectSlugCheckoutKeyFingerprintHandler = defineHandler({
  param: { '~standard': type({ 'project-slug': 'string', fingerprint: 'string' })['~standard'] },
  response: {
    '~standard': type({ message: type('string').describe('A human-readable message') }).describe(
      'message response',
    )['~standard'],
  },
})

export const getProjectProjectSlugEnvvarHandler = defineHandler({
  param: { '~standard': type({ 'project-slug': 'string' })['~standard'] },
  response: {
    '~standard': type({
      items: type(
        type({
          name: type('string').describe('The name of the environment variable.'),
          value: type('string').describe('The value of the environment variable.'),
          'created-at?': type('unknown').describe(
            'The creation timestamp of the environment variable.',
          ),
        }).describe(
          'An environment variable is a map containing a value and an optional timestamp.',
        ),
      ).array(),
      next_page_token: type('string').describe(
        'A token to pass as a `page-token` query parameter to return the next page of results.',
      ),
    })['~standard'],
  },
})

export const postProjectProjectSlugEnvvarHandler = defineHandler({
  param: { '~standard': type({ 'project-slug': 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('The name of the environment variable.'),
      value: type('string').describe('The value of the environment variable.'),
    }).describe('An environment variable request requires a name and a value')['~standard'],
  },
  response: {
    '~standard': type({
      name: type('string').describe('The name of the environment variable.'),
      value: type('string').describe('The value of the environment variable.'),
      'created-at?': type('unknown').describe(
        'The creation timestamp of the environment variable.',
      ),
    }).describe('An environment variable is a map containing a value and an optional timestamp.')[
      '~standard'
    ],
  },
})

export const getProjectProjectSlugEnvvarNameHandler = defineHandler({
  param: { '~standard': type({ 'project-slug': 'string', name: 'string' })['~standard'] },
  response: {
    '~standard': type({
      name: type('string').describe('The name of the environment variable.'),
      value: type('string').describe('The value of the environment variable.'),
      'created-at?': type('unknown').describe(
        'The creation timestamp of the environment variable.',
      ),
    }).describe('An environment variable is a map containing a value and an optional timestamp.')[
      '~standard'
    ],
  },
})

export const deleteProjectProjectSlugEnvvarNameHandler = defineHandler({
  param: { '~standard': type({ 'project-slug': 'string', name: 'string' })['~standard'] },
  response: {
    '~standard': type({ message: type('string').describe('A human-readable message') }).describe(
      'message response',
    )['~standard'],
  },
})

export const postProjectProjectSlugJobJobNumberCancelHandler = defineHandler({
  param: { '~standard': type({ 'job-number': 'unknown', 'project-slug': 'string' })['~standard'] },
  response: {
    '~standard': type({ message: type('string').describe('A human-readable message') }).describe(
      'message response',
    )['~standard'],
  },
})

export const getProjectProjectSlugPipelineHandler = defineHandler({
  param: { '~standard': type({ 'project-slug': 'string' })['~standard'] },
  query: { '~standard': type({ 'branch?': 'string', 'page-token?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      items: type(
        type({
          id: type('string.uuid').describe('The unique ID of the pipeline.'),
          errors: type(
            type({
              type: type(
                "'config' | 'invalid-trigger-setup' | 'config-fetch' | 'timeout' | 'permission' | 'other' | 'trigger-rule' | 'plan'",
              ).describe('The type of error.'),
              message: type('string').describe('A human-readable error message.'),
            }).describe('An error with a type and message.'),
          )
            .array()
            .describe('A sequence of errors that have occurred within the pipeline.'),
          project_slug: type('string').describe('The project-slug for the pipeline.'),
          'updated_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date and time the pipeline was last updated.'),
          number: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The number of the pipeline.'),
          'trigger_parameters?': type({
            '[string]': type(
              type(
                type('string').or(
                  type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ),
              ).or('boolean'),
            ).or(type({})),
          }),
          state: type("'created' | 'errored' | 'setup-pending' | 'setup' | 'pending'").describe(
            'The current state of the pipeline.',
          ),
          created_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date and time the pipeline was created.'),
          warnings: type(
            type({
              type: type('string').describe('The type of warning.'),
              message: type('string').describe('A human-readable warning message.'),
              description: type('string').describe('A short description of the warning type.'),
              'url?': type('string').describe('A URL with more information about the warning.'),
            }).describe('A warning with a type and message.'),
          )
            .array()
            .describe('A sequence of warnings that have occurred within the pipeline.'),
          trigger: type({
            type: type("'scheduled_pipeline' | 'explicit' | 'api' | 'webhook'").describe(
              'The type of trigger.',
            ),
            received_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the trigger was received.'),
            actor: type({
              login: type('string').describe('The login information for the user on the VCS.'),
              avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
            }).describe('The user who triggered the Pipeline.'),
          }).describe('A summary of the trigger.'),
          'vcs?': type({
            provider_name: type('string').describe(
              'Name of the VCS provider (e.g. GitHub, Bitbucket).',
            ),
            target_repository_url: type('string').describe(
              'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
            ),
            'branch?': type('string').describe(
              'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
            ),
            'review_id?': type('string').describe('The code review id.'),
            'review_url?': type('string').describe('The code review URL.'),
            revision: type('string').describe('The code revision the pipeline ran.'),
            'tag?': type('string').describe(
              'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
            ),
            'commit?': type({
              subject: type('string').describe('The subject of the commit message.'),
              body: type('string').describe('The body of the commit message.'),
            }).describe('The latest commit in the pipeline.'),
            origin_repository_url: type('string').describe(
              'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
            ),
          }).describe('VCS information for the pipeline.'),
        }).describe('A pipeline response.'),
      ).array(),
      next_page_token: type('string').describe(
        'A token to pass as a `page-token` query parameter to return the next page of results.',
      ),
    }).describe('List of pipelines')['~standard'],
  },
})

export const postProjectProjectSlugPipelineHandler = defineHandler({
  param: { '~standard': type({ 'project-slug': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'branch?': type('string').describe(
        'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
      ),
      'tag?': type('string').describe(
        'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
      ),
      'parameters?': type({ '[string]': 'number.integer | string | boolean' }).describe(
        'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
      ),
    }).describe('The information you can supply when triggering a pipeline.')['~standard'],
  },
  response: {
    '~standard': type({
      id: type('string.uuid').describe('The unique ID of the pipeline.'),
      state: type("'created' | 'errored' | 'setup-pending' | 'setup' | 'pending'").describe(
        'The current state of the pipeline.',
      ),
      number: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of the pipeline.'),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time the pipeline was created.'),
    }).describe('A pipeline creation response.')['~standard'],
  },
})

export const getProjectProjectSlugPipelineMineHandler = defineHandler({
  param: { '~standard': type({ 'project-slug': 'string' })['~standard'] },
  query: { '~standard': type({ 'page-token?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      items: type(
        type({
          id: type('string.uuid').describe('The unique ID of the pipeline.'),
          errors: type(
            type({
              type: type(
                "'config' | 'invalid-trigger-setup' | 'config-fetch' | 'timeout' | 'permission' | 'other' | 'trigger-rule' | 'plan'",
              ).describe('The type of error.'),
              message: type('string').describe('A human-readable error message.'),
            }).describe('An error with a type and message.'),
          )
            .array()
            .describe('A sequence of errors that have occurred within the pipeline.'),
          project_slug: type('string').describe('The project-slug for the pipeline.'),
          'updated_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date and time the pipeline was last updated.'),
          number: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The number of the pipeline.'),
          'trigger_parameters?': type({
            '[string]': type(
              type(
                type('string').or(
                  type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                ),
              ).or('boolean'),
            ).or(type({})),
          }),
          state: type("'created' | 'errored' | 'setup-pending' | 'setup' | 'pending'").describe(
            'The current state of the pipeline.',
          ),
          created_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date and time the pipeline was created.'),
          warnings: type(
            type({
              type: type('string').describe('The type of warning.'),
              message: type('string').describe('A human-readable warning message.'),
              description: type('string').describe('A short description of the warning type.'),
              'url?': type('string').describe('A URL with more information about the warning.'),
            }).describe('A warning with a type and message.'),
          )
            .array()
            .describe('A sequence of warnings that have occurred within the pipeline.'),
          trigger: type({
            type: type("'scheduled_pipeline' | 'explicit' | 'api' | 'webhook'").describe(
              'The type of trigger.',
            ),
            received_at: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The date and time the trigger was received.'),
            actor: type({
              login: type('string').describe('The login information for the user on the VCS.'),
              avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
            }).describe('The user who triggered the Pipeline.'),
          }).describe('A summary of the trigger.'),
          'vcs?': type({
            provider_name: type('string').describe(
              'Name of the VCS provider (e.g. GitHub, Bitbucket).',
            ),
            target_repository_url: type('string').describe(
              'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
            ),
            'branch?': type('string').describe(
              'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
            ),
            'review_id?': type('string').describe('The code review id.'),
            'review_url?': type('string').describe('The code review URL.'),
            revision: type('string').describe('The code revision the pipeline ran.'),
            'tag?': type('string').describe(
              'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
            ),
            'commit?': type({
              subject: type('string').describe('The subject of the commit message.'),
              body: type('string').describe('The body of the commit message.'),
            }).describe('The latest commit in the pipeline.'),
            origin_repository_url: type('string').describe(
              'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
            ),
          }).describe('VCS information for the pipeline.'),
        }).describe('A pipeline response.'),
      ).array(),
      next_page_token: type('string').describe(
        'A token to pass as a `page-token` query parameter to return the next page of results.',
      ),
    }).describe('List of pipelines')['~standard'],
  },
})

export const getProjectProjectSlugPipelinePipelineNumberHandler = defineHandler({
  param: {
    '~standard': type({ 'project-slug': 'string', 'pipeline-number': 'unknown' })['~standard'],
  },
  response: {
    '~standard': type({
      id: type('string.uuid').describe('The unique ID of the pipeline.'),
      errors: type(
        type({
          type: type(
            "'config' | 'invalid-trigger-setup' | 'config-fetch' | 'timeout' | 'permission' | 'other' | 'trigger-rule' | 'plan'",
          ).describe('The type of error.'),
          message: type('string').describe('A human-readable error message.'),
        }).describe('An error with a type and message.'),
      )
        .array()
        .describe('A sequence of errors that have occurred within the pipeline.'),
      project_slug: type('string').describe('The project-slug for the pipeline.'),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time the pipeline was last updated.'),
      number: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of the pipeline.'),
      'trigger_parameters?': type({
        '[string]': type(
          type(
            type('string').or(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
            ),
          ).or('boolean'),
        ).or(type({})),
      }),
      state: type("'created' | 'errored' | 'setup-pending' | 'setup' | 'pending'").describe(
        'The current state of the pipeline.',
      ),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time the pipeline was created.'),
      warnings: type(
        type({
          type: type('string').describe('The type of warning.'),
          message: type('string').describe('A human-readable warning message.'),
          description: type('string').describe('A short description of the warning type.'),
          'url?': type('string').describe('A URL with more information about the warning.'),
        }).describe('A warning with a type and message.'),
      )
        .array()
        .describe('A sequence of warnings that have occurred within the pipeline.'),
      trigger: type({
        type: type("'scheduled_pipeline' | 'explicit' | 'api' | 'webhook'").describe(
          'The type of trigger.',
        ),
        received_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time the trigger was received.'),
        actor: type({
          login: type('string').describe('The login information for the user on the VCS.'),
          avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
        }).describe('The user who triggered the Pipeline.'),
      }).describe('A summary of the trigger.'),
      'vcs?': type({
        provider_name: type('string').describe(
          'Name of the VCS provider (e.g. GitHub, Bitbucket).',
        ),
        target_repository_url: type('string').describe(
          'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
        ),
        'branch?': type('string').describe(
          'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
        ),
        'review_id?': type('string').describe('The code review id.'),
        'review_url?': type('string').describe('The code review URL.'),
        revision: type('string').describe('The code revision the pipeline ran.'),
        'tag?': type('string').describe(
          'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
        ),
        'commit?': type({
          subject: type('string').describe('The subject of the commit message.'),
          body: type('string').describe('The body of the commit message.'),
        }).describe('The latest commit in the pipeline.'),
        origin_repository_url: type('string').describe(
          'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
        ),
      }).describe('VCS information for the pipeline.'),
    }).describe('A pipeline response.')['~standard'],
  },
})

export const getProjectProjectSlugScheduleHandler = defineHandler({
  param: { '~standard': type({ 'project-slug': 'string' })['~standard'] },
  query: { '~standard': type({ 'page-token?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      items: type(
        type({
          id: type('string.uuid').describe('The unique ID of the schedule.'),
          timetable: type(
            type({
              'per-hour': type('number.integer').describe(
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
              ),
              'hours-of-day': type(
                type('number.integer').describe(
                  'Hour in a day in UTC, value must be between 0 and 24',
                ),
              )
                .array()
                .describe('Hours in a day in which the schedule triggers.'),
              'days-of-week': type(
                type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                  'Day in a week, in three letters format',
                ),
              )
                .array()
                .describe('Days in a week in which the schedule triggers.'),
              'days-of-month?': type(
                type('number.integer').describe('Day in a month, between 1 and 31.'),
              )
                .array()
                .describe(
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                ),
              'months?': type(
                type(
                  "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
                ).describe('Month, in three letters format.'),
              )
                .array()
                .describe('Months in which the schedule triggers.'),
            }),
          )
            .or(
              type({
                'per-hour': type('number.integer').describe(
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
                ),
                'hours-of-day': type(
                  type('number.integer').describe(
                    'Hour in a day in UTC, value must be between 0 and 24',
                  ),
                )
                  .array()
                  .describe('Hours in a day in which the schedule triggers.'),
                'days-of-month': type(
                  type('number.integer').describe('Day in a month, between 1 and 31.'),
                )
                  .array()
                  .describe(
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                  ),
                'days-of-week?': type(
                  type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                    'Day in a week, in three letters format',
                  ),
                )
                  .array()
                  .describe('Days in a week in which the schedule triggers.'),
                'months?': type(
                  type(
                    "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
                  ).describe('Month, in three letters format.'),
                )
                  .array()
                  .describe('Months in which the schedule triggers.'),
              }),
            )
            .describe('Timetable that specifies when a schedule triggers.'),
          'updated-at': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date and time the pipeline was last updated.'),
          name: type('string').describe('Name of the schedule.'),
          'created-at': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date and time the pipeline was created.'),
          'project-slug': type('string').describe('The project-slug for the schedule'),
          parameters: type({ '[string]': 'number.integer | string | boolean' }).describe(
            'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
          ),
          actor: type({
            avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
            id: type('string.uuid').describe('The unique ID of the user.'),
            login: type('string').describe('The login information for the user on the VCS.'),
            name: type('string').describe('The name of the user.'),
          }).describe('The attribution actor who will run the scheduled pipeline.'),
          description: type('string').describe('Description of the schedule.'),
        }).describe('A schedule response'),
      ).array(),
      next_page_token: type('string').describe(
        'A token to pass as a `page-token` query parameter to return the next page of results.',
      ),
    }).describe('A sequence of schedules')['~standard'],
  },
})

export const postProjectProjectSlugScheduleHandler = defineHandler({
  param: { '~standard': type({ 'project-slug': 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('Name of the schedule.'),
      timetable: type(
        type({
          'per-hour': type('number.integer').describe(
            'Number of times a schedule triggers per hour, value must be between 1 and 60',
          ),
          'hours-of-day': type(
            type('number.integer').describe('Hour in a day in UTC, value must be between 0 and 24'),
          )
            .array()
            .describe('Hours in a day in which the schedule triggers.'),
          'days-of-week': type(
            type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
              'Day in a week, in three letters format',
            ),
          )
            .array()
            .describe('Days in a week in which the schedule triggers.'),
          'days-of-month?': type(
            type('number.integer').describe('Day in a month, between 1 and 31.'),
          )
            .array()
            .describe(
              'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
            ),
          'months?': type(
            type(
              "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
            ).describe('Month, in three letters format.'),
          )
            .array()
            .describe('Months in which the schedule triggers.'),
        }),
      )
        .or(
          type({
            'per-hour': type('number.integer').describe(
              'Number of times a schedule triggers per hour, value must be between 1 and 60',
            ),
            'hours-of-day': type(
              type('number.integer').describe(
                'Hour in a day in UTC, value must be between 0 and 24',
              ),
            )
              .array()
              .describe('Hours in a day in which the schedule triggers.'),
            'days-of-month': type(
              type('number.integer').describe('Day in a month, between 1 and 31.'),
            )
              .array()
              .describe(
                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              ),
            'days-of-week?': type(
              type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                'Day in a week, in three letters format',
              ),
            )
              .array()
              .describe('Days in a week in which the schedule triggers.'),
            'months?': type(
              type(
                "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
              ).describe('Month, in three letters format.'),
            )
              .array()
              .describe('Months in which the schedule triggers.'),
          }),
        )
        .describe('Timetable that specifies when a schedule triggers.'),
      'attribution-actor': type("'current' | 'system'").describe(
        'The attribution-actor of the scheduled pipeline.',
      ),
      parameters: type({ '[string]': 'number.integer | string | boolean' }).describe(
        'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
      ),
      'description?': type('string').describe('Description of the schedule.'),
    }).describe('The parameters for a create schedule request')['~standard'],
  },
  response: {
    '~standard': type({
      id: type('string.uuid').describe('The unique ID of the schedule.'),
      timetable: type(
        type({
          'per-hour': type('number.integer').describe(
            'Number of times a schedule triggers per hour, value must be between 1 and 60',
          ),
          'hours-of-day': type(
            type('number.integer').describe('Hour in a day in UTC, value must be between 0 and 24'),
          )
            .array()
            .describe('Hours in a day in which the schedule triggers.'),
          'days-of-week': type(
            type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
              'Day in a week, in three letters format',
            ),
          )
            .array()
            .describe('Days in a week in which the schedule triggers.'),
          'days-of-month?': type(
            type('number.integer').describe('Day in a month, between 1 and 31.'),
          )
            .array()
            .describe(
              'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
            ),
          'months?': type(
            type(
              "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
            ).describe('Month, in three letters format.'),
          )
            .array()
            .describe('Months in which the schedule triggers.'),
        }),
      )
        .or(
          type({
            'per-hour': type('number.integer').describe(
              'Number of times a schedule triggers per hour, value must be between 1 and 60',
            ),
            'hours-of-day': type(
              type('number.integer').describe(
                'Hour in a day in UTC, value must be between 0 and 24',
              ),
            )
              .array()
              .describe('Hours in a day in which the schedule triggers.'),
            'days-of-month': type(
              type('number.integer').describe('Day in a month, between 1 and 31.'),
            )
              .array()
              .describe(
                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              ),
            'days-of-week?': type(
              type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                'Day in a week, in three letters format',
              ),
            )
              .array()
              .describe('Days in a week in which the schedule triggers.'),
            'months?': type(
              type(
                "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
              ).describe('Month, in three letters format.'),
            )
              .array()
              .describe('Months in which the schedule triggers.'),
          }),
        )
        .describe('Timetable that specifies when a schedule triggers.'),
      'updated-at': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time the pipeline was last updated.'),
      name: type('string').describe('Name of the schedule.'),
      'created-at': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time the pipeline was created.'),
      'project-slug': type('string').describe('The project-slug for the schedule'),
      parameters: type({ '[string]': 'number.integer | string | boolean' }).describe(
        'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
      ),
      actor: type({
        avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
        id: type('string.uuid').describe('The unique ID of the user.'),
        login: type('string').describe('The login information for the user on the VCS.'),
        name: type('string').describe('The name of the user.'),
      }).describe('The attribution actor who will run the scheduled pipeline.'),
      description: type('string').describe('Description of the schedule.'),
    }).describe('A schedule response')['~standard'],
  },
})

export const getProjectProviderOrganizationProjectSettingsHandler = defineHandler({
  param: {
    '~standard': type({
      provider: "'github' | 'gh' | 'bitbucket' | 'bb' | 'circleci'",
      organization: 'string',
      project: 'string',
    })['~standard'],
  },
  response: { '~standard': ProjectSettingsSchema['~standard'] },
})

export const patchProjectProviderOrganizationProjectSettingsHandler = defineHandler({
  param: {
    '~standard': type({
      provider: "'github' | 'gh' | 'bitbucket' | 'bb' | 'circleci'",
      organization: 'string',
      project: 'string',
    })['~standard'],
  },
  json: { '~standard': ProjectSettingsSchema['~standard'] },
  response: { '~standard': ProjectSettingsSchema['~standard'] },
})

export const postProjectProviderOrganizationProjectPipelineRunHandler = defineHandler({
  param: {
    '~standard': type({
      provider: "'github' | 'gh' | 'bitbucket' | 'bb' | 'circleci'",
      organization: 'string',
      project: 'string',
    })['~standard'],
  },
  json: { '~standard': TriggerPipelineRequestSchema['~standard'] },
  response: {
    '~standard': type(PipelineNotTriggeredResponseSchema).or(PipelineTriggeredResponseSchema)[
      '~standard'
    ],
  },
})

export const getScheduleScheduleIdHandler = defineHandler({
  param: { '~standard': type({ 'schedule-id': 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      id: type('string.uuid').describe('The unique ID of the schedule.'),
      timetable: type(
        type({
          'per-hour': type('number.integer').describe(
            'Number of times a schedule triggers per hour, value must be between 1 and 60',
          ),
          'hours-of-day': type(
            type('number.integer').describe('Hour in a day in UTC, value must be between 0 and 24'),
          )
            .array()
            .describe('Hours in a day in which the schedule triggers.'),
          'days-of-week': type(
            type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
              'Day in a week, in three letters format',
            ),
          )
            .array()
            .describe('Days in a week in which the schedule triggers.'),
          'days-of-month?': type(
            type('number.integer').describe('Day in a month, between 1 and 31.'),
          )
            .array()
            .describe(
              'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
            ),
          'months?': type(
            type(
              "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
            ).describe('Month, in three letters format.'),
          )
            .array()
            .describe('Months in which the schedule triggers.'),
        }),
      )
        .or(
          type({
            'per-hour': type('number.integer').describe(
              'Number of times a schedule triggers per hour, value must be between 1 and 60',
            ),
            'hours-of-day': type(
              type('number.integer').describe(
                'Hour in a day in UTC, value must be between 0 and 24',
              ),
            )
              .array()
              .describe('Hours in a day in which the schedule triggers.'),
            'days-of-month': type(
              type('number.integer').describe('Day in a month, between 1 and 31.'),
            )
              .array()
              .describe(
                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              ),
            'days-of-week?': type(
              type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                'Day in a week, in three letters format',
              ),
            )
              .array()
              .describe('Days in a week in which the schedule triggers.'),
            'months?': type(
              type(
                "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
              ).describe('Month, in three letters format.'),
            )
              .array()
              .describe('Months in which the schedule triggers.'),
          }),
        )
        .describe('Timetable that specifies when a schedule triggers.'),
      'updated-at': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time the pipeline was last updated.'),
      name: type('string').describe('Name of the schedule.'),
      'created-at': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time the pipeline was created.'),
      'project-slug': type('string').describe('The project-slug for the schedule'),
      parameters: type({ '[string]': 'number.integer | string | boolean' }).describe(
        'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
      ),
      actor: type({
        avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
        id: type('string.uuid').describe('The unique ID of the user.'),
        login: type('string').describe('The login information for the user on the VCS.'),
        name: type('string').describe('The name of the user.'),
      }).describe('The attribution actor who will run the scheduled pipeline.'),
      description: type('string').describe('Description of the schedule.'),
    }).describe('A schedule response')['~standard'],
  },
})

export const deleteScheduleScheduleIdHandler = defineHandler({
  param: { '~standard': type({ 'schedule-id': 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({ message: type('string').describe('A human-readable message') }).describe(
      'message response',
    )['~standard'],
  },
})

export const patchScheduleScheduleIdHandler = defineHandler({
  param: { '~standard': type({ 'schedule-id': 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'description?': type('string').describe('Description of the schedule.'),
      'name?': type('string').describe('Name of the schedule.'),
      'timetable?': type({
        'per-hour?': type('number.integer').describe(
          'Number of times a schedule triggers per hour, value must be between 1 and 60',
        ),
        'hours-of-day?': type(
          type('number.integer').describe('Hour in a day in UTC, value must be between 0 and 24'),
        )
          .array()
          .describe('Hours in a day in which the schedule triggers.'),
        'days-of-week?': type(
          type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
            'Day in a week, in three letters format',
          ),
        )
          .array()
          .describe('Days in a week in which the schedule triggers.'),
        'days-of-month?': type(type('number.integer').describe('Day in a month, between 1 and 31.'))
          .array()
          .describe(
            'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
          ),
        'months?': type(
          type(
            "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
          ).describe('Month, in three letters format.'),
        )
          .array()
          .describe('Months in which the schedule triggers.'),
      }).describe('Timetable that specifies when a schedule triggers.'),
      'attribution-actor?': type("'current' | 'system'").describe(
        'The attribution-actor of the scheduled pipeline.',
      ),
      'parameters?': type({ '[string]': 'number.integer | string | boolean' }).describe(
        'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
      ),
    }).describe('The parameters for an update schedule request')['~standard'],
  },
  response: {
    '~standard': type({
      id: type('string.uuid').describe('The unique ID of the schedule.'),
      timetable: type(
        type({
          'per-hour': type('number.integer').describe(
            'Number of times a schedule triggers per hour, value must be between 1 and 60',
          ),
          'hours-of-day': type(
            type('number.integer').describe('Hour in a day in UTC, value must be between 0 and 24'),
          )
            .array()
            .describe('Hours in a day in which the schedule triggers.'),
          'days-of-week': type(
            type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
              'Day in a week, in three letters format',
            ),
          )
            .array()
            .describe('Days in a week in which the schedule triggers.'),
          'days-of-month?': type(
            type('number.integer').describe('Day in a month, between 1 and 31.'),
          )
            .array()
            .describe(
              'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
            ),
          'months?': type(
            type(
              "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
            ).describe('Month, in three letters format.'),
          )
            .array()
            .describe('Months in which the schedule triggers.'),
        }),
      )
        .or(
          type({
            'per-hour': type('number.integer').describe(
              'Number of times a schedule triggers per hour, value must be between 1 and 60',
            ),
            'hours-of-day': type(
              type('number.integer').describe(
                'Hour in a day in UTC, value must be between 0 and 24',
              ),
            )
              .array()
              .describe('Hours in a day in which the schedule triggers.'),
            'days-of-month': type(
              type('number.integer').describe('Day in a month, between 1 and 31.'),
            )
              .array()
              .describe(
                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              ),
            'days-of-week?': type(
              type("'TUE' | 'SAT' | 'SUN' | 'MON' | 'THU' | 'WED' | 'FRI'").describe(
                'Day in a week, in three letters format',
              ),
            )
              .array()
              .describe('Days in a week in which the schedule triggers.'),
            'months?': type(
              type(
                "'MAR' | 'NOV' | 'DEC' | 'JUN' | 'MAY' | 'OCT' | 'FEB' | 'APR' | 'SEP' | 'AUG' | 'JAN' | 'JUL'",
              ).describe('Month, in three letters format.'),
            )
              .array()
              .describe('Months in which the schedule triggers.'),
          }),
        )
        .describe('Timetable that specifies when a schedule triggers.'),
      'updated-at': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time the pipeline was last updated.'),
      name: type('string').describe('Name of the schedule.'),
      'created-at': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time the pipeline was created.'),
      'project-slug': type('string').describe('The project-slug for the schedule'),
      parameters: type({ '[string]': 'number.integer | string | boolean' }).describe(
        'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
      ),
      actor: type({
        avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
        id: type('string.uuid').describe('The unique ID of the user.'),
        login: type('string').describe('The login information for the user on the VCS.'),
        name: type('string').describe('The name of the user.'),
      }).describe('The attribution actor who will run the scheduled pipeline.'),
      description: type('string').describe('Description of the schedule.'),
    }).describe('A schedule response')['~standard'],
  },
})

export const getUserIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      avatar_url: type('string').describe("URL to the user's avatar on the VCS"),
      id: type('string.uuid').describe('The unique ID of the user.'),
      login: type('string').describe('The login information for the user on the VCS.'),
      name: type('string').describe('The name of the user.'),
    })['~standard'],
  },
})

export const postWorkflowIdApproveApprovalRequestIdHandler = defineHandler({
  param: {
    '~standard': type({ approval_request_id: 'string.uuid', id: 'string.uuid' })['~standard'],
  },
  response: {
    '~standard': type({ message: type('string').describe('A human-readable message') }).describe(
      'message response',
    )['~standard'],
  },
})

export const postWorkflowIdCancelHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({ message: type('string').describe('A human-readable message') }).describe(
      'message response',
    )['~standard'],
  },
})

export const getWorkflowIdJobHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      items: type(
        type({
          'canceled_by?': type('string.uuid').describe('The unique ID of the user.'),
          dependencies: type(type('string.uuid').describe('The unique ID of the job.'))
            .array()
            .describe(
              'A sequence of the unique job IDs for the jobs that this job depends upon in the workflow.',
            ),
          'job_number?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The number of the job.'),
          id: type('string.uuid').describe('The unique ID of the job.'),
          started_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date and time the job started.'),
          name: type('string').describe('The name of the job.'),
          'approved_by?': type('string.uuid').describe('The unique ID of the user.'),
          project_slug: type('string').describe('The project-slug for the job.'),
          status: type(
            "'success' | 'running' | 'not_run' | 'failed' | 'retried' | 'queued' | 'not_running' | 'infrastructure_fail' | 'timedout' | 'on_hold' | 'terminated-unknown' | 'blocked' | 'canceled' | 'unauthorized'",
          ).describe('The current status of the job.'),
          type: type("'build' | 'approval'").describe('The type of job.'),
          'requires?': type({
            '[string]': type("'success' | 'not_run' | 'failed' | 'canceled' | 'unauthorized'")
              .array()
              .describe(
                'A sequence of statuses that the job must have one of to satisfy a dependency.',
              ),
          }).describe(
            'A sequence of the unique jobs and required statuses that this job depends upon in the workflow.',
          ),
          'stopped_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The time when the job stopped.'),
          'approval_request_id?': type('string.uuid').describe('The unique ID of the job.'),
        }).describe('Job'),
      ).array(),
      next_page_token: type('string').describe(
        'A token to pass as a `page-token` query parameter to return the next page of results.',
      ),
    })['~standard'],
  },
})

export const postWorkflowIdRerunHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'enable_ssh?': type('boolean').describe(
        'Whether to enable SSH access for the triggering user on the newly-rerun job. Requires the jobs parameter to be used and so is mutually exclusive with the from_failed parameter.',
      ),
      'from_failed?': type('boolean').describe(
        'Whether to rerun the workflow from the failed job. Mutually exclusive with the jobs parameter.',
      ),
      'jobs?': type('string.uuid[]').describe('A list of job IDs to rerun.'),
      'sparse_tree?': type('boolean').describe(
        'Completes rerun using sparse trees logic, an optimization for workflows that have disconnected subgraphs. Requires jobs parameter and so is mutually exclusive with the from_failed parameter.',
      ),
    }).describe('The information you can supply when rerunning a workflow.')['~standard'],
  },
  response: {
    '~standard': type({
      workflow_id: type('string.uuid').describe('The ID of the newly-created workflow.'),
    }).describe('A response to rerunning a workflow')['~standard'],
  },
})

export const getWorkflowIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': WorkflowSchema['~standard'] },
})

export const getOrgOrgIDOidcCustomClaimsHandler = defineHandler({
  param: { '~standard': type({ orgID: 'string.uuid' })['~standard'] },
  response: { '~standard': ClaimResponseSchema['~standard'] },
})

export const deleteOrgOrgIDOidcCustomClaimsHandler = defineHandler({
  param: { '~standard': type({ orgID: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ claims: 'string' })['~standard'] },
  response: { '~standard': ClaimResponseSchema['~standard'] },
})

export const patchOrgOrgIDOidcCustomClaimsHandler = defineHandler({
  param: { '~standard': type({ orgID: 'string.uuid' })['~standard'] },
  json: { '~standard': PatchClaimsRequestSchema['~standard'] },
  response: { '~standard': ClaimResponseSchema['~standard'] },
})

export const getOrgOrgIDProjectProjectIDOidcCustomClaimsHandler = defineHandler({
  param: { '~standard': type({ orgID: 'string.uuid', projectID: 'string.uuid' })['~standard'] },
  response: { '~standard': ClaimResponseSchema['~standard'] },
})

export const deleteOrgOrgIDProjectProjectIDOidcCustomClaimsHandler = defineHandler({
  param: { '~standard': type({ orgID: 'string.uuid', projectID: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ claims: 'string' })['~standard'] },
  response: { '~standard': ClaimResponseSchema['~standard'] },
})

export const patchOrgOrgIDProjectProjectIDOidcCustomClaimsHandler = defineHandler({
  param: { '~standard': type({ orgID: 'string.uuid', projectID: 'string.uuid' })['~standard'] },
  json: { '~standard': PatchClaimsRequestSchema['~standard'] },
  response: { '~standard': ClaimResponseSchema['~standard'] },
})

export const getOwnerOwnerIDContextContextDecisionHandler = defineHandler({
  param: { '~standard': type({ ownerID: 'string', context: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'status?': 'string',
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'branch?': 'string',
      'project_id?': 'string',
      'build_number?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(DecisionLogSchema).array()['~standard'] },
})

export const postOwnerOwnerIDContextContextDecisionHandler = defineHandler({
  param: { '~standard': type({ ownerID: 'string', context: 'string' })['~standard'] },
  json: { '~standard': type({ input: 'string', 'metadata?': type({}) })['~standard'] },
  response: { '~standard': DecisionSchema['~standard'] },
})

export const getOwnerOwnerIDContextContextDecisionSettingsHandler = defineHandler({
  param: { '~standard': type({ ownerID: 'string', context: 'string' })['~standard'] },
  response: { '~standard': DecisionSettingsSchema['~standard'] },
})

export const patchOwnerOwnerIDContextContextDecisionSettingsHandler = defineHandler({
  param: { '~standard': type({ ownerID: 'string', context: 'string' })['~standard'] },
  json: { '~standard': DecisionSettingsSchema['~standard'] },
  response: { '~standard': DecisionSettingsSchema['~standard'] },
})

export const getOwnerOwnerIDContextContextDecisionDecisionIDHandler = defineHandler({
  param: {
    '~standard': type({ ownerID: 'string', context: 'string', decisionID: 'string' })['~standard'],
  },
  response: { '~standard': DecisionLogSchema['~standard'] },
})

export const getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleHandler = defineHandler({
  param: {
    '~standard': type({ ownerID: 'string', context: 'string', decisionID: 'string' })['~standard'],
  },
  response: { '~standard': PolicyBundleSchema['~standard'] },
})

export const getOwnerOwnerIDContextContextPolicyBundleHandler = defineHandler({
  param: { '~standard': type({ ownerID: 'string', context: 'string' })['~standard'] },
  response: { '~standard': PolicyBundleSchema['~standard'] },
})

export const postOwnerOwnerIDContextContextPolicyBundleHandler = defineHandler({
  param: { '~standard': type({ ownerID: 'string', context: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'dry?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': BundlePayloadSchema['~standard'] },
  response: { '~standard': BundleDiffSchema['~standard'] },
})

export const getOwnerOwnerIDContextContextPolicyBundlePolicyNameHandler = defineHandler({
  param: {
    '~standard': type({ ownerID: 'string', context: 'string', policyName: 'string' })['~standard'],
  },
  response: { '~standard': PolicySchema['~standard'] },
})

export const getContextHandler = defineHandler({
  query: {
    '~standard': type({
      'owner-id?': 'string.uuid',
      'owner-slug?': 'string',
      'owner-type?': "'account' | 'organization'",
      'page-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': ContextListSchema['~standard'] },
})

export const postContextHandler = defineHandler({
  json: { '~standard': ContextCreatedSchema['~standard'] },
  response: {
    '~standard': type({
      id: type('string.uuid').describe('The unique ID of the context.'),
      name: type('string').describe('The user-defined name of the context.'),
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time the context was created.'),
      '+': 'reject',
    })['~standard'],
  },
})

export const getContextContextIdHandler = defineHandler({
  param: { '~standard': type({ context_id: 'string.uuid' })['~standard'] },
  response: { '~standard': ContextSchema['~standard'] },
})

export const deleteContextContextIdHandler = defineHandler({
  param: { '~standard': type({ context_id: 'string.uuid' })['~standard'] },
  response: { '~standard': DeleteContextResponseSchema['~standard'] },
})

export const getContextContextIdEnvironmentVariableHandler = defineHandler({
  param: { '~standard': type({ context_id: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ 'page-token?': 'string' })['~standard'] },
  response: { '~standard': EnvVarListSchema['~standard'] },
})

export const putContextContextIdEnvironmentVariableEnvVarNameHandler = defineHandler({
  param: { '~standard': type({ context_id: 'string.uuid', env_var_name: 'string' })['~standard'] },
  json: {
    '~standard': type({
      value: type('string').describe('The value of the environment variable'),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': UpdateEnvVarSchema['~standard'] },
})

export const deleteContextContextIdEnvironmentVariableEnvVarNameHandler = defineHandler({
  param: { '~standard': type({ context_id: 'string.uuid', env_var_name: 'string' })['~standard'] },
  response: { '~standard': DeleteEnvVarSchema['~standard'] },
})

export const getContextContextIdRestrictionsHandler = defineHandler({
  param: { '~standard': type({ context_id: 'string.uuid' })['~standard'] },
  response: { '~standard': ContextProjectRestrictionsListSchema['~standard'] },
})

export const postContextContextIdRestrictionsHandler = defineHandler({
  param: { '~standard': type({ context_id: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'restriction_type?': type("'project' | 'expression' | 'group'").describe(
        'Type of the restriction.',
      ),
      'restriction_value?': type('string').describe(
        'Value used to evaluate the restriction. If the `restriction_type`\nis `project`, this will be the project UUID. If the `restriction_type`\nis `expression`, this will be the expression rule.\n',
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': RestrictionCreatedSchema['~standard'] },
})

export const deleteContextContextIdRestrictionsRestrictionIdHandler = defineHandler({
  param: {
    '~standard': type({ context_id: 'string.uuid', restriction_id: 'string' })['~standard'],
  },
  response: { '~standard': RestrictionDeletedSchema['~standard'] },
})

export const getOrganizationsOrgIdGroupsHandler = defineHandler({
  param: { '~standard': type({ org_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': GroupsSchema['~standard'] },
})

export const postOrganizationsOrgIdGroupsHandler = defineHandler({
  param: { '~standard': type({ org_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('Name of the group'),
      'description?': type('string').describe('Description to describe the group'),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': GroupSchema['~standard'] },
})

export const getOrganizationsOrgIdGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ org_id: 'string', group_id: 'string.uuid' })['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const deleteOrganizationsOrgIdGroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ org_id: 'string', group_id: 'string.uuid' })['~standard'] },
  response: { '~standard': type({ 'message?': 'string', '+': 'reject' })['~standard'] },
})

export const postOrganizationsOrgIdUsageExportJobHandler = defineHandler({
  param: { '~standard': type({ org_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      start: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The start date & time (inclusive) of the range from which data will be pulled. Must be no more than one year ago.',
      ),
      end: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The end date & time (inclusive) of the range from which data will be pulled. Must be no more than 31 days after `start`.',
      ),
      'shared_org_ids?': type(
        type('string.uuid').describe(
          'Additional shared org IDs to to include data for in the generated usage export.',
        ),
      ).array(),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': UsageExportJobSchema['~standard'] },
})

export const getOrganizationsOrgIdUsageExportJobUsageExportJobIdHandler = defineHandler({
  param: {
    '~standard': type({ org_id: 'string', usage_export_job_id: 'string.uuid' })['~standard'],
  },
  response: { '~standard': GetUsageExportJobStatusSchema['~standard'] },
})

export const getProjectsProjectIdPipelineDefinitionsHandler = defineHandler({
  param: { '~standard': type({ project_id: 'string' })['~standard'] },
  response: { '~standard': PipelineDefinitionListSchema['~standard'] },
})

export const postProjectsProjectIdPipelineDefinitionsHandler = defineHandler({
  param: { '~standard': type({ project_id: 'string' })['~standard'] },
  json: { '~standard': CreatePipelineDefinitionRequestSchema['~standard'] },
  response: { '~standard': PipelineDefinitionSchema['~standard'] },
})

export const getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdHandler = defineHandler({
  param: {
    '~standard': type({ project_id: 'string', pipeline_definition_id: 'string' })['~standard'],
  },
  response: { '~standard': PipelineDefinitionSchema['~standard'] },
})

export const deleteProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdHandler = defineHandler({
  param: {
    '~standard': type({ project_id: 'string', pipeline_definition_id: 'string' })['~standard'],
  },
  response: { '~standard': PipelineDefinitionDeletedSchema['~standard'] },
})

export const patchProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdHandler = defineHandler({
  param: {
    '~standard': type({ project_id: 'string', pipeline_definition_id: 'string' })['~standard'],
  },
  json: { '~standard': UpdatePipelineDefinitionRequestSchema['~standard'] },
  response: { '~standard': PipelineDefinitionSchema['~standard'] },
})

export const getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersHandler =
  defineHandler({
    param: {
      '~standard': type({ project_id: 'string', pipeline_definition_id: 'string' })['~standard'],
    },
    response: { '~standard': TriggerListSchema['~standard'] },
  })

export const postProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersHandler =
  defineHandler({
    param: {
      '~standard': type({ project_id: 'string', pipeline_definition_id: 'string' })['~standard'],
    },
    json: { '~standard': CreateTriggerRequestSchema['~standard'] },
    response: { '~standard': TriggerSchema['~standard'] },
  })

export const getProjectsProjectIdTriggersTriggerIdHandler = defineHandler({
  param: { '~standard': type({ project_id: 'string', trigger_id: 'string' })['~standard'] },
  response: { '~standard': TriggerSchema['~standard'] },
})

export const deleteProjectsProjectIdTriggersTriggerIdHandler = defineHandler({
  param: { '~standard': type({ project_id: 'string', trigger_id: 'string' })['~standard'] },
  response: { '~standard': TriggerDeletedSchema['~standard'] },
})

export const patchProjectsProjectIdTriggersTriggerIdHandler = defineHandler({
  param: { '~standard': type({ project_id: 'string', trigger_id: 'string' })['~standard'] },
  json: { '~standard': UpdateTriggerRequestSchema['~standard'] },
  response: { '~standard': TriggerSchema['~standard'] },
})

export const postProjectsProjectIdRollbackHandler = defineHandler({
  param: { '~standard': type({ project_id: 'string' })['~standard'] },
  json: { '~standard': RollbackProjectRequestSchema['~standard'] },
  response: { '~standard': RollbackProjectResponseSchema['~standard'] },
})

export const getDeployEnvironmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'org-id': 'string.uuid',
      'page-size': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedEnvironmentListSchema['~standard'] },
})

export const getDeployEnvironmentsEnvironmentIdHandler = defineHandler({
  param: { '~standard': type({ environment_id: 'string.uuid' })['~standard'] },
  response: { '~standard': EnvironmentSchema['~standard'] },
})

export const getDeployComponentsHandler = defineHandler({
  query: {
    '~standard': type({
      'org-id': 'string.uuid',
      'project-id?': 'string.uuid',
      'page-size': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page-token?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedComponentListSchema['~standard'] },
})

export const getDeployComponentsComponentIdHandler = defineHandler({
  param: { '~standard': type({ component_id: 'string' })['~standard'] },
  response: { '~standard': ComponentSchema['~standard'] },
})

export const getDeployComponentsComponentIdVersionsHandler = defineHandler({
  param: { '~standard': type({ component_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'environment-id?': 'string.uuid' })['~standard'] },
  response: { '~standard': PaginatedComponentVersionListSchema['~standard'] },
})

export const getWebhookHandler = defineHandler({
  query: {
    '~standard': type({
      'scope-id': 'string.uuid',
      'scope-type': "'project'",
      'is-enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': WebhookListSchema['~standard'] },
})

export const postWebhookHandler = defineHandler({
  json: { '~standard': CreateWebhookRequestSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getWebhookWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: 'string.uuid' })['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const putWebhookWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: 'string.uuid' })['~standard'] },
  json: { '~standard': UpdateWebhookRequestSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const deleteWebhookWebhookIdHandler = defineHandler({
  param: { '~standard': type({ webhook_id: 'string.uuid' })['~standard'] },
  response: { '~standard': WebhookDeletedSchema['~standard'] },
})

export const getOtelExportersHandler = defineHandler({
  query: { '~standard': type({ 'org-id': 'string.uuid' })['~standard'] },
  response: { '~standard': ExporterListSchema['~standard'] },
})

export const postOtelExportersHandler = defineHandler({
  json: { '~standard': CreateExporterRequestSchema['~standard'] },
  response: { '~standard': ExporterSchema['~standard'] },
})

export const deleteOtelExportersOtelExporterIdHandler = defineHandler({
  param: { '~standard': type({ otel_exporter_id: 'string.uuid' })['~standard'] },
})
