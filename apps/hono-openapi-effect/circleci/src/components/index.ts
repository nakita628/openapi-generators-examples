import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const JSONDurationSchema = Schema.String.check(
  Schema.isPattern(/^([0-9]+(ms|s|m|h|d|w)){1,7}$/),
).annotate({ identifier: 'JSONDuration' })

export type JSONDuration = Schema.Schema.Type<typeof JSONDurationSchema>

export const ClaimResponseSchema = Schema.Struct({
  audience: Schema.optionalKey(Schema.Array(Schema.String)),
  audience_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  org_id: Schema.String.check(Schema.isUUID()),
  project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  ttl: Schema.optionalKey(JSONDurationSchema),
  ttl_updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'ClaimResponse' })

export type ClaimResponse = Schema.Schema.Type<typeof ClaimResponseSchema>

export const PatchClaimsRequestSchema = Schema.Struct({
  audience: Schema.optionalKey(Schema.Array(Schema.String)),
  ttl: Schema.optionalKey(JSONDurationSchema),
}).annotate({ identifier: 'PatchClaimsRequest' })

export type PatchClaimsRequest = Schema.Schema.Type<typeof PatchClaimsRequestSchema>

export const BundleDiffSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'policy names' })),
  ),
  deleted: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'policy names' })),
  ),
  modified: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'policy names' })),
  ),
}).annotate({ identifier: 'BundleDiff' })

export type BundleDiff = Schema.Schema.Type<typeof BundleDiffSchema>

export const BundlePayloadSchema = Schema.Struct({
  policies: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ description: 'policy content' })),
  ),
}).annotate({ identifier: 'BundlePayload' })

export type BundlePayload = Schema.Schema.Type<typeof BundlePayloadSchema>

export const ViolationSchema = Schema.Struct({
  reason: Schema.String,
  rule: Schema.String,
}).annotate({ identifier: 'Violation' })

export type Violation = Schema.Schema.Type<typeof ViolationSchema>

export const DecisionSchema = Schema.Struct({
  enabled_rules: Schema.optionalKey(Schema.Array(Schema.String)),
  hard_failures: Schema.optionalKey(Schema.Array(ViolationSchema)),
  reason: Schema.optionalKey(Schema.String),
  soft_failures: Schema.optionalKey(Schema.Array(ViolationSchema)),
  status: Schema.String,
}).annotate({ identifier: 'Decision' })

export type Decision = Schema.Schema.Type<typeof DecisionSchema>

export const DecisionLogSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  decision: Schema.optionalKey(DecisionSchema),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  metadata: Schema.optionalKey(
    Schema.Struct({
      build_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      ssh_rerun: Schema.optionalKey(Schema.Boolean),
      vcs: Schema.optionalKey(
        Schema.Struct({
          branch: Schema.optionalKey(Schema.String),
          origin_repository_url: Schema.optionalKey(Schema.String),
          release_tag: Schema.optionalKey(Schema.String),
          target_repository_url: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
  policies: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 128, {
          expected: 'a string of 128 characters',
        }),
      ),
    ).annotate({
      description: 'policy-name-to-hash-map',
      jsonSchemaExamples: [
        {
          policy_name1:
            '1f40fc92da241694750979ee6cf582f2d5d7d28e18335de05abc54d0560e0f5302860c652bf08d560252aa5e74210546f369fbbbce8c12cfc7957b2652fe9a75',
          policy_name2:
            '5267768822ee624d48fce15ec5ca79cbd602cb7f4c2157a516556991f22ef8c7b5ef7b18d1ff41c59370efb0858651d44a936c11b7b144c48fe04df3c6a3e8da',
        },
      ],
    }),
  ),
  time_taken_ms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'DecisionLog' })

export type DecisionLog = Schema.Schema.Type<typeof DecisionLogSchema>

export const DecisionSettingsSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'DecisionSettings' })

export type DecisionSettings = Schema.Schema.Type<typeof DecisionSettingsSchema>

export const PolicySchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_by: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Policy' })

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const PolicyBundleSchema = Schema.Record(Schema.String, Schema.Unknown).annotate({
  identifier: 'PolicyBundle',
})

export type PolicyBundle = Schema.Schema.Type<typeof PolicyBundleSchema>

export const GroupSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'Unique identifier for group' }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of group' })),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Description field on group' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'name', 'description'].includes(key)),
    ),
  )
  .annotate({ identifier: 'group' })

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const GroupsSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.Array(GroupSchema)),
    next_page_token: Schema.optionalKey(Schema.NullOr(Schema.String)),
    total_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'next_page_token', 'total_count'].includes(key)),
    ),
  )
  .annotate({ identifier: 'groups' })

export type Groups = Schema.Schema.Type<typeof GroupsSchema>

export const ContextListSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique ID of the context.',
          }),
          name: Schema.String.annotate({ description: 'The user defined name of the context.' }),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The date and time the context was created.',
            jsonSchemaExamples: ['2015-09-21T17:29:21.042Z'],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['id', 'name', 'created_at'].includes(key)),
        ),
      ),
    ),
    next_page_token: Schema.NullOr(Schema.String).annotate({
      description:
        'A token to pass as a `page-token` query parameter to return the next page of results.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'next_page_token'].includes(key)),
    ),
  )
  .annotate({ identifier: 'context_list' })

export type ContextList = Schema.Schema.Type<typeof ContextListSchema>

export const ContextCreatedSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({ description: 'The user defined name of the context.' }),
    owner: Schema.Union([
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description:
              'The unique ID of the owner of the context. This is the organization ID. Specify either owner/organization ID or the owner/organization slug. Find the organization ID and slug in the CircleCI web app (Organization Settings > Overview). Owner/organization slug is not supported for CircleCI server.',
          }),
          type: Schema.optionalKey(
            Schema.Literals(['account', 'organization']).annotate({
              description:
                'The type of the owner. Defaults to "organization". Use "account" if you are using CircleCI server.',
              jsonSchemaExamples: ['organization'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['id', 'type'].includes(key)),
        ),
      ),
      Schema.StructWithRest(
        Schema.Struct({
          slug: Schema.String.annotate({
            description:
              'A string that represents an organization. This is the organization slug. Specify either this or organization/owner ID. Find the organization ID and slug in the CircleCI web app (Organization Settings > Overview). Owner/organization slug is not supported for CircleCI server.',
          }),
          type: Schema.optionalKey(
            Schema.Literal('organization').annotate({
              description:
                'The type of owner. Defaults to "organization". Accounts are only used as context owners in server and must be specified by an id instead of a slug.',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['slug', 'type'].includes(key)),
        ),
      ),
    ]),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'owner'].includes(key)),
    ),
  )
  .annotate({ identifier: 'context_created' })

export type ContextCreated = Schema.Schema.Type<typeof ContextCreatedSchema>

export const DeleteContextResponseSchema = Schema.StructWithRest(
  Schema.Struct({ message: Schema.String.annotate({ description: 'A human-readable message' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))))
  .annotate({ description: 'message response' })
  .annotate({ identifier: 'delete_context_response' })

export type DeleteContextResponse = Schema.Schema.Type<typeof DeleteContextResponseSchema>

export const ContextSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The unique ID of the context.',
    }),
    name: Schema.String.annotate({ description: 'The user defined name of the context.' }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time the context was created.',
      jsonSchemaExamples: ['2015-09-21T17:29:21.042Z'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'name', 'created_at'].includes(key)),
    ),
  )
  .annotate({ identifier: 'context' })

export type Context = Schema.Schema.Type<typeof ContextSchema>

export const ContextProjectRestrictionsListSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            context_id: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({ description: 'UUID of the context' }),
            ),
            id: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'UUID of the restriction',
              }),
            ),
            project_id: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description:
                  'Deprecated - For "project" restrictions read the project ID from\n"restriction_value" instead.\n\nUUID of the project used in a project restriction.\n',
                jsonSchemaDeprecated: true,
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Contains a human-readable reference for the restriction. For\n"project" restrictions this is the name of the project.\n\nMay be null.\n',
              }),
            ),
            restriction_type: Schema.optionalKey(
              Schema.Literals(['project', 'expression', 'group']).annotate({
                description: 'Type of the restriction',
              }),
            ),
            restriction_value: Schema.optionalKey(
              Schema.String.annotate({ description: 'Value used to evaluate the restriction' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'context_id',
                'id',
                'project_id',
                'name',
                'restriction_type',
                'restriction_value',
              ].includes(key),
            ),
          ),
        ),
      ),
    ),
    next_page_token: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Token that can be used to retrieve next page of results',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'next_page_token'].includes(key)),
    ),
  )
  .annotate({ identifier: 'context_project_restrictions_list' })

export type ContextProjectRestrictionsList = Schema.Schema.Type<
  typeof ContextProjectRestrictionsListSchema
>

export const EnvVarListSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          variable: Schema.String.annotate({
            description: 'The name of the environment variable',
            jsonSchemaExamples: ['POSTGRES_USER'],
          }),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The date and time the environment variable was created.',
            jsonSchemaExamples: ['2015-09-21T17:29:21.042Z'],
          }),
          updated_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The date and time the environment variable was updated',
            jsonSchemaExamples: ['2015-09-21T17:29:21.042Z'],
          }),
          context_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'ID of the context (UUID)',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['variable', 'created_at', 'updated_at', 'context_id'].includes(key),
          ),
        ),
      ),
    ),
    next_page_token: Schema.NullOr(Schema.String).annotate({
      description:
        'A token to pass as a `page-token` query parameter to return the next page of results.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'next_page_token'].includes(key)),
    ),
  )
  .annotate({ identifier: 'env_var_list' })

export type EnvVarList = Schema.Schema.Type<typeof EnvVarListSchema>

export const DeleteEnvVarSchema = Schema.StructWithRest(
  Schema.Struct({ message: Schema.String.annotate({ description: 'A human-readable message' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))))
  .annotate({ description: 'message response' })
  .annotate({ identifier: 'delete_env_var' })

export type DeleteEnvVar = Schema.Schema.Type<typeof DeleteEnvVarSchema>

export const UpdateEnvVarSchema = Schema.Union([
  Schema.StructWithRest(
    Schema.Struct({
      variable: Schema.String.annotate({
        description: 'The name of the environment variable',
        jsonSchemaExamples: ['POSTGRES_USER'],
      }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The date and time the environment variable was created.',
        jsonSchemaExamples: ['2015-09-21T17:29:21.042Z'],
      }),
      updated_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The date and time the environment variable was updated',
        jsonSchemaExamples: ['2015-09-21T17:29:21.042Z'],
      }),
      context_id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'ID of the context (UUID)',
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['variable', 'created_at', 'updated_at', 'context_id'].includes(key),
      ),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({ message: Schema.String.annotate({ description: 'A human-readable message' }) }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))),
    )
    .annotate({ description: 'message response' }),
]).annotate({ identifier: 'update_env_var' })

export type UpdateEnvVar = Schema.Schema.Type<typeof UpdateEnvVarSchema>

export const ProjectSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    advanced: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          autocancel_builds: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Except for the default branch, cancel running pipelines on a branch when a new pipeline starts on that branch.',
            }),
          ),
          build_fork_prs: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Run builds for pull requests from forks.' }),
          ),
          build_prs_only: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Once enabled, we will only build branches that have associated pull requests open.',
            }),
          ),
          disable_ssh: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When set to true, job re-runs with SSH debugging access will be disabled for the project.',
            }),
          ),
          forks_receive_secret_env_vars: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Run builds for forked pull requests with this project's configuration, environment variables, and secrets.",
            }),
          ),
          oss: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Free and Open Source. Enabling this grants additional credits, and lets others see your builds, both through the web UI and the API.',
            }),
          ),
          set_github_status: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Report the status of every pushed commit to GitHub's status API. Updates reported per job.",
            }),
          ),
          setup_workflows: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enabling allows you to conditionally trigger configurations outside of the primary `.circleci` parent directory.',
            }),
          ),
          write_settings_requires_admin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether updating these settings requires a user to be an organization administrator. When disabled, updating settings can be done by any member.',
            }),
          ),
          pr_only_branch_overrides: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'This field is used in conjunction with the `build_prs_only`, it allows you to specify a list of branches that will always triger a build. The value passed will overwrite the existing value.',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'autocancel_builds',
              'build_fork_prs',
              'build_prs_only',
              'disable_ssh',
              'forks_receive_secret_env_vars',
              'oss',
              'set_github_status',
              'setup_workflows',
              'write_settings_requires_admin',
              'pr_only_branch_overrides',
            ].includes(key),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['advanced'].includes(key))),
  )
  .annotate({ identifier: 'project_settings' })

export type ProjectSettings = Schema.Schema.Type<typeof ProjectSettingsSchema>

export const RestrictionCreatedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'UUID of the project restriction',
      }),
    ),
    project_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          'Deprecated - For "project" restrictions read the project ID from\n"restriction_value" instead.\n\nUUID of the project used in a project restriction.\n',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Contains a human-readable reference for the restriction. For\n"project" restrictions this is the name of the project.\n\nMay be null.\n',
      }),
    ),
    restriction_type: Schema.optionalKey(
      Schema.Literals(['project', 'expression', 'group']).annotate({
        description: 'Type of the restriction',
      }),
    ),
    restriction_value: Schema.optionalKey(
      Schema.String.annotate({ description: 'Value used to evaluate the restriction' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'project_id', 'name', 'restriction_type', 'restriction_value'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'restriction_created' })

export type RestrictionCreated = Schema.Schema.Type<typeof RestrictionCreatedSchema>

export const RestrictionDeletedSchema = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.optionalKey(Schema.String.annotate({ description: 'Response message' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))))
  .annotate({ identifier: 'restriction_deleted' })

export type RestrictionDeleted = Schema.Schema.Type<typeof RestrictionDeletedSchema>

export const UsageExportJobSchema = Schema.StructWithRest(
  Schema.Struct({
    usage_export_job_id: Schema.String.check(Schema.isUUID()),
    state: Schema.Literals(['created', 'processing', 'failed', 'completed']),
    start: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    download_urls: Schema.Array(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ).annotate({
      description:
        'A list of pre signed urls that the client can use to download the results of a Usage Export.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['usage_export_job_id', 'state', 'start', 'end', 'download_urls'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'usage_export_job' })

export type UsageExportJob = Schema.Schema.Type<typeof UsageExportJobSchema>

export const GetUsageExportJobStatusSchema = Schema.StructWithRest(
  Schema.Struct({
    usage_export_job_id: Schema.String.check(Schema.isUUID()),
    state: Schema.Literals(['created', 'processing', 'failed', 'completed']),
    download_urls: Schema.Array(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ).annotate({
      description:
        'A list of pre signed urls that the client can use to download the results of a Usage Export.',
    }),
    error_reason: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['usage_export_job_id', 'state', 'download_urls', 'error_reason'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'get_usage_export_job_status' })

export type GetUsageExportJobStatus = Schema.Schema.Type<typeof GetUsageExportJobStatusSchema>

export const TriggerPipelineRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    definition_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          'The unique id for the pipeline definition. This can be found in the page Project Settings > Pipelines.',
        jsonSchemaExamples: ['2338d0ae-5541-4bbf-88a2-55e9f7281f80'],
      }),
    ),
    config: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          branch: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The branch that should be used to fetch the config file.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
              jsonSchemaExamples: ['main'],
            }),
          ),
          tag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The tag that should be used to fetch the config file.\nThe commit that this tag points to is used for the pipeline.\nNote that branch and tag are mutually exclusive.\n',
              jsonSchemaExamples: ['v2'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['branch', 'tag'].includes(key)),
          ),
        )
        .annotate({ jsonSchemaExamples: [{ branch: 'main' }] }),
    ),
    checkout: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          branch: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The branch that should be used to check out code on a checkout step.\nNote that branch and tag are mutually exclusive.\nTo trigger a pipeline for a PR by number use pull/<number>/head for the PR ref or pull/<number>/merge for the merge ref (GitHub only)\n',
              jsonSchemaExamples: ['main'],
            }),
          ),
          tag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The tag that should be used to check out code on a checkout step.\nThe commit that this tag points to is used for the pipeline. Note that branch and tag are mutually exclusive.\n',
              jsonSchemaExamples: ['v2'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['branch', 'tag'].includes(key)),
          ),
        )
        .annotate({ jsonSchemaExamples: [{ tag: 'v2' }] }),
    ),
    parameters: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'An object containing pipeline parameters and their values.\nPipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.\n',
        jsonSchemaExamples: [
          { example_param: 'my value', example_param2: true, example_param3: 3 },
        ],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['definition_id', 'config', 'checkout', 'parameters'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'triggerPipelineRequest' })

export type TriggerPipelineRequest = Schema.Schema.Type<typeof TriggerPipelineRequestSchema>

export const PipelineNotTriggeredResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A message indicating the reason why a pipeline was not triggered',
        jsonSchemaExamples: ['Ignoring pipeline due to CI skip in the commit'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))))
  .annotate({ identifier: 'pipelineNotTriggeredResponse' })

export type PipelineNotTriggeredResponse = Schema.Schema.Type<
  typeof PipelineNotTriggeredResponseSchema
>

export const PipelineTriggeredResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    state: Schema.optionalKey(
      Schema.Literals(['created', 'errored', 'setup-pending', 'setup', 'pending']),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    number: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [25] }),
    ),
    id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['state', 'created_at', 'number', 'id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'pipelineTriggeredResponse' })

export type PipelineTriggeredResponse = Schema.Schema.Type<typeof PipelineTriggeredResponseSchema>

export const PipelineDefinitionRepoSchema = Schema.StructWithRest(
  Schema.Struct({
    full_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The fully-qualified name of the repository.',
        jsonSchemaExamples: ['some-org/some-repo-name'],
      }),
    ),
    external_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'External identifier for the repository, as defined by the respective version control provider.',
        jsonSchemaExamples: ['some-repo-id'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['full_name', 'external_id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'pipelineDefinitionRepo' })

export type PipelineDefinitionRepo = Schema.Schema.Type<typeof PipelineDefinitionRepoSchema>

export const PipelineDefinitionSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'The unique ID of the pipeline definition.',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the pipeline definition.',
        jsonSchemaExamples: ['some pipeline'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the pipeline definition.',
        jsonSchemaExamples: ['some pipeline description'],
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date and time the pipeline definition was created.' }),
    ),
    config_source: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          provider: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The integration provider for this resource.',
              jsonSchemaExamples: ['github_app'],
            }),
          ),
          repo: Schema.optionalKey(PipelineDefinitionRepoSchema),
          file_path: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Path to CircleCI config YAML file to use for this pipeline definition.',
              jsonSchemaExamples: ['.circleci/some-pipeline.yml'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['provider', 'repo', 'file_path'].includes(key)),
          ),
        )
        .annotate({
          description:
            'The resource that stores the CircleCI config YAML used for this pipeline definition.',
        }),
    ),
    checkout_source: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          provider: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The integration provider for this resource.',
              jsonSchemaExamples: ['github_app'],
            }),
          ),
          repo: Schema.optionalKey(PipelineDefinitionRepoSchema),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['provider', 'repo'].includes(key)),
          ),
        )
        .annotate({ description: 'The resource to be used when running the `checkout` command.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'description', 'created_at', 'config_source', 'checkout_source'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'pipelineDefinition' })

export type PipelineDefinition = Schema.Schema.Type<typeof PipelineDefinitionSchema>

export const PipelineDefinitionListSchema = Schema.StructWithRest(
  Schema.Struct({ items: Schema.optionalKey(Schema.Array(PipelineDefinitionSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['items'].includes(key))))
  .annotate({ identifier: 'pipelineDefinitionList' })

export type PipelineDefinitionList = Schema.Schema.Type<typeof PipelineDefinitionListSchema>

export const CreatePipelineDefinitionRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'The name of the pipeline definition.',
      jsonSchemaExamples: ['Some pipeline name'],
    }),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the pipeline definition.',
        jsonSchemaExamples: ['Some pipeline description'],
      }),
    ),
    config_source: Schema.Union([
      Schema.StructWithRest(
        Schema.Struct({
          provider: Schema.Literals(['github_app', 'github_server']).annotate({
            description:
              'The integration provider for this resource. Supported external providers are `github_app` and `github_server`.',
            jsonSchemaExamples: ['github_app'],
          }),
          repo: Schema.StructWithRest(
            Schema.Struct({
              external_id: Schema.String.annotate({
                description:
                  'External identifier for the repository, as defined by the respective version control provider.',
                jsonSchemaExamples: ['some-repo-id'],
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['external_id'].includes(key)),
            ),
          ),
          file_path: Schema.String.annotate({
            description: 'Path to CircleCI config YAML file to use for this pipeline definition.',
            jsonSchemaExamples: ['.circleci/some-pipeline.yml'],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['provider', 'repo', 'file_path'].includes(key)),
          ),
        )
        .annotate({ description: 'Config source for external providers (repo required)' }),
      Schema.StructWithRest(
        Schema.Struct({
          provider: Schema.Literal('circleci').annotate({
            description: 'The integration provider for this resource.',
          }),
          file_path: Schema.String.annotate({
            description: 'Path to CircleCI config YAML file to use for this pipeline definition.',
            jsonSchemaExamples: ['.circleci/some-pipeline.yml'],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['provider', 'file_path'].includes(key)),
          ),
        )
        .annotate({ description: 'Config source for CircleCI provider (no repo required)' }),
    ]),
    checkout_source: Schema.StructWithRest(
      Schema.Struct({
        provider: Schema.Literals(['github_app', 'github_server']).annotate({
          description:
            'The integration provider for this resource. Supported values are `github_app` and `github_server`.',
          jsonSchemaExamples: ['github_app'],
        }),
        repo: Schema.StructWithRest(
          Schema.Struct({
            external_id: Schema.String.annotate({
              description:
                'External identifier for the repository, as defined by the respective version control provider.',
              jsonSchemaExamples: ['some-repo-id'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['external_id'].includes(key)),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['provider', 'repo'].includes(key)),
        ),
      )
      .annotate({ description: 'The resource to be used when running the `checkout` command.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'description', 'config_source', 'checkout_source'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'createPipelineDefinitionRequest' })

export type CreatePipelineDefinitionRequest = Schema.Schema.Type<
  typeof CreatePipelineDefinitionRequestSchema
>

export const UpdatePipelineDefinitionRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the pipeline definition.',
        jsonSchemaExamples: ['Some pipeline name'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the pipeline definition.',
        jsonSchemaExamples: ['Some pipeline description'],
      }),
    ),
    config_source: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          file_path: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Path to CircleCI config YAML file to use for this pipeline definition.',
              jsonSchemaExamples: ['.circleci/some-pipeline.yml'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['file_path'].includes(key)),
          ),
        )
        .annotate({
          description:
            'The resource that stores the CircleCI config YAML used for this pipeline definition.',
        }),
    ),
    checkout_source: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          provider: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The integration provider for this resource. Supported values include `github_app` and `github_server`.',
              jsonSchemaExamples: ['github_app'],
            }),
          ),
          repo: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                external_id: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'External identifier for the repository, as defined by the respective version control provider.',
                    jsonSchemaExamples: ['some-repo-id'],
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['external_id'].includes(key)),
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['provider', 'repo'].includes(key)),
          ),
        )
        .annotate({ description: 'The resource to be used when running the `checkout` command.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'description', 'config_source', 'checkout_source'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'updatePipelineDefinitionRequest' })

export type UpdatePipelineDefinitionRequest = Schema.Schema.Type<
  typeof UpdatePipelineDefinitionRequestSchema
>

export const PipelineDefinitionDeletedSchema = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.optionalKey(Schema.String.annotate({ description: 'Response message' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))))
  .annotate({ identifier: 'pipelineDefinitionDeleted' })

export type PipelineDefinitionDeleted = Schema.Schema.Type<typeof PipelineDefinitionDeletedSchema>

export const TriggerEventPresetSchema = Schema.Literals([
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
  .annotate({
    description:
      'The name of the event preset to use when filtering events for this trigger.\n\nWhen `event_source.provider` is `github_app` or `github_server`, all preset values are supported.\n\nWhen `event_source.provider` is `github_oauth`, this field is **required** and only the following values are accepted: `all-pushes`, `only-build-prs`.\n\nNot applicable when `event_source.provider` is `webhook` or `schedule`.',
    jsonSchemaExamples: ['all-pushes'],
  })
  .annotate({ identifier: 'trigger_event_preset' })

export type TriggerEventPreset = Schema.Schema.Type<typeof TriggerEventPresetSchema>

export const TriggerSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'The unique ID of the trigger.',
      }),
    ),
    event_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the event that will trigger the pipeline.',
        jsonSchemaExamples: ['some event name'],
      }),
    ),
    event_source: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          provider: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The integration provider for this resource. One of `github_app`, `github_server`, `github_oauth`, `webhook`, or `schedule`.',
              jsonSchemaExamples: ['github_app'],
            }),
          ),
          repo: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                full_name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The fully-qualified name of the repository.',
                    jsonSchemaExamples: ['some-org/some-repo-name'],
                  }),
                ),
                external_id: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'External identifier for the repository, as defined by the respective version control provider.',
                    jsonSchemaExamples: ['some-repo-id'],
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['full_name', 'external_id'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Information pertaining to the repository used as a source of events for this trigger, if applicable.',
              }),
          ),
          webhook: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The URL to use when triggering this webhook.',
                    jsonSchemaExamples: [
                      'https://some-webhook.invalid/some-endpoint?secret=some-secret',
                    ],
                  }),
                ),
                sender: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The name of the webhook sender.',
                    jsonSchemaExamples: ['datadog'],
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['url', 'sender'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Information pertaining to the custom webhook used as a source of events for this trigger, if applicable.',
              }),
          ),
          schedule: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                cron_expression: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The cron expression defining when this trigger fires.',
                    jsonSchemaExamples: ['*/5 * * * *'],
                  }),
                ),
                attribution_actor: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.check(Schema.isUUID()).annotate({
                          description:
                            'The unique ID of the user that pipeline runs are attributed to.',
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  )
                    .check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['id'].includes(key)),
                      ),
                    )
                    .annotate({
                      description:
                        'The actor that pipeline runs from this trigger are attributed to. On creation, callers supply `current` or `system` as a string; the response returns the resolved actor as an object containing their user ID.',
                    }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['cron_expression', 'attribution_actor'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Information pertaining to the schedule used as a source of events for this trigger, if applicable.',
              }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['provider', 'repo', 'webhook', 'schedule'].includes(key),
            ),
          ),
        )
        .annotate({
          description:
            'The source of events to use for this trigger. Will contain either a `repo`, `webhook`, or `schedule` object depending on the `provider`. (The `github_app`, `github_server`, and `github_oauth` providers imply a `repo`, `webhook` implies a `webhook`, and `schedule` implies a `schedule`.)',
        }),
    ),
    event_preset: Schema.optionalKey(TriggerEventPresetSchema),
    checkout_ref: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The ref to use when checking out code for pipeline runs created from this trigger. If empty, the ref provided in the trigger event is used.',
        jsonSchemaExamples: ['some-checkout-ref'],
      }),
    ),
    config_ref: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The ref to use when fetching config for pipeline runs created from this trigger. If empty, the ref provided in the trigger event is used.',
        jsonSchemaExamples: ['some-config-ref'],
      }),
    ),
    disabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the trigger is disabled. Not supported for triggers where `event_source.provider` is `github_oauth`.',
        jsonSchemaExamples: [false],
      }),
    ),
    parameters: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'Pipeline parameters passed when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
        jsonSchemaExamples: [{ deploy_env: 'staging' }],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'event_name',
          'event_source',
          'event_preset',
          'checkout_ref',
          'config_ref',
          'disabled',
          'parameters',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'trigger' })

export type Trigger = Schema.Schema.Type<typeof TriggerSchema>

export const TriggerListSchema = Schema.StructWithRest(
  Schema.Struct({ items: Schema.optionalKey(Schema.Array(TriggerSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['items'].includes(key))))
  .annotate({ identifier: 'triggerList' })

export type TriggerList = Schema.Schema.Type<typeof TriggerListSchema>

export const CreateTriggerRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    event_source: Schema.StructWithRest(
      Schema.Struct({
        provider: Schema.String.annotate({
          description:
            'The integration provider for this resource. Currently `github_app`, `github_server`, `github_oauth`, `webhook`, and `schedule` are the only supported values.',
          jsonSchemaExamples: ['github_app'],
        }),
        repo: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              external_id: Schema.String.annotate({
                description:
                  'External identifier for the repository, as defined by the respective version control provider.',
                jsonSchemaExamples: ['some-repo-id'],
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['external_id'].includes(key)),
              ),
            )
            .annotate({
              description:
                'Information pertaining to the repository used as a source of events for this trigger, if applicable.',
            }),
        ),
        webhook: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              sender: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The sender of the webhook.',
                  jsonSchemaExamples: ['some-webhook-sender'],
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['sender'].includes(key)),
              ),
            )
            .annotate({
              description:
                'Information pertaining to the custom webhook being used as a source of events for this trigger, if applicable.',
            }),
        ),
        schedule: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              cron_expression: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
                  jsonSchemaExamples: ['*/5 * * * *'],
                }),
              ),
              attribution_actor: Schema.optionalKey(
                Schema.Literals(['current', 'system']).annotate({
                  description:
                    'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who created the trigger, or `system` to attribute runs to the CircleCI system actor.',
                  jsonSchemaExamples: ['current'],
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['cron_expression', 'attribution_actor'].includes(key),
                ),
              ),
            )
            .annotate({
              description:
                'Schedule configuration for this trigger. Only applicable when `provider` is `schedule`.',
            }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['provider', 'repo', 'webhook', 'schedule'].includes(key),
          ),
        ),
      )
      .annotate({
        description:
          'The source of events to use for this trigger. The `repo` object must be specified when `provider` is `github_app`, `github_server`, or `github_oauth`, the `webhook` object may only be specified when `provider` is `webhook`, and the `schedule` object must be specified when `provider` is `schedule`.',
      }),
    event_preset: Schema.optionalKey(
      TriggerEventPresetSchema.annotate({
        description:
          'The event preset to use for this trigger.\n\n- **`github_app` / `github_server`**: Optional. All preset values are supported.\n- **`github_oauth`**: **Required.** Only `all-pushes` and `only-build-prs` are accepted.\n- **`webhook` / `schedule`**: Not applicable. Must be omitted.',
      }),
    ),
    checkout_ref: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The ref to use when checking out code for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the checkout source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
        jsonSchemaExamples: ['some-checkout-ref'],
      }),
    ),
    config_ref: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The ref to use when fetching config for pipeline runs created from this trigger. Always required when `event_source.provider` is `webhook` or `schedule`. When `event_source.provider` is `github_app` or `github_server`, only expected if the event source repository (identified by `event_source.repo.external_id`) is different to the config source repository of the associated Pipeline Definition. Otherwise, must be omitted.',
        jsonSchemaExamples: ['some-config-ref'],
      }),
    ),
    event_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
        jsonSchemaExamples: ['some-event-name'],
      }),
    ),
    disabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the trigger should be disabled upon creation. Not supported for triggers where `event_source.provider` is `github_oauth`.',
        jsonSchemaExamples: [false],
      }),
    ),
    parameters: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
        jsonSchemaExamples: [{ deploy_env: 'staging' }],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'event_source',
          'event_preset',
          'checkout_ref',
          'config_ref',
          'event_name',
          'disabled',
          'parameters',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'createTriggerRequest' })

export type CreateTriggerRequest = Schema.Schema.Type<typeof CreateTriggerRequestSchema>

export const UpdateTriggerRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    event_preset: Schema.optionalKey(TriggerEventPresetSchema),
    checkout_ref: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The ref to use when checking out code for pipeline runs created from this trigger.',
        jsonSchemaExamples: ['some-checkout-ref'],
      }),
    ),
    config_ref: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The ref to use when fetching config for pipeline runs created from this trigger.',
        jsonSchemaExamples: ['some-config-ref'],
      }),
    ),
    event_name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the triggering event. Required when `provider` is `webhook` or `schedule`. Should not be set for other providers.',
        jsonSchemaExamples: ['some event name'],
      }),
    ),
    disabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'A flag indicating whether the trigger is disabled or not. Not supported for triggers where `event_source.provider` is `github_oauth`.',
        jsonSchemaExamples: [false],
      }),
    ),
    event_source: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          webhook: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                sender: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The sender of the webhook. This can only be set for triggers where `provider` is `webhook`.',
                    jsonSchemaExamples: ['some sender'],
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['sender'].includes(key)),
              ),
            ),
          ),
          schedule: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                cron_expression: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'A cron expression defining when the trigger fires (e.g. `*/5 * * * *` for every 5 minutes).',
                    jsonSchemaExamples: ['*/5 * * * *'],
                  }),
                ),
                attribution_actor: Schema.optionalKey(
                  Schema.Literals(['current', 'system']).annotate({
                    description:
                      'The actor to attribute pipeline runs to. Use `current` to attribute runs to the user who sends this update request, or `system` to attribute runs to the CircleCI system actor.',
                    jsonSchemaExamples: ['current'],
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['cron_expression', 'attribution_actor'].includes(key),
                  ),
                ),
              )
              .annotate({
                description:
                  'Schedule configuration to update for this trigger. Only applicable when `provider` is `schedule`.',
              }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['webhook', 'schedule'].includes(key)),
        ),
      ),
    ),
    parameters: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'Pipeline parameters to pass when running pipelines from this trigger. Currently only supported for triggers where `event_source.provider` is `schedule`.',
        jsonSchemaExamples: [{ deploy_env: 'staging' }],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'event_preset',
          'checkout_ref',
          'config_ref',
          'event_name',
          'disabled',
          'event_source',
          'parameters',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'updateTriggerRequest' })

export type UpdateTriggerRequest = Schema.Schema.Type<typeof UpdateTriggerRequestSchema>

export const TriggerDeletedSchema = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.optionalKey(Schema.String.annotate({ description: 'Response message' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))))
  .annotate({ identifier: 'triggerDeleted' })

export type TriggerDeleted = Schema.Schema.Type<typeof TriggerDeletedSchema>

export const RollbackProjectRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    component_name: Schema.String.annotate({
      description: 'The component name',
      jsonSchemaExamples: ['frontend'],
    }),
    current_version: Schema.String.annotate({
      description: 'The current version',
      jsonSchemaExamples: ['1.0.0'],
    }),
    environment_name: Schema.String.annotate({
      description: 'The environment name',
      jsonSchemaExamples: ['production'],
    }),
    namespace: Schema.optionalKey(
      Schema.String.annotate({ description: 'The namespace', jsonSchemaExamples: ['default'] }),
    ),
    parameters: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Unknown).annotate({
        description: 'The extra parameters for the rollback pipeline',
        jsonSchemaExamples: [{ param1: 'value1', param2: 'value2' }],
      }),
    ),
    reason: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The reason for the rollback',
        jsonSchemaExamples: ['The component is down'],
      }),
    ),
    target_version: Schema.String.annotate({
      description: 'The target version',
      jsonSchemaExamples: ['1.0.1'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'component_name',
          'current_version',
          'environment_name',
          'namespace',
          'parameters',
          'reason',
          'target_version',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'rollbackProjectRequest' })

export type RollbackProjectRequest = Schema.Schema.Type<typeof RollbackProjectRequestSchema>

export const RollbackProjectResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description:
          'The ID of the rollback pipeline or the command created to handle the rollback',
        jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    ),
    rollback_type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The type of the rollback',
        jsonSchemaExamples: ['PIPELINE'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'rollback_type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'rollbackProjectResponse' })

export type RollbackProjectResponse = Schema.Schema.Type<typeof RollbackProjectResponseSchema>

export const LabelSchema = Schema.StructWithRest(
  Schema.Struct({
    key: Schema.optionalKey(
      Schema.String.annotate({ description: 'The key of the label', jsonSchemaExamples: ['env'] }),
    ),
    value: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The value of the label',
        jsonSchemaExamples: ['prod'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['key', 'value'].includes(key))),
  )
  .annotate({ identifier: 'label' })

export type Label = Schema.Schema.Type<typeof LabelSchema>

export const ComponentSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'The component ID',
        jsonSchemaExamples: ['123e4127-e89b-12d3-a456-426123417400'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The component name',
        jsonSchemaExamples: ['service-a'],
      }),
    ),
    project_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'The project ID of the component',
        jsonSchemaExamples: ['123e4127-e89b-12d3-a456-426123417400'],
      }),
    ),
    labels: Schema.optionalKey(
      Schema.Array(LabelSchema).annotate({
        description: 'The labels associated with the component',
      }),
    ),
    release_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of releases for this component',
        jsonSchemaExamples: [1],
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The time when the component was created' }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The time when the component was updated' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'project_id',
          'labels',
          'release_count',
          'created_at',
          'updated_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'component' })

export type Component = Schema.Schema.Type<typeof ComponentSchema>

export const PaginatedComponentListSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.Array(ComponentSchema)),
    next_page_token: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The pagination token to use when fetching the next page in this result set.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'next_page_token'].includes(key)),
    ),
  )
  .annotate({ identifier: 'paginatedComponentList' })

export type PaginatedComponentList = Schema.Schema.Type<typeof PaginatedComponentListSchema>

export const VersionSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version name', jsonSchemaExamples: ['1.0.0'] }),
    ),
    environment_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'The ID of the environment in which the version has been deployed',
        jsonSchemaExamples: ['123e4127-e89b-12d3-a456-426123417400'],
      }),
    ),
    namespace: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The namespace in which the version was deployed',
        jsonSchemaExamples: ['default'],
      }),
    ),
    is_live: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the version is live or not',
        jsonSchemaExamples: [true],
      }),
    ),
    pipeline_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'The ID of the pipeline that deployed the version',
        jsonSchemaExamples: ['cc54a110-d03f-4916-96fc-ff36a1221ed7'],
      }),
    ),
    workflow_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'The ID of the CircleCI workflow that deployed the version',
        jsonSchemaExamples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
      }),
    ),
    job_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'The ID of the CircleCI job that deployed the version',
        jsonSchemaExamples: ['f7e18b53-db27-4706-ad77-b16dc1e6fc53'],
      }),
    ),
    job_number: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The number of the CircleCI job that deployed the version',
        jsonSchemaExamples: [123],
      }),
    ),
    last_deployed_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The time at which the version was last deployed' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'environment_id',
          'namespace',
          'is_live',
          'pipeline_id',
          'workflow_id',
          'job_id',
          'job_number',
          'last_deployed_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'version' })

export type Version = Schema.Schema.Type<typeof VersionSchema>

export const PaginatedComponentVersionListSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.Array(VersionSchema)),
    next_page_token: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The pagination token to use when fetching the next page in this result set.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'next_page_token'].includes(key)),
    ),
  )
  .annotate({ identifier: 'paginatedComponentVersionList' })

export type PaginatedComponentVersionList = Schema.Schema.Type<
  typeof PaginatedComponentVersionListSchema
>

export const EnvironmentSchema = Schema.StructWithRest(
  Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The time when the environment was created' }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Short description given to the environment',
        jsonSchemaExamples: ['some description'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'The environment ID',
        jsonSchemaExamples: ['123e4127-e89b-12d3-a456-426123417400'],
      }),
    ),
    labels: Schema.optionalKey(
      Schema.Array(LabelSchema).annotate({
        description: 'The labels associated to the environment',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The environment name',
        jsonSchemaExamples: ['prod-app'],
      }),
    ),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The time when the environment was updated' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['created_at', 'description', 'id', 'labels', 'name', 'updated_at'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'environment' })

export type Environment = Schema.Schema.Type<typeof EnvironmentSchema>

export const PaginatedEnvironmentListSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.Array(EnvironmentSchema)),
    next_page_token: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The pagination token to use when fetching the next page in this result set.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'next_page_token'].includes(key)),
    ),
  )
  .annotate({ identifier: 'paginatedEnvironmentList' })

export type PaginatedEnvironmentList = Schema.Schema.Type<typeof PaginatedEnvironmentListSchema>

export const ExporterSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'The exporter ID.',
        jsonSchemaExamples: ['123e4127-e89b-12d3-a456-426123417400'],
      }),
    ),
    org_id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'The organization ID that owns this exporter.',
        jsonSchemaExamples: ['b9291e0d-a11e-41fb-8517-c545388b5953'],
      }),
    ),
    endpoint: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The OTLP endpoint to send spans to.',
        jsonSchemaExamples: ['otel.example.com:4317'],
      }),
    ),
    protocol: Schema.optionalKey(
      Schema.Literals(['grpc', 'http']).annotate({
        description: 'The OTLP transport to use when exporting data.',
        jsonSchemaExamples: ['grpc'],
      }),
    ),
    insecure: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether to use an insecure connection to the endpoint.',
        jsonSchemaExamples: [false],
      }),
    ),
    headers: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description:
          'Additional headers to include in export requests. Header values are encrypted at rest and will appear redacted as "xxxx" in responses.',
      }),
    ),
    issues: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'A list of validation issues detected with this exporter configuration, such as an endpoint that no longer resolves. Only present when issues are detected.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'org_id', 'endpoint', 'protocol', 'insecure', 'headers', 'issues'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'exporter' })

export type Exporter = Schema.Schema.Type<typeof ExporterSchema>

export const ExporterListSchema = Schema.Array(ExporterSchema).annotate({
  identifier: 'exporterList',
})

export type ExporterList = Schema.Schema.Type<typeof ExporterListSchema>

export const CreateExporterRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    org_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The organization ID to create the exporter for.',
      jsonSchemaExamples: ['b9291e0d-a11e-41fb-8517-c545388b5953'],
    }),
    endpoint: Schema.String.annotate({
      description:
        "The OTLP endpoint to send spans to. Don't include https:// or grpc://. Just the hostname and port are required.",
      jsonSchemaExamples: ['otel.example.com:4317'],
    }),
    protocol: Schema.Literals(['grpc', 'http']).annotate({
      description: 'The OTLP transport to use when exporting data.',
      jsonSchemaExamples: ['grpc'],
    }),
    insecure: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether to use an insecure connection to the endpoint.',
        jsonSchemaExamples: [false],
      }),
    ),
    headers: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Additional headers to include in export requests.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['org_id', 'endpoint', 'protocol', 'insecure', 'headers'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'createExporterRequest' })

export type CreateExporterRequest = Schema.Schema.Type<typeof CreateExporterRequestSchema>

export const WebhookScopeSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'ID of the scope being used (at the moment, only project ID is supported).',
      jsonSchemaExamples: ['39723015-b399-4601-9ff6-bd1bfbed8fa8'],
    }),
    type: Schema.String.annotate({
      description: 'Type of the scope being used.',
      jsonSchemaExamples: ['project'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'type'].includes(key))),
  )
  .annotate({ description: 'The scope in which the relevant events that will trigger webhooks.' })
  .annotate({ identifier: 'webhookScope' })

export type WebhookScope = Schema.Schema.Type<typeof WebhookScopeSchema>

export const WebhookSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The unique ID of the webhook.',
      jsonSchemaExamples: ['8d75ff3a-2b45-4d6e-9f1b-3c1e6f2a7b90'],
    }),
    name: Schema.String.annotate({
      description: 'Name of the webhook.',
      jsonSchemaExamples: ['my-webhook'],
    }),
    url: Schema.String.annotate({
      description:
        'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
      jsonSchemaExamples: ['https://example.com/hooks/circleci'],
    }),
    verify_tls: Schema.Boolean.annotate({
      description: 'Whether to enforce TLS certificate verification when delivering the webhook.',
      jsonSchemaExamples: [true],
    }),
    signing_secret: Schema.String.annotate({
      description:
        'Masked value of the secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
      jsonSchemaExamples: ['********'],
    }),
    events: Schema.Array(Schema.Literals(['workflow-completed', 'job-completed']))
      .check(Schema.isUnique())
      .annotate({
        description: 'Events that will trigger the webhook.',
        jsonSchemaExamples: [['workflow-completed', 'job-completed']],
      }),
    scope: WebhookScopeSchema,
    is_enabled: Schema.Boolean.annotate({
      description: 'Whether the webhook is enabled.',
      jsonSchemaExamples: [true],
    }),
    auto_disabled_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        "The date and time CircleCI automatically disabled the webhook, or null if it has not. It can't be set through the API.",
    }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the webhook was created.' }),
    updated_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the webhook was last updated.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'url',
          'verify_tls',
          'signing_secret',
          'events',
          'scope',
          'is_enabled',
          'auto_disabled_at',
          'created_at',
          'updated_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'webhook' })

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const WebhookListSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.Array(WebhookSchema),
    next_page_token: Schema.NullOr(Schema.String).annotate({
      description:
        'A token to pass as a `page-token` query parameter to return the next page of results.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'next_page_token'].includes(key)),
    ),
  )
  .annotate({ identifier: 'webhookList' })

export type WebhookList = Schema.Schema.Type<typeof WebhookListSchema>

export const CreateWebhookScopeSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'ID of the scope being used (at the moment, only project ID is supported).',
      jsonSchemaExamples: ['39723015-b399-4601-9ff6-bd1bfbed8fa8'],
    }),
    type: Schema.Literal('project').annotate({
      description: 'Type of the scope being used.',
      jsonSchemaExamples: ['project'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'type'].includes(key))),
  )
  .annotate({ description: 'The scope in which the relevant events that will trigger webhooks.' })
  .annotate({ identifier: 'createWebhookScope' })

export type CreateWebhookScope = Schema.Schema.Type<typeof CreateWebhookScopeSchema>

export const CreateWebhookRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'Name of the webhook.',
      jsonSchemaExamples: ['my-webhook'],
    }),
    events: Schema.Array(Schema.Literals(['workflow-completed', 'job-completed']))
      .check(Schema.isUnique())
      .annotate({
        description: 'Events that will trigger the webhook.',
        jsonSchemaExamples: [['workflow-completed', 'job-completed']],
      }),
    url: Schema.String.annotate({
      description:
        'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
      jsonSchemaExamples: ['https://example.com/hooks/circleci'],
    }),
    'verify-tls': Schema.Boolean.annotate({
      description: 'Whether to enforce TLS certificate verification when delivering the webhook.',
      jsonSchemaExamples: [true],
    }),
    'signing-secret': Schema.String.annotate({
      description:
        'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
      jsonSchemaExamples: ['super-secret-value'],
    }),
    'is-enabled': Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the webhook is enabled. Defaults to true.',
        jsonSchemaExamples: [true],
      }),
    ),
    scope: CreateWebhookScopeSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'events', 'url', 'verify-tls', 'signing-secret', 'is-enabled', 'scope'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ description: 'The parameters for a create webhook request.' })
  .annotate({ identifier: 'createWebhookRequest' })

export type CreateWebhookRequest = Schema.Schema.Type<typeof CreateWebhookRequestSchema>

export const UpdateWebhookRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of the webhook.',
        jsonSchemaExamples: ['my-webhook'],
      }),
    ),
    events: Schema.optionalKey(
      Schema.Array(Schema.Literals(['workflow-completed', 'job-completed']))
        .check(Schema.isUnique())
        .annotate({
          description: 'Events that will trigger the webhook.',
          jsonSchemaExamples: [['workflow-completed', 'job-completed']],
        }),
    ),
    url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
        jsonSchemaExamples: ['https://example.com/hooks/circleci'],
      }),
    ),
    'signing-secret': Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
        jsonSchemaExamples: ['super-secret-value'],
      }),
    ),
    'verify-tls': Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether to enforce TLS certificate verification when delivering the webhook.',
        jsonSchemaExamples: [true],
      }),
    ),
    'is-enabled': Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the webhook is enabled. Omit it to keep the current value.',
        jsonSchemaExamples: [false],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'events', 'url', 'signing-secret', 'verify-tls', 'is-enabled'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The parameters for an update webhook request.' })
  .annotate({ identifier: 'updateWebhookRequest' })

export type UpdateWebhookRequest = Schema.Schema.Type<typeof UpdateWebhookRequestSchema>

export const WebhookDeletedSchema = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Response message.',
        jsonSchemaExamples: ['Webhook deleted.'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))))
  .annotate({ identifier: 'webhookDeleted' })

export type WebhookDeleted = Schema.Schema.Type<typeof WebhookDeletedSchema>

export const PipelineValuesSchema = Schema.Unknown.annotate({
  jsonSchemaExamples: [{ 'some.key': 'some-value', 'different.key': true, 'another.field': 1 }],
}).annotate({ identifier: 'pipelineValues' })

export type PipelineValues = Schema.Schema.Type<typeof PipelineValuesSchema>

export const WorkflowSchema = Schema.StructWithRest(
  Schema.Struct({
    pipeline_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the pipeline this workflow belongs to.',
      jsonSchemaExamples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
    }),
    canceled_by: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'The ID of the user who canceled the workflow.',
        jsonSchemaExamples: ['026a6d28-c22e-4aab-a8b4-bd7131a8ea35'],
      }),
    ),
    id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The unique ID of the workflow.',
      jsonSchemaExamples: ['497f6eca-6276-4993-bfeb-53cbbbba6f08'],
    }),
    auto_rerun_number: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Present if this workflow was auto-rerun from a previous workflow. The Nth auto-rerun workflow will have auto_rerun_number N.',
        jsonSchemaExamples: [1],
      }),
    ),
    name: Schema.String.annotate({
      description: 'The name of the workflow.',
      jsonSchemaExamples: ['build-and-test'],
    }),
    project_slug: Schema.String.annotate({
      description: 'The project-slug for the pipeline this workflow belongs to.',
      jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
    }),
    errored_by: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'The ID of the user associated with the error on the workflow.',
        jsonSchemaExamples: ['c6e40f70-a80a-4ccc-af88-8d985a7bc622'],
      }),
    ),
    tag: Schema.optionalKey(
      Schema.NullOr(Schema.Literal('setup')).annotate({
        description: 'Tag used for the workflow.',
        jsonSchemaExamples: ['setup'],
      }),
    ),
    status: Schema.Literals([
      'success',
      'canceled',
      'error',
      'failed',
      'failing',
      'not_run',
      'on_hold',
      'running',
      'unauthorized',
    ]).annotate({ description: 'The current status of the workflow.' }),
    started_by: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the user who started the workflow.',
      jsonSchemaExamples: ['03987f6a-4c27-4dc1-b6ab-c7e83bb3e713'],
    }),
    max_auto_reruns: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The maximum number of auto reruns specified for the workflow.',
        jsonSchemaExamples: [5],
      }),
    ),
    pipeline_number: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The number of the pipeline this workflow belongs to.',
        jsonSchemaExamples: [25],
      }),
    created_at: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the workflow was created.' }),
    stopped_at: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The date and time the workflow stopped.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'pipeline_id',
          'canceled_by',
          'id',
          'auto_rerun_number',
          'name',
          'project_slug',
          'errored_by',
          'tag',
          'status',
          'started_by',
          'max_auto_reruns',
          'pipeline_number',
          'created_at',
          'stopped_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'workflow' })

export type Workflow = Schema.Schema.Type<typeof WorkflowSchema>

export const GetJobResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(Schema.isUUID()),
    name: Schema.String,
    job_number: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'The number of the job.' }),
    ),
    type: Schema.optionalKey(Schema.String.annotate({ description: 'The type of the job.' })),
    status: Schema.String,
    project_id: Schema.String.check(Schema.isUUID()),
    pipeline_id: Schema.String.check(Schema.isUUID()),
    workflow_id: Schema.String.check(Schema.isUUID()),
    started_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    stopped_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'job_number',
          'type',
          'status',
          'project_id',
          'pipeline_id',
          'workflow_id',
          'started_at',
          'stopped_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'getJobResponse' })

export type GetJobResponse = Schema.Schema.Type<typeof GetJobResponseSchema>

export const ClaimsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OrgIDParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const ProjectIDParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const ContextParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const DecisionIDParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OwnerIDParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OwnerIdQueryParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const OwnerSlugQueryParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OwnerTypeQueryParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['account', 'organization'])),
)
export const PageTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ContextIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const EnvVarNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const RestrictionIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const JobIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const ProviderParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['github', 'gh', 'bitbucket', 'bb', 'circleci'])),
)
export const OrganizationParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ProjectParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const JobNumberParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ),
)
export const ProviderNoGitlabParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['github', 'gh', 'bitbucket', 'bb', 'circleci'])),
)
export const PipelineIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const ProjectIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PipelineDefinitionIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TriggerIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OrgIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PageParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const LimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const UserIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PaginationLimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const GroupIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const UsageExportJobIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const NamespaceParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const NameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OrbIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const VersionParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const NamespaceNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const NamespacePathParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const NamePathParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ScopeIdQueryParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const ScopeTypeQueryParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literal('project')),
)
export const IsEnabledQueryParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const WebhookIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const OrgIdQueryParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const OtelExporterIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const PageSizeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const EnvironmentIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const ProjectIdQueryParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const ComponentIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const EnvironmentIdQueryParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const WorkflowIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            error: Schema.String.annotate({
              jsonSchemaExamples: ['OwnerID: must be a valid UUID.'],
            }),
          }),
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
        Schema.toStandardSchemaV1(
          Schema.Struct({ error: Schema.String.annotate({ jsonSchemaExamples: ['Forbidden'] }) }),
        ),
      ),
    },
  },
}
export const InternalServerErrorResponse = {
  description: 'Something unexpected happened on the server.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            error: Schema.String.annotate({ jsonSchemaExamples: ['internal server error'] }),
          }),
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            error: Schema.String.annotate({ jsonSchemaExamples: ['unauthenticated'] }),
          }),
        ),
      ),
    },
  },
}
export const UnauthorizedResponse = {
  description: 'The request is unauthorized\n',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            error: Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
          }),
        ),
      ),
    },
  },
}
export const UnexpectedServerErrorResponse = {
  description: 'Something unexpected happened on the server.',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            error: Schema.String.annotate({ jsonSchemaExamples: ['unexpected server error'] }),
          }),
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
        Schema.toStandardSchemaV1(
          Schema.StructWithRest(Schema.Struct({ message: Schema.optionalKey(Schema.String) }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['message'].includes(key)),
            ),
          ),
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
        Schema.toStandardSchemaV1(
          Schema.StructWithRest(Schema.Struct({ message: Schema.optionalKey(Schema.String) }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['message'].includes(key)),
            ),
          ),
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
        Schema.toStandardSchemaV1(
          Schema.StructWithRest(
            Schema.Struct({
              message: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('Rate limit exceeded.')),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['message'].includes(key)),
            ),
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
        Schema.toStandardSchemaV1(
          Schema.StructWithRest(
            Schema.Struct({
              message: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('Internal server error.')),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['message'].includes(key)),
            ),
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
        Schema.toStandardSchemaV1(
          Schema.StructWithRest(
            Schema.Struct({
              message: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('context_id is invalid.')),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['message'].includes(key)),
            ),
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
        Schema.toStandardSchemaV1(
          Schema.StructWithRest(
            Schema.Struct({
              message: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('restriction_id is invalid.')),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['message'].includes(key)),
            ),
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
        Schema.toStandardSchemaV1(
          Schema.StructWithRest(
            Schema.Struct({
              message: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('Unexpected request body provided.')),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['message'].includes(key)),
            ),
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
        Schema.toStandardSchemaV1(
          Schema.StructWithRest(Schema.Struct({ message: Schema.optionalKey(Schema.String) }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['message'].includes(key)),
            ),
          ),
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
        Schema.toStandardSchemaV1(
          Schema.StructWithRest(
            Schema.Struct({
              message: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('Permission denied.')),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['message'].includes(key)),
            ),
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
        Schema.toStandardSchemaV1(
          Schema.StructWithRest(
            Schema.Struct({
              message: Schema.String.pipe(
                Schema.withDecodingDefault(
                  Effect.succeed(
                    'Create projects using the API is currently supported for classic Github OAuth and Bitbucket projects only.',
                  ),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['message'].includes(key)),
            ),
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
        Schema.toStandardSchemaV1(
          Schema.StructWithRest(
            Schema.Struct({
              message: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('Project not found.')),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['message'].includes(key)),
            ),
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
        Schema.toStandardSchemaV1(
          Schema.StructWithRest(Schema.Struct({ message: Schema.optionalKey(Schema.String) }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['message'].includes(key)),
            ),
          ),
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
        Schema.toStandardSchemaV1(
          Schema.StructWithRest(
            Schema.Struct({
              message: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('job_id is invalid.')),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['message'].includes(key)),
            ),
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
        Schema.toStandardSchemaV1(
          Schema.StructWithRest(
            Schema.Struct({
              message: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('orb_id is invalid.')),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['message'].includes(key)),
            ),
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
        Schema.toStandardSchemaV1(
          Schema.StructWithRest(
            Schema.Struct({
              message: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('Conflict creating entity.')),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['message'].includes(key)),
            ),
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
        Schema.toStandardSchemaV1(
          Schema.StructWithRest(
            Schema.Struct({
              message: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('Workflow ID provided is invalid.')),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['message'].includes(key)),
            ),
          ),
        ),
      ),
    },
  },
}
