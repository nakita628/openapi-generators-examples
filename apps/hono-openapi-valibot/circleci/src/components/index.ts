import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const JSONDurationSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^([0-9]+(ms|s|m|h|d|w)){1,7}$/)),
  v.metadata({ ref: 'JSONDuration' }),
)

export type JSONDuration = v.InferOutput<typeof JSONDurationSchema>

export const ClaimResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ClaimResponse' }),
)

export type ClaimResponse = v.InferOutput<typeof ClaimResponseSchema>

export const PatchClaimsRequestSchema = v.pipe(
  v.partial(v.object({ audience: v.array(v.string()), ttl: JSONDurationSchema })),
  v.metadata({ ref: 'PatchClaimsRequest' }),
)

export type PatchClaimsRequest = v.InferOutput<typeof PatchClaimsRequestSchema>

export const BundleDiffSchema = v.pipe(
  v.partial(
    v.object({
      created: v.array(v.pipe(v.string(), v.description('policy names'))),
      deleted: v.array(v.pipe(v.string(), v.description('policy names'))),
      modified: v.array(v.pipe(v.string(), v.description('policy names'))),
    }),
  ),
  v.metadata({ ref: 'BundleDiff' }),
)

export type BundleDiff = v.InferOutput<typeof BundleDiffSchema>

export const BundlePayloadSchema = v.pipe(
  v.partial(
    v.object({
      policies: v.record(v.string(), v.pipe(v.string(), v.description('policy content'))),
    }),
  ),
  v.metadata({ ref: 'BundlePayload' }),
)

export type BundlePayload = v.InferOutput<typeof BundlePayloadSchema>

export const ViolationSchema = v.pipe(
  v.object({ reason: v.string(), rule: v.string() }),
  v.metadata({ ref: 'Violation' }),
)

export type Violation = v.InferOutput<typeof ViolationSchema>

export const DecisionSchema = v.pipe(
  v.object({
    enabled_rules: v.optional(v.array(v.string())),
    hard_failures: v.optional(v.array(ViolationSchema)),
    reason: v.optional(v.string()),
    soft_failures: v.optional(v.array(ViolationSchema)),
    status: v.string(),
  }),
  v.metadata({ ref: 'Decision' }),
)

export type Decision = v.InferOutput<typeof DecisionSchema>

export const DecisionLogSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DecisionLog' }),
)

export type DecisionLog = v.InferOutput<typeof DecisionLogSchema>

export const DecisionSettingsSchema = v.pipe(
  v.partial(v.object({ enabled: v.boolean() })),
  v.metadata({ ref: 'DecisionSettings' }),
)

export type DecisionSettings = v.InferOutput<typeof DecisionSettingsSchema>

export const PolicySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Policy' }),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const PolicyBundleSchema = v.pipe(
  v.record(v.string(), v.any()),
  v.metadata({ ref: 'PolicyBundle' }),
)

export type PolicyBundle = v.InferOutput<typeof PolicyBundleSchema>

export const GroupSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'group' }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const GroupsSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.array(GroupSchema),
      next_page_token: v.nullable(v.string()),
      total_count: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'groups' }),
)

export type Groups = v.InferOutput<typeof GroupsSchema>

export const ContextListSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'context_list' }),
)

export type ContextList = v.InferOutput<typeof ContextListSchema>

export const ContextCreatedSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'context_created' }),
)

export type ContextCreated = v.InferOutput<typeof ContextCreatedSchema>

export const DeleteContextResponseSchema = v.pipe(
  v.pipe(
    v.strictObject({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
    v.description('message response'),
  ),
  v.metadata({ ref: 'delete_context_response' }),
)

export type DeleteContextResponse = v.InferOutput<typeof DeleteContextResponseSchema>

export const ContextSchema = v.pipe(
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
  v.metadata({ ref: 'context' }),
)

export type Context = v.InferOutput<typeof ContextSchema>

export const ContextProjectRestrictionsListSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'context_project_restrictions_list' }),
)

export type ContextProjectRestrictionsList = v.InferOutput<
  typeof ContextProjectRestrictionsListSchema
>

export const EnvVarListSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'env_var_list' }),
)

export type EnvVarList = v.InferOutput<typeof EnvVarListSchema>

export const DeleteEnvVarSchema = v.pipe(
  v.pipe(
    v.strictObject({ message: v.pipe(v.string(), v.description('A human-readable message')) }),
    v.description('message response'),
  ),
  v.metadata({ ref: 'delete_env_var' }),
)

export type DeleteEnvVar = v.InferOutput<typeof DeleteEnvVarSchema>

export const UpdateEnvVarSchema = v.pipe(
  v.union([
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
  ]),
  v.metadata({ ref: 'update_env_var' }),
)

export type UpdateEnvVar = v.InferOutput<typeof UpdateEnvVarSchema>

export const ProjectSettingsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'project_settings' }),
)

export type ProjectSettings = v.InferOutput<typeof ProjectSettingsSchema>

export const RestrictionCreatedSchema = v.pipe(
  v.partial(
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
      restriction_value: v.pipe(
        v.string(),
        v.description('Value used to evaluate the restriction'),
      ),
    }),
  ),
  v.metadata({ ref: 'restriction_created' }),
)

export type RestrictionCreated = v.InferOutput<typeof RestrictionCreatedSchema>

export const RestrictionDeletedSchema = v.pipe(
  v.partial(v.strictObject({ message: v.pipe(v.string(), v.description('Response message')) })),
  v.metadata({ ref: 'restriction_deleted' }),
)

export type RestrictionDeleted = v.InferOutput<typeof RestrictionDeletedSchema>

export const UsageExportJobSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'usage_export_job' }),
)

export type UsageExportJob = v.InferOutput<typeof UsageExportJobSchema>

export const GetUsageExportJobStatusSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'get_usage_export_job_status' }),
)

export type GetUsageExportJobStatus = v.InferOutput<typeof GetUsageExportJobStatusSchema>

export const TriggerPipelineRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'triggerPipelineRequest' }),
)

export type TriggerPipelineRequest = v.InferOutput<typeof TriggerPipelineRequestSchema>

export const PipelineNotTriggeredResponseSchema = v.pipe(
  v.partial(
    v.strictObject({
      message: v.pipe(
        v.string(),
        v.description('A message indicating the reason why a pipeline was not triggered'),
        v.metadata({ examples: ['Ignoring pipeline due to CI skip in the commit'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'pipelineNotTriggeredResponse' }),
)

export type PipelineNotTriggeredResponse = v.InferOutput<typeof PipelineNotTriggeredResponseSchema>

export const PipelineTriggeredResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'pipelineTriggeredResponse' }),
)

export type PipelineTriggeredResponse = v.InferOutput<typeof PipelineTriggeredResponseSchema>

export const PipelineDefinitionRepoSchema = v.pipe(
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
  v.metadata({ ref: 'pipelineDefinitionRepo' }),
)

export type PipelineDefinitionRepo = v.InferOutput<typeof PipelineDefinitionRepoSchema>

export const PipelineDefinitionSchema = v.pipe(
  v.partial(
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
              v.description(
                'Path to CircleCI config YAML file to use for this pipeline definition.',
              ),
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
  ),
  v.metadata({ ref: 'pipelineDefinition' }),
)

export type PipelineDefinition = v.InferOutput<typeof PipelineDefinitionSchema>

export const PipelineDefinitionListSchema = v.pipe(
  v.partial(v.strictObject({ items: v.array(PipelineDefinitionSchema) })),
  v.metadata({ ref: 'pipelineDefinitionList' }),
)

export type PipelineDefinitionList = v.InferOutput<typeof PipelineDefinitionListSchema>

export const CreatePipelineDefinitionRequestSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'createPipelineDefinitionRequest' }),
)

export type CreatePipelineDefinitionRequest = v.InferOutput<
  typeof CreatePipelineDefinitionRequestSchema
>

export const UpdatePipelineDefinitionRequestSchema = v.pipe(
  v.partial(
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
              v.description(
                'Path to CircleCI config YAML file to use for this pipeline definition.',
              ),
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
  ),
  v.metadata({ ref: 'updatePipelineDefinitionRequest' }),
)

export type UpdatePipelineDefinitionRequest = v.InferOutput<
  typeof UpdatePipelineDefinitionRequestSchema
>

export const PipelineDefinitionDeletedSchema = v.pipe(
  v.partial(v.strictObject({ message: v.pipe(v.string(), v.description('Response message')) })),
  v.metadata({ ref: 'pipelineDefinitionDeleted' }),
)

export type PipelineDefinitionDeleted = v.InferOutput<typeof PipelineDefinitionDeletedSchema>

export const TriggerEventPresetSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'trigger_event_preset' }),
)

export type TriggerEventPreset = v.InferOutput<typeof TriggerEventPresetSchema>

export const TriggerSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'trigger' }),
)

export type Trigger = v.InferOutput<typeof TriggerSchema>

export const TriggerListSchema = v.pipe(
  v.partial(v.strictObject({ items: v.array(TriggerSchema) })),
  v.metadata({ ref: 'triggerList' }),
)

export type TriggerList = v.InferOutput<typeof TriggerListSchema>

export const CreateTriggerRequestSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'createTriggerRequest' }),
)

export type CreateTriggerRequest = v.InferOutput<typeof CreateTriggerRequestSchema>

export const UpdateTriggerRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'updateTriggerRequest' }),
)

export type UpdateTriggerRequest = v.InferOutput<typeof UpdateTriggerRequestSchema>

export const TriggerDeletedSchema = v.pipe(
  v.partial(v.strictObject({ message: v.pipe(v.string(), v.description('Response message')) })),
  v.metadata({ ref: 'triggerDeleted' }),
)

export type TriggerDeleted = v.InferOutput<typeof TriggerDeletedSchema>

export const RollbackProjectRequestSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'rollbackProjectRequest' }),
)

export type RollbackProjectRequest = v.InferOutput<typeof RollbackProjectRequestSchema>

export const RollbackProjectResponseSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'rollbackProjectResponse' }),
)

export type RollbackProjectResponse = v.InferOutput<typeof RollbackProjectResponseSchema>

export const LabelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'label' }),
)

export type Label = v.InferOutput<typeof LabelSchema>

export const ComponentSchema = v.pipe(
  v.partial(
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
      labels: v.pipe(
        v.array(LabelSchema),
        v.description('The labels associated with the component'),
      ),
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
  ),
  v.metadata({ ref: 'component' }),
)

export type Component = v.InferOutput<typeof ComponentSchema>

export const PaginatedComponentListSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.array(ComponentSchema),
      next_page_token: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The pagination token to use when fetching the next page in this result set.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'paginatedComponentList' }),
)

export type PaginatedComponentList = v.InferOutput<typeof PaginatedComponentListSchema>

export const VersionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'version' }),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const PaginatedComponentVersionListSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.array(VersionSchema),
      next_page_token: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The pagination token to use when fetching the next page in this result set.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'paginatedComponentVersionList' }),
)

export type PaginatedComponentVersionList = v.InferOutput<
  typeof PaginatedComponentVersionListSchema
>

export const EnvironmentSchema = v.pipe(
  v.partial(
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
      labels: v.pipe(
        v.array(LabelSchema),
        v.description('The labels associated to the environment'),
      ),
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
  ),
  v.metadata({ ref: 'environment' }),
)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const PaginatedEnvironmentListSchema = v.pipe(
  v.partial(
    v.strictObject({
      items: v.array(EnvironmentSchema),
      next_page_token: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The pagination token to use when fetching the next page in this result set.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'paginatedEnvironmentList' }),
)

export type PaginatedEnvironmentList = v.InferOutput<typeof PaginatedEnvironmentListSchema>

export const ExporterSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'exporter' }),
)

export type Exporter = v.InferOutput<typeof ExporterSchema>

export const ExporterListSchema = v.pipe(
  v.array(ExporterSchema),
  v.metadata({ ref: 'exporterList' }),
)

export type ExporterList = v.InferOutput<typeof ExporterListSchema>

export const CreateExporterRequestSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'createExporterRequest' }),
)

export type CreateExporterRequest = v.InferOutput<typeof CreateExporterRequestSchema>

export const WebhookScopeSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'webhookScope' }),
)

export type WebhookScope = v.InferOutput<typeof WebhookScopeSchema>

export const WebhookSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'webhook' }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const WebhookListSchema = v.pipe(
  v.strictObject({
    items: v.array(WebhookSchema),
    next_page_token: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A token to pass as a `page-token` query parameter to return the next page of results.',
      ),
    ),
  }),
  v.metadata({ ref: 'webhookList' }),
)

export type WebhookList = v.InferOutput<typeof WebhookListSchema>

export const CreateWebhookScopeSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'createWebhookScope' }),
)

export type CreateWebhookScope = v.InferOutput<typeof CreateWebhookScopeSchema>

export const CreateWebhookRequestSchema = v.pipe(
  v.pipe(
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
        v.description(
          'Whether to enforce TLS certificate verification when delivering the webhook.',
        ),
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
  ),
  v.metadata({ ref: 'createWebhookRequest' }),
)

export type CreateWebhookRequest = v.InferOutput<typeof CreateWebhookRequestSchema>

export const UpdateWebhookRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'updateWebhookRequest' }),
)

export type UpdateWebhookRequest = v.InferOutput<typeof UpdateWebhookRequestSchema>

export const WebhookDeletedSchema = v.pipe(
  v.partial(
    v.strictObject({
      message: v.pipe(
        v.string(),
        v.description('Response message.'),
        v.metadata({ examples: ['Webhook deleted.'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'webhookDeleted' }),
)

export type WebhookDeleted = v.InferOutput<typeof WebhookDeletedSchema>

export const PipelineValuesSchema = v.pipe(
  v.pipe(
    v.any(),
    v.metadata({
      examples: [{ 'some.key': 'some-value', 'different.key': true, 'another.field': 1 }],
    }),
  ),
  v.metadata({ ref: 'pipelineValues' }),
)

export type PipelineValues = v.InferOutput<typeof PipelineValuesSchema>

export const WorkflowSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'workflow' }),
)

export type Workflow = v.InferOutput<typeof WorkflowSchema>

export const GetJobResponseSchema = v.pipe(
  v.strictObject({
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
  }),
  v.metadata({ ref: 'getJobResponse' }),
)

export type GetJobResponse = v.InferOutput<typeof GetJobResponseSchema>

export const ClaimsParamsSchema = resolver(v.string())
export const OrgIDParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const ProjectIDParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const ContextParamsSchema = resolver(v.string())
export const DecisionIDParamsSchema = resolver(v.string())
export const OwnerIDParamsSchema = resolver(v.string())
export const OwnerIdQueryParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const OwnerSlugQueryParamsSchema = resolver(v.string())
export const OwnerTypeQueryParamsSchema = resolver(v.picklist(['account', 'organization']))
export const PageTokenParamsSchema = resolver(v.string())
export const ContextIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const EnvVarNameParamsSchema = resolver(v.string())
export const RestrictionIdParamsSchema = resolver(v.string())
export const JobIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const ProviderParamsSchema = resolver(
  v.picklist(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
)
export const OrganizationParamsSchema = resolver(v.string())
export const ProjectParamsSchema = resolver(v.string())
export const JobNumberParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)
export const ProviderNoGitlabParamsSchema = resolver(
  v.picklist(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
)
export const PipelineIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const ProjectIdParamsSchema = resolver(v.string())
export const PipelineDefinitionIdParamsSchema = resolver(v.string())
export const TriggerIdParamsSchema = resolver(v.string())
export const OrgIdParamsSchema = resolver(v.string())
export const PageParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const LimitParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const UserIdParamsSchema = resolver(v.string())
export const PaginationLimitParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const GroupIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const UsageExportJobIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const NamespaceParamsSchema = resolver(v.string())
export const NameParamsSchema = resolver(v.string())
export const OrbIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const VersionParamsSchema = resolver(v.string())
export const NamespaceNameParamsSchema = resolver(v.string())
export const NamespacePathParamsSchema = resolver(v.string())
export const NamePathParamsSchema = resolver(v.string())
export const ScopeIdQueryParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const ScopeTypeQueryParamsSchema = resolver(v.literal('project'))
export const IsEnabledQueryParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const WebhookIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const OrgIdQueryParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const OtelExporterIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const PageSizeParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const EnvironmentIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const ProjectIdQueryParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const ComponentIdParamsSchema = resolver(v.string())
export const EnvironmentIdQueryParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const WorkflowIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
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
      schema: resolver(
        v.object({
          error: v.pipe(v.string(), v.metadata({ examples: ['OwnerID: must be a valid UUID.'] })),
        }),
      ),
    },
  },
}
export const ForbiddenResponse = {
  description: 'The user is forbidden from making this request\n',
  content: {
    'application/json': {
      schema: resolver(
        v.object({ error: v.pipe(v.string(), v.metadata({ examples: ['Forbidden'] })) }),
      ),
    },
  },
}
export const InternalServerErrorResponse = {
  description: 'Something unexpected happened on the server.',
  content: {
    'application/json': {
      schema: resolver(
        v.object({
          error: v.pipe(v.string(), v.metadata({ examples: ['internal server error'] })),
        }),
      ),
    },
  },
}
export const UnauthenticatedResponse = {
  description: 'The request is unauthenticated\n',
  content: {
    'application/json': {
      schema: resolver(
        v.object({ error: v.pipe(v.string(), v.metadata({ examples: ['unauthenticated'] })) }),
      ),
    },
  },
}
export const UnauthorizedResponse = {
  description: 'The request is unauthorized\n',
  content: {
    'application/json': {
      schema: resolver(
        v.object({ error: v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] })) }),
      ),
    },
  },
}
export const UnexpectedServerErrorResponse = {
  description: 'Something unexpected happened on the server.',
  content: {
    'application/json': {
      schema: resolver(
        v.object({
          error: v.pipe(v.string(), v.metadata({ examples: ['unexpected server error'] })),
        }),
      ),
    },
  },
}
export const _401InvalidTokenResponse = {
  description: 'Credentials provided are invalid.',
  content: {
    'application/json': {
      schema: resolver(v.partial(v.strictObject({ message: v.string() }))),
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
      schema: resolver(v.partial(v.strictObject({ message: v.string() }))),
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
      schema: resolver(v.strictObject({ message: v.optional(v.string(), 'Rate limit exceeded.') })),
    },
  },
}
export const _500InternalServerErrorResponse = {
  description: 'Internal server error.',
  content: {
    'application/json': {
      schema: resolver(
        v.strictObject({ message: v.optional(v.string(), 'Internal server error.') }),
      ),
    },
  },
}
export const _400InvalidContextIdResponse = {
  description: 'Context ID provided is invalid.',
  content: {
    'application/json': {
      schema: resolver(
        v.strictObject({ message: v.optional(v.string(), 'context_id is invalid.') }),
      ),
    },
  },
}
export const _400InvalidRestrictionIdResponse = {
  description: 'Context restriction ID provided is invalid.',
  content: {
    'application/json': {
      schema: resolver(
        v.strictObject({ message: v.optional(v.string(), 'restriction_id is invalid.') }),
      ),
    },
  },
}
export const _400UnexpectedRequestBodyResponse = {
  description: 'Unexpected request body provided.',
  content: {
    'application/json': {
      schema: resolver(
        v.strictObject({ message: v.optional(v.string(), 'Unexpected request body provided.') }),
      ),
    },
  },
}
export const _400ImproperPayloadResponse = {
  description: 'JSON passed in the request does not adhere to the expected schema.',
  content: {
    'application/json': {
      schema: resolver(v.partial(v.strictObject({ message: v.string() }))),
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
      schema: resolver(v.strictObject({ message: v.optional(v.string(), 'Permission denied.') })),
    },
  },
}
export const _405CannotCreateStandaloneProjectResponse = {
  description:
    'Create projects using the API is currently supported for classic Github OAuth and Bitbucket projects only.',
  content: {
    'application/json': {
      schema: resolver(
        v.strictObject({
          message: v.optional(
            v.string(),
            'Create projects using the API is currently supported for classic Github OAuth and Bitbucket projects only.',
          ),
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
      schema: resolver(v.strictObject({ message: v.optional(v.string(), 'Project not found.') })),
    },
  },
}
export const _409GroupConflictResponse = {
  description: 'A conflict has occurred while attempting to create the resource.\n',
  content: {
    'application/json': {
      schema: resolver(v.partial(v.strictObject({ message: v.string() }))),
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
      schema: resolver(v.strictObject({ message: v.optional(v.string(), 'job_id is invalid.') })),
    },
  },
}
export const _400InvalidOrbIdResponse = {
  description: 'Orb ID provided is invalid.',
  content: {
    'application/json': {
      schema: resolver(v.strictObject({ message: v.optional(v.string(), 'orb_id is invalid.') })),
    },
  },
}
export const _409EntityConflictResponse = {
  description: 'A conflict has occurred while attempting to create the resource.\n',
  content: {
    'application/json': {
      schema: resolver(
        v.strictObject({ message: v.optional(v.string(), 'Conflict creating entity.') }),
      ),
    },
  },
}
export const _400InvalidWorkflowIdResponse = {
  description: 'Workflow ID provided is invalid.',
  content: {
    'application/json': {
      schema: resolver(
        v.strictObject({ message: v.optional(v.string(), 'Workflow ID provided is invalid.') }),
      ),
    },
  },
}
