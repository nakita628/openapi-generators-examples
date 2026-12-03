import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const JSONDurationSchema = v.pipe(v.string(), v.regex(/^([0-9]+(ms|s|m|h|d|w)){1,7}$/))

export type JSONDuration = v.InferOutput<typeof JSONDurationSchema>

export const ClaimResponseSchema = v.object({
  audience: v.optional(v.array(v.string())),
  audience_updated_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  org_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  project_id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  ttl: v.optional(JSONDurationSchema),
  ttl_updated_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type ClaimResponse = v.InferOutput<typeof ClaimResponseSchema>

export const PatchClaimsRequestSchema = v.partial(
  v.object({ audience: v.array(v.string()), ttl: JSONDurationSchema }),
)

export type PatchClaimsRequest = v.InferOutput<typeof PatchClaimsRequestSchema>

export const BundleDiffSchema = v.partial(
  v.object({
    created: v.array(v.pipe(v.string(), v.description('policy names'))),
    deleted: v.array(v.pipe(v.string(), v.description('policy names'))),
    modified: v.array(v.pipe(v.string(), v.description('policy names'))),
  }),
)

export type BundleDiff = v.InferOutput<typeof BundleDiffSchema>

export const BundlePayloadSchema = v.partial(
  v.object({ policies: v.record(v.string(), v.pipe(v.string(), v.description('policy content'))) }),
)

export type BundlePayload = v.InferOutput<typeof BundlePayloadSchema>

export const ViolationSchema = v.object({ reason: v.string(), rule: v.string() })

export type Violation = v.InferOutput<typeof ViolationSchema>

export const DecisionSchema = v.object({
  enabled_rules: v.optional(v.array(v.string())),
  hard_failures: v.optional(v.array(ViolationSchema)),
  reason: v.optional(v.string()),
  soft_failures: v.optional(v.array(ViolationSchema)),
  status: v.string(),
})

export type Decision = v.InferOutput<typeof DecisionSchema>

export const DecisionLogSchema = v.partial(
  v.object({
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    decision: DecisionSchema,
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    metadata: v.partial(
      v.object({
        build_number: v.pipe(v.number(), v.integer()),
        project_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        ssh_rerun: v.boolean(),
        vcs: v.partial(
          v.object({
            branch: v.string(),
            origin_repository_url: v.string(),
            release_tag: v.string(),
            target_repository_url: v.string(),
          }),
        ),
      }),
    ),
    policies: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.codePoints(128))),
      v.description('policy-name-to-hash-map'),
      v.metadata({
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
    time_taken_ms: v.pipe(v.number(), v.integer()),
  }),
)

export type DecisionLog = v.InferOutput<typeof DecisionLogSchema>

export const DecisionSettingsSchema = v.partial(v.object({ enabled: v.boolean() }))

export type DecisionSettings = v.InferOutput<typeof DecisionSettingsSchema>

export const PolicySchema = v.partial(
  v.object({
    content: v.string(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    created_by: v.string(),
    name: v.string(),
  }),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const PolicyBundleSchema = v.record(v.string(), v.any())

export type PolicyBundle = v.InferOutput<typeof PolicyBundleSchema>

export const GroupSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for group'),
    ),
    name: v.pipe(v.string(), v.description('Name of group')),
    description: v.pipe(v.string(), v.description('Description field on group')),
  }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const GroupsSchema = v.partial(
  v.strictObject({
    items: v.array(GroupSchema),
    next_page_token: v.nullable(v.string()),
    total_count: v.pipe(v.number(), v.integer()),
  }),
)

export type Groups = v.InferOutput<typeof GroupsSchema>

export const ContextListSchema = v.strictObject({
  items: v.array(
    v.strictObject({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The unique ID of the context.'),
      ),
      name: v.pipe(v.string(), v.description('The user defined name of the context.')),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the context was created.'),
        v.metadata({ examples: ['2015-09-21T17:29:21.042Z'] }),
      ),
    }),
  ),
  next_page_token: v.pipe(
    v.nullable(v.string()),
    v.description(
      'A token to pass as a `page-token` query parameter to return the next page of results.',
    ),
  ),
})

export type ContextList = v.InferOutput<typeof ContextListSchema>

export const ContextCreatedSchema = v.strictObject({
  name: v.pipe(v.string(), v.description('The user defined name of the context.')),
  owner: v.union([
    v.strictObject({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The unique ID of the owner of the context. This is the organization ID. Specify either owner/organization ID or the owner/organization slug. Find the organization ID and slug in the CircleCI web app (Organization Settings > Overview). Owner/organization slug is not supported for CircleCI server.',
        ),
      ),
      type: v.optional(
        v.pipe(
          v.picklist(['account', 'organization']),
          v.description(
            'The type of the owner. Defaults to "organization". Use "account" if you are using CircleCI server.',
          ),
          v.metadata({ examples: ['organization'] }),
        ),
      ),
    }),
    v.strictObject({
      slug: v.pipe(
        v.string(),
        v.description(
          'A string that represents an organization. This is the organization slug. Specify either this or organization/owner ID. Find the organization ID and slug in the CircleCI web app (Organization Settings > Overview). Owner/organization slug is not supported for CircleCI server.',
        ),
      ),
      type: v.optional(
        v.pipe(
          v.literal('organization'),
          v.description(
            'The type of owner. Defaults to "organization". Accounts are only used as context owners in server and must be specified by an id instead of a slug.',
          ),
        ),
      ),
    }),
  ]),
})

export type ContextCreated = v.InferOutput<typeof ContextCreatedSchema>

export const DeleteContextResponseSchema = v.pipe(
  v.strictObject({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
  v.description('message response'),
)

export type DeleteContextResponse = v.InferOutput<typeof DeleteContextResponseSchema>

export const ContextSchema = v.strictObject({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The unique ID of the context.'),
  ),
  name: v.pipe(v.string(), v.description('The user defined name of the context.')),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time the context was created.'),
    v.metadata({ examples: ['2015-09-21T17:29:21.042Z'] }),
  ),
})

export type Context = v.InferOutput<typeof ContextSchema>

export const ContextProjectRestrictionsListSchema = v.partial(
  v.strictObject({
    items: v.array(
      v.partial(
        v.strictObject({
          context_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('UUID of the context'),
          ),
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('UUID of the restriction'),
          ),
          project_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Deprecated - For "project" restrictions read the project ID from\n"restriction_value" instead.\n\nUUID of the project used in a project restriction.\n',
            ),
            v.metadata({ deprecated: true }),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'Contains a human-readable reference for the restriction. For\n"project" restrictions this is the name of the project.\n\nMay be null.\n',
            ),
          ),
          restriction_type: v.pipe(
            v.picklist(['project', 'expression', 'group']),
            v.description('Type of the restriction'),
          ),
          restriction_value: v.pipe(
            v.string(),
            v.description('Value used to evaluate the restriction'),
          ),
        }),
      ),
    ),
    next_page_token: v.pipe(
      v.nullable(v.string()),
      v.description('Token that can be used to retrieve next page of results'),
    ),
  }),
)

export type ContextProjectRestrictionsList = v.InferOutput<
  typeof ContextProjectRestrictionsListSchema
>

export const EnvVarListSchema = v.strictObject({
  items: v.array(
    v.strictObject({
      variable: v.pipe(
        v.string(),
        v.description('The name of the environment variable'),
        v.metadata({ examples: ['POSTGRES_USER'] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the environment variable was created.'),
        v.metadata({ examples: ['2015-09-21T17:29:21.042Z'] }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the environment variable was updated'),
        v.metadata({ examples: ['2015-09-21T17:29:21.042Z'] }),
      ),
      context_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('ID of the context (UUID)'),
      ),
    }),
  ),
  next_page_token: v.pipe(
    v.nullable(v.string()),
    v.description(
      'A token to pass as a `page-token` query parameter to return the next page of results.',
    ),
  ),
})

export type EnvVarList = v.InferOutput<typeof EnvVarListSchema>

export const DeleteEnvVarSchema = v.pipe(
  v.strictObject({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
  v.description('message response'),
)

export type DeleteEnvVar = v.InferOutput<typeof DeleteEnvVarSchema>

export const UpdateEnvVarSchema = v.union([
  v.strictObject({
    variable: v.pipe(
      v.string(),
      v.description('The name of the environment variable'),
      v.metadata({ examples: ['POSTGRES_USER'] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time the environment variable was created.'),
      v.metadata({ examples: ['2015-09-21T17:29:21.042Z'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time the environment variable was updated'),
      v.metadata({ examples: ['2015-09-21T17:29:21.042Z'] }),
    ),
    context_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of the context (UUID)'),
    ),
  }),
  v.pipe(
    v.strictObject({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
    v.description('message response'),
  ),
])

export type UpdateEnvVar = v.InferOutput<typeof UpdateEnvVarSchema>

export const ProjectSettingsSchema = v.partial(
  v.strictObject({
    advanced: v.partial(
      v.strictObject({
        autocancel_builds: v.pipe(
          v.boolean(),
          v.description(
            'Except for the default branch, cancel running pipelines on a branch when a new pipeline starts on that branch.',
          ),
        ),
        build_fork_prs: v.pipe(
          v.boolean(),
          v.description('Run builds for pull requests from forks.'),
        ),
        build_prs_only: v.pipe(
          v.boolean(),
          v.description(
            'Once enabled, we will only build branches that have associated pull requests open.',
          ),
        ),
        disable_ssh: v.pipe(
          v.boolean(),
          v.description(
            'When set to true, job re-runs with SSH debugging access will be disabled for the project.',
          ),
        ),
        forks_receive_secret_env_vars: v.pipe(
          v.boolean(),
          v.description(
            "Run builds for forked pull requests with this project's configuration, environment variables, and secrets.",
          ),
        ),
        oss: v.pipe(
          v.boolean(),
          v.description(
            'Free and Open Source. Enabling this grants additional credits, and lets others see your builds, both through the web UI and the API.',
          ),
        ),
        set_github_status: v.pipe(
          v.boolean(),
          v.description(
            "Report the status of every pushed commit to GitHub's status API. Updates reported per job.",
          ),
        ),
        setup_workflows: v.pipe(
          v.boolean(),
          v.description(
            'Enabling allows you to conditionally trigger configurations outside of the primary `.circleci` parent directory.',
          ),
        ),
        write_settings_requires_admin: v.pipe(
          v.boolean(),
          v.description(
            'Whether updating these settings requires a user to be an organization administrator. When disabled, updating settings can be done by any member.',
          ),
        ),
        pr_only_branch_overrides: v.pipe(
          v.array(v.string()),
          v.description(
            'This field is used in conjunction with the `build_prs_only`, it allows you to specify a list of branches that will always triger a build. The value passed will overwrite the existing value.',
          ),
        ),
      }),
    ),
  }),
)

export type ProjectSettings = v.InferOutput<typeof ProjectSettingsSchema>

export const RestrictionCreatedSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('UUID of the project restriction'),
    ),
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'Deprecated - For "project" restrictions read the project ID from\n"restriction_value" instead.\n\nUUID of the project used in a project restriction.\n',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Contains a human-readable reference for the restriction. For\n"project" restrictions this is the name of the project.\n\nMay be null.\n',
      ),
    ),
    restriction_type: v.pipe(
      v.picklist(['project', 'expression', 'group']),
      v.description('Type of the restriction'),
    ),
    restriction_value: v.pipe(v.string(), v.description('Value used to evaluate the restriction')),
  }),
)

export type RestrictionCreated = v.InferOutput<typeof RestrictionCreatedSchema>

export const RestrictionDeletedSchema = v.partial(
  v.strictObject({ message: v.pipe(v.string(), v.description('Response message')) }),
)

export type RestrictionDeleted = v.InferOutput<typeof RestrictionDeletedSchema>

export const UsageExportJobSchema = v.strictObject({
  usage_export_job_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  state: v.picklist(['created', 'processing', 'failed', 'completed']),
  start: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  end: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  download_urls: v.pipe(
    v.array(v.pipe(v.string(), v.url())),
    v.description(
      'A list of pre signed urls that the client can use to download the results of a Usage Export.',
    ),
  ),
})

export type UsageExportJob = v.InferOutput<typeof UsageExportJobSchema>

export const GetUsageExportJobStatusSchema = v.strictObject({
  usage_export_job_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  state: v.picklist(['created', 'processing', 'failed', 'completed']),
  download_urls: v.pipe(
    v.array(v.pipe(v.string(), v.url())),
    v.description(
      'A list of pre signed urls that the client can use to download the results of a Usage Export.',
    ),
  ),
  error_reason: v.optional(v.string()),
})

export type GetUsageExportJobStatus = v.InferOutput<typeof GetUsageExportJobStatusSchema>

export const TriggerPipelineRequestSchema = v.partial(
  v.strictObject({
    definition_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The unique id for the pipeline definition. This can be found in the page Project Settings > Pipelines.',
      ),
      v.metadata({ examples: ['2338d0ae-5541-4bbf-88a2-55e9f7281f80'] }),
    ),
    config: v.pipe(
      v.partial(
        v.strictObject({
          branch: v.pipe(
            v.string(),
            v.description(
              'The branch that should be used to fetch the config file.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
            ),
            v.metadata({ examples: ['main'] }),
          ),
          tag: v.pipe(
            v.string(),
            v.description(
              'The tag that should be used to fetch the config file.\nThe commit that this tag points to is used for the pipeline.\nNote that branch and tag are mutually exclusive.\n',
            ),
            v.metadata({ examples: ['v2'] }),
          ),
        }),
      ),
      v.metadata({ examples: [{ branch: 'main' }] }),
    ),
    checkout: v.pipe(
      v.partial(
        v.strictObject({
          branch: v.pipe(
            v.string(),
            v.description(
              'The branch that should be used to check out code on a checkout step.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
            ),
            v.metadata({ examples: ['main'] }),
          ),
          tag: v.pipe(
            v.string(),
            v.description(
              'The tag that should be used to check out code on a checkout step.\nThe commit that this tag points to is used for the pipeline. Note that branch and tag are mutually exclusive.\n',
            ),
            v.metadata({ examples: ['v2'] }),
          ),
        }),
      ),
      v.metadata({ examples: [{ tag: 'v2' }] }),
    ),
    parameters: v.pipe(
      v.any(),
      v.description(
        'An object containing pipeline parameters and their values.\nPipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.\n',
      ),
      v.metadata({
        examples: [{ example_param: 'my value', example_param2: true, example_param3: 3 }],
      }),
    ),
  }),
)

export type TriggerPipelineRequest = v.InferOutput<typeof TriggerPipelineRequestSchema>

export const PipelineNotTriggeredResponseSchema = v.partial(
  v.strictObject({
    message: v.pipe(
      v.string(),
      v.description('A message indicating the reason why a pipeline was not triggered'),
      v.metadata({ examples: ['Ignoring pipeline due to CI skip in the commit'] }),
    ),
  }),
)

export type PipelineNotTriggeredResponse = v.InferOutput<typeof PipelineNotTriggeredResponseSchema>

export const PipelineTriggeredResponseSchema = v.partial(
  v.strictObject({
    state: v.picklist(['created', 'errored', 'setup-pending', 'setup', 'pending']),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    number: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [25] })),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type PipelineTriggeredResponse = v.InferOutput<typeof PipelineTriggeredResponseSchema>

export const PipelineDefinitionRepoSchema = v.partial(
  v.strictObject({
    full_name: v.pipe(
      v.string(),
      v.description('The fully-qualified name of the repository.'),
      v.metadata({ examples: ['some-org/some-repo-name'] }),
    ),
    external_id: v.pipe(
      v.string(),
      v.description(
        'External identifier for the repository, as defined by the respective version control provider.',
      ),
      v.metadata({ examples: ['some-repo-id'] }),
    ),
  }),
)

export type PipelineDefinitionRepo = v.InferOutput<typeof PipelineDefinitionRepoSchema>

export const PipelineDefinitionSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique ID of the pipeline definition.'),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the pipeline definition.'),
      v.metadata({ examples: ['some pipeline'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the pipeline definition.'),
      v.metadata({ examples: ['some pipeline description'] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time the pipeline definition was created.'),
    ),
    config_source: v.pipe(
      v.partial(
        v.strictObject({
          provider: v.pipe(
            v.string(),
            v.description('The integration provider for this resource.'),
            v.metadata({ examples: ['github_app'] }),
          ),
          repo: PipelineDefinitionRepoSchema,
          file_path: v.pipe(
            v.string(),
            v.description('Path to CircleCI config YAML file to use for this pipeline definition.'),
            v.metadata({ examples: ['.circleci/some-pipeline.yml'] }),
          ),
        }),
      ),
      v.description(
        'The resource that stores the CircleCI config YAML used for this pipeline definition.',
      ),
    ),
    checkout_source: v.pipe(
      v.partial(
        v.strictObject({
          provider: v.pipe(
            v.string(),
            v.description('The integration provider for this resource.'),
            v.metadata({ examples: ['github_app'] }),
          ),
          repo: PipelineDefinitionRepoSchema,
        }),
      ),
      v.description('The resource to be used when running the `checkout` command.'),
    ),
  }),
)

export type PipelineDefinition = v.InferOutput<typeof PipelineDefinitionSchema>

export const PipelineDefinitionListSchema = v.partial(
  v.strictObject({ items: v.array(PipelineDefinitionSchema) }),
)

export type PipelineDefinitionList = v.InferOutput<typeof PipelineDefinitionListSchema>

export const CreatePipelineDefinitionRequestSchema = v.strictObject({
  name: v.pipe(
    v.string(),
    v.description('The name of the pipeline definition.'),
    v.metadata({ examples: ['Some pipeline name'] }),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('The description of the pipeline definition.'),
      v.metadata({ examples: ['Some pipeline description'] }),
    ),
  ),
  config_source: v.union([
    v.pipe(
      v.strictObject({
        provider: v.pipe(
          v.picklist(['github_app', 'github_server']),
          v.description(
            'The integration provider for this resource. Supported external providers are `github_app` and `github_server`.',
          ),
          v.metadata({ examples: ['github_app'] }),
        ),
        repo: v.strictObject({
          external_id: v.pipe(
            v.string(),
            v.description(
              'External identifier for the repository, as defined by the respective version control provider.',
            ),
            v.metadata({ examples: ['some-repo-id'] }),
          ),
        }),
        file_path: v.pipe(
          v.string(),
          v.description('Path to CircleCI config YAML file to use for this pipeline definition.'),
          v.metadata({ examples: ['.circleci/some-pipeline.yml'] }),
        ),
      }),
      v.description('Config source for external providers (repo required)'),
    ),
    v.pipe(
      v.strictObject({
        provider: v.pipe(
          v.literal('circleci'),
          v.description('The integration provider for this resource.'),
        ),
        file_path: v.pipe(
          v.string(),
          v.description('Path to CircleCI config YAML file to use for this pipeline definition.'),
          v.metadata({ examples: ['.circleci/some-pipeline.yml'] }),
        ),
      }),
      v.description('Config source for CircleCI provider (no repo required)'),
    ),
  ]),
  checkout_source: v.pipe(
    v.strictObject({
      provider: v.pipe(
        v.picklist(['github_app', 'github_server']),
        v.description(
          'The integration provider for this resource. Supported values are `github_app` and `github_server`.',
        ),
        v.metadata({ examples: ['github_app'] }),
      ),
      repo: v.strictObject({
        external_id: v.pipe(
          v.string(),
          v.description(
            'External identifier for the repository, as defined by the respective version control provider.',
          ),
          v.metadata({ examples: ['some-repo-id'] }),
        ),
      }),
    }),
    v.description('The resource to be used when running the `checkout` command.'),
  ),
})

export type CreatePipelineDefinitionRequest = v.InferOutput<
  typeof CreatePipelineDefinitionRequestSchema
>

export const UpdatePipelineDefinitionRequestSchema = v.partial(
  v.strictObject({
    name: v.pipe(
      v.string(),
      v.description('The name of the pipeline definition.'),
      v.metadata({ examples: ['Some pipeline name'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the pipeline definition.'),
      v.metadata({ examples: ['Some pipeline description'] }),
    ),
    config_source: v.pipe(
      v.partial(
        v.strictObject({
          file_path: v.pipe(
            v.string(),
            v.description('Path to CircleCI config YAML file to use for this pipeline definition.'),
            v.metadata({ examples: ['.circleci/some-pipeline.yml'] }),
          ),
        }),
      ),
      v.description(
        'The resource that stores the CircleCI config YAML used for this pipeline definition.',
      ),
    ),
    checkout_source: v.pipe(
      v.partial(
        v.strictObject({
          provider: v.pipe(
            v.string(),
            v.description(
              'The integration provider for this resource. Supported values include `github_app` and `github_server`.',
            ),
            v.metadata({ examples: ['github_app'] }),
          ),
          repo: v.partial(
            v.strictObject({
              external_id: v.pipe(
                v.string(),
                v.description(
                  'External identifier for the repository, as defined by the respective version control provider.',
                ),
                v.metadata({ examples: ['some-repo-id'] }),
              ),
            }),
          ),
        }),
      ),
      v.description('The resource to be used when running the `checkout` command.'),
    ),
  }),
)

export type UpdatePipelineDefinitionRequest = v.InferOutput<
  typeof UpdatePipelineDefinitionRequestSchema
>

export const PipelineDefinitionDeletedSchema = v.partial(
  v.strictObject({ message: v.pipe(v.string(), v.description('Response message')) }),
)

export type PipelineDefinitionDeleted = v.InferOutput<typeof PipelineDefinitionDeletedSchema>

export const TriggerEventPresetSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'The name of the event preset to use when filtering events for this trigger.\n\nWhen `event_source.provider` is `github_app` or `github_server`, all preset values are supported.\n\nWhen `event_source.provider` is `github_oauth`, this field is **required** and only the following values are accepted: `all-pushes`, `only-build-prs`.\n\nNot applicable when `event_source.provider` is `webhook` or `schedule`.',
  ),
  v.metadata({ examples: ['all-pushes'] }),
)

export type TriggerEventPreset = v.InferOutput<typeof TriggerEventPresetSchema>

export const TriggerSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique ID of the trigger.'),
    ),
    event_name: v.pipe(
      v.string(),
      v.description('The name of the event that will trigger the pipeline.'),
      v.metadata({ examples: ['some event name'] }),
    ),
    event_source: v.pipe(
      v.partial(
        v.strictObject({
          provider: v.pipe(
            v.string(),
            v.description(
              'The integration provider for this resource. One of `github_app`, `github_server`, `github_oauth`, `webhook`, or `schedule`.',
            ),
            v.metadata({ examples: ['github_app'] }),
          ),
          repo: v.pipe(
            v.partial(
              v.strictObject({
                full_name: v.pipe(
                  v.string(),
                  v.description('The fully-qualified name of the repository.'),
                  v.metadata({ examples: ['some-org/some-repo-name'] }),
                ),
                external_id: v.pipe(
                  v.string(),
                  v.description(
                    'External identifier for the repository, as defined by the respective version control provider.',
                  ),
                  v.metadata({ examples: ['some-repo-id'] }),
                ),
              }),
            ),
            v.description(
              'Information pertaining to the repository used as a source of events for this trigger, if applicable.',
            ),
          ),
          webhook: v.pipe(
            v.partial(
              v.strictObject({
                url: v.pipe(
                  v.string(),
                  v.description('The URL to use when triggering this webhook.'),
                  v.metadata({
                    examples: ['https://some-webhook.invalid/some-endpoint?secret=some-secret'],
                  }),
                ),
                sender: v.pipe(
                  v.string(),
                  v.description('The name of the webhook sender.'),
                  v.metadata({ examples: ['datadog'] }),
                ),
              }),
            ),
            v.description(
              'Information pertaining to the custom webhook used as a source of events for this trigger, if applicable.',
            ),
          ),
          schedule: v.pipe(
            v.partial(
              v.strictObject({
                cron_expression: v.pipe(
                  v.string(),
                  v.description('The cron expression defining when this trigger fires.'),
                  v.metadata({ examples: ['*/5 * * * *'] }),
                ),
                attribution_actor: v.pipe(
                  v.partial(
                    v.strictObject({
                      id: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                          ),
                        ),
                        v.description(
                          'The unique ID of the user that pipeline runs are attributed to.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'The actor that pipeline runs from this trigger are attributed to. On creation, callers supply `current` or `system` as a string; the response returns the resolved actor as an object containing their user ID.',
                  ),
                ),
              }),
            ),
            v.description(
              'Information pertaining to the schedule used as a source of events for this trigger, if applicable.',
            ),
          ),
        }),
      ),
      v.description(
        'The source of events to use for this trigger. Will contain either a `repo`, `webhook`, or `schedule` object depending on the `provider`. (The `github_app`, `github_server`, and `github_oauth` providers imply a `repo`, `webhook` implies a `webhook`, and `schedule` implies a `schedule`.)',
      ),
    ),
    event_preset: TriggerEventPresetSchema,
    checkout_ref: v.pipe(
      v.string(),
      v.description(
        'The ref to use when checking out code for pipeline runs created from this trigger. If empty, the ref provided in the trigger event is used.',
      ),
      v.metadata({ examples: ['some-checkout-ref'] }),
    ),
    config_ref: v.pipe(
      v.string(),
      v.description(
        'The ref to use when fetching config for pipeline runs created from this trigger. If empty, the ref provided in the trigger event is used.',
      ),
      v.metadata({ examples: ['some-config-ref'] }),
    ),
    disabled: v.pipe(
      v.boolean(),
      v.description(
        'Whether the trigger is disabled. Not supported for triggers where `event_source.provider` is `github_oauth`.',
      ),
      v.metadata({ examples: [false] }),
    ),
    parameters: v.pipe(
      v.any(),
      v.description(
        'Pipeline parameters passed when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
      ),
      v.metadata({ examples: [{ deploy_env: 'staging' }] }),
    ),
  }),
)

export type Trigger = v.InferOutput<typeof TriggerSchema>

export const TriggerListSchema = v.partial(v.strictObject({ items: v.array(TriggerSchema) }))

export type TriggerList = v.InferOutput<typeof TriggerListSchema>

export const CreateTriggerRequestSchema = v.strictObject({
  event_source: v.pipe(
    v.strictObject({
      provider: v.pipe(
        v.string(),
        v.description(
          'The integration provider for this resource. Currently `github_app`, `github_server`, `github_oauth`, `webhook`, and `schedule` are the only supported values.',
        ),
        v.metadata({ examples: ['github_app'] }),
      ),
      repo: v.optional(
        v.pipe(
          v.strictObject({
            external_id: v.pipe(
              v.string(),
              v.description(
                'External identifier for the repository, as defined by the respective version control provider.',
              ),
              v.metadata({ examples: ['some-repo-id'] }),
            ),
          }),
          v.description(
            'Information pertaining to the repository used as a source of events for this trigger, if applicable.',
          ),
        ),
      ),
      webhook: v.optional(
        v.pipe(
          v.partial(
            v.strictObject({
              sender: v.pipe(
                v.string(),
                v.description('The sender of the webhook.'),
                v.metadata({ examples: ['some-webhook-sender'] }),
              ),
            }),
          ),
          v.description(
            'Information pertaining to the custom webhook being used as a source of events for this trigger, if applicable.',
          ),
        ),
      ),
      schedule: v.optional(
        v.pipe(
          v.partial(
            v.strictObject({
              cron_expression: v.pipe(
                v.string(),
                v.description(
                  'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
                ),
                v.metadata({ examples: ['*/5 * * * *'] }),
              ),
              attribution_actor: v.pipe(
                v.picklist(['current', 'system']),
                v.description(
                  'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who created the trigger, or `system` to attribute runs to the CircleCI system actor.',
                ),
                v.metadata({ examples: ['current'] }),
              ),
            }),
          ),
          v.description(
            'Schedule configuration for this trigger. Only applicable when `provider` is `schedule`.',
          ),
        ),
      ),
    }),
    v.description(
      'The source of events to use for this trigger. The `repo` object must be specified when `provider` is `github_app`, `github_server`, or `github_oauth`, the `webhook` object may only be specified when `provider` is `webhook`, and the `schedule` object must be specified when `provider` is `schedule`.',
    ),
  ),
  event_preset: v.optional(
    v.pipe(
      TriggerEventPresetSchema,
      v.description(
        'The event preset to use for this trigger.\n\n- **`github_app` / `github_server`**: Optional. All preset values are supported.\n- **`github_oauth`**: **Required.** Only `all-pushes` and `only-build-prs` are accepted.\n- **`webhook` / `schedule`**: Not applicable. Must be omitted.',
      ),
    ),
  ),
  checkout_ref: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The ref to use when checking out code for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the checkout source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
      ),
      v.metadata({ examples: ['some-checkout-ref'] }),
    ),
  ),
  config_ref: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The ref to use when fetching config for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the config source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
      ),
      v.metadata({ examples: ['some-config-ref'] }),
    ),
  ),
  event_name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
      ),
      v.metadata({ examples: ['some-event-name'] }),
    ),
  ),
  disabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether the trigger should be disabled upon creation. Not supported for triggers where `event_source.provider` is `github_oauth`.',
      ),
      v.metadata({ examples: [false] }),
    ),
  ),
  parameters: v.optional(
    v.pipe(
      v.any(),
      v.description(
        'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
      ),
      v.metadata({ examples: [{ deploy_env: 'staging' }] }),
    ),
  ),
})

export type CreateTriggerRequest = v.InferOutput<typeof CreateTriggerRequestSchema>

export const UpdateTriggerRequestSchema = v.partial(
  v.strictObject({
    event_preset: TriggerEventPresetSchema,
    checkout_ref: v.pipe(
      v.string(),
      v.description(
        'The ref to use when checking out code for pipeline runs created from this trigger.',
      ),
      v.metadata({ examples: ['some-checkout-ref'] }),
    ),
    config_ref: v.pipe(
      v.string(),
      v.description(
        'The ref to use when fetching config for pipeline runs created from this trigger.',
      ),
      v.metadata({ examples: ['some-config-ref'] }),
    ),
    event_name: v.pipe(
      v.string(),
      v.description(
        'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
      ),
      v.metadata({ examples: ['some event name'] }),
    ),
    disabled: v.pipe(
      v.boolean(),
      v.description(
        'A flag indicating whether the trigger is disabled or not. Not supported for triggers where `event_source.provider` is `github_oauth`.',
      ),
      v.metadata({ examples: [false] }),
    ),
    event_source: v.partial(
      v.strictObject({
        webhook: v.partial(
          v.strictObject({
            sender: v.pipe(
              v.string(),
              v.description(
                'The sender of the webhook. This can only be set for triggers where `provider` is `webhook`.',
              ),
              v.metadata({ examples: ['some sender'] }),
            ),
          }),
        ),
        schedule: v.pipe(
          v.partial(
            v.strictObject({
              cron_expression: v.pipe(
                v.string(),
                v.description(
                  'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
                ),
                v.metadata({ examples: ['*/5 * * * *'] }),
              ),
              attribution_actor: v.pipe(
                v.picklist(['current', 'system']),
                v.description(
                  'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who sends this update request, or `system` to attribute runs to the CircleCI system actor.',
                ),
                v.metadata({ examples: ['current'] }),
              ),
            }),
          ),
          v.description(
            'Schedule configuration to update for this trigger. Only applicable when `provider` is `schedule`.',
          ),
        ),
      }),
    ),
    parameters: v.pipe(
      v.any(),
      v.description(
        'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
      ),
      v.metadata({ examples: [{ deploy_env: 'staging' }] }),
    ),
  }),
)

export type UpdateTriggerRequest = v.InferOutput<typeof UpdateTriggerRequestSchema>

export const TriggerDeletedSchema = v.partial(
  v.strictObject({ message: v.pipe(v.string(), v.description('Response message')) }),
)

export type TriggerDeleted = v.InferOutput<typeof TriggerDeletedSchema>

export const RollbackProjectRequestSchema = v.strictObject({
  component_name: v.pipe(
    v.string(),
    v.description('The component name'),
    v.metadata({ examples: ['frontend'] }),
  ),
  current_version: v.pipe(
    v.string(),
    v.description('The current version'),
    v.metadata({ examples: ['1.0.0'] }),
  ),
  environment_name: v.pipe(
    v.string(),
    v.description('The environment name'),
    v.metadata({ examples: ['production'] }),
  ),
  namespace: v.optional(
    v.pipe(v.string(), v.description('The namespace'), v.metadata({ examples: ['default'] })),
  ),
  parameters: v.optional(
    v.pipe(
      v.record(v.string(), v.any()),
      v.description('The extra parameters for the rollback pipeline'),
      v.metadata({ examples: [{ param1: 'value1', param2: 'value2' }] }),
    ),
  ),
  reason: v.optional(
    v.pipe(
      v.string(),
      v.description('The reason for the rollback'),
      v.metadata({ examples: ['The component is down'] }),
    ),
  ),
  target_version: v.pipe(
    v.string(),
    v.description('The target version'),
    v.metadata({ examples: ['1.0.1'] }),
  ),
})

export type RollbackProjectRequest = v.InferOutput<typeof RollbackProjectRequestSchema>

export const RollbackProjectResponseSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The ID of the rollback pipeline or the command created to handle the rollback',
      ),
      v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
    ),
    rollback_type: v.pipe(
      v.string(),
      v.description('The type of the rollback'),
      v.metadata({ examples: ['PIPELINE'] }),
    ),
  }),
)

export type RollbackProjectResponse = v.InferOutput<typeof RollbackProjectResponseSchema>

export const LabelSchema = v.partial(
  v.strictObject({
    key: v.pipe(
      v.string(),
      v.description('The key of the label'),
      v.metadata({ examples: ['env'] }),
    ),
    value: v.pipe(
      v.string(),
      v.description('The value of the label'),
      v.metadata({ examples: ['prod'] }),
    ),
  }),
)

export type Label = v.InferOutput<typeof LabelSchema>

export const ComponentSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The component ID'),
      v.metadata({ examples: ['123e4127-e89b-12d3-a456-426123417400'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The component name'),
      v.metadata({ examples: ['service-a'] }),
    ),
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The project ID of the component'),
      v.metadata({ examples: ['123e4127-e89b-12d3-a456-426123417400'] }),
    ),
    labels: v.pipe(v.array(LabelSchema), v.description('The labels associated with the component')),
    release_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of releases for this component'),
      v.metadata({ examples: [1] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time when the component was created'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time when the component was updated'),
    ),
  }),
)

export type Component = v.InferOutput<typeof ComponentSchema>

export const PaginatedComponentListSchema = v.partial(
  v.strictObject({
    items: v.array(ComponentSchema),
    next_page_token: v.pipe(
      v.nullable(v.string()),
      v.description('The pagination token to use when fetching the next page in this result set.'),
    ),
  }),
)

export type PaginatedComponentList = v.InferOutput<typeof PaginatedComponentListSchema>

export const VersionSchema = v.partial(
  v.strictObject({
    name: v.pipe(
      v.string(),
      v.description('The version name'),
      v.metadata({ examples: ['1.0.0'] }),
    ),
    environment_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the environment in which the version has been deployed'),
      v.metadata({ examples: ['123e4127-e89b-12d3-a456-426123417400'] }),
    ),
    namespace: v.pipe(
      v.string(),
      v.description('The namespace in which the version was deployed'),
      v.metadata({ examples: ['default'] }),
    ),
    is_live: v.pipe(
      v.boolean(),
      v.description('Whether the version is live or not'),
      v.metadata({ examples: [true] }),
    ),
    pipeline_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the pipeline that deployed the version'),
      v.metadata({ examples: ['cc54a110-d03f-4916-96fc-ff36a1221ed7'] }),
    ),
    workflow_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the CircleCI workflow that deployed the version'),
      v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
    ),
    job_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the CircleCI job that deployed the version'),
      v.metadata({ examples: ['f7e18b53-db27-4706-ad77-b16dc1e6fc53'] }),
    ),
    job_number: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of the CircleCI job that deployed the version'),
      v.metadata({ examples: [123] }),
    ),
    last_deployed_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time at which the version was last deployed'),
    ),
  }),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const PaginatedComponentVersionListSchema = v.partial(
  v.strictObject({
    items: v.array(VersionSchema),
    next_page_token: v.pipe(
      v.nullable(v.string()),
      v.description('The pagination token to use when fetching the next page in this result set.'),
    ),
  }),
)

export type PaginatedComponentVersionList = v.InferOutput<
  typeof PaginatedComponentVersionListSchema
>

export const EnvironmentSchema = v.partial(
  v.strictObject({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time when the environment was created'),
    ),
    description: v.pipe(
      v.string(),
      v.description('Short description given to the environment'),
      v.metadata({ examples: ['some description'] }),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The environment ID'),
      v.metadata({ examples: ['123e4127-e89b-12d3-a456-426123417400'] }),
    ),
    labels: v.pipe(v.array(LabelSchema), v.description('The labels associated to the environment')),
    name: v.pipe(
      v.string(),
      v.description('The environment name'),
      v.metadata({ examples: ['prod-app'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time when the environment was updated'),
    ),
  }),
)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const PaginatedEnvironmentListSchema = v.partial(
  v.strictObject({
    items: v.array(EnvironmentSchema),
    next_page_token: v.pipe(
      v.nullable(v.string()),
      v.description('The pagination token to use when fetching the next page in this result set.'),
    ),
  }),
)

export type PaginatedEnvironmentList = v.InferOutput<typeof PaginatedEnvironmentListSchema>

export const ExporterSchema = v.partial(
  v.strictObject({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The exporter ID.'),
      v.metadata({ examples: ['123e4127-e89b-12d3-a456-426123417400'] }),
    ),
    org_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The organization ID that owns this exporter.'),
      v.metadata({ examples: ['b9291e0d-a11e-41fb-8517-c545388b5953'] }),
    ),
    endpoint: v.pipe(
      v.string(),
      v.description('The OTLP endpoint to send spans to.'),
      v.metadata({ examples: ['otel.example.com:4317'] }),
    ),
    protocol: v.pipe(
      v.picklist(['grpc', 'http']),
      v.description('The OTLP transport to use when exporting data.'),
      v.metadata({ examples: ['grpc'] }),
    ),
    insecure: v.pipe(
      v.boolean(),
      v.description('Whether to use an insecure connection to the endpoint.'),
      v.metadata({ examples: [false] }),
    ),
    headers: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Additional headers to include in export requests. Header values are encrypted at rest and will appear redacted as "xxxx" in responses.',
      ),
    ),
    issues: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of validation issues detected with this exporter configuration, such as an endpoint that no longer resolves. Only present when issues are detected.',
      ),
    ),
  }),
)

export type Exporter = v.InferOutput<typeof ExporterSchema>

export const ExporterListSchema = v.array(ExporterSchema)

export type ExporterList = v.InferOutput<typeof ExporterListSchema>

export const CreateExporterRequestSchema = v.strictObject({
  org_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The organization ID to create the exporter for.'),
    v.metadata({ examples: ['b9291e0d-a11e-41fb-8517-c545388b5953'] }),
  ),
  endpoint: v.pipe(
    v.string(),
    v.description(
      "The OTLP endpoint to send spans to. Don't include https:// or grpc://. Just the hostname and port are required.",
    ),
    v.metadata({ examples: ['otel.example.com:4317'] }),
  ),
  protocol: v.pipe(
    v.picklist(['grpc', 'http']),
    v.description('The OTLP transport to use when exporting data.'),
    v.metadata({ examples: ['grpc'] }),
  ),
  insecure: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether to use an insecure connection to the endpoint.'),
      v.metadata({ examples: [false] }),
    ),
  ),
  headers: v.optional(
    v.pipe(
      v.record(v.string(), v.string()),
      v.description('Additional headers to include in export requests.'),
    ),
  ),
})

export type CreateExporterRequest = v.InferOutput<typeof CreateExporterRequestSchema>

export const WebhookScopeSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('ID of the scope being used (at the moment, only project ID is supported).'),
      v.metadata({ examples: ['39723015-b399-4601-9ff6-bd1bfbed8fa8'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Type of the scope being used.'),
      v.metadata({ examples: ['project'] }),
    ),
  }),
  v.description('The scope in which the relevant events that will trigger webhooks.'),
)

export type WebhookScope = v.InferOutput<typeof WebhookScopeSchema>

export const WebhookSchema = v.strictObject({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The unique ID of the webhook.'),
    v.metadata({ examples: ['8d75ff3a-2b45-4d6e-9f1b-3c1e6f2a7b90'] }),
  ),
  name: v.pipe(
    v.string(),
    v.description('Name of the webhook.'),
    v.metadata({ examples: ['my-webhook'] }),
  ),
  url: v.pipe(
    v.string(),
    v.description(
      'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
    ),
    v.metadata({ examples: ['https://example.com/hooks/circleci'] }),
  ),
  verify_tls: v.pipe(
    v.boolean(),
    v.description('Whether to enforce TLS certificate verification when delivering the webhook.'),
    v.metadata({ examples: [true] }),
  ),
  signing_secret: v.pipe(
    v.string(),
    v.description(
      'Masked value of the secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
    ),
    v.metadata({ examples: ['********'] }),
  ),
  events: v.pipe(
    v.pipe(
      v.array(v.picklist(['workflow-completed', 'job-completed'])),
      v.check((input) => new Set(input).size === input.length),
    ),
    v.description('Events that will trigger the webhook.'),
    v.metadata({ examples: [['workflow-completed', 'job-completed']] }),
  ),
  scope: WebhookScopeSchema,
  is_enabled: v.pipe(
    v.boolean(),
    v.description('Whether the webhook is enabled.'),
    v.metadata({ examples: [true] }),
  ),
  auto_disabled_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      "The date and time CircleCI automatically disabled the webhook, or null if it has not. It can't be set through the API.",
    ),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time the webhook was created.'),
  ),
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time the webhook was last updated.'),
  ),
})

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const WebhookListSchema = v.strictObject({
  items: v.array(WebhookSchema),
  next_page_token: v.pipe(
    v.nullable(v.string()),
    v.description(
      'A token to pass as a `page-token` query parameter to return the next page of results.',
    ),
  ),
})

export type WebhookList = v.InferOutput<typeof WebhookListSchema>

export const CreateWebhookScopeSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.string(),
      v.description('ID of the scope being used (at the moment, only project ID is supported).'),
      v.metadata({ examples: ['39723015-b399-4601-9ff6-bd1bfbed8fa8'] }),
    ),
    type: v.pipe(
      v.literal('project'),
      v.description('Type of the scope being used.'),
      v.metadata({ examples: ['project'] }),
    ),
  }),
  v.description('The scope in which the relevant events that will trigger webhooks.'),
)

export type CreateWebhookScope = v.InferOutput<typeof CreateWebhookScopeSchema>

export const CreateWebhookRequestSchema = v.pipe(
  v.strictObject({
    name: v.pipe(
      v.string(),
      v.description('Name of the webhook.'),
      v.metadata({ examples: ['my-webhook'] }),
    ),
    events: v.pipe(
      v.pipe(
        v.array(v.picklist(['workflow-completed', 'job-completed'])),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Events that will trigger the webhook.'),
      v.metadata({ examples: [['workflow-completed', 'job-completed']] }),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
      ),
      v.metadata({ examples: ['https://example.com/hooks/circleci'] }),
    ),
    'verify-tls': v.pipe(
      v.boolean(),
      v.description('Whether to enforce TLS certificate verification when delivering the webhook.'),
      v.metadata({ examples: [true] }),
    ),
    'signing-secret': v.pipe(
      v.string(),
      v.description(
        'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
      ),
      v.metadata({ examples: ['super-secret-value'] }),
    ),
    'is-enabled': v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the webhook is enabled. Defaults to true.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    scope: CreateWebhookScopeSchema,
  }),
  v.description('The parameters for a create webhook request.'),
)

export type CreateWebhookRequest = v.InferOutput<typeof CreateWebhookRequestSchema>

export const UpdateWebhookRequestSchema = v.pipe(
  v.partial(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('Name of the webhook.'),
        v.metadata({ examples: ['my-webhook'] }),
      ),
      events: v.pipe(
        v.pipe(
          v.array(v.picklist(['workflow-completed', 'job-completed'])),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('Events that will trigger the webhook.'),
        v.metadata({ examples: [['workflow-completed', 'job-completed']] }),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
        ),
        v.metadata({ examples: ['https://example.com/hooks/circleci'] }),
      ),
      'signing-secret': v.pipe(
        v.string(),
        v.description(
          'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
        ),
        v.metadata({ examples: ['super-secret-value'] }),
      ),
      'verify-tls': v.pipe(
        v.boolean(),
        v.description(
          'Whether to enforce TLS certificate verification when delivering the webhook.',
        ),
        v.metadata({ examples: [true] }),
      ),
      'is-enabled': v.pipe(
        v.boolean(),
        v.description('Whether the webhook is enabled. Omit it to keep the current value.'),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  v.description('The parameters for an update webhook request.'),
)

export type UpdateWebhookRequest = v.InferOutput<typeof UpdateWebhookRequestSchema>

export const WebhookDeletedSchema = v.partial(
  v.strictObject({
    message: v.pipe(
      v.string(),
      v.description('Response message.'),
      v.metadata({ examples: ['Webhook deleted.'] }),
    ),
  }),
)

export type WebhookDeleted = v.InferOutput<typeof WebhookDeletedSchema>

export const PipelineValuesSchema = v.pipe(
  v.any(),
  v.metadata({
    examples: [{ 'some.key': 'some-value', 'different.key': true, 'another.field': 1 }],
  }),
)

export type PipelineValues = v.InferOutput<typeof PipelineValuesSchema>

export const WorkflowSchema = v.strictObject({
  pipeline_id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of the pipeline this workflow belongs to.'),
    v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
  ),
  canceled_by: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the user who canceled the workflow.'),
      v.metadata({ examples: ['026a6d28-c22e-4aab-a8b4-bd7131a8ea35'] }),
    ),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The unique ID of the workflow.'),
    v.metadata({ examples: ['497f6eca-6276-4993-bfeb-53cbbbba6f08'] }),
  ),
  auto_rerun_number: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Present if this workflow was auto-rerun from a previous workflow. The Nth auto-rerun workflow will have auto_rerun_number N.',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description('The name of the workflow.'),
    v.metadata({ examples: ['build-and-test'] }),
  ),
  project_slug: v.pipe(
    v.string(),
    v.description('The project-slug for the pipeline this workflow belongs to.'),
    v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
  ),
  errored_by: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the user associated with the error on the workflow.'),
      v.metadata({ examples: ['c6e40f70-a80a-4ccc-af88-8d985a7bc622'] }),
    ),
  ),
  tag: v.optional(
    v.pipe(
      v.nullable(v.literal('setup')),
      v.description('Tag used for the workflow.'),
      v.metadata({ examples: ['setup'] }),
    ),
  ),
  status: v.pipe(
    v.picklist([
      'success',
      'canceled',
      'error',
      'failed',
      'failing',
      'not_run',
      'on_hold',
      'running',
      'unauthorized',
    ]),
    v.description('The current status of the workflow.'),
  ),
  started_by: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of the user who started the workflow.'),
    v.metadata({ examples: ['03987f6a-4c27-4dc1-b6ab-c7e83bb3e713'] }),
  ),
  max_auto_reruns: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of auto reruns specified for the workflow.'),
      v.metadata({ examples: [5] }),
    ),
  ),
  pipeline_number: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The number of the pipeline this workflow belongs to.'),
    v.metadata({ examples: [25] }),
  ),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time the workflow was created.'),
  ),
  stopped_at: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('The date and time the workflow stopped.'),
  ),
})

export type Workflow = v.InferOutput<typeof WorkflowSchema>

export const GetJobResponseSchema = v.strictObject({
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
  job_number: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The number of the job.'),
    ),
  ),
  type: v.optional(v.pipe(v.string(), v.description('The type of the job.'))),
  status: v.string(),
  project_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  pipeline_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  workflow_id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  started_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  stopped_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type GetJobResponse = v.InferOutput<typeof GetJobResponseSchema>

export const ClaimsParamsSchema = v.string()
export const OrgIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const ProjectIDParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const ContextParamsSchema = v.string()
export const DecisionIDParamsSchema = v.string()
export const OwnerIDParamsSchema = v.string()
export const OwnerIdQueryParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const OwnerSlugQueryParamsSchema = v.string()
export const OwnerTypeQueryParamsSchema = v.picklist(['account', 'organization'])
export const PageTokenParamsSchema = v.string()
export const ContextIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const EnvVarNameParamsSchema = v.string()
export const RestrictionIdParamsSchema = v.string()
export const JobIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const ProviderParamsSchema = v.picklist(['github', 'gh', 'bitbucket', 'bb', 'circleci'])
export const OrganizationParamsSchema = v.string()
export const ProjectParamsSchema = v.string()
export const JobNumberParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)
export const ProviderNoGitlabParamsSchema = v.picklist([
  'github',
  'gh',
  'bitbucket',
  'bb',
  'circleci',
])
export const PipelineIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const ProjectIdParamsSchema = v.string()
export const PipelineDefinitionIdParamsSchema = v.string()
export const TriggerIdParamsSchema = v.string()
export const OrgIdParamsSchema = v.string()
export const PageParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const LimitParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const UserIdParamsSchema = v.string()
export const PaginationLimitParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const GroupIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const UsageExportJobIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const NamespaceParamsSchema = v.string()
export const NameParamsSchema = v.string()
export const OrbIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const VersionParamsSchema = v.string()
export const NamespaceNameParamsSchema = v.string()
export const NamespacePathParamsSchema = v.string()
export const NamePathParamsSchema = v.string()
export const ScopeIdQueryParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const ScopeTypeQueryParamsSchema = v.literal('project')
export const IsEnabledQueryParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const WebhookIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const OrgIdQueryParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const OtelExporterIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const PageSizeParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const EnvironmentIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const ProjectIdQueryParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const ComponentIdParamsSchema = v.string()
export const EnvironmentIdQueryParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const WorkflowIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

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
      schema: v.object({
        error: v.pipe(v.string(), v.metadata({ examples: ['OwnerID: must be a valid UUID.'] })),
      }),
    },
  },
}
export const ForbiddenResponse = {
  description: 'The user is forbidden from making this request\n',
  content: {
    'application/json': {
      schema: v.object({ error: v.pipe(v.string(), v.metadata({ examples: ['Forbidden'] })) }),
    },
  },
}
export const InternalServerErrorResponse = {
  description: 'Something unexpected happened on the server.',
  content: {
    'application/json': {
      schema: v.object({
        error: v.pipe(v.string(), v.metadata({ examples: ['internal server error'] })),
      }),
    },
  },
}
export const UnauthenticatedResponse = {
  description: 'The request is unauthenticated\n',
  content: {
    'application/json': {
      schema: v.object({
        error: v.pipe(v.string(), v.metadata({ examples: ['unauthenticated'] })),
      }),
    },
  },
}
export const UnauthorizedResponse = {
  description: 'The request is unauthorized\n',
  content: {
    'application/json': {
      schema: v.object({ error: v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] })) }),
    },
  },
}
export const UnexpectedServerErrorResponse = {
  description: 'Something unexpected happened on the server.',
  content: {
    'application/json': {
      schema: v.object({
        error: v.pipe(v.string(), v.metadata({ examples: ['unexpected server error'] })),
      }),
    },
  },
}
export const _401InvalidTokenResponse = {
  description: 'Credentials provided are invalid.',
  content: {
    'application/json': {
      schema: v.partial(v.strictObject({ message: v.string() })),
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
      schema: v.partial(v.strictObject({ message: v.string() })),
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
      schema: v.strictObject({ message: v.optional(v.string(), 'Rate limit exceeded.') }),
    },
  },
}
export const _500InternalServerErrorResponse = {
  description: 'Internal server error.',
  content: {
    'application/json': {
      schema: v.strictObject({ message: v.optional(v.string(), 'Internal server error.') }),
    },
  },
}
export const _400InvalidContextIdResponse = {
  description: 'Context ID provided is invalid.',
  content: {
    'application/json': {
      schema: v.strictObject({ message: v.optional(v.string(), 'context_id is invalid.') }),
    },
  },
}
export const _400InvalidRestrictionIdResponse = {
  description: 'Context restriction ID provided is invalid.',
  content: {
    'application/json': {
      schema: v.strictObject({ message: v.optional(v.string(), 'restriction_id is invalid.') }),
    },
  },
}
export const _400UnexpectedRequestBodyResponse = {
  description: 'Unexpected request body provided.',
  content: {
    'application/json': {
      schema: v.strictObject({
        message: v.optional(v.string(), 'Unexpected request body provided.'),
      }),
    },
  },
}
export const _400ImproperPayloadResponse = {
  description: 'JSON passed in the request does not adhere to the expected schema.',
  content: {
    'application/json': {
      schema: v.partial(v.strictObject({ message: v.string() })),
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
      schema: v.strictObject({ message: v.optional(v.string(), 'Permission denied.') }),
    },
  },
}
export const _405CannotCreateStandaloneProjectResponse = {
  description:
    'Create projects using the API is currently supported for classic Github OAuth and Bitbucket projects only.',
  content: {
    'application/json': {
      schema: v.strictObject({
        message: v.optional(
          v.string(),
          'Create projects using the API is currently supported for classic Github OAuth and Bitbucket projects only.',
        ),
      }),
    },
  },
}
export const _404ProjectNotFoundResponse = {
  description:
    'Insufficient credentials for a private project, OR the organization, project, or repository does not exist.',
  content: {
    'application/json': {
      schema: v.strictObject({ message: v.optional(v.string(), 'Project not found.') }),
    },
  },
}
export const _409GroupConflictResponse = {
  description: 'A conflict has occurred while attempting to create the resource.\n',
  content: {
    'application/json': {
      schema: v.partial(v.strictObject({ message: v.string() })),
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
      schema: v.strictObject({ message: v.optional(v.string(), 'job_id is invalid.') }),
    },
  },
}
export const _400InvalidOrbIdResponse = {
  description: 'Orb ID provided is invalid.',
  content: {
    'application/json': {
      schema: v.strictObject({ message: v.optional(v.string(), 'orb_id is invalid.') }),
    },
  },
}
export const _409EntityConflictResponse = {
  description: 'A conflict has occurred while attempting to create the resource.\n',
  content: {
    'application/json': {
      schema: v.strictObject({ message: v.optional(v.string(), 'Conflict creating entity.') }),
    },
  },
}
export const _400InvalidWorkflowIdResponse = {
  description: 'Workflow ID provided is invalid.',
  content: {
    'application/json': {
      schema: v.strictObject({
        message: v.optional(v.string(), 'Workflow ID provided is invalid.'),
      }),
    },
  },
}

export const getInsightsPagesProjectSlugSummaryHandler = defineHandler({
  param: v.object({ 'project-slug': v.string() }),
  query: v.partial(
    v.object({
      'reporting-window': v.picklist([
        'last-7-days',
        'last-90-days',
        'last-24-hours',
        'last-30-days',
        'last-60-days',
      ]),
      branches: v.object({}),
      'workflow-names': v.object({}),
    }),
  ),
  response: v.partial(
    v.object({
      org_id: v.pipe(v.any(), v.description('The unique ID of the organization')),
      project_id: v.pipe(v.any(), v.description('The unique ID of the project')),
      project_data: v.pipe(
        v.object({
          metrics: v.pipe(
            v.object({
              total_runs: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                ),
                v.description(
                  'The total number of runs, including runs that are still on-hold or running.',
                ),
              ),
              total_duration_secs: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                ),
                v.description('Total duration, in seconds.'),
              ),
              total_credits_used: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                ),
                v.description('The total credits consumed over the current timeseries interval.'),
              ),
              success_rate: v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              throughput: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('The average number of runs per day.'),
              ),
            }),
            v.description('Metrics aggregated across all workflows and branches for a project.'),
          ),
          trends: v.pipe(
            v.object({
              total_runs: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('The trend value for total number of runs.'),
              ),
              total_duration_secs: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Trend value for total duration.'),
              ),
              total_credits_used: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('The trend value for total credits consumed.'),
              ),
              success_rate: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('The trend value for the success rate.'),
              ),
              throughput: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Trend value for the average number of runs per day.'),
              ),
            }),
            v.description(
              'Metric trends aggregated across all workflows and branches for a project.',
            ),
          ),
        }),
        v.description('Metrics and trends data aggregated for a given project.'),
      ),
      project_workflow_data: v.pipe(
        v.array(
          v.object({
            workflow_name: v.pipe(
              v.string(),
              v.description('The name of the workflow.'),
              v.metadata({ examples: ['build-and-test'] }),
            ),
            metrics: v.pipe(
              v.object({
                total_credits_used: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('The total credits consumed over the current timeseries interval.'),
                ),
                p95_duration_secs: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The 95th percentile duration among a group of workflow runs.'),
                ),
                total_runs: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description(
                    'The total number of runs, including runs that are still on-hold or running.',
                  ),
                ),
                success_rate: v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
              }),
              v.description('Metrics aggregated across a workflow or branchfor a project.'),
            ),
            trends: v.pipe(
              v.object({
                total_credits_used: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The trend value for total credits consumed.'),
                ),
                p95_duration_secs: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The 95th percentile duration among a group of workflow runs.'),
                ),
                total_runs: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The trend value for total number of runs.'),
                ),
                success_rate: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The trend value for the success rate.'),
                ),
              }),
              v.description('Trends aggregated across a workflow or branch for a project.'),
            ),
          }),
        ),
        v.description('A list of metrics and trends data for workflows for a given project.'),
      ),
      project_workflow_branch_data: v.pipe(
        v.array(
          v.object({
            workflow_name: v.pipe(
              v.string(),
              v.description('The name of the workflow.'),
              v.metadata({ examples: ['build-and-test'] }),
            ),
            branch: v.pipe(
              v.string(),
              v.description("The VCS branch of a workflow's trigger."),
              v.metadata({ examples: ['main'] }),
            ),
            metrics: v.pipe(
              v.object({
                total_credits_used: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('The total credits consumed over the current timeseries interval.'),
                ),
                p95_duration_secs: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The 95th percentile duration among a group of workflow runs.'),
                ),
                total_runs: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description(
                    'The total number of runs, including runs that are still on-hold or running.',
                  ),
                ),
                success_rate: v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
              }),
              v.description('Metrics aggregated across a workflow or branchfor a project.'),
            ),
            trends: v.pipe(
              v.object({
                total_credits_used: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The trend value for total credits consumed.'),
                ),
                p95_duration_secs: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The 95th percentile duration among a group of workflow runs.'),
                ),
                total_runs: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The trend value for total number of runs.'),
                ),
                success_rate: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The trend value for the success rate.'),
                ),
              }),
              v.description('Trends aggregated across a workflow or branch for a project.'),
            ),
          }),
        ),
        v.description('A list of metrics and trends data for branches for a given project.'),
      ),
      all_branches: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description("The VCS branch of a workflow's trigger."),
            v.metadata({ examples: ['main'] }),
          ),
        ),
        v.description('A list of all the branches for a given project.'),
      ),
      all_workflows: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('The name of the workflow.'),
            v.metadata({ examples: ['build-and-test'] }),
          ),
        ),
        v.description('A list of all the workflows for a given project.'),
      ),
    }),
  ),
})

export const postInsightsPagesProjectSlugSummaryHandler = defineHandler({
  param: v.object({ 'project-slug': v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        'reporting-window': v.pipe(
          v.picklist([
            'last-7-days',
            'last-90-days',
            'last-24-hours',
            'last-30-days',
            'last-60-days',
          ]),
          v.description(
            'The time window used to calculate summary metrics. If not provided, defaults to last-90-days',
          ),
          v.metadata({ examples: ['last-90-days'] }),
        ),
        branches: v.pipe(
          v.array(v.string()),
          v.description(
            "The names of VCS branches to include in branch-level workflow metrics. If empty or not provided, defaults to the project's default branch.",
          ),
          v.metadata({ examples: [['main', 'feature']] }),
        ),
        'workflow-names': v.pipe(
          v.array(v.string()),
          v.description(
            'The names of workflows to include in workflow-level metrics. If empty or not provided, includes all workflows.',
          ),
          v.metadata({ examples: [['build', 'test-and-deploy']] }),
        ),
      }),
    ),
    v.description('Filters for the project summary metrics and trends.'),
  ),
  response: v.partial(
    v.object({
      org_id: v.pipe(v.any(), v.description('The unique ID of the organization')),
      project_id: v.pipe(v.any(), v.description('The unique ID of the project')),
      project_data: v.pipe(
        v.object({
          metrics: v.pipe(
            v.object({
              total_runs: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                ),
                v.description(
                  'The total number of runs, including runs that are still on-hold or running.',
                ),
              ),
              total_duration_secs: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                ),
                v.description('Total duration, in seconds.'),
              ),
              total_credits_used: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                ),
                v.description('The total credits consumed over the current timeseries interval.'),
              ),
              success_rate: v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              throughput: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('The average number of runs per day.'),
              ),
            }),
            v.description('Metrics aggregated across all workflows and branches for a project.'),
          ),
          trends: v.pipe(
            v.object({
              total_runs: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('The trend value for total number of runs.'),
              ),
              total_duration_secs: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Trend value for total duration.'),
              ),
              total_credits_used: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('The trend value for total credits consumed.'),
              ),
              success_rate: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('The trend value for the success rate.'),
              ),
              throughput: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Trend value for the average number of runs per day.'),
              ),
            }),
            v.description(
              'Metric trends aggregated across all workflows and branches for a project.',
            ),
          ),
        }),
        v.description('Metrics and trends data aggregated for a given project.'),
      ),
      project_workflow_data: v.pipe(
        v.array(
          v.object({
            workflow_name: v.pipe(
              v.string(),
              v.description('The name of the workflow.'),
              v.metadata({ examples: ['build-and-test'] }),
            ),
            metrics: v.pipe(
              v.object({
                total_credits_used: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('The total credits consumed over the current timeseries interval.'),
                ),
                p95_duration_secs: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The 95th percentile duration among a group of workflow runs.'),
                ),
                total_runs: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description(
                    'The total number of runs, including runs that are still on-hold or running.',
                  ),
                ),
                success_rate: v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
              }),
              v.description('Metrics aggregated across a workflow or branchfor a project.'),
            ),
            trends: v.pipe(
              v.object({
                total_credits_used: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The trend value for total credits consumed.'),
                ),
                p95_duration_secs: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The 95th percentile duration among a group of workflow runs.'),
                ),
                total_runs: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The trend value for total number of runs.'),
                ),
                success_rate: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The trend value for the success rate.'),
                ),
              }),
              v.description('Trends aggregated across a workflow or branch for a project.'),
            ),
          }),
        ),
        v.description('A list of metrics and trends data for workflows for a given project.'),
      ),
      project_workflow_branch_data: v.pipe(
        v.array(
          v.object({
            workflow_name: v.pipe(
              v.string(),
              v.description('The name of the workflow.'),
              v.metadata({ examples: ['build-and-test'] }),
            ),
            branch: v.pipe(
              v.string(),
              v.description("The VCS branch of a workflow's trigger."),
              v.metadata({ examples: ['main'] }),
            ),
            metrics: v.pipe(
              v.object({
                total_credits_used: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('The total credits consumed over the current timeseries interval.'),
                ),
                p95_duration_secs: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The 95th percentile duration among a group of workflow runs.'),
                ),
                total_runs: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description(
                    'The total number of runs, including runs that are still on-hold or running.',
                  ),
                ),
                success_rate: v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
              }),
              v.description('Metrics aggregated across a workflow or branchfor a project.'),
            ),
            trends: v.pipe(
              v.object({
                total_credits_used: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The trend value for total credits consumed.'),
                ),
                p95_duration_secs: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The 95th percentile duration among a group of workflow runs.'),
                ),
                total_runs: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The trend value for total number of runs.'),
                ),
                success_rate: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The trend value for the success rate.'),
                ),
              }),
              v.description('Trends aggregated across a workflow or branch for a project.'),
            ),
          }),
        ),
        v.description('A list of metrics and trends data for branches for a given project.'),
      ),
      all_branches: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description("The VCS branch of a workflow's trigger."),
            v.metadata({ examples: ['main'] }),
          ),
        ),
        v.description('A list of all the branches for a given project.'),
      ),
      all_workflows: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('The name of the workflow.'),
            v.metadata({ examples: ['build-and-test'] }),
          ),
        ),
        v.description('A list of all the workflows for a given project.'),
      ),
    }),
  ),
})

export const getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsHandler = defineHandler({
  param: v.object({ 'project-slug': v.string(), 'workflow-name': v.string() }),
  query: v.partial(
    v.object({
      branch: v.string(),
      granularity: v.picklist(['daily', 'hourly']),
      'start-date': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'end-date': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      next_page_token: v.pipe(
        v.string(),
        v.description(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
        ),
      ),
      items: v.pipe(
        v.array(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('The name of the workflow.'),
              v.metadata({ examples: ['build-and-test'] }),
            ),
            min_started_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The start time for the earliest execution included in the metrics.'),
            ),
            max_ended_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The end time of the last execution included in the metrics.'),
            ),
            timestamp: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The start of the interval for timeseries metrics.'),
            ),
            metrics: v.pipe(
              v.object({
                total_runs: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description(
                    'The total number of runs, including runs that are still on-hold or running.',
                  ),
                ),
                failed_runs: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('The number of failed runs.'),
                ),
                successful_runs: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('The number of successful runs.'),
                ),
                throughput: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The average number of runs per day.'),
                ),
                median_credits_used: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description(
                    'The median credits consumed over the current timeseries interval.',
                  ),
                ),
                total_credits_used: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('The total credits consumed over the current timeseries interval.'),
                ),
                duration_metrics: v.pipe(
                  v.object({
                    min: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The minimum duration, in seconds, among a group of runs.'),
                    ),
                    median: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The median duration, in seconds, among a group of runs.'),
                    ),
                    max: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The max duration, in seconds, among a group of runs.'),
                    ),
                    p95: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description(
                        'The 95th percentile duration, in seconds, among a group of runs.',
                      ),
                    ),
                    total: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description(
                        'The total duration, in seconds, added across a group of runs.',
                      ),
                    ),
                  }),
                  v.description('Metrics relating to the duration of runs for a workflow.'),
                ),
              }),
              v.description("Metrics relating to a workflow's runs."),
            ),
          }),
        ),
        v.description('Aggregate metrics for a workflow at a time granularity'),
      ),
    }),
    v.description('Project level timeseries metrics response'),
  ),
})

export const getInsightsOrgSlugSummaryHandler = defineHandler({
  param: v.object({ 'org-slug': v.string() }),
  query: v.partial(
    v.object({
      'reporting-window': v.picklist([
        'last-7-days',
        'last-90-days',
        'last-24-hours',
        'last-30-days',
        'last-60-days',
      ]),
      'project-names': v.object({}),
    }),
  ),
  response: v.pipe(
    v.object({
      org_data: v.pipe(
        v.object({
          metrics: v.pipe(
            v.object({
              total_runs: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                ),
                v.description(
                  'The total number of runs, including runs that are still on-hold or running.',
                ),
              ),
              total_duration_secs: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                ),
                v.description('Total duration, in seconds.'),
              ),
              total_credits_used: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                ),
                v.description('The total credits consumed over the current timeseries interval.'),
              ),
              success_rate: v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              throughput: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('The average number of runs per day.'),
              ),
            }),
            v.description('Metrics for a single org metrics.'),
          ),
          trends: v.pipe(
            v.object({
              total_runs: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('The trend value for total number of runs.'),
              ),
              total_duration_secs: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Trend value for total duration.'),
              ),
              total_credits_used: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('The trend value for total credits consumed.'),
              ),
              success_rate: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('The trend value for the success rate.'),
              ),
              throughput: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Trend value for the average number of runs per day.'),
              ),
            }),
            v.description('Trends for a single org.'),
          ),
        }),
        v.description('Aggregated metrics for an org, with trends.'),
      ),
      org_project_data: v.pipe(
        v.array(
          v.object({
            project_name: v.pipe(
              v.string(),
              v.description('The name of the project.'),
              v.metadata({ examples: ['api-preview-docs'] }),
            ),
            metrics: v.pipe(
              v.object({
                total_credits_used: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('The total credits consumed over the current timeseries interval.'),
                ),
                total_duration_secs: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('Total duration, in seconds.'),
                ),
                total_runs: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description(
                    'The total number of runs, including runs that are still on-hold or running.',
                  ),
                ),
                success_rate: v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
              }),
              v.description('Metrics for a single project, across all branches.'),
            ),
            trends: v.pipe(
              v.object({
                total_credits_used: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The trend value for total credits consumed.'),
                ),
                total_duration_secs: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('Trend value for total duration.'),
                ),
                total_runs: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The trend value for total number of runs.'),
                ),
                success_rate: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The trend value for the success rate.'),
                ),
              }),
              v.description('Trends for a single project, across all branches.'),
            ),
          }),
        ),
        v.description('Metrics for a single project, across all branches'),
      ),
      all_projects: v.pipe(
        v.array(v.string()),
        v.description('A list of all the project names in the organization.'),
      ),
    }),
    v.description('Summary metrics with trends for the entire org, and for each project.'),
  ),
})

export const getInsightsProjectSlugBranchesHandler = defineHandler({
  param: v.object({ 'project-slug': v.string() }),
  query: v.partial(v.object({ 'workflow-name': v.string() })),
  response: v.pipe(
    v.object({
      org_id: v.pipe(v.any(), v.description('The unique ID of the organization')),
      project_id: v.pipe(v.any(), v.description('The unique ID of the project')),
      branches: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description("The VCS branch of a workflow's trigger."),
            v.metadata({ examples: ['main'] }),
          ),
        ),
        v.description('A list of all the branches for a given project.'),
      ),
    }),
    v.description('Project branches response.'),
  ),
})

export const getInsightsProjectSlugFlakyTestsHandler = defineHandler({
  param: v.object({ 'project-slug': v.string() }),
  response: v.pipe(
    v.object({
      'flaky-tests': v.pipe(
        v.array(
          v.object({
            'time-wasted': v.optional(
              v.intersect([
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                ),
              ]),
            ),
            'workflow-created-at': v.pipe(
              v.string(),
              v.description('The date and time when workflow was created.'),
            ),
            'workflow-id': v.pipe(
              v.any(),
              v.description('The ID of the workflow associated with the provided test counts'),
            ),
            classname: v.pipe(v.string(), v.description('The class the test belongs to.')),
            'pipeline-number': v.pipe(
              v.intersect([
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                ),
              ]),
              v.description('The number of the pipeline.'),
            ),
            'workflow-name': v.pipe(v.string(), v.description('The name of the workflow.')),
            'test-name': v.pipe(v.string(), v.description('The name of the test.')),
            'job-name': v.pipe(v.string(), v.description('The name of the job.')),
            'job-number': v.pipe(
              v.intersect([
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                ),
              ]),
              v.description('The number of the job.'),
            ),
            'times-flaked': v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
              ),
              v.description('The number of times the test flaked.'),
            ),
            source: v.pipe(v.string(), v.description('The source of the test.')),
            file: v.pipe(v.string(), v.description('The file the test belongs to.')),
          }),
        ),
        v.description(
          'A list of all instances of flakes. Note that a test is no longer considered flaky after 2 weeks have passed without a flake. Each flake resets this timer.',
        ),
      ),
      'total-flaky-tests': v.pipe(
        v.number(),
        v.description(
          'A count of unique tests that have failed. If your project has N tests that have flaked multiple times each, this will be equal to N.',
        ),
        v.metadata({ examples: [5] }),
      ),
    }),
    v.description('Flaky tests response'),
  ),
})

export const getInsightsProjectSlugWorkflowsHandler = defineHandler({
  param: v.object({ 'project-slug': v.string() }),
  query: v.partial(
    v.object({
      'page-token': v.string(),
      'all-branches': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      branch: v.string(),
      'reporting-window': v.picklist([
        'last-7-days',
        'last-90-days',
        'last-24-hours',
        'last-30-days',
        'last-60-days',
      ]),
    }),
  ),
  response: v.pipe(
    v.object({
      items: v.pipe(
        v.array(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('The name of the workflow.'),
              v.metadata({ examples: ['build-and-test'] }),
            ),
            metrics: v.pipe(
              v.object({
                total_runs: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description(
                    'The total number of runs, including runs that are still on-hold or running.',
                  ),
                ),
                successful_runs: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('The number of successful runs.'),
                ),
                mttr: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description(
                    'The mean time to recovery (mean time between failures and their next success) in seconds.',
                  ),
                ),
                total_credits_used: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description(
                    'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                  ),
                ),
                failed_runs: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('The number of failed runs.'),
                ),
                success_rate: v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                duration_metrics: v.pipe(
                  v.object({
                    min: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The minimum duration, in seconds, among a group of runs.'),
                    ),
                    mean: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The mean duration, in seconds, among a group of runs.'),
                    ),
                    median: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The median duration, in seconds, among a group of runs.'),
                    ),
                    p95: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description(
                        'The 95th percentile duration, in seconds, among a group of runs.',
                      ),
                    ),
                    max: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The max duration, in seconds, among a group of runs.'),
                    ),
                    standard_deviation: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The standard deviation, in seconds, among a group of runs.'),
                    ),
                  }),
                  v.description('Metrics relating to the duration of runs for a workflow.'),
                ),
                total_recoveries: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('The number of recovered workflow executions per day.'),
                ),
                throughput: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The average number of runs per day.'),
                ),
              }),
              v.description("Metrics relating to a workflow's runs."),
            ),
            window_start: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The timestamp of the first build within the requested reporting window.',
              ),
            ),
            window_end: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The timestamp of the last build within the requested reporting window.',
              ),
            ),
            project_id: v.pipe(v.any(), v.description('The unique ID of the project')),
          }),
        ),
        v.description('Workflow summary metrics.'),
      ),
      next_page_token: v.pipe(
        v.string(),
        v.description(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
        ),
      ),
    }),
    v.description('Paginated workflow summary metrics.'),
  ),
})

export const getInsightsProjectSlugWorkflowsWorkflowNameHandler = defineHandler({
  param: v.object({ 'project-slug': v.string(), 'workflow-name': v.string() }),
  query: v.partial(
    v.object({
      'all-branches': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      branch: v.string(),
      'page-token': v.string(),
      'start-date': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'end-date': v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      items: v.pipe(
        v.array(
          v.object({
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('The unique ID of the workflow.'),
            ),
            branch: v.pipe(
              v.string(),
              v.description("The VCS branch of a Workflow's trigger."),
              v.metadata({ examples: ['main'] }),
            ),
            duration: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
              ),
              v.description('The duration in seconds of a run.'),
            ),
            created_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date and time the workflow was created.'),
            ),
            stopped_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date and time the workflow stopped.'),
            ),
            credits_used: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
              ),
              v.description(
                'The number of credits used during execution. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
              ),
            ),
            status: v.pipe(
              v.picklist(['success', 'failed', 'error', 'canceled', 'unauthorized']),
              v.description('Workflow status.'),
            ),
            is_approval: v.pipe(
              v.boolean(),
              v.description(
                'Describes if the job is an approval job or not. Approval jobs are intermediary jobs that are created to pause the workflow until approved.',
              ),
              v.metadata({ examples: [false] }),
            ),
          }),
        ),
        v.description('Recent workflow runs.'),
      ),
      next_page_token: v.pipe(
        v.string(),
        v.description(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
        ),
      ),
    }),
    v.description('Paginated recent workflow runs.'),
  ),
})

export const getInsightsProjectSlugWorkflowsWorkflowNameJobsHandler = defineHandler({
  param: v.object({ 'project-slug': v.string(), 'workflow-name': v.string() }),
  query: v.partial(
    v.object({
      'page-token': v.string(),
      'all-branches': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      branch: v.string(),
      'reporting-window': v.picklist([
        'last-7-days',
        'last-90-days',
        'last-24-hours',
        'last-30-days',
        'last-60-days',
      ]),
      'job-name': v.string(),
    }),
  ),
  response: v.pipe(
    v.object({
      items: v.pipe(
        v.array(
          v.object({
            name: v.pipe(v.string(), v.description('The name of the job.')),
            metrics: v.pipe(
              v.object({
                total_runs: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description(
                    'The total number of runs, including runs that are still on-hold or running.',
                  ),
                ),
                failed_runs: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('The number of failed runs.'),
                ),
                successful_runs: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('The number of successful runs.'),
                ),
                duration_metrics: v.pipe(
                  v.object({
                    min: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The minimum duration, in seconds, among a group of runs.'),
                    ),
                    mean: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The mean duration, in seconds, among a group of runs.'),
                    ),
                    median: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The median duration, in seconds, among a group of runs.'),
                    ),
                    p95: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description(
                        'The 95th percentile duration, in seconds, among a group of runs.',
                      ),
                    ),
                    max: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(0n),
                      ),
                      v.description('The max duration, in seconds, among a group of runs.'),
                    ),
                    standard_deviation: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('The standard deviation, in seconds, among a group of runs.'),
                    ),
                  }),
                  v.description('Metrics relating to the duration of runs for a workflow job.'),
                ),
                success_rate: v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                total_credits_used: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description(
                    'The total credits consumed by the job in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
                  ),
                ),
                throughput: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('The average number of runs per day.'),
                ),
              }),
              v.description("Metrics relating to a workflow job's runs."),
            ),
            window_start: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The timestamp of the first build within the requested reporting window.',
              ),
            ),
            window_end: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'The timestamp of the last build within the requested reporting window.',
              ),
            ),
          }),
        ),
        v.description('Job summary metrics.'),
      ),
      next_page_token: v.pipe(
        v.string(),
        v.description(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
        ),
      ),
    }),
    v.description('Paginated workflow job summary metrics.'),
  ),
})

export const getInsightsProjectSlugWorkflowsWorkflowNameSummaryHandler = defineHandler({
  param: v.object({ 'project-slug': v.string(), 'workflow-name': v.string() }),
  query: v.partial(
    v.object({
      'all-branches': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      branch: v.string(),
    }),
  ),
  response: v.pipe(
    v.object({
      metrics: v.pipe(
        v.object({
          total_runs: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            v.description(
              'The total number of runs, including runs that are still on-hold or running.',
            ),
          ),
          successful_runs: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            v.description('The number of successful runs.'),
          ),
          mttr: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            v.description(
              'The mean time to recovery (mean time between failures and their next success) in seconds.',
            ),
          ),
          total_credits_used: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            v.description(
              'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
            ),
          ),
          failed_runs: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            v.description('The number of failed runs.'),
          ),
          success_rate: v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          completed_runs: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            v.description(
              'The number of runs that ran to completion within the aggregation window',
            ),
          ),
          window_start: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The timestamp of the first build within the requested reporting window.',
            ),
          ),
          duration_metrics: v.pipe(
            v.object({
              min: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                ),
                v.description('The minimum duration, in seconds, among a group of runs.'),
              ),
              mean: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                ),
                v.description('The mean duration, in seconds, among a group of runs.'),
              ),
              median: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                ),
                v.description('The median duration, in seconds, among a group of runs.'),
              ),
              p95: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                ),
                v.description('The 95th percentile duration, in seconds, among a group of runs.'),
              ),
              max: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                ),
                v.description('The max duration, in seconds, among a group of runs.'),
              ),
              standard_deviation: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('The standard deviation, in seconds, among a group of runs.'),
              ),
            }),
            v.description('Metrics relating to the duration of runs for a workflow.'),
          ),
          window_end: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp of the last build within the requested reporting window.'),
          ),
          throughput: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The average number of runs per day.'),
          ),
        }),
        v.description('Metrics aggregated across a workflow for a given time window.'),
      ),
      trends: v.pipe(
        v.object({
          total_runs: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The trend value for total number of runs.'),
          ),
          failed_runs: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The trend value for number of failed runs.'),
          ),
          success_rate: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The trend value for the success rate.'),
          ),
          p95_duration_secs: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'Trend value for the 95th percentile duration for a workflow for a given time window.',
            ),
          ),
          median_duration_secs: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'Trend value for the 50th percentile duration for a workflow for a given time window.',
            ),
          ),
          total_credits_used: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The trend value for total credits consumed.'),
          ),
          mttr: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description(
              'trend for mean time to recovery (mean time between failures and their next success).',
            ),
          ),
          throughput: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Trend value for the average number of runs per day.'),
          ),
        }),
        v.description('Trends for aggregated metrics across a workflow for a given time window.'),
      ),
      workflow_names: v.pipe(
        v.array(v.string()),
        v.description('A list of all the workflow names for a given project.'),
      ),
    }),
    v.description('Workflow level aggregated metrics and trends response'),
  ),
})

export const getInsightsProjectSlugWorkflowsWorkflowNameTestMetricsHandler = defineHandler({
  param: v.object({ 'project-slug': v.string(), 'workflow-name': v.string() }),
  query: v.partial(
    v.object({
      branch: v.string(),
      'all-branches': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      average_test_count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description('The average number of tests executed per run'),
      ),
      most_failed_tests: v.pipe(
        v.array(
          v.object({
            p95_duration: v.pipe(
              v.number(),
              v.description(
                'The 95th percentile duration, in seconds, among a group of test runs.',
              ),
            ),
            total_runs: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
              ),
              v.description('The total number of times the test was run.'),
            ),
            classname: v.pipe(v.string(), v.description('The class the test belongs to.')),
            failed_runs: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
              ),
              v.description('The number of times the test failed'),
            ),
            flaky: v.pipe(v.boolean(), v.description('Whether the test is flaky.')),
            source: v.pipe(v.string(), v.description('The source of the test.')),
            file: v.pipe(v.string(), v.description('The file the test belongs to.')),
            job_name: v.pipe(v.string(), v.description('The name of the job.')),
            test_name: v.pipe(v.string(), v.description('The name of the test.')),
          }),
        ),
        v.description('Metrics for the most frequently failing tests'),
      ),
      most_failed_tests_extra: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description(
          'The number of tests with the same success rate being omitted from most_failed_tests',
        ),
      ),
      slowest_tests: v.pipe(
        v.array(
          v.object({
            p95_duration: v.pipe(
              v.number(),
              v.description(
                'The 95th percentile duration, in seconds, among a group of test runs.',
              ),
            ),
            total_runs: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
              ),
              v.description('The total number of times the test was run.'),
            ),
            classname: v.pipe(v.string(), v.description('The class the test belongs to.')),
            failed_runs: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
              ),
              v.description('The number of times the test failed'),
            ),
            flaky: v.pipe(v.boolean(), v.description('Whether the test is flaky.')),
            source: v.pipe(v.string(), v.description('The source of the test.')),
            file: v.pipe(v.string(), v.description('The file the test belongs to.')),
            job_name: v.pipe(v.string(), v.description('The name of the job.')),
            test_name: v.pipe(v.string(), v.description('The name of the test.')),
          }),
        ),
        v.description('Metrics for the slowest running tests'),
      ),
      slowest_tests_extra: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description(
          'The number of tests with the same duration rate being omitted from slowest_tests',
        ),
      ),
      total_test_runs: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description('The total number of test runs'),
      ),
      test_runs: v.pipe(
        v.array(
          v.object({
            pipeline_number: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
              ),
              v.description('The number of the pipeline associated with the provided test counts'),
            ),
            workflow_id: v.pipe(
              v.any(),
              v.description('The ID of the workflow associated with the provided test counts'),
            ),
            success_rate: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('The success rate calculated from test counts'),
            ),
            test_counts: v.pipe(
              v.object({
                error: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('The number of tests with the error status'),
                ),
                failure: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('The number of tests with the failure status'),
                ),
                skipped: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('The number of tests with the skipped status'),
                ),
                success: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('The number of tests with the success status'),
                ),
                total: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                  ),
                  v.description('The total number of tests'),
                ),
              }),
              v.description('Test counts for a given pipeline number'),
            ),
          }),
        ),
        v.description('Test counts grouped by pipeline number and workflow id'),
      ),
    }),
    v.description('Project level test metrics response'),
  ),
})

export const postJobsJobIdCancelHandler = defineHandler({
  param: v.object({
    'job-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.pipe(
    v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
    v.description('message response'),
  ),
})

export const getJobsJobIdHandler = defineHandler({
  param: v.object({
    job_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: GetJobResponseSchema,
})

export const getMeHandler = defineHandler({
  response: v.object({
    avatar_url: v.pipe(v.string(), v.description("URL to the user's avatar on the VCS")),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique ID of the user.'),
    ),
    login: v.pipe(v.string(), v.description('The login information for the user on the VCS.')),
    name: v.pipe(v.string(), v.description('The name of the user.')),
  }),
})

export const getMeCollaborationsHandler = defineHandler({
  response: v.array(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The UUID of the organization'),
      ),
      'vcs-type': v.pipe(v.string(), v.description('The VCS provider')),
      name: v.pipe(v.string(), v.description('The name of the organization')),
      avatar_url: v.pipe(v.string(), v.description("URL to the user's avatar on the VCS")),
      slug: v.pipe(v.string(), v.description('The slug of the organization')),
    }),
  ),
})

export const postOrganizationHandler = defineHandler({
  json: v.object({
    name: v.pipe(v.string(), v.description('The name of the organization.')),
    vcs_type: v.pipe(
      v.picklist(['github', 'bitbucket', 'circleci']),
      v.description('The version control system type for the organization.'),
      v.metadata({ examples: ['github'] }),
    ),
  }),
  response: v.object({
    id: v.pipe(v.string(), v.description('The unique ID of the organization.')),
    name: v.pipe(v.string(), v.description('The name of the organization.')),
    slug: v.pipe(
      v.string(),
      v.description(
        'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
      ),
    ),
    vcs_type: v.pipe(
      v.picklist(['github', 'bitbucket', 'circleci']),
      v.description('The version control system type for the organization.'),
      v.metadata({ examples: ['github'] }),
    ),
    avatar_url: v.optional(
      v.pipe(v.string(), v.description('The URL for the avatar for the organization.')),
    ),
  }),
})

export const getOrganizationOrgSlugOrIdHandler = defineHandler({
  param: v.object({ 'org-slug-or-id': v.string() }),
  response: v.object({
    id: v.pipe(v.string(), v.description('The unique ID of the organization.')),
    name: v.pipe(v.string(), v.description('The name of the organization.')),
    slug: v.pipe(
      v.string(),
      v.description(
        'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
      ),
    ),
    vcs_type: v.pipe(
      v.picklist(['github', 'bitbucket', 'circleci']),
      v.description('The version control system type for the organization.'),
      v.metadata({ examples: ['github'] }),
    ),
    avatar_url: v.optional(
      v.pipe(v.string(), v.description('The URL for the avatar for the organization.')),
    ),
  }),
})

export const deleteOrganizationOrgSlugOrIdHandler = defineHandler({
  param: v.object({ 'org-slug-or-id': v.string() }),
  response: v.pipe(
    v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
    v.description('message response'),
  ),
})

export const postOrganizationOrgSlugOrIdProjectHandler = defineHandler({
  param: v.object({ 'org-slug-or-id': v.string() }),
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the project'),
      v.metadata({ examples: ['api-preview-docs'] }),
    ),
  }),
  response: v.pipe(
    v.object({
      slug: v.pipe(
        v.string(),
        v.description(
          'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
        ),
        v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the project'),
        v.metadata({ examples: ['api-preview-docs'] }),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      organization_name: v.pipe(
        v.string(),
        v.description('The name of the organization the project belongs to'),
        v.metadata({ examples: ['CircleCI-Public'] }),
      ),
      organization_slug: v.pipe(
        v.string(),
        v.description('The slug of the organization the project belongs to'),
        v.metadata({ examples: ['gh/CircleCI-Public'] }),
      ),
      organization_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The id of the organization the project belongs to'),
        v.metadata({ examples: ['ec6887ec-7d44-4b31-b468-7e552408ee32'] }),
      ),
      vcs_info: v.pipe(
        v.object({
          vcs_url: v.pipe(
            v.string(),
            v.description("URL to the repository hosting the project's code"),
            v.metadata({ examples: ['https://github.com/CircleCI-Public/api-preview-docs'] }),
          ),
          provider: v.pipe(
            v.picklist(['Bitbucket', 'CircleCI', 'GitHub']),
            v.description('The VCS provider'),
          ),
          default_branch: v.pipe(v.string(), v.metadata({ examples: ['main'] })),
        }),
        v.description('Information about the VCS that hosts the project source code.'),
      ),
    }),
    v.description('NOTE: The definition of Project is subject to change.'),
  ),
})

export const getOrganizationOrgSlugOrIdUrlOrbAllowListHandler = defineHandler({
  param: v.object({ 'org-slug-or-id': v.string() }),
  response: v.object({
    items: v.array(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('URL orb allow-list entry UUID.'),
          v.metadata({ examples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the URL orb allow-list entry.'),
          v.metadata({
            examples: ['Allow URL orbs from raw.githubusercontent.com/CircleCI-Public'],
          }),
        ),
        prefix: v.pipe(
          v.any(),
          v.description(
            'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
          ),
          v.metadata({
            examples: ['https://raw.githubusercontent.com/CircleCI-Public/orbs/refs/heads/main/'],
          }),
        ),
        auth: v.pipe(
          v.picklist(['github-oauth', 'none', 'bitbucket-oauth', 'github-app']),
          v.description(
            'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
          ),
          v.metadata({ examples: ['github-app'] }),
        ),
      }),
    ),
  }),
})

export const postOrganizationOrgSlugOrIdUrlOrbAllowListHandler = defineHandler({
  param: v.object({ 'org-slug-or-id': v.string() }),
  json: v.object({
    name: v.pipe(
      v.string(),
      v.description('Name of the URL orb allow-list entry.'),
      v.metadata({ examples: ['Allow URL orbs from raw.githubusercontent.com/CircleCI-Public'] }),
    ),
    prefix: v.pipe(
      v.any(),
      v.description(
        'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
      ),
      v.metadata({
        examples: ['https://raw.githubusercontent.com/CircleCI-Public/orbs/refs/heads/main/'],
      }),
    ),
    auth: v.pipe(
      v.picklist(['github-oauth', 'none', 'bitbucket-oauth', 'github-app']),
      v.description(
        'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
      ),
      v.metadata({ examples: ['github-app'] }),
    ),
  }),
  response: v.object({
    id: v.pipe(
      v.string(),
      v.description('URL orb allow-list entry UUID.'),
      v.metadata({ examples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('Message describing the outcome of an operation'),
      v.metadata({ examples: ['Created.'] }),
    ),
  }),
})

export const deleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryIdHandler = defineHandler({
  param: v.object({ 'org-slug-or-id': v.string(), 'allow-list-entry-id': v.string() }),
  response: v.object({
    id: v.pipe(
      v.string(),
      v.description('URL orb allow-list entry UUID.'),
      v.metadata({ examples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('Message describing the outcome of an operation'),
      v.metadata({ examples: ['Created.'] }),
    ),
  }),
})

export const getPipelineHandler = defineHandler({
  query: v.partial(
    v.object({
      'org-slug': v.string(),
      'page-token': v.string(),
      mine: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      items: v.array(
        v.pipe(
          v.object({
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('The unique ID of the pipeline.'),
              v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
            ),
            errors: v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    type: v.pipe(
                      v.picklist([
                        'config',
                        'invalid-trigger-setup',
                        'config-fetch',
                        'timeout',
                        'permission',
                        'other',
                        'trigger-rule',
                        'plan',
                      ]),
                      v.description('The type of error.'),
                    ),
                    message: v.pipe(v.string(), v.description('A human-readable error message.')),
                  }),
                  v.description('An error with a type and message.'),
                ),
              ),
              v.description('A sequence of errors that have occurred within the pipeline.'),
            ),
            project_slug: v.pipe(
              v.string(),
              v.description('The project-slug for the pipeline.'),
              v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
            ),
            updated_at: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The date and time the pipeline was last updated.'),
              ),
            ),
            number: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The number of the pipeline.'),
              v.metadata({ examples: [25] }),
            ),
            trigger_parameters: v.optional(
              v.record(
                v.string(),
                v.union([
                  v.string(),
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.boolean(),
                  v.object({}),
                ]),
              ),
            ),
            state: v.pipe(
              v.picklist(['created', 'errored', 'setup-pending', 'setup', 'pending']),
              v.description('The current state of the pipeline.'),
            ),
            created_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date and time the pipeline was created.'),
            ),
            warnings: v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    type: v.pipe(v.string(), v.description('The type of warning.')),
                    message: v.pipe(v.string(), v.description('A human-readable warning message.')),
                    description: v.pipe(
                      v.string(),
                      v.description('A short description of the warning type.'),
                    ),
                    url: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('A URL with more information about the warning.'),
                      ),
                    ),
                  }),
                  v.description('A warning with a type and message.'),
                ),
              ),
              v.description('A sequence of warnings that have occurred within the pipeline.'),
            ),
            trigger: v.pipe(
              v.object({
                type: v.pipe(
                  v.picklist(['scheduled_pipeline', 'explicit', 'api', 'webhook']),
                  v.description('The type of trigger.'),
                ),
                received_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The date and time the trigger was received.'),
                ),
                actor: v.pipe(
                  v.object({
                    login: v.pipe(
                      v.string(),
                      v.description('The login information for the user on the VCS.'),
                    ),
                    avatar_url: v.pipe(
                      v.string(),
                      v.description("URL to the user's avatar on the VCS"),
                    ),
                  }),
                  v.description('The user who triggered the Pipeline.'),
                ),
              }),
              v.description('A summary of the trigger.'),
            ),
            vcs: v.optional(
              v.pipe(
                v.object({
                  provider_name: v.pipe(
                    v.string(),
                    v.description('Name of the VCS provider (e.g. GitHub, Bitbucket).'),
                    v.metadata({ examples: ['GitHub'] }),
                  ),
                  target_repository_url: v.pipe(
                    v.string(),
                    v.description(
                      'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                    ),
                    v.metadata({
                      examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                    }),
                  ),
                  branch: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                      ),
                      v.metadata({ examples: ['feature/design-new-api'] }),
                    ),
                  ),
                  review_id: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The code review id.'),
                      v.metadata({ examples: ['123'] }),
                    ),
                  ),
                  review_url: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The code review URL.'),
                      v.metadata({
                        examples: ['https://github.com/CircleCI-Public/api-preview-docs/pull/123'],
                      }),
                    ),
                  ),
                  revision: v.pipe(
                    v.string(),
                    v.description('The code revision the pipeline ran.'),
                    v.metadata({ examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'] }),
                  ),
                  tag: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                      ),
                      v.metadata({ examples: ['v3.1.4159'] }),
                    ),
                  ),
                  commit: v.optional(
                    v.pipe(
                      v.object({
                        subject: v.pipe(
                          v.string(),
                          v.description('The subject of the commit message.'),
                        ),
                        body: v.pipe(v.string(), v.description('The body of the commit message.')),
                      }),
                      v.description('The latest commit in the pipeline.'),
                    ),
                  ),
                  origin_repository_url: v.pipe(
                    v.string(),
                    v.description(
                      'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                    ),
                    v.metadata({
                      examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                    }),
                  ),
                }),
                v.description('VCS information for the pipeline.'),
              ),
            ),
          }),
          v.description('A pipeline response.'),
        ),
      ),
      next_page_token: v.pipe(
        v.string(),
        v.description(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
        ),
      ),
    }),
    v.description('List of pipelines'),
  ),
})

export const postPipelineContinueHandler = defineHandler({
  json: v.object({
    'continuation-key': v.pipe(v.string(), v.description('A pipeline continuation key.')),
    configuration: v.pipe(v.string(), v.description('A configuration string for the pipeline.')),
    parameters: v.optional(
      v.pipe(
        v.record(v.string(), v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()])),
        v.description(
          'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
        ),
        v.metadata({ examples: [{ deploy_prod: true }] }),
      ),
    ),
  }),
  response: v.pipe(
    v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
    v.description('message response'),
  ),
})

export const getPipelinePipelineIdHandler = defineHandler({
  param: v.object({
    'pipeline-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The unique ID of the pipeline.'),
        v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
      ),
      errors: v.pipe(
        v.array(
          v.pipe(
            v.object({
              type: v.pipe(
                v.picklist([
                  'config',
                  'invalid-trigger-setup',
                  'config-fetch',
                  'timeout',
                  'permission',
                  'other',
                  'trigger-rule',
                  'plan',
                ]),
                v.description('The type of error.'),
              ),
              message: v.pipe(v.string(), v.description('A human-readable error message.')),
            }),
            v.description('An error with a type and message.'),
          ),
        ),
        v.description('A sequence of errors that have occurred within the pipeline.'),
      ),
      project_slug: v.pipe(
        v.string(),
        v.description('The project-slug for the pipeline.'),
        v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
      ),
      updated_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time the pipeline was last updated.'),
        ),
      ),
      number: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of the pipeline.'),
        v.metadata({ examples: [25] }),
      ),
      trigger_parameters: v.optional(
        v.record(
          v.string(),
          v.union([
            v.string(),
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.boolean(),
            v.object({}),
          ]),
        ),
      ),
      state: v.pipe(
        v.picklist(['created', 'errored', 'setup-pending', 'setup', 'pending']),
        v.description('The current state of the pipeline.'),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the pipeline was created.'),
      ),
      warnings: v.pipe(
        v.array(
          v.pipe(
            v.object({
              type: v.pipe(v.string(), v.description('The type of warning.')),
              message: v.pipe(v.string(), v.description('A human-readable warning message.')),
              description: v.pipe(
                v.string(),
                v.description('A short description of the warning type.'),
              ),
              url: v.optional(
                v.pipe(v.string(), v.description('A URL with more information about the warning.')),
              ),
            }),
            v.description('A warning with a type and message.'),
          ),
        ),
        v.description('A sequence of warnings that have occurred within the pipeline.'),
      ),
      trigger: v.pipe(
        v.object({
          type: v.pipe(
            v.picklist(['scheduled_pipeline', 'explicit', 'api', 'webhook']),
            v.description('The type of trigger.'),
          ),
          received_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time the trigger was received.'),
          ),
          actor: v.pipe(
            v.object({
              login: v.pipe(
                v.string(),
                v.description('The login information for the user on the VCS.'),
              ),
              avatar_url: v.pipe(v.string(), v.description("URL to the user's avatar on the VCS")),
            }),
            v.description('The user who triggered the Pipeline.'),
          ),
        }),
        v.description('A summary of the trigger.'),
      ),
      vcs: v.optional(
        v.pipe(
          v.object({
            provider_name: v.pipe(
              v.string(),
              v.description('Name of the VCS provider (e.g. GitHub, Bitbucket).'),
              v.metadata({ examples: ['GitHub'] }),
            ),
            target_repository_url: v.pipe(
              v.string(),
              v.description(
                'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
              ),
              v.metadata({ examples: ['https://github.com/CircleCI-Public/api-preview-docs'] }),
            ),
            branch: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                ),
                v.metadata({ examples: ['feature/design-new-api'] }),
              ),
            ),
            review_id: v.optional(
              v.pipe(
                v.string(),
                v.description('The code review id.'),
                v.metadata({ examples: ['123'] }),
              ),
            ),
            review_url: v.optional(
              v.pipe(
                v.string(),
                v.description('The code review URL.'),
                v.metadata({
                  examples: ['https://github.com/CircleCI-Public/api-preview-docs/pull/123'],
                }),
              ),
            ),
            revision: v.pipe(
              v.string(),
              v.description('The code revision the pipeline ran.'),
              v.metadata({ examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'] }),
            ),
            tag: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                ),
                v.metadata({ examples: ['v3.1.4159'] }),
              ),
            ),
            commit: v.optional(
              v.pipe(
                v.object({
                  subject: v.pipe(v.string(), v.description('The subject of the commit message.')),
                  body: v.pipe(v.string(), v.description('The body of the commit message.')),
                }),
                v.description('The latest commit in the pipeline.'),
              ),
            ),
            origin_repository_url: v.pipe(
              v.string(),
              v.description(
                'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
              ),
              v.metadata({ examples: ['https://github.com/CircleCI-Public/api-preview-docs'] }),
            ),
          }),
          v.description('VCS information for the pipeline.'),
        ),
      ),
    }),
    v.description('A pipeline response.'),
  ),
})

export const getPipelinePipelineIdConfigHandler = defineHandler({
  param: v.object({
    'pipeline-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.pipe(
    v.object({
      source: v.pipe(
        v.string(),
        v.description(
          'The source configuration for the pipeline, before any config compilation has been performed. If there is no config, then this field will be empty.',
        ),
      ),
      compiled: v.pipe(
        v.string(),
        v.description(
          "The compiled configuration for the pipeline, after all orb expansion has been performed. If there were errors processing the pipeline's configuration, then this field may be empty.",
        ),
      ),
      'setup-config': v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The setup configuration for the pipeline used for Setup Workflows. If there were errors processing the pipeline's configuration or if setup workflows are not enabled, then this field should not exist",
          ),
        ),
      ),
      'compiled-setup-config': v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The compiled setup configuration for the pipeline, after all orb expansion has been performed. If there were errors processing the pipeline's setup workflows, then this field may be empty.",
          ),
        ),
      ),
    }),
    v.description('The configuration strings for the pipeline.'),
  ),
})

export const getPipelinePipelineIdWorkflowHandler = defineHandler({
  param: v.object({
    'pipeline-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(v.object({ 'page-token': v.string() })),
  response: v.pipe(
    v.object({
      items: v.pipe(
        v.array(
          v.pipe(
            v.object({
              pipeline_id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('The ID of the pipeline this workflow belongs to.'),
                v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
              ),
              canceled_by: v.optional(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('The unique ID of the workflow.'),
              ),
              auto_rerun_number: v.optional(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                  ),
                  v.description(
                    'Present if this workflow was auto-rerun from a previous workflow. The Nth auto-rerun workflow will have auto_rerun_number N',
                  ),
                  v.metadata({ examples: [1] }),
                ),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the workflow.'),
                v.metadata({ examples: ['build-and-test'] }),
              ),
              project_slug: v.pipe(
                v.string(),
                v.description('The project-slug for the pipeline this workflow belongs to.'),
                v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
              ),
              errored_by: v.optional(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
              tag: v.optional(
                v.pipe(
                  v.literal('setup'),
                  v.description('Tag used for the workflow'),
                  v.metadata({ examples: ['setup'] }),
                ),
              ),
              status: v.pipe(
                v.picklist([
                  'success',
                  'running',
                  'not_run',
                  'failed',
                  'error',
                  'failing',
                  'on_hold',
                  'canceled',
                  'unauthorized',
                ]),
                v.description('The current status of the workflow.'),
              ),
              started_by: v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              max_auto_reruns: v.optional(
                v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(1n),
                  ),
                  v.description('The maximum number of auto reruns specified for the workflow.'),
                  v.metadata({ examples: [5] }),
                ),
              ),
              pipeline_number: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('The number of the pipeline this workflow belongs to.'),
                v.metadata({ examples: [25] }),
              ),
              created_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The date and time the workflow was created.'),
              ),
              stopped_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The date and time the workflow stopped.'),
              ),
            }),
            v.description('A workflow'),
          ),
        ),
        v.description('A list of workflows.'),
      ),
      next_page_token: v.pipe(
        v.string(),
        v.description(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
        ),
      ),
    }),
    v.description('A list of workflows and associated pagination token.'),
  ),
})

export const getPipelinePipelineIdValuesHandler = defineHandler({
  param: v.object({
    pipeline_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: PipelineValuesSchema,
})

export const getProjectProjectSlugHandler = defineHandler({
  param: v.object({ 'project-slug': v.string() }),
  response: v.pipe(
    v.object({
      slug: v.pipe(
        v.string(),
        v.description(
          'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
        ),
        v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the project'),
        v.metadata({ examples: ['api-preview-docs'] }),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      organization_name: v.pipe(
        v.string(),
        v.description('The name of the organization the project belongs to'),
        v.metadata({ examples: ['CircleCI-Public'] }),
      ),
      organization_slug: v.pipe(
        v.string(),
        v.description('The slug of the organization the project belongs to'),
        v.metadata({ examples: ['gh/CircleCI-Public'] }),
      ),
      organization_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The id of the organization the project belongs to'),
        v.metadata({ examples: ['ec6887ec-7d44-4b31-b468-7e552408ee32'] }),
      ),
      vcs_info: v.pipe(
        v.object({
          vcs_url: v.pipe(
            v.string(),
            v.description("URL to the repository hosting the project's code"),
            v.metadata({ examples: ['https://github.com/CircleCI-Public/api-preview-docs'] }),
          ),
          provider: v.pipe(
            v.picklist(['Bitbucket', 'CircleCI', 'GitHub']),
            v.description('The VCS provider'),
          ),
          default_branch: v.pipe(v.string(), v.metadata({ examples: ['main'] })),
        }),
        v.description('Information about the VCS that hosts the project source code.'),
      ),
    }),
    v.description('NOTE: The definition of Project is subject to change.'),
  ),
})

export const deleteProjectProjectSlugHandler = defineHandler({
  param: v.object({ 'project-slug': v.string() }),
  response: v.pipe(
    v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
    v.description('message response'),
  ),
})

export const getProjectProjectSlugCheckoutKeyHandler = defineHandler({
  param: v.object({ 'project-slug': v.string() }),
  query: v.partial(v.object({ digest: v.picklist(['sha256', 'md5']) })),
  response: v.object({
    items: v.array(
      v.pipe(
        v.object({
          'public-key': v.pipe(
            v.string(),
            v.description('A public SSH key.'),
            v.metadata({ examples: ['ssh-rsa ...'] }),
          ),
          type: v.pipe(
            v.picklist(['deploy-key', 'github-user-key']),
            v.description(
              'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
            ),
            v.metadata({ examples: ['deploy-key'] }),
          ),
          fingerprint: v.pipe(
            v.string(),
            v.description('An SSH key fingerprint.'),
            v.metadata({ examples: ['c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f'] }),
          ),
          preferred: v.pipe(
            v.boolean(),
            v.description('A boolean value that indicates if this key is preferred.'),
            v.metadata({ examples: [true] }),
          ),
          'created-at': v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time the checkout key was created.'),
            v.metadata({ examples: ['2015-09-21T17:29:21.042Z'] }),
          ),
        }),
        v.description('A checkout key'),
      ),
    ),
    next_page_token: v.pipe(
      v.string(),
      v.description(
        'A token to pass as a `page-token` query parameter to return the next page of results.',
      ),
    ),
  }),
})

export const postProjectProjectSlugCheckoutKeyHandler = defineHandler({
  param: v.object({ 'project-slug': v.string() }),
  json: v.object({
    type: v.pipe(
      v.picklist(['user-key', 'deploy-key']),
      v.description(
        'The type of checkout key to create. This may be either `deploy-key` or `user-key`.',
      ),
      v.metadata({ examples: ['deploy-key'] }),
    ),
  }),
  response: v.pipe(
    v.object({
      'public-key': v.pipe(
        v.string(),
        v.description('A public SSH key.'),
        v.metadata({ examples: ['ssh-rsa ...'] }),
      ),
      type: v.pipe(
        v.picklist(['deploy-key', 'github-user-key']),
        v.description(
          'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
        ),
        v.metadata({ examples: ['deploy-key'] }),
      ),
      fingerprint: v.pipe(
        v.string(),
        v.description('An SSH key fingerprint.'),
        v.metadata({ examples: ['c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f'] }),
      ),
      preferred: v.pipe(
        v.boolean(),
        v.description('A boolean value that indicates if this key is preferred.'),
        v.metadata({ examples: [true] }),
      ),
      'created-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the checkout key was created.'),
        v.metadata({ examples: ['2015-09-21T17:29:21.042Z'] }),
      ),
    }),
    v.description('A checkout key'),
  ),
})

export const getProjectProjectSlugCheckoutKeyFingerprintHandler = defineHandler({
  param: v.object({ 'project-slug': v.string(), fingerprint: v.string() }),
  response: v.pipe(
    v.object({
      'public-key': v.pipe(
        v.string(),
        v.description('A public SSH key.'),
        v.metadata({ examples: ['ssh-rsa ...'] }),
      ),
      type: v.pipe(
        v.picklist(['deploy-key', 'github-user-key']),
        v.description(
          'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
        ),
        v.metadata({ examples: ['deploy-key'] }),
      ),
      fingerprint: v.pipe(
        v.string(),
        v.description('An SSH key fingerprint.'),
        v.metadata({ examples: ['c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f'] }),
      ),
      preferred: v.pipe(
        v.boolean(),
        v.description('A boolean value that indicates if this key is preferred.'),
        v.metadata({ examples: [true] }),
      ),
      'created-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the checkout key was created.'),
        v.metadata({ examples: ['2015-09-21T17:29:21.042Z'] }),
      ),
    }),
    v.description('A checkout key'),
  ),
})

export const deleteProjectProjectSlugCheckoutKeyFingerprintHandler = defineHandler({
  param: v.object({ 'project-slug': v.string(), fingerprint: v.string() }),
  response: v.pipe(
    v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
    v.description('message response'),
  ),
})

export const getProjectProjectSlugEnvvarHandler = defineHandler({
  param: v.object({ 'project-slug': v.string() }),
  response: v.object({
    items: v.array(
      v.pipe(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The name of the environment variable.'),
            v.metadata({ examples: ['foo'] }),
          ),
          value: v.pipe(
            v.string(),
            v.description('The value of the environment variable.'),
            v.metadata({ examples: ['xxxx1234'] }),
          ),
          'created-at': v.optional(
            v.pipe(
              v.any(),
              v.description('The creation timestamp of the environment variable.'),
              v.metadata({ examples: ['#joda/inst 2023-04-14T21:20:14+0000'] }),
            ),
          ),
        }),
        v.description(
          'An environment variable is a map containing a value and an optional timestamp.',
        ),
      ),
    ),
    next_page_token: v.pipe(
      v.string(),
      v.description(
        'A token to pass as a `page-token` query parameter to return the next page of results.',
      ),
    ),
  }),
})

export const postProjectProjectSlugEnvvarHandler = defineHandler({
  param: v.object({ 'project-slug': v.string() }),
  json: v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the environment variable.'),
        v.metadata({ examples: ['foo'] }),
      ),
      value: v.pipe(
        v.string(),
        v.description('The value of the environment variable.'),
        v.metadata({ examples: ['xxxx1234'] }),
      ),
    }),
    v.description('An environment variable request requires a name and a value'),
  ),
  response: v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the environment variable.'),
        v.metadata({ examples: ['foo'] }),
      ),
      value: v.pipe(
        v.string(),
        v.description('The value of the environment variable.'),
        v.metadata({ examples: ['xxxx1234'] }),
      ),
      'created-at': v.optional(
        v.pipe(
          v.any(),
          v.description('The creation timestamp of the environment variable.'),
          v.metadata({ examples: ['#joda/inst 2023-04-14T21:20:14+0000'] }),
        ),
      ),
    }),
    v.description('An environment variable is a map containing a value and an optional timestamp.'),
  ),
})

export const getProjectProjectSlugEnvvarNameHandler = defineHandler({
  param: v.object({ 'project-slug': v.string(), name: v.string() }),
  response: v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the environment variable.'),
        v.metadata({ examples: ['foo'] }),
      ),
      value: v.pipe(
        v.string(),
        v.description('The value of the environment variable.'),
        v.metadata({ examples: ['xxxx1234'] }),
      ),
      'created-at': v.optional(
        v.pipe(
          v.any(),
          v.description('The creation timestamp of the environment variable.'),
          v.metadata({ examples: ['#joda/inst 2023-04-14T21:20:14+0000'] }),
        ),
      ),
    }),
    v.description('An environment variable is a map containing a value and an optional timestamp.'),
  ),
})

export const deleteProjectProjectSlugEnvvarNameHandler = defineHandler({
  param: v.object({ 'project-slug': v.string(), name: v.string() }),
  response: v.pipe(
    v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
    v.description('message response'),
  ),
})

export const postProjectProjectSlugJobJobNumberCancelHandler = defineHandler({
  param: v.object({ 'job-number': v.any(), 'project-slug': v.string() }),
  response: v.pipe(
    v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
    v.description('message response'),
  ),
})

export const getProjectProjectSlugPipelineHandler = defineHandler({
  param: v.object({ 'project-slug': v.string() }),
  query: v.partial(v.object({ branch: v.string(), 'page-token': v.string() })),
  response: v.pipe(
    v.object({
      items: v.array(
        v.pipe(
          v.object({
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('The unique ID of the pipeline.'),
              v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
            ),
            errors: v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    type: v.pipe(
                      v.picklist([
                        'config',
                        'invalid-trigger-setup',
                        'config-fetch',
                        'timeout',
                        'permission',
                        'other',
                        'trigger-rule',
                        'plan',
                      ]),
                      v.description('The type of error.'),
                    ),
                    message: v.pipe(v.string(), v.description('A human-readable error message.')),
                  }),
                  v.description('An error with a type and message.'),
                ),
              ),
              v.description('A sequence of errors that have occurred within the pipeline.'),
            ),
            project_slug: v.pipe(
              v.string(),
              v.description('The project-slug for the pipeline.'),
              v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
            ),
            updated_at: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The date and time the pipeline was last updated.'),
              ),
            ),
            number: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The number of the pipeline.'),
              v.metadata({ examples: [25] }),
            ),
            trigger_parameters: v.optional(
              v.record(
                v.string(),
                v.union([
                  v.string(),
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.boolean(),
                  v.object({}),
                ]),
              ),
            ),
            state: v.pipe(
              v.picklist(['created', 'errored', 'setup-pending', 'setup', 'pending']),
              v.description('The current state of the pipeline.'),
            ),
            created_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date and time the pipeline was created.'),
            ),
            warnings: v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    type: v.pipe(v.string(), v.description('The type of warning.')),
                    message: v.pipe(v.string(), v.description('A human-readable warning message.')),
                    description: v.pipe(
                      v.string(),
                      v.description('A short description of the warning type.'),
                    ),
                    url: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('A URL with more information about the warning.'),
                      ),
                    ),
                  }),
                  v.description('A warning with a type and message.'),
                ),
              ),
              v.description('A sequence of warnings that have occurred within the pipeline.'),
            ),
            trigger: v.pipe(
              v.object({
                type: v.pipe(
                  v.picklist(['scheduled_pipeline', 'explicit', 'api', 'webhook']),
                  v.description('The type of trigger.'),
                ),
                received_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The date and time the trigger was received.'),
                ),
                actor: v.pipe(
                  v.object({
                    login: v.pipe(
                      v.string(),
                      v.description('The login information for the user on the VCS.'),
                    ),
                    avatar_url: v.pipe(
                      v.string(),
                      v.description("URL to the user's avatar on the VCS"),
                    ),
                  }),
                  v.description('The user who triggered the Pipeline.'),
                ),
              }),
              v.description('A summary of the trigger.'),
            ),
            vcs: v.optional(
              v.pipe(
                v.object({
                  provider_name: v.pipe(
                    v.string(),
                    v.description('Name of the VCS provider (e.g. GitHub, Bitbucket).'),
                    v.metadata({ examples: ['GitHub'] }),
                  ),
                  target_repository_url: v.pipe(
                    v.string(),
                    v.description(
                      'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                    ),
                    v.metadata({
                      examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                    }),
                  ),
                  branch: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                      ),
                      v.metadata({ examples: ['feature/design-new-api'] }),
                    ),
                  ),
                  review_id: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The code review id.'),
                      v.metadata({ examples: ['123'] }),
                    ),
                  ),
                  review_url: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The code review URL.'),
                      v.metadata({
                        examples: ['https://github.com/CircleCI-Public/api-preview-docs/pull/123'],
                      }),
                    ),
                  ),
                  revision: v.pipe(
                    v.string(),
                    v.description('The code revision the pipeline ran.'),
                    v.metadata({ examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'] }),
                  ),
                  tag: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                      ),
                      v.metadata({ examples: ['v3.1.4159'] }),
                    ),
                  ),
                  commit: v.optional(
                    v.pipe(
                      v.object({
                        subject: v.pipe(
                          v.string(),
                          v.description('The subject of the commit message.'),
                        ),
                        body: v.pipe(v.string(), v.description('The body of the commit message.')),
                      }),
                      v.description('The latest commit in the pipeline.'),
                    ),
                  ),
                  origin_repository_url: v.pipe(
                    v.string(),
                    v.description(
                      'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                    ),
                    v.metadata({
                      examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                    }),
                  ),
                }),
                v.description('VCS information for the pipeline.'),
              ),
            ),
          }),
          v.description('A pipeline response.'),
        ),
      ),
      next_page_token: v.pipe(
        v.string(),
        v.description(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
        ),
      ),
    }),
    v.description('List of pipelines'),
  ),
})

export const postProjectProjectSlugPipelineHandler = defineHandler({
  param: v.object({ 'project-slug': v.string() }),
  json: v.pipe(
    v.partial(
      v.object({
        branch: v.pipe(
          v.string(),
          v.description(
            'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
          ),
          v.metadata({ examples: ['feature/design-new-api'] }),
        ),
        tag: v.pipe(
          v.string(),
          v.description(
            'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
          ),
          v.metadata({ examples: ['v3.1.4159'] }),
        ),
        parameters: v.pipe(
          v.record(v.string(), v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()])),
          v.description(
            'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
          ),
          v.metadata({ examples: [{ deploy_prod: true }] }),
        ),
      }),
    ),
    v.description('The information you can supply when triggering a pipeline.'),
  ),
  response: v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The unique ID of the pipeline.'),
        v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
      ),
      state: v.pipe(
        v.picklist(['created', 'errored', 'setup-pending', 'setup', 'pending']),
        v.description('The current state of the pipeline.'),
      ),
      number: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of the pipeline.'),
        v.metadata({ examples: [25] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the pipeline was created.'),
      ),
    }),
    v.description('A pipeline creation response.'),
  ),
})

export const getProjectProjectSlugPipelineMineHandler = defineHandler({
  param: v.object({ 'project-slug': v.string() }),
  query: v.partial(v.object({ 'page-token': v.string() })),
  response: v.pipe(
    v.object({
      items: v.array(
        v.pipe(
          v.object({
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('The unique ID of the pipeline.'),
              v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
            ),
            errors: v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    type: v.pipe(
                      v.picklist([
                        'config',
                        'invalid-trigger-setup',
                        'config-fetch',
                        'timeout',
                        'permission',
                        'other',
                        'trigger-rule',
                        'plan',
                      ]),
                      v.description('The type of error.'),
                    ),
                    message: v.pipe(v.string(), v.description('A human-readable error message.')),
                  }),
                  v.description('An error with a type and message.'),
                ),
              ),
              v.description('A sequence of errors that have occurred within the pipeline.'),
            ),
            project_slug: v.pipe(
              v.string(),
              v.description('The project-slug for the pipeline.'),
              v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
            ),
            updated_at: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The date and time the pipeline was last updated.'),
              ),
            ),
            number: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The number of the pipeline.'),
              v.metadata({ examples: [25] }),
            ),
            trigger_parameters: v.optional(
              v.record(
                v.string(),
                v.union([
                  v.string(),
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.boolean(),
                  v.object({}),
                ]),
              ),
            ),
            state: v.pipe(
              v.picklist(['created', 'errored', 'setup-pending', 'setup', 'pending']),
              v.description('The current state of the pipeline.'),
            ),
            created_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date and time the pipeline was created.'),
            ),
            warnings: v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    type: v.pipe(v.string(), v.description('The type of warning.')),
                    message: v.pipe(v.string(), v.description('A human-readable warning message.')),
                    description: v.pipe(
                      v.string(),
                      v.description('A short description of the warning type.'),
                    ),
                    url: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('A URL with more information about the warning.'),
                      ),
                    ),
                  }),
                  v.description('A warning with a type and message.'),
                ),
              ),
              v.description('A sequence of warnings that have occurred within the pipeline.'),
            ),
            trigger: v.pipe(
              v.object({
                type: v.pipe(
                  v.picklist(['scheduled_pipeline', 'explicit', 'api', 'webhook']),
                  v.description('The type of trigger.'),
                ),
                received_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The date and time the trigger was received.'),
                ),
                actor: v.pipe(
                  v.object({
                    login: v.pipe(
                      v.string(),
                      v.description('The login information for the user on the VCS.'),
                    ),
                    avatar_url: v.pipe(
                      v.string(),
                      v.description("URL to the user's avatar on the VCS"),
                    ),
                  }),
                  v.description('The user who triggered the Pipeline.'),
                ),
              }),
              v.description('A summary of the trigger.'),
            ),
            vcs: v.optional(
              v.pipe(
                v.object({
                  provider_name: v.pipe(
                    v.string(),
                    v.description('Name of the VCS provider (e.g. GitHub, Bitbucket).'),
                    v.metadata({ examples: ['GitHub'] }),
                  ),
                  target_repository_url: v.pipe(
                    v.string(),
                    v.description(
                      'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                    ),
                    v.metadata({
                      examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                    }),
                  ),
                  branch: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                      ),
                      v.metadata({ examples: ['feature/design-new-api'] }),
                    ),
                  ),
                  review_id: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The code review id.'),
                      v.metadata({ examples: ['123'] }),
                    ),
                  ),
                  review_url: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The code review URL.'),
                      v.metadata({
                        examples: ['https://github.com/CircleCI-Public/api-preview-docs/pull/123'],
                      }),
                    ),
                  ),
                  revision: v.pipe(
                    v.string(),
                    v.description('The code revision the pipeline ran.'),
                    v.metadata({ examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'] }),
                  ),
                  tag: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                      ),
                      v.metadata({ examples: ['v3.1.4159'] }),
                    ),
                  ),
                  commit: v.optional(
                    v.pipe(
                      v.object({
                        subject: v.pipe(
                          v.string(),
                          v.description('The subject of the commit message.'),
                        ),
                        body: v.pipe(v.string(), v.description('The body of the commit message.')),
                      }),
                      v.description('The latest commit in the pipeline.'),
                    ),
                  ),
                  origin_repository_url: v.pipe(
                    v.string(),
                    v.description(
                      'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                    ),
                    v.metadata({
                      examples: ['https://github.com/CircleCI-Public/api-preview-docs'],
                    }),
                  ),
                }),
                v.description('VCS information for the pipeline.'),
              ),
            ),
          }),
          v.description('A pipeline response.'),
        ),
      ),
      next_page_token: v.pipe(
        v.string(),
        v.description(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
        ),
      ),
    }),
    v.description('List of pipelines'),
  ),
})

export const getProjectProjectSlugPipelinePipelineNumberHandler = defineHandler({
  param: v.object({ 'project-slug': v.string(), 'pipeline-number': v.any() }),
  response: v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The unique ID of the pipeline.'),
        v.metadata({ examples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'] }),
      ),
      errors: v.pipe(
        v.array(
          v.pipe(
            v.object({
              type: v.pipe(
                v.picklist([
                  'config',
                  'invalid-trigger-setup',
                  'config-fetch',
                  'timeout',
                  'permission',
                  'other',
                  'trigger-rule',
                  'plan',
                ]),
                v.description('The type of error.'),
              ),
              message: v.pipe(v.string(), v.description('A human-readable error message.')),
            }),
            v.description('An error with a type and message.'),
          ),
        ),
        v.description('A sequence of errors that have occurred within the pipeline.'),
      ),
      project_slug: v.pipe(
        v.string(),
        v.description('The project-slug for the pipeline.'),
        v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
      ),
      updated_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time the pipeline was last updated.'),
        ),
      ),
      number: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of the pipeline.'),
        v.metadata({ examples: [25] }),
      ),
      trigger_parameters: v.optional(
        v.record(
          v.string(),
          v.union([
            v.string(),
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.boolean(),
            v.object({}),
          ]),
        ),
      ),
      state: v.pipe(
        v.picklist(['created', 'errored', 'setup-pending', 'setup', 'pending']),
        v.description('The current state of the pipeline.'),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the pipeline was created.'),
      ),
      warnings: v.pipe(
        v.array(
          v.pipe(
            v.object({
              type: v.pipe(v.string(), v.description('The type of warning.')),
              message: v.pipe(v.string(), v.description('A human-readable warning message.')),
              description: v.pipe(
                v.string(),
                v.description('A short description of the warning type.'),
              ),
              url: v.optional(
                v.pipe(v.string(), v.description('A URL with more information about the warning.')),
              ),
            }),
            v.description('A warning with a type and message.'),
          ),
        ),
        v.description('A sequence of warnings that have occurred within the pipeline.'),
      ),
      trigger: v.pipe(
        v.object({
          type: v.pipe(
            v.picklist(['scheduled_pipeline', 'explicit', 'api', 'webhook']),
            v.description('The type of trigger.'),
          ),
          received_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time the trigger was received.'),
          ),
          actor: v.pipe(
            v.object({
              login: v.pipe(
                v.string(),
                v.description('The login information for the user on the VCS.'),
              ),
              avatar_url: v.pipe(v.string(), v.description("URL to the user's avatar on the VCS")),
            }),
            v.description('The user who triggered the Pipeline.'),
          ),
        }),
        v.description('A summary of the trigger.'),
      ),
      vcs: v.optional(
        v.pipe(
          v.object({
            provider_name: v.pipe(
              v.string(),
              v.description('Name of the VCS provider (e.g. GitHub, Bitbucket).'),
              v.metadata({ examples: ['GitHub'] }),
            ),
            target_repository_url: v.pipe(
              v.string(),
              v.description(
                'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
              ),
              v.metadata({ examples: ['https://github.com/CircleCI-Public/api-preview-docs'] }),
            ),
            branch: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                ),
                v.metadata({ examples: ['feature/design-new-api'] }),
              ),
            ),
            review_id: v.optional(
              v.pipe(
                v.string(),
                v.description('The code review id.'),
                v.metadata({ examples: ['123'] }),
              ),
            ),
            review_url: v.optional(
              v.pipe(
                v.string(),
                v.description('The code review URL.'),
                v.metadata({
                  examples: ['https://github.com/CircleCI-Public/api-preview-docs/pull/123'],
                }),
              ),
            ),
            revision: v.pipe(
              v.string(),
              v.description('The code revision the pipeline ran.'),
              v.metadata({ examples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'] }),
            ),
            tag: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                ),
                v.metadata({ examples: ['v3.1.4159'] }),
              ),
            ),
            commit: v.optional(
              v.pipe(
                v.object({
                  subject: v.pipe(v.string(), v.description('The subject of the commit message.')),
                  body: v.pipe(v.string(), v.description('The body of the commit message.')),
                }),
                v.description('The latest commit in the pipeline.'),
              ),
            ),
            origin_repository_url: v.pipe(
              v.string(),
              v.description(
                'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
              ),
              v.metadata({ examples: ['https://github.com/CircleCI-Public/api-preview-docs'] }),
            ),
          }),
          v.description('VCS information for the pipeline.'),
        ),
      ),
    }),
    v.description('A pipeline response.'),
  ),
})

export const getProjectProjectSlugScheduleHandler = defineHandler({
  param: v.object({ 'project-slug': v.string() }),
  query: v.partial(v.object({ 'page-token': v.string() })),
  response: v.pipe(
    v.object({
      items: v.array(
        v.pipe(
          v.object({
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('The unique ID of the schedule.'),
            ),
            timetable: v.pipe(
              v.union([
                v.object({
                  'per-hour': v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Number of times a schedule triggers per hour, value must be between 1 and 60',
                    ),
                  ),
                  'hours-of-day': v.pipe(
                    v.array(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Hour in a day in UTC, value must be between 0 and 24'),
                      ),
                    ),
                    v.description('Hours in a day in which the schedule triggers.'),
                  ),
                  'days-of-week': v.pipe(
                    v.array(
                      v.pipe(
                        v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                        v.description('Day in a week, in three letters format'),
                      ),
                    ),
                    v.description('Days in a week in which the schedule triggers.'),
                  ),
                  'days-of-month': v.optional(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Day in a month, between 1 and 31.'),
                        ),
                      ),
                      v.description(
                        'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                      ),
                    ),
                  ),
                  months: v.optional(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.picklist([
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
                          ]),
                          v.description('Month, in three letters format.'),
                        ),
                      ),
                      v.description('Months in which the schedule triggers.'),
                    ),
                  ),
                }),
                v.object({
                  'per-hour': v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Number of times a schedule triggers per hour, value must be between 1 and 60',
                    ),
                  ),
                  'hours-of-day': v.pipe(
                    v.array(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Hour in a day in UTC, value must be between 0 and 24'),
                      ),
                    ),
                    v.description('Hours in a day in which the schedule triggers.'),
                  ),
                  'days-of-month': v.pipe(
                    v.array(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Day in a month, between 1 and 31.'),
                      ),
                    ),
                    v.description(
                      'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                    ),
                  ),
                  'days-of-week': v.optional(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                          v.description('Day in a week, in three letters format'),
                        ),
                      ),
                      v.description('Days in a week in which the schedule triggers.'),
                    ),
                  ),
                  months: v.optional(
                    v.pipe(
                      v.array(
                        v.pipe(
                          v.picklist([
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
                          ]),
                          v.description('Month, in three letters format.'),
                        ),
                      ),
                      v.description('Months in which the schedule triggers.'),
                    ),
                  ),
                }),
              ]),
              v.description('Timetable that specifies when a schedule triggers.'),
            ),
            'updated-at': v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date and time the pipeline was last updated.'),
            ),
            name: v.pipe(v.string(), v.description('Name of the schedule.')),
            'created-at': v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date and time the pipeline was created.'),
            ),
            'project-slug': v.pipe(
              v.string(),
              v.description('The project-slug for the schedule'),
              v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
            ),
            parameters: v.pipe(
              v.record(
                v.string(),
                v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()]),
              ),
              v.description(
                'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
              ),
              v.metadata({ examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }] }),
            ),
            actor: v.pipe(
              v.object({
                avatar_url: v.pipe(
                  v.string(),
                  v.description("URL to the user's avatar on the VCS"),
                ),
                id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('The unique ID of the user.'),
                ),
                login: v.pipe(
                  v.string(),
                  v.description('The login information for the user on the VCS.'),
                ),
                name: v.pipe(v.string(), v.description('The name of the user.')),
              }),
              v.description('The attribution actor who will run the scheduled pipeline.'),
            ),
            description: v.pipe(v.string(), v.description('Description of the schedule.')),
          }),
          v.description('A schedule response'),
        ),
      ),
      next_page_token: v.pipe(
        v.string(),
        v.description(
          'A token to pass as a `page-token` query parameter to return the next page of results.',
        ),
      ),
    }),
    v.description('A sequence of schedules'),
  ),
})

export const postProjectProjectSlugScheduleHandler = defineHandler({
  param: v.object({ 'project-slug': v.string() }),
  json: v.pipe(
    v.object({
      name: v.pipe(v.string(), v.description('Name of the schedule.')),
      timetable: v.pipe(
        v.union([
          v.object({
            'per-hour': v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
              ),
            ),
            'hours-of-day': v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Hour in a day in UTC, value must be between 0 and 24'),
                ),
              ),
              v.description('Hours in a day in which the schedule triggers.'),
            ),
            'days-of-week': v.pipe(
              v.array(
                v.pipe(
                  v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                  v.description('Day in a week, in three letters format'),
                ),
              ),
              v.description('Days in a week in which the schedule triggers.'),
            ),
            'days-of-month': v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Day in a month, between 1 and 31.'),
                  ),
                ),
                v.description(
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                ),
              ),
            ),
            months: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.picklist([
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
                    ]),
                    v.description('Month, in three letters format.'),
                  ),
                ),
                v.description('Months in which the schedule triggers.'),
              ),
            ),
          }),
          v.object({
            'per-hour': v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
              ),
            ),
            'hours-of-day': v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Hour in a day in UTC, value must be between 0 and 24'),
                ),
              ),
              v.description('Hours in a day in which the schedule triggers.'),
            ),
            'days-of-month': v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Day in a month, between 1 and 31.'),
                ),
              ),
              v.description(
                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              ),
            ),
            'days-of-week': v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                    v.description('Day in a week, in three letters format'),
                  ),
                ),
                v.description('Days in a week in which the schedule triggers.'),
              ),
            ),
            months: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.picklist([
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
                    ]),
                    v.description('Month, in three letters format.'),
                  ),
                ),
                v.description('Months in which the schedule triggers.'),
              ),
            ),
          }),
        ]),
        v.description('Timetable that specifies when a schedule triggers.'),
      ),
      'attribution-actor': v.pipe(
        v.picklist(['current', 'system']),
        v.description('The attribution-actor of the scheduled pipeline.'),
        v.metadata({ examples: ['current'] }),
      ),
      parameters: v.pipe(
        v.record(v.string(), v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()])),
        v.description(
          'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
        ),
        v.metadata({ examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }] }),
      ),
      description: v.optional(v.pipe(v.string(), v.description('Description of the schedule.'))),
    }),
    v.description('The parameters for a create schedule request'),
  ),
  response: v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The unique ID of the schedule.'),
      ),
      timetable: v.pipe(
        v.union([
          v.object({
            'per-hour': v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
              ),
            ),
            'hours-of-day': v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Hour in a day in UTC, value must be between 0 and 24'),
                ),
              ),
              v.description('Hours in a day in which the schedule triggers.'),
            ),
            'days-of-week': v.pipe(
              v.array(
                v.pipe(
                  v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                  v.description('Day in a week, in three letters format'),
                ),
              ),
              v.description('Days in a week in which the schedule triggers.'),
            ),
            'days-of-month': v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Day in a month, between 1 and 31.'),
                  ),
                ),
                v.description(
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                ),
              ),
            ),
            months: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.picklist([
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
                    ]),
                    v.description('Month, in three letters format.'),
                  ),
                ),
                v.description('Months in which the schedule triggers.'),
              ),
            ),
          }),
          v.object({
            'per-hour': v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
              ),
            ),
            'hours-of-day': v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Hour in a day in UTC, value must be between 0 and 24'),
                ),
              ),
              v.description('Hours in a day in which the schedule triggers.'),
            ),
            'days-of-month': v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Day in a month, between 1 and 31.'),
                ),
              ),
              v.description(
                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              ),
            ),
            'days-of-week': v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                    v.description('Day in a week, in three letters format'),
                  ),
                ),
                v.description('Days in a week in which the schedule triggers.'),
              ),
            ),
            months: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.picklist([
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
                    ]),
                    v.description('Month, in three letters format.'),
                  ),
                ),
                v.description('Months in which the schedule triggers.'),
              ),
            ),
          }),
        ]),
        v.description('Timetable that specifies when a schedule triggers.'),
      ),
      'updated-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the pipeline was last updated.'),
      ),
      name: v.pipe(v.string(), v.description('Name of the schedule.')),
      'created-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the pipeline was created.'),
      ),
      'project-slug': v.pipe(
        v.string(),
        v.description('The project-slug for the schedule'),
        v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
      ),
      parameters: v.pipe(
        v.record(v.string(), v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()])),
        v.description(
          'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
        ),
        v.metadata({ examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }] }),
      ),
      actor: v.pipe(
        v.object({
          avatar_url: v.pipe(v.string(), v.description("URL to the user's avatar on the VCS")),
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The unique ID of the user.'),
          ),
          login: v.pipe(
            v.string(),
            v.description('The login information for the user on the VCS.'),
          ),
          name: v.pipe(v.string(), v.description('The name of the user.')),
        }),
        v.description('The attribution actor who will run the scheduled pipeline.'),
      ),
      description: v.pipe(v.string(), v.description('Description of the schedule.')),
    }),
    v.description('A schedule response'),
  ),
})

export const getProjectProviderOrganizationProjectSettingsHandler = defineHandler({
  param: v.object({
    provider: v.picklist(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
    organization: v.string(),
    project: v.string(),
  }),
  response: ProjectSettingsSchema,
})

export const patchProjectProviderOrganizationProjectSettingsHandler = defineHandler({
  param: v.object({
    provider: v.picklist(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
    organization: v.string(),
    project: v.string(),
  }),
  json: ProjectSettingsSchema,
  response: ProjectSettingsSchema,
})

export const postProjectProviderOrganizationProjectPipelineRunHandler = defineHandler({
  param: v.object({
    provider: v.picklist(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
    organization: v.string(),
    project: v.string(),
  }),
  json: TriggerPipelineRequestSchema,
  response: v.union([PipelineNotTriggeredResponseSchema, PipelineTriggeredResponseSchema]),
})

export const getScheduleScheduleIdHandler = defineHandler({
  param: v.object({
    'schedule-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The unique ID of the schedule.'),
      ),
      timetable: v.pipe(
        v.union([
          v.object({
            'per-hour': v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
              ),
            ),
            'hours-of-day': v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Hour in a day in UTC, value must be between 0 and 24'),
                ),
              ),
              v.description('Hours in a day in which the schedule triggers.'),
            ),
            'days-of-week': v.pipe(
              v.array(
                v.pipe(
                  v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                  v.description('Day in a week, in three letters format'),
                ),
              ),
              v.description('Days in a week in which the schedule triggers.'),
            ),
            'days-of-month': v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Day in a month, between 1 and 31.'),
                  ),
                ),
                v.description(
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                ),
              ),
            ),
            months: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.picklist([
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
                    ]),
                    v.description('Month, in three letters format.'),
                  ),
                ),
                v.description('Months in which the schedule triggers.'),
              ),
            ),
          }),
          v.object({
            'per-hour': v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
              ),
            ),
            'hours-of-day': v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Hour in a day in UTC, value must be between 0 and 24'),
                ),
              ),
              v.description('Hours in a day in which the schedule triggers.'),
            ),
            'days-of-month': v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Day in a month, between 1 and 31.'),
                ),
              ),
              v.description(
                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              ),
            ),
            'days-of-week': v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                    v.description('Day in a week, in three letters format'),
                  ),
                ),
                v.description('Days in a week in which the schedule triggers.'),
              ),
            ),
            months: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.picklist([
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
                    ]),
                    v.description('Month, in three letters format.'),
                  ),
                ),
                v.description('Months in which the schedule triggers.'),
              ),
            ),
          }),
        ]),
        v.description('Timetable that specifies when a schedule triggers.'),
      ),
      'updated-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the pipeline was last updated.'),
      ),
      name: v.pipe(v.string(), v.description('Name of the schedule.')),
      'created-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the pipeline was created.'),
      ),
      'project-slug': v.pipe(
        v.string(),
        v.description('The project-slug for the schedule'),
        v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
      ),
      parameters: v.pipe(
        v.record(v.string(), v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()])),
        v.description(
          'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
        ),
        v.metadata({ examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }] }),
      ),
      actor: v.pipe(
        v.object({
          avatar_url: v.pipe(v.string(), v.description("URL to the user's avatar on the VCS")),
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The unique ID of the user.'),
          ),
          login: v.pipe(
            v.string(),
            v.description('The login information for the user on the VCS.'),
          ),
          name: v.pipe(v.string(), v.description('The name of the user.')),
        }),
        v.description('The attribution actor who will run the scheduled pipeline.'),
      ),
      description: v.pipe(v.string(), v.description('Description of the schedule.')),
    }),
    v.description('A schedule response'),
  ),
})

export const deleteScheduleScheduleIdHandler = defineHandler({
  param: v.object({
    'schedule-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.pipe(
    v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
    v.description('message response'),
  ),
})

export const patchScheduleScheduleIdHandler = defineHandler({
  param: v.object({
    'schedule-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('Description of the schedule.')),
        name: v.pipe(v.string(), v.description('Name of the schedule.')),
        timetable: v.pipe(
          v.partial(
            v.object({
              'per-hour': v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
                ),
              ),
              'hours-of-day': v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Hour in a day in UTC, value must be between 0 and 24'),
                  ),
                ),
                v.description('Hours in a day in which the schedule triggers.'),
              ),
              'days-of-week': v.pipe(
                v.array(
                  v.pipe(
                    v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                    v.description('Day in a week, in three letters format'),
                  ),
                ),
                v.description('Days in a week in which the schedule triggers.'),
              ),
              'days-of-month': v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Day in a month, between 1 and 31.'),
                  ),
                ),
                v.description(
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                ),
              ),
              months: v.pipe(
                v.array(
                  v.pipe(
                    v.picklist([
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
                    ]),
                    v.description('Month, in three letters format.'),
                  ),
                ),
                v.description('Months in which the schedule triggers.'),
              ),
            }),
          ),
          v.description('Timetable that specifies when a schedule triggers.'),
        ),
        'attribution-actor': v.pipe(
          v.picklist(['current', 'system']),
          v.description('The attribution-actor of the scheduled pipeline.'),
          v.metadata({ examples: ['current'] }),
        ),
        parameters: v.pipe(
          v.record(v.string(), v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()])),
          v.description(
            'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
          ),
          v.metadata({ examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }] }),
        ),
      }),
    ),
    v.description('The parameters for an update schedule request'),
  ),
  response: v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The unique ID of the schedule.'),
      ),
      timetable: v.pipe(
        v.union([
          v.object({
            'per-hour': v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
              ),
            ),
            'hours-of-day': v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Hour in a day in UTC, value must be between 0 and 24'),
                ),
              ),
              v.description('Hours in a day in which the schedule triggers.'),
            ),
            'days-of-week': v.pipe(
              v.array(
                v.pipe(
                  v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                  v.description('Day in a week, in three letters format'),
                ),
              ),
              v.description('Days in a week in which the schedule triggers.'),
            ),
            'days-of-month': v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Day in a month, between 1 and 31.'),
                  ),
                ),
                v.description(
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                ),
              ),
            ),
            months: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.picklist([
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
                    ]),
                    v.description('Month, in three letters format.'),
                  ),
                ),
                v.description('Months in which the schedule triggers.'),
              ),
            ),
          }),
          v.object({
            'per-hour': v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
              ),
            ),
            'hours-of-day': v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Hour in a day in UTC, value must be between 0 and 24'),
                ),
              ),
              v.description('Hours in a day in which the schedule triggers.'),
            ),
            'days-of-month': v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Day in a month, between 1 and 31.'),
                ),
              ),
              v.description(
                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              ),
            ),
            'days-of-week': v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.picklist(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']),
                    v.description('Day in a week, in three letters format'),
                  ),
                ),
                v.description('Days in a week in which the schedule triggers.'),
              ),
            ),
            months: v.optional(
              v.pipe(
                v.array(
                  v.pipe(
                    v.picklist([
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
                    ]),
                    v.description('Month, in three letters format.'),
                  ),
                ),
                v.description('Months in which the schedule triggers.'),
              ),
            ),
          }),
        ]),
        v.description('Timetable that specifies when a schedule triggers.'),
      ),
      'updated-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the pipeline was last updated.'),
      ),
      name: v.pipe(v.string(), v.description('Name of the schedule.')),
      'created-at': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time the pipeline was created.'),
      ),
      'project-slug': v.pipe(
        v.string(),
        v.description('The project-slug for the schedule'),
        v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
      ),
      parameters: v.pipe(
        v.record(v.string(), v.union([v.pipe(v.number(), v.integer()), v.string(), v.boolean()])),
        v.description(
          'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
        ),
        v.metadata({ examples: [{ deploy_prod: true, branch: 'feature/design-new-api' }] }),
      ),
      actor: v.pipe(
        v.object({
          avatar_url: v.pipe(v.string(), v.description("URL to the user's avatar on the VCS")),
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The unique ID of the user.'),
          ),
          login: v.pipe(
            v.string(),
            v.description('The login information for the user on the VCS.'),
          ),
          name: v.pipe(v.string(), v.description('The name of the user.')),
        }),
        v.description('The attribution actor who will run the scheduled pipeline.'),
      ),
      description: v.pipe(v.string(), v.description('Description of the schedule.')),
    }),
    v.description('A schedule response'),
  ),
})

export const getUserIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.object({
    avatar_url: v.pipe(v.string(), v.description("URL to the user's avatar on the VCS")),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique ID of the user.'),
    ),
    login: v.pipe(v.string(), v.description('The login information for the user on the VCS.')),
    name: v.pipe(v.string(), v.description('The name of the user.')),
  }),
})

export const postWorkflowIdApproveApprovalRequestIdHandler = defineHandler({
  param: v.object({
    approval_request_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.pipe(
    v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
    v.description('message response'),
  ),
})

export const postWorkflowIdCancelHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.pipe(
    v.object({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
    v.description('message response'),
  ),
})

export const getWorkflowIdJobHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.object({
    items: v.array(
      v.pipe(
        v.object({
          canceled_by: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('The unique ID of the user.'),
            ),
          ),
          dependencies: v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('The unique ID of the job.'),
              ),
            ),
            v.description(
              'A sequence of the unique job IDs for the jobs that this job depends upon in the workflow.',
            ),
          ),
          job_number: v.optional(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('The number of the job.'),
              v.metadata({ examples: [1] }),
            ),
          ),
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The unique ID of the job.'),
          ),
          started_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time the job started.'),
          ),
          name: v.pipe(v.string(), v.description('The name of the job.')),
          approved_by: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('The unique ID of the user.'),
            ),
          ),
          project_slug: v.pipe(
            v.string(),
            v.description('The project-slug for the job.'),
            v.metadata({ examples: ['gh/CircleCI-Public/api-preview-docs'] }),
          ),
          status: v.pipe(
            v.picklist([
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
            ]),
            v.description('The current status of the job.'),
          ),
          type: v.pipe(v.picklist(['build', 'approval']), v.description('The type of job.')),
          requires: v.optional(
            v.pipe(
              v.record(
                v.string(),
                v.pipe(
                  v.array(v.picklist(['success', 'not_run', 'failed', 'canceled', 'unauthorized'])),
                  v.description(
                    'A sequence of statuses that the job must have one of to satisfy a dependency.',
                  ),
                ),
              ),
              v.description(
                'A sequence of the unique jobs and required statuses that this job depends upon in the workflow.',
              ),
              v.metadata({
                examples: [
                  {
                    'd212e286-9962-4ed7-92e2-8699622ed720': ['success'],
                    '74be7583-44de-42a6-be75-8344de52a6f2': ['failed', 'canceled'],
                    'a3349b77-90f7-4a39-b49b-7790f7da3943': ['success', 'failed', 'canceled'],
                  },
                ],
              }),
            ),
          ),
          stopped_at: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The time when the job stopped.'),
            ),
          ),
          approval_request_id: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('The unique ID of the job.'),
            ),
          ),
        }),
        v.description('Job'),
      ),
    ),
    next_page_token: v.pipe(
      v.string(),
      v.description(
        'A token to pass as a `page-token` query parameter to return the next page of results.',
      ),
    ),
  }),
})

export const postWorkflowIdRerunHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        enable_ssh: v.pipe(
          v.boolean(),
          v.description(
            'Whether to enable SSH access for the triggering user on the newly-rerun job. Requires the jobs parameter to be used and so is mutually exclusive with the from_failed parameter.',
          ),
          v.metadata({ examples: [false] }),
        ),
        from_failed: v.pipe(
          v.boolean(),
          v.description(
            'Whether to rerun the workflow from the failed job. Mutually exclusive with the jobs parameter.',
          ),
          v.metadata({ examples: [false] }),
        ),
        jobs: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('A list of job IDs to rerun.'),
          v.metadata({
            examples: [
              ['c65b68ef-e73b-4bf2-be9a-7a322a9df150', '5e957edd-5e8c-4985-9178-5d0d69561822'],
            ],
          }),
        ),
        sparse_tree: v.pipe(
          v.boolean(),
          v.description(
            'Completes rerun using sparse trees logic, an optimization for workflows that have disconnected subgraphs. Requires jobs parameter and so is mutually exclusive with the from_failed parameter.',
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
    v.description('The information you can supply when rerunning a workflow.'),
    v.metadata({
      examples: [{ enable_ssh: true, jobs: ['c65b68ef-e73b-4bf2-be9a-7a322a9df150'] }],
    }),
  ),
  response: v.pipe(
    v.object({
      workflow_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of the newly-created workflow.'),
        v.metadata({ examples: ['0e53027b-521a-4c40-9042-47e72b3c63a3'] }),
      ),
    }),
    v.description('A response to rerunning a workflow'),
  ),
})

export const getWorkflowIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: WorkflowSchema,
})

export const getOrgOrgIDOidcCustomClaimsHandler = defineHandler({
  param: v.object({
    orgID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ClaimResponseSchema,
})

export const deleteOrgOrgIDOidcCustomClaimsHandler = defineHandler({
  param: v.object({
    orgID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({ claims: v.string() }),
  response: ClaimResponseSchema,
})

export const patchOrgOrgIDOidcCustomClaimsHandler = defineHandler({
  param: v.object({
    orgID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: PatchClaimsRequestSchema,
  response: ClaimResponseSchema,
})

export const getOrgOrgIDProjectProjectIDOidcCustomClaimsHandler = defineHandler({
  param: v.object({
    orgID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    projectID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ClaimResponseSchema,
})

export const deleteOrgOrgIDProjectProjectIDOidcCustomClaimsHandler = defineHandler({
  param: v.object({
    orgID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    projectID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({ claims: v.string() }),
  response: ClaimResponseSchema,
})

export const patchOrgOrgIDProjectProjectIDOidcCustomClaimsHandler = defineHandler({
  param: v.object({
    orgID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    projectID: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: PatchClaimsRequestSchema,
  response: ClaimResponseSchema,
})

export const getOwnerOwnerIDContextContextDecisionHandler = defineHandler({
  param: v.object({ ownerID: v.string(), context: v.string() }),
  query: v.partial(
    v.object({
      status: v.string(),
      after: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      branch: v.string(),
      project_id: v.string(),
      build_number: v.string(),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(DecisionLogSchema),
})

export const postOwnerOwnerIDContextContextDecisionHandler = defineHandler({
  param: v.object({ ownerID: v.string(), context: v.string() }),
  json: v.object({ input: v.string(), metadata: v.optional(v.object({})) }),
  response: DecisionSchema,
})

export const getOwnerOwnerIDContextContextDecisionSettingsHandler = defineHandler({
  param: v.object({ ownerID: v.string(), context: v.string() }),
  response: DecisionSettingsSchema,
})

export const patchOwnerOwnerIDContextContextDecisionSettingsHandler = defineHandler({
  param: v.object({ ownerID: v.string(), context: v.string() }),
  json: DecisionSettingsSchema,
  response: DecisionSettingsSchema,
})

export const getOwnerOwnerIDContextContextDecisionDecisionIDHandler = defineHandler({
  param: v.object({ ownerID: v.string(), context: v.string(), decisionID: v.string() }),
  response: DecisionLogSchema,
})

export const getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleHandler = defineHandler({
  param: v.object({ ownerID: v.string(), context: v.string(), decisionID: v.string() }),
  response: PolicyBundleSchema,
})

export const getOwnerOwnerIDContextContextPolicyBundleHandler = defineHandler({
  param: v.object({ ownerID: v.string(), context: v.string() }),
  response: PolicyBundleSchema,
})

export const postOwnerOwnerIDContextContextPolicyBundleHandler = defineHandler({
  param: v.object({ ownerID: v.string(), context: v.string() }),
  query: v.partial(
    v.object({
      dry: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: BundlePayloadSchema,
  response: BundleDiffSchema,
})

export const getOwnerOwnerIDContextContextPolicyBundlePolicyNameHandler = defineHandler({
  param: v.object({ ownerID: v.string(), context: v.string(), policyName: v.string() }),
  response: PolicySchema,
})

export const getContextHandler = defineHandler({
  query: v.partial(
    v.object({
      'owner-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'owner-slug': v.string(),
      'owner-type': v.picklist(['account', 'organization']),
      'page-token': v.string(),
    }),
  ),
  response: ContextListSchema,
})

export const postContextHandler = defineHandler({
  json: ContextCreatedSchema,
  response: v.strictObject({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique ID of the context.'),
    ),
    name: v.pipe(v.string(), v.description('The user-defined name of the context.')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time the context was created.'),
      v.metadata({ examples: ['2015-09-21T17:29:21.042Z'] }),
    ),
  }),
})

export const getContextContextIdHandler = defineHandler({
  param: v.object({
    context_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ContextSchema,
})

export const deleteContextContextIdHandler = defineHandler({
  param: v.object({
    context_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: DeleteContextResponseSchema,
})

export const getContextContextIdEnvironmentVariableHandler = defineHandler({
  param: v.object({
    context_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(v.object({ 'page-token': v.string() })),
  response: EnvVarListSchema,
})

export const putContextContextIdEnvironmentVariableEnvVarNameHandler = defineHandler({
  param: v.object({
    context_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    env_var_name: v.string(),
  }),
  json: v.strictObject({
    value: v.pipe(
      v.string(),
      v.description('The value of the environment variable'),
      v.metadata({ examples: ['some-secret-value'] }),
    ),
  }),
  response: UpdateEnvVarSchema,
})

export const deleteContextContextIdEnvironmentVariableEnvVarNameHandler = defineHandler({
  param: v.object({
    context_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    env_var_name: v.string(),
  }),
  response: DeleteEnvVarSchema,
})

export const getContextContextIdRestrictionsHandler = defineHandler({
  param: v.object({
    context_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ContextProjectRestrictionsListSchema,
})

export const postContextContextIdRestrictionsHandler = defineHandler({
  param: v.object({
    context_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.partial(
    v.strictObject({
      restriction_type: v.pipe(
        v.picklist(['project', 'expression', 'group']),
        v.description('Type of the restriction.'),
      ),
      restriction_value: v.pipe(
        v.string(),
        v.description(
          'Value used to evaluate the restriction. If the `restriction_type`\nis `project`, this will be the project UUID. If the `restriction_type`\nis `expression`, this will be the expression rule.\n',
        ),
      ),
    }),
  ),
  response: RestrictionCreatedSchema,
})

export const deleteContextContextIdRestrictionsRestrictionIdHandler = defineHandler({
  param: v.object({
    context_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    restriction_id: v.string(),
  }),
  response: RestrictionDeletedSchema,
})

export const getOrganizationsOrgIdGroupsHandler = defineHandler({
  param: v.object({ org_id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'page-token': v.string(),
    }),
  ),
  response: GroupsSchema,
})

export const postOrganizationsOrgIdGroupsHandler = defineHandler({
  param: v.object({ org_id: v.string() }),
  json: v.strictObject({
    name: v.pipe(v.string(), v.description('Name of the group')),
    description: v.optional(v.pipe(v.string(), v.description('Description to describe the group'))),
  }),
  response: GroupSchema,
})

export const getOrganizationsOrgIdGroupsGroupIdHandler = defineHandler({
  param: v.object({
    org_id: v.string(),
    group_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: GroupSchema,
})

export const deleteOrganizationsOrgIdGroupsGroupIdHandler = defineHandler({
  param: v.object({
    org_id: v.string(),
    group_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.strictObject({ message: v.optional(v.string(), 'Group deleted.') }),
})

export const postOrganizationsOrgIdUsageExportJobHandler = defineHandler({
  param: v.object({ org_id: v.string() }),
  json: v.strictObject({
    start: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The start date & time (inclusive) of the range from which data will be pulled. Must be no more than one year ago.',
      ),
    ),
    end: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The end date & time (inclusive) of the range from which data will be pulled. Must be no more than 31 days after `start`.',
      ),
    ),
    shared_org_ids: v.optional(
      v.array(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'Additional shared org IDs to to include data for in the generated usage export.',
          ),
        ),
      ),
    ),
  }),
  response: UsageExportJobSchema,
})

export const getOrganizationsOrgIdUsageExportJobUsageExportJobIdHandler = defineHandler({
  param: v.object({
    org_id: v.string(),
    usage_export_job_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: GetUsageExportJobStatusSchema,
})

export const getProjectsProjectIdPipelineDefinitionsHandler = defineHandler({
  param: v.object({ project_id: v.string() }),
  response: PipelineDefinitionListSchema,
})

export const postProjectsProjectIdPipelineDefinitionsHandler = defineHandler({
  param: v.object({ project_id: v.string() }),
  json: CreatePipelineDefinitionRequestSchema,
  response: PipelineDefinitionSchema,
})

export const getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdHandler = defineHandler({
  param: v.object({ project_id: v.string(), pipeline_definition_id: v.string() }),
  response: PipelineDefinitionSchema,
})

export const deleteProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdHandler = defineHandler({
  param: v.object({ project_id: v.string(), pipeline_definition_id: v.string() }),
  response: PipelineDefinitionDeletedSchema,
})

export const patchProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdHandler = defineHandler({
  param: v.object({ project_id: v.string(), pipeline_definition_id: v.string() }),
  json: UpdatePipelineDefinitionRequestSchema,
  response: PipelineDefinitionSchema,
})

export const getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersHandler =
  defineHandler({
    param: v.object({ project_id: v.string(), pipeline_definition_id: v.string() }),
    response: TriggerListSchema,
  })

export const postProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersHandler =
  defineHandler({
    param: v.object({ project_id: v.string(), pipeline_definition_id: v.string() }),
    json: CreateTriggerRequestSchema,
    response: TriggerSchema,
  })

export const getProjectsProjectIdTriggersTriggerIdHandler = defineHandler({
  param: v.object({ project_id: v.string(), trigger_id: v.string() }),
  response: TriggerSchema,
})

export const deleteProjectsProjectIdTriggersTriggerIdHandler = defineHandler({
  param: v.object({ project_id: v.string(), trigger_id: v.string() }),
  response: TriggerDeletedSchema,
})

export const patchProjectsProjectIdTriggersTriggerIdHandler = defineHandler({
  param: v.object({ project_id: v.string(), trigger_id: v.string() }),
  json: UpdateTriggerRequestSchema,
  response: TriggerSchema,
})

export const postProjectsProjectIdRollbackHandler = defineHandler({
  param: v.object({ project_id: v.string() }),
  json: RollbackProjectRequestSchema,
  response: RollbackProjectResponseSchema,
})

export const getDeployEnvironmentsHandler = defineHandler({
  query: v.object({
    'org-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'page-size': v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    'page-token': v.optional(v.string()),
  }),
  response: PaginatedEnvironmentListSchema,
})

export const getDeployEnvironmentsEnvironmentIdHandler = defineHandler({
  param: v.object({
    environment_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: EnvironmentSchema,
})

export const getDeployComponentsHandler = defineHandler({
  query: v.object({
    'org-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'project-id': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    'page-size': v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    'page-token': v.optional(v.string()),
  }),
  response: PaginatedComponentListSchema,
})

export const getDeployComponentsComponentIdHandler = defineHandler({
  param: v.object({ component_id: v.string() }),
  response: ComponentSchema,
})

export const getDeployComponentsComponentIdVersionsHandler = defineHandler({
  param: v.object({ component_id: v.string() }),
  query: v.partial(
    v.object({
      'environment-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: PaginatedComponentVersionListSchema,
})

export const getWebhookHandler = defineHandler({
  query: v.object({
    'scope-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    'scope-type': v.literal('project'),
    'is-enabled': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: WebhookListSchema,
})

export const postWebhookHandler = defineHandler({
  json: CreateWebhookRequestSchema,
  response: WebhookSchema,
})

export const getWebhookWebhookIdHandler = defineHandler({
  param: v.object({
    webhook_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: WebhookSchema,
})

export const putWebhookWebhookIdHandler = defineHandler({
  param: v.object({
    webhook_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: UpdateWebhookRequestSchema,
  response: WebhookSchema,
})

export const deleteWebhookWebhookIdHandler = defineHandler({
  param: v.object({
    webhook_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: WebhookDeletedSchema,
})

export const getOtelExportersHandler = defineHandler({
  query: v.object({
    'org-id': v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ExporterListSchema,
})

export const postOtelExportersHandler = defineHandler({
  json: CreateExporterRequestSchema,
  response: ExporterSchema,
})

export const deleteOtelExportersOtelExporterIdHandler = defineHandler({
  param: v.object({
    otel_exporter_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})
