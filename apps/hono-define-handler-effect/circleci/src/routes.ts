import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const JSONDurationSchema = Schema.String.check(
  Schema.isPattern(/^([0-9]+(ms|s|m|h|d|w)){1,7}$/),
)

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
})

export type ClaimResponse = Schema.Schema.Type<typeof ClaimResponseSchema>

export const PatchClaimsRequestSchema = Schema.Struct({
  audience: Schema.optionalKey(Schema.Array(Schema.String)),
  ttl: Schema.optionalKey(JSONDurationSchema),
})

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
})

export type BundleDiff = Schema.Schema.Type<typeof BundleDiffSchema>

export const BundlePayloadSchema = Schema.Struct({
  policies: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ description: 'policy content' })),
  ),
})

export type BundlePayload = Schema.Schema.Type<typeof BundlePayloadSchema>

export const ViolationSchema = Schema.Struct({ reason: Schema.String, rule: Schema.String })

export type Violation = Schema.Schema.Type<typeof ViolationSchema>

export const DecisionSchema = Schema.Struct({
  enabled_rules: Schema.optionalKey(Schema.Array(Schema.String)),
  hard_failures: Schema.optionalKey(Schema.Array(ViolationSchema)),
  reason: Schema.optionalKey(Schema.String),
  soft_failures: Schema.optionalKey(Schema.Array(ViolationSchema)),
  status: Schema.String,
})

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
})

export type DecisionLog = Schema.Schema.Type<typeof DecisionLogSchema>

export const DecisionSettingsSchema = Schema.Struct({ enabled: Schema.optionalKey(Schema.Boolean) })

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
})

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const PolicyBundleSchema = Schema.Record(Schema.String, Schema.Unknown)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'name', 'description'].includes(key)),
  ),
)

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const GroupsSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.optionalKey(Schema.Array(GroupSchema)),
    next_page_token: Schema.optionalKey(Schema.NullOr(Schema.String)),
    total_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'next_page_token', 'total_count'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'next_page_token'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['name', 'owner'].includes(key))),
)

export type ContextCreated = Schema.Schema.Type<typeof ContextCreatedSchema>

export const DeleteContextResponseSchema = Schema.StructWithRest(
  Schema.Struct({ message: Schema.String.annotate({ description: 'A human-readable message' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))))
  .annotate({ description: 'message response' })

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'name', 'created_at'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'next_page_token'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'next_page_token'].includes(key)),
  ),
)

export type EnvVarList = Schema.Schema.Type<typeof EnvVarListSchema>

export const DeleteEnvVarSchema = Schema.StructWithRest(
  Schema.Struct({ message: Schema.String.annotate({ description: 'A human-readable message' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))))
  .annotate({ description: 'message response' })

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
])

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
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['advanced'].includes(key))))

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'project_id', 'name', 'restriction_type', 'restriction_value'].includes(key),
    ),
  ),
)

export type RestrictionCreated = Schema.Schema.Type<typeof RestrictionCreatedSchema>

export const RestrictionDeletedSchema = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.optionalKey(Schema.String.annotate({ description: 'Response message' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))))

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['usage_export_job_id', 'state', 'start', 'end', 'download_urls'].includes(key),
    ),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['usage_export_job_id', 'state', 'download_urls', 'error_reason'].includes(key),
    ),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['definition_id', 'config', 'checkout', 'parameters'].includes(key),
    ),
  ),
)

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
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))))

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['state', 'created_at', 'number', 'id'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['full_name', 'external_id'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'name', 'description', 'created_at', 'config_source', 'checkout_source'].includes(key),
    ),
  ),
)

export type PipelineDefinition = Schema.Schema.Type<typeof PipelineDefinitionSchema>

export const PipelineDefinitionListSchema = Schema.StructWithRest(
  Schema.Struct({ items: Schema.optionalKey(Schema.Array(PipelineDefinitionSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['items'].includes(key))))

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['name', 'description', 'config_source', 'checkout_source'].includes(key),
    ),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['name', 'description', 'config_source', 'checkout_source'].includes(key),
    ),
  ),
)

export type UpdatePipelineDefinitionRequest = Schema.Schema.Type<
  typeof UpdatePipelineDefinitionRequestSchema
>

export const PipelineDefinitionDeletedSchema = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.optionalKey(Schema.String.annotate({ description: 'Response message' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))))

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
]).annotate({
  description:
    'The name of the event preset to use when filtering events for this trigger.\n\nWhen `event_source.provider` is `github_app` or `github_server`, all preset values are supported.\n\nWhen `event_source.provider` is `github_oauth`, this field is **required** and only the following values are accepted: `all-pushes`, `only-build-prs`.\n\nNot applicable when `event_source.provider` is `webhook` or `schedule`.',
  jsonSchemaExamples: ['all-pushes'],
})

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
).check(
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

export type Trigger = Schema.Schema.Type<typeof TriggerSchema>

export const TriggerListSchema = Schema.StructWithRest(
  Schema.Struct({ items: Schema.optionalKey(Schema.Array(TriggerSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['items'].includes(key))))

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
).check(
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
).check(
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

export type UpdateTriggerRequest = Schema.Schema.Type<typeof UpdateTriggerRequestSchema>

export const TriggerDeletedSchema = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.optionalKey(Schema.String.annotate({ description: 'Response message' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))))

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'rollback_type'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['key', 'value'].includes(key))),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'name', 'project_id', 'labels', 'release_count', 'created_at', 'updated_at'].includes(
        key,
      ),
    ),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'next_page_token'].includes(key)),
  ),
)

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'next_page_token'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['created_at', 'description', 'id', 'labels', 'name', 'updated_at'].includes(key),
    ),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'next_page_token'].includes(key)),
  ),
)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'org_id', 'endpoint', 'protocol', 'insecure', 'headers', 'issues'].includes(key),
    ),
  ),
)

export type Exporter = Schema.Schema.Type<typeof ExporterSchema>

export const ExporterListSchema = Schema.Array(ExporterSchema)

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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['org_id', 'endpoint', 'protocol', 'insecure', 'headers'].includes(key),
    ),
  ),
)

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
).check(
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
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'next_page_token'].includes(key)),
  ),
)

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
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))))

export type WebhookDeleted = Schema.Schema.Type<typeof WebhookDeletedSchema>

export const PipelineValuesSchema = Schema.Unknown.annotate({
  jsonSchemaExamples: [{ 'some.key': 'some-value', 'different.key': true, 'another.field': 1 }],
})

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
).check(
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
).check(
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

export type GetJobResponse = Schema.Schema.Type<typeof GetJobResponseSchema>

export const ClaimsParamsSchema = Schema.String
export const OrgIDParamsSchema = Schema.String.check(Schema.isUUID())
export const ProjectIDParamsSchema = Schema.String.check(Schema.isUUID())
export const ContextParamsSchema = Schema.String
export const DecisionIDParamsSchema = Schema.String
export const OwnerIDParamsSchema = Schema.String
export const OwnerIdQueryParamsSchema = Schema.String.check(Schema.isUUID())
export const OwnerSlugQueryParamsSchema = Schema.String
export const OwnerTypeQueryParamsSchema = Schema.Literals(['account', 'organization'])
export const PageTokenParamsSchema = Schema.String
export const ContextIdParamsSchema = Schema.String.check(Schema.isUUID())
export const EnvVarNameParamsSchema = Schema.String
export const RestrictionIdParamsSchema = Schema.String
export const JobIdParamsSchema = Schema.String.check(Schema.isUUID())
export const ProviderParamsSchema = Schema.Literals(['github', 'gh', 'bitbucket', 'bb', 'circleci'])
export const OrganizationParamsSchema = Schema.String
export const ProjectParamsSchema = Schema.String
export const JobNumberParamsSchema = Schema.BigIntFromString.check(
  Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
)
export const ProviderNoGitlabParamsSchema = Schema.Literals([
  'github',
  'gh',
  'bitbucket',
  'bb',
  'circleci',
])
export const PipelineIdParamsSchema = Schema.String.check(Schema.isUUID())
export const ProjectIdParamsSchema = Schema.String
export const PipelineDefinitionIdParamsSchema = Schema.String
export const TriggerIdParamsSchema = Schema.String
export const OrgIdParamsSchema = Schema.String
export const PageParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const UserIdParamsSchema = Schema.String
export const PaginationLimitParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const GroupIdParamsSchema = Schema.String.check(Schema.isUUID())
export const UsageExportJobIdParamsSchema = Schema.String.check(Schema.isUUID())
export const NamespaceParamsSchema = Schema.String
export const NameParamsSchema = Schema.String
export const OrbIdParamsSchema = Schema.String.check(Schema.isUUID())
export const VersionParamsSchema = Schema.String
export const NamespaceNameParamsSchema = Schema.String
export const NamespacePathParamsSchema = Schema.String
export const NamePathParamsSchema = Schema.String
export const ScopeIdQueryParamsSchema = Schema.String.check(Schema.isUUID())
export const ScopeTypeQueryParamsSchema = Schema.Literal('project')
export const IsEnabledQueryParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const WebhookIdParamsSchema = Schema.String.check(Schema.isUUID())
export const OrgIdQueryParamsSchema = Schema.String.check(Schema.isUUID())
export const OtelExporterIdParamsSchema = Schema.String.check(Schema.isUUID())
export const PageSizeParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const EnvironmentIdParamsSchema = Schema.String.check(Schema.isUUID())
export const ProjectIdQueryParamsSchema = Schema.String.check(Schema.isUUID())
export const ComponentIdParamsSchema = Schema.String
export const EnvironmentIdQueryParamsSchema = Schema.String.check(Schema.isUUID())
export const WorkflowIdParamsSchema = Schema.String.check(Schema.isUUID())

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
      schema: Schema.Struct({
        error: Schema.String.annotate({ jsonSchemaExamples: ['OwnerID: must be a valid UUID.'] }),
      }),
    },
  },
}
export const ForbiddenResponse = {
  description: 'The user is forbidden from making this request\n',
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.String.annotate({ jsonSchemaExamples: ['Forbidden'] }),
      }),
    },
  },
}
export const InternalServerErrorResponse = {
  description: 'Something unexpected happened on the server.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.String.annotate({ jsonSchemaExamples: ['internal server error'] }),
      }),
    },
  },
}
export const UnauthenticatedResponse = {
  description: 'The request is unauthenticated\n',
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.String.annotate({ jsonSchemaExamples: ['unauthenticated'] }),
      }),
    },
  },
}
export const UnauthorizedResponse = {
  description: 'The request is unauthorized\n',
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
      }),
    },
  },
}
export const UnexpectedServerErrorResponse = {
  description: 'Something unexpected happened on the server.',
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.String.annotate({ jsonSchemaExamples: ['unexpected server error'] }),
      }),
    },
  },
}
export const _401InvalidTokenResponse = {
  description: 'Credentials provided are invalid.',
  content: {
    'application/json': {
      schema: Schema.StructWithRest(Schema.Struct({ message: Schema.optionalKey(Schema.String) }), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))),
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
      schema: Schema.StructWithRest(Schema.Struct({ message: Schema.optionalKey(Schema.String) }), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))),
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
      schema: Schema.StructWithRest(
        Schema.Struct({
          message: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Rate limit exceeded.')),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))),
      ),
    },
  },
}
export const _500InternalServerErrorResponse = {
  description: 'Internal server error.',
  content: {
    'application/json': {
      schema: Schema.StructWithRest(
        Schema.Struct({
          message: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Internal server error.')),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))),
      ),
    },
  },
}
export const _400InvalidContextIdResponse = {
  description: 'Context ID provided is invalid.',
  content: {
    'application/json': {
      schema: Schema.StructWithRest(
        Schema.Struct({
          message: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('context_id is invalid.')),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))),
      ),
    },
  },
}
export const _400InvalidRestrictionIdResponse = {
  description: 'Context restriction ID provided is invalid.',
  content: {
    'application/json': {
      schema: Schema.StructWithRest(
        Schema.Struct({
          message: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('restriction_id is invalid.')),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))),
      ),
    },
  },
}
export const _400UnexpectedRequestBodyResponse = {
  description: 'Unexpected request body provided.',
  content: {
    'application/json': {
      schema: Schema.StructWithRest(
        Schema.Struct({
          message: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Unexpected request body provided.')),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))),
      ),
    },
  },
}
export const _400ImproperPayloadResponse = {
  description: 'JSON passed in the request does not adhere to the expected schema.',
  content: {
    'application/json': {
      schema: Schema.StructWithRest(Schema.Struct({ message: Schema.optionalKey(Schema.String) }), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))),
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
      schema: Schema.StructWithRest(
        Schema.Struct({
          message: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Permission denied.')),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))),
      ),
    },
  },
}
export const _405CannotCreateStandaloneProjectResponse = {
  description:
    'Create projects using the API is currently supported for classic Github OAuth and Bitbucket projects only.',
  content: {
    'application/json': {
      schema: Schema.StructWithRest(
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
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))),
      ),
    },
  },
}
export const _404ProjectNotFoundResponse = {
  description:
    'Insufficient credentials for a private project, OR the organization, project, or repository does not exist.',
  content: {
    'application/json': {
      schema: Schema.StructWithRest(
        Schema.Struct({
          message: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Project not found.')),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))),
      ),
    },
  },
}
export const _409GroupConflictResponse = {
  description: 'A conflict has occurred while attempting to create the resource.\n',
  content: {
    'application/json': {
      schema: Schema.StructWithRest(Schema.Struct({ message: Schema.optionalKey(Schema.String) }), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))),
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
      schema: Schema.StructWithRest(
        Schema.Struct({
          message: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('job_id is invalid.')),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))),
      ),
    },
  },
}
export const _400InvalidOrbIdResponse = {
  description: 'Orb ID provided is invalid.',
  content: {
    'application/json': {
      schema: Schema.StructWithRest(
        Schema.Struct({
          message: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('orb_id is invalid.')),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))),
      ),
    },
  },
}
export const _409EntityConflictResponse = {
  description: 'A conflict has occurred while attempting to create the resource.\n',
  content: {
    'application/json': {
      schema: Schema.StructWithRest(
        Schema.Struct({
          message: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Conflict creating entity.')),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))),
      ),
    },
  },
}
export const _400InvalidWorkflowIdResponse = {
  description: 'Workflow ID provided is invalid.',
  content: {
    'application/json': {
      schema: Schema.StructWithRest(
        Schema.Struct({
          message: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('Workflow ID provided is invalid.')),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))),
      ),
    },
  },
}

export const getInsightsPagesProjectSlugSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'reporting-window': Schema.optionalKey(
        Schema.Literals([
          'last-7-days',
          'last-90-days',
          'last-24-hours',
          'last-30-days',
          'last-60-days',
        ]),
      ),
      branches: Schema.optionalKey(Schema.Struct({})),
      'workflow-names': Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      org_id: Schema.optionalKey(
        Schema.Unknown.annotate({ description: 'The unique ID of the organization' }),
      ),
      project_id: Schema.optionalKey(
        Schema.Unknown.annotate({ description: 'The unique ID of the project' }),
      ),
      project_data: Schema.optionalKey(
        Schema.Struct({
          metrics: Schema.Struct({
            total_runs: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({
                description:
                  'The total number of runs, including runs that are still on-hold or running.',
              }),
            total_duration_secs: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({ description: 'Total duration, in seconds.' }),
            total_credits_used: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({
                description: 'The total credits consumed over the current timeseries interval.',
              }),
            success_rate: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
            throughput: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The average number of runs per day.' }),
          }).annotate({
            description: 'Metrics aggregated across all workflows and branches for a project.',
          }),
          trends: Schema.Struct({
            total_runs: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The trend value for total number of runs.' }),
            total_duration_secs: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Trend value for total duration.' }),
            total_credits_used: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The trend value for total credits consumed.' }),
            success_rate: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The trend value for the success rate.' }),
            throughput: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Trend value for the average number of runs per day.' }),
          }).annotate({
            description:
              'Metric trends aggregated across all workflows and branches for a project.',
          }),
        }).annotate({ description: 'Metrics and trends data aggregated for a given project.' }),
      ),
      project_workflow_data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            workflow_name: Schema.String.annotate({
              description: 'The name of the workflow.',
              jsonSchemaExamples: ['build-and-test'],
            }),
            metrics: Schema.Struct({
              total_credits_used: Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({
                  description: 'The total credits consumed over the current timeseries interval.',
                }),
              p95_duration_secs: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({
                description: 'The 95th percentile duration among a group of workflow runs.',
              }),
              total_runs: Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({
                  description:
                    'The total number of runs, including runs that are still on-hold or running.',
                }),
              success_rate: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            }).annotate({
              description: 'Metrics aggregated across a workflow or branchfor a project.',
            }),
            trends: Schema.Struct({
              total_credits_used: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'The trend value for total credits consumed.' }),
              p95_duration_secs: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({
                description: 'The 95th percentile duration among a group of workflow runs.',
              }),
              total_runs: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'The trend value for total number of runs.' }),
              success_rate: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'The trend value for the success rate.' }),
            }).annotate({
              description: 'Trends aggregated across a workflow or branch for a project.',
            }),
          }),
        ).annotate({
          description: 'A list of metrics and trends data for workflows for a given project.',
        }),
      ),
      project_workflow_branch_data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            workflow_name: Schema.String.annotate({
              description: 'The name of the workflow.',
              jsonSchemaExamples: ['build-and-test'],
            }),
            branch: Schema.String.annotate({
              description: "The VCS branch of a workflow's trigger.",
              jsonSchemaExamples: ['main'],
            }),
            metrics: Schema.Struct({
              total_credits_used: Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({
                  description: 'The total credits consumed over the current timeseries interval.',
                }),
              p95_duration_secs: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({
                description: 'The 95th percentile duration among a group of workflow runs.',
              }),
              total_runs: Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({
                  description:
                    'The total number of runs, including runs that are still on-hold or running.',
                }),
              success_rate: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            }).annotate({
              description: 'Metrics aggregated across a workflow or branchfor a project.',
            }),
            trends: Schema.Struct({
              total_credits_used: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'The trend value for total credits consumed.' }),
              p95_duration_secs: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({
                description: 'The 95th percentile duration among a group of workflow runs.',
              }),
              total_runs: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'The trend value for total number of runs.' }),
              success_rate: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'The trend value for the success rate.' }),
            }).annotate({
              description: 'Trends aggregated across a workflow or branch for a project.',
            }),
          }),
        ).annotate({
          description: 'A list of metrics and trends data for branches for a given project.',
        }),
      ),
      all_branches: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: "The VCS branch of a workflow's trigger.",
            jsonSchemaExamples: ['main'],
          }),
        ).annotate({ description: 'A list of all the branches for a given project.' }),
      ),
      all_workflows: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'The name of the workflow.',
            jsonSchemaExamples: ['build-and-test'],
          }),
        ).annotate({ description: 'A list of all the workflows for a given project.' }),
      ),
    }),
  ),
})

export const postInsightsPagesProjectSlugSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'reporting-window': Schema.optionalKey(
        Schema.Literals([
          'last-7-days',
          'last-90-days',
          'last-24-hours',
          'last-30-days',
          'last-60-days',
        ]).annotate({
          description:
            'The time window used to calculate summary metrics. If not provided, defaults to last-90-days',
          jsonSchemaExamples: ['last-90-days'],
        }),
      ),
      branches: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "The names of VCS branches to include in branch-level workflow metrics. If empty or not provided, defaults to the project's default branch.",
          jsonSchemaExamples: [['main', 'feature']],
        }),
      ),
      'workflow-names': Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'The names of workflows to include in workflow-level metrics. If empty or not provided, includes all workflows.',
          jsonSchemaExamples: [['build', 'test-and-deploy']],
        }),
      ),
    }).annotate({ description: 'Filters for the project summary metrics and trends.' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      org_id: Schema.optionalKey(
        Schema.Unknown.annotate({ description: 'The unique ID of the organization' }),
      ),
      project_id: Schema.optionalKey(
        Schema.Unknown.annotate({ description: 'The unique ID of the project' }),
      ),
      project_data: Schema.optionalKey(
        Schema.Struct({
          metrics: Schema.Struct({
            total_runs: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({
                description:
                  'The total number of runs, including runs that are still on-hold or running.',
              }),
            total_duration_secs: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({ description: 'Total duration, in seconds.' }),
            total_credits_used: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({
                description: 'The total credits consumed over the current timeseries interval.',
              }),
            success_rate: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
            throughput: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The average number of runs per day.' }),
          }).annotate({
            description: 'Metrics aggregated across all workflows and branches for a project.',
          }),
          trends: Schema.Struct({
            total_runs: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The trend value for total number of runs.' }),
            total_duration_secs: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Trend value for total duration.' }),
            total_credits_used: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The trend value for total credits consumed.' }),
            success_rate: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The trend value for the success rate.' }),
            throughput: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Trend value for the average number of runs per day.' }),
          }).annotate({
            description:
              'Metric trends aggregated across all workflows and branches for a project.',
          }),
        }).annotate({ description: 'Metrics and trends data aggregated for a given project.' }),
      ),
      project_workflow_data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            workflow_name: Schema.String.annotate({
              description: 'The name of the workflow.',
              jsonSchemaExamples: ['build-and-test'],
            }),
            metrics: Schema.Struct({
              total_credits_used: Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({
                  description: 'The total credits consumed over the current timeseries interval.',
                }),
              p95_duration_secs: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({
                description: 'The 95th percentile duration among a group of workflow runs.',
              }),
              total_runs: Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({
                  description:
                    'The total number of runs, including runs that are still on-hold or running.',
                }),
              success_rate: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            }).annotate({
              description: 'Metrics aggregated across a workflow or branchfor a project.',
            }),
            trends: Schema.Struct({
              total_credits_used: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'The trend value for total credits consumed.' }),
              p95_duration_secs: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({
                description: 'The 95th percentile duration among a group of workflow runs.',
              }),
              total_runs: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'The trend value for total number of runs.' }),
              success_rate: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'The trend value for the success rate.' }),
            }).annotate({
              description: 'Trends aggregated across a workflow or branch for a project.',
            }),
          }),
        ).annotate({
          description: 'A list of metrics and trends data for workflows for a given project.',
        }),
      ),
      project_workflow_branch_data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            workflow_name: Schema.String.annotate({
              description: 'The name of the workflow.',
              jsonSchemaExamples: ['build-and-test'],
            }),
            branch: Schema.String.annotate({
              description: "The VCS branch of a workflow's trigger.",
              jsonSchemaExamples: ['main'],
            }),
            metrics: Schema.Struct({
              total_credits_used: Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({
                  description: 'The total credits consumed over the current timeseries interval.',
                }),
              p95_duration_secs: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({
                description: 'The 95th percentile duration among a group of workflow runs.',
              }),
              total_runs: Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({
                  description:
                    'The total number of runs, including runs that are still on-hold or running.',
                }),
              success_rate: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            }).annotate({
              description: 'Metrics aggregated across a workflow or branchfor a project.',
            }),
            trends: Schema.Struct({
              total_credits_used: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'The trend value for total credits consumed.' }),
              p95_duration_secs: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({
                description: 'The 95th percentile duration among a group of workflow runs.',
              }),
              total_runs: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'The trend value for total number of runs.' }),
              success_rate: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ description: 'The trend value for the success rate.' }),
            }).annotate({
              description: 'Trends aggregated across a workflow or branch for a project.',
            }),
          }),
        ).annotate({
          description: 'A list of metrics and trends data for branches for a given project.',
        }),
      ),
      all_branches: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: "The VCS branch of a workflow's trigger.",
            jsonSchemaExamples: ['main'],
          }),
        ).annotate({ description: 'A list of all the branches for a given project.' }),
      ),
      all_workflows: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'The name of the workflow.',
            jsonSchemaExamples: ['build-and-test'],
          }),
        ).annotate({ description: 'A list of all the workflows for a given project.' }),
      ),
    }),
  ),
})

export const getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'project-slug': Schema.String, 'workflow-name': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      branch: Schema.optionalKey(Schema.String),
      granularity: Schema.optionalKey(Schema.Literals(['daily', 'hourly'])),
      'start-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'end-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      next_page_token: Schema.String.annotate({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
      items: Schema.Array(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name of the workflow.',
            jsonSchemaExamples: ['build-and-test'],
          }),
          min_started_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The start time for the earliest execution included in the metrics.',
          }),
          max_ended_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The end time of the last execution included in the metrics.',
          }),
          timestamp: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The start of the interval for timeseries metrics.' }),
          metrics: Schema.Struct({
            total_runs: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({
                description:
                  'The total number of runs, including runs that are still on-hold or running.',
              }),
            failed_runs: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({ description: 'The number of failed runs.' }),
            successful_runs: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({ description: 'The number of successful runs.' }),
            throughput: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The average number of runs per day.' }),
            median_credits_used: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({
                description: 'The median credits consumed over the current timeseries interval.',
              }),
            total_credits_used: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({
                description: 'The total credits consumed over the current timeseries interval.',
              }),
            duration_metrics: Schema.Struct({
              min: Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({
                  description: 'The minimum duration, in seconds, among a group of runs.',
                }),
              median: Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({
                  description: 'The median duration, in seconds, among a group of runs.',
                }),
              max: Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({ description: 'The max duration, in seconds, among a group of runs.' }),
              p95: Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({
                  description: 'The 95th percentile duration, in seconds, among a group of runs.',
                }),
              total: Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({
                  description: 'The total duration, in seconds, added across a group of runs.',
                }),
            }).annotate({
              description: 'Metrics relating to the duration of runs for a workflow.',
            }),
          }).annotate({ description: "Metrics relating to a workflow's runs." }),
        }),
      ).annotate({ description: 'Aggregate metrics for a workflow at a time granularity' }),
    }).annotate({ description: 'Project level timeseries metrics response' }),
  ),
})

export const getInsightsOrgSlugSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'org-slug': Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'reporting-window': Schema.optionalKey(
        Schema.Literals([
          'last-7-days',
          'last-90-days',
          'last-24-hours',
          'last-30-days',
          'last-60-days',
        ]),
      ),
      'project-names': Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      org_data: Schema.Struct({
        metrics: Schema.Struct({
          total_runs: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({
              description:
                'The total number of runs, including runs that are still on-hold or running.',
            }),
          total_duration_secs: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({ description: 'Total duration, in seconds.' }),
          total_credits_used: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({
              description: 'The total credits consumed over the current timeseries interval.',
            }),
          success_rate: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
          throughput: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ description: 'The average number of runs per day.' }),
        }).annotate({ description: 'Metrics for a single org metrics.' }),
        trends: Schema.Struct({
          total_runs: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ description: 'The trend value for total number of runs.' }),
          total_duration_secs: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ description: 'Trend value for total duration.' }),
          total_credits_used: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ description: 'The trend value for total credits consumed.' }),
          success_rate: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ description: 'The trend value for the success rate.' }),
          throughput: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ description: 'Trend value for the average number of runs per day.' }),
        }).annotate({ description: 'Trends for a single org.' }),
      }).annotate({ description: 'Aggregated metrics for an org, with trends.' }),
      org_project_data: Schema.Array(
        Schema.Struct({
          project_name: Schema.String.annotate({
            description: 'The name of the project.',
            jsonSchemaExamples: ['api-preview-docs'],
          }),
          metrics: Schema.Struct({
            total_credits_used: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({
                description: 'The total credits consumed over the current timeseries interval.',
              }),
            total_duration_secs: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({ description: 'Total duration, in seconds.' }),
            total_runs: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({
                description:
                  'The total number of runs, including runs that are still on-hold or running.',
              }),
            success_rate: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          }).annotate({ description: 'Metrics for a single project, across all branches.' }),
          trends: Schema.Struct({
            total_credits_used: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The trend value for total credits consumed.' }),
            total_duration_secs: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Trend value for total duration.' }),
            total_runs: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The trend value for total number of runs.' }),
            success_rate: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The trend value for the success rate.' }),
          }).annotate({ description: 'Trends for a single project, across all branches.' }),
        }),
      ).annotate({ description: 'Metrics for a single project, across all branches' }),
      all_projects: Schema.Array(Schema.String).annotate({
        description: 'A list of all the project names in the organization.',
      }),
    }).annotate({
      description: 'Summary metrics with trends for the entire org, and for each project.',
    }),
  ),
})

export const getInsightsProjectSlugBranchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ 'workflow-name': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      org_id: Schema.Unknown.annotate({ description: 'The unique ID of the organization' }),
      project_id: Schema.Unknown.annotate({ description: 'The unique ID of the project' }),
      branches: Schema.Array(
        Schema.String.annotate({
          description: "The VCS branch of a workflow's trigger.",
          jsonSchemaExamples: ['main'],
        }),
      ).annotate({ description: 'A list of all the branches for a given project.' }),
    }).annotate({ description: 'Project branches response.' }),
  ),
})

export const getInsightsProjectSlugFlakyTestsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      'flaky-tests': Schema.Array(
        Schema.Struct({
          'time-wasted': Schema.optionalKey(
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .check(
                Schema.makeFilter((input) =>
                  Schema.is(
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
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                        Schema.isGreaterThanOrEqualToBigInt(0n),
                      ),
                  )(input),
                ),
              ),
          ),
          'workflow-created-at': Schema.String.annotate({
            description: 'The date and time when workflow was created.',
          }),
          'workflow-id': Schema.Unknown.annotate({
            description: 'The ID of the workflow associated with the provided test counts',
          }),
          classname: Schema.String.annotate({ description: 'The class the test belongs to.' }),
          'pipeline-number': Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .check(
              Schema.makeFilter((input) =>
                Schema.is(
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
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(0n),
                    ),
                )(input),
              ),
            )
            .annotate({ description: 'The number of the pipeline.' }),
          'workflow-name': Schema.String.annotate({ description: 'The name of the workflow.' }),
          'test-name': Schema.String.annotate({ description: 'The name of the test.' }),
          'job-name': Schema.String.annotate({ description: 'The name of the job.' }),
          'job-number': Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .check(
              Schema.makeFilter((input) =>
                Schema.is(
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
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(0n),
                    ),
                )(input),
              ),
            )
            .annotate({ description: 'The number of the job.' }),
          'times-flaked': Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({ description: 'The number of times the test flaked.' }),
          source: Schema.String.annotate({ description: 'The source of the test.' }),
          file: Schema.String.annotate({ description: 'The file the test belongs to.' }),
        }),
      ).annotate({
        description:
          'A list of all instances of flakes. Note that a test is no longer considered flaky after 2 weeks have passed without a flake. Each flake resets this timer.',
      }),
      'total-flaky-tests': Schema.Number.annotate({
        description:
          'A count of unique tests that have failed. If your project has N tests that have flaked multiple times each, this will be equal to N.',
        jsonSchemaExamples: [5],
      }),
    }).annotate({ description: 'Flaky tests response' }),
  ),
})

export const getInsightsProjectSlugWorkflowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'page-token': Schema.optionalKey(Schema.String),
      'all-branches': Schema.optionalKey(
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
      branch: Schema.optionalKey(Schema.String),
      'reporting-window': Schema.optionalKey(
        Schema.Literals([
          'last-7-days',
          'last-90-days',
          'last-24-hours',
          'last-30-days',
          'last-60-days',
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      items: Schema.Array(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name of the workflow.',
            jsonSchemaExamples: ['build-and-test'],
          }),
          metrics: Schema.Struct({
            total_runs: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({
                description:
                  'The total number of runs, including runs that are still on-hold or running.',
              }),
            successful_runs: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({ description: 'The number of successful runs.' }),
            mttr: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({
                description:
                  'The mean time to recovery (mean time between failures and their next success) in seconds.',
              }),
            total_credits_used: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({
                description:
                  'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
              }),
            failed_runs: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({ description: 'The number of failed runs.' }),
            success_rate: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
            duration_metrics: Schema.Struct({
              min: Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({
                  description: 'The minimum duration, in seconds, among a group of runs.',
                }),
              mean: Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({ description: 'The mean duration, in seconds, among a group of runs.' }),
              median: Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({
                  description: 'The median duration, in seconds, among a group of runs.',
                }),
              p95: Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({
                  description: 'The 95th percentile duration, in seconds, among a group of runs.',
                }),
              max: Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({ description: 'The max duration, in seconds, among a group of runs.' }),
              standard_deviation: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({
                description: 'The standard deviation, in seconds, among a group of runs.',
              }),
            }).annotate({
              description: 'Metrics relating to the duration of runs for a workflow.',
            }),
            total_recoveries: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({ description: 'The number of recovered workflow executions per day.' }),
            throughput: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The average number of runs per day.' }),
          }).annotate({ description: "Metrics relating to a workflow's runs." }),
          window_start: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The timestamp of the first build within the requested reporting window.',
          }),
          window_end: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The timestamp of the last build within the requested reporting window.',
          }),
          project_id: Schema.Unknown.annotate({ description: 'The unique ID of the project' }),
        }),
      ).annotate({ description: 'Workflow summary metrics.' }),
      next_page_token: Schema.String.annotate({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
    }).annotate({ description: 'Paginated workflow summary metrics.' }),
  ),
})

export const getInsightsProjectSlugWorkflowsWorkflowNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'project-slug': Schema.String, 'workflow-name': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'all-branches': Schema.optionalKey(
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
      branch: Schema.optionalKey(Schema.String),
      'page-token': Schema.optionalKey(Schema.String),
      'start-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'end-date': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      items: Schema.Array(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique ID of the workflow.',
          }),
          branch: Schema.String.annotate({
            description: "The VCS branch of a Workflow's trigger.",
            jsonSchemaExamples: ['main'],
          }),
          duration: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({ description: 'The duration in seconds of a run.' }),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date and time the workflow was created.' }),
          stopped_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date and time the workflow stopped.' }),
          credits_used: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({
              description:
                'The number of credits used during execution. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
            }),
          status: Schema.Literals([
            'success',
            'failed',
            'error',
            'canceled',
            'unauthorized',
          ]).annotate({ description: 'Workflow status.' }),
          is_approval: Schema.Boolean.annotate({
            description:
              'Describes if the job is an approval job or not. Approval jobs are intermediary jobs that are created to pause the workflow until approved.',
            jsonSchemaExamples: [false],
          }),
        }),
      ).annotate({ description: 'Recent workflow runs.' }),
      next_page_token: Schema.String.annotate({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
    }).annotate({ description: 'Paginated recent workflow runs.' }),
  ),
})

export const getInsightsProjectSlugWorkflowsWorkflowNameJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'project-slug': Schema.String, 'workflow-name': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'page-token': Schema.optionalKey(Schema.String),
      'all-branches': Schema.optionalKey(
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
      branch: Schema.optionalKey(Schema.String),
      'reporting-window': Schema.optionalKey(
        Schema.Literals([
          'last-7-days',
          'last-90-days',
          'last-24-hours',
          'last-30-days',
          'last-60-days',
        ]),
      ),
      'job-name': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      items: Schema.Array(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the job.' }),
          metrics: Schema.Struct({
            total_runs: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({
                description:
                  'The total number of runs, including runs that are still on-hold or running.',
              }),
            failed_runs: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({ description: 'The number of failed runs.' }),
            successful_runs: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({ description: 'The number of successful runs.' }),
            duration_metrics: Schema.Struct({
              min: Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({
                  description: 'The minimum duration, in seconds, among a group of runs.',
                }),
              mean: Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({ description: 'The mean duration, in seconds, among a group of runs.' }),
              median: Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({
                  description: 'The median duration, in seconds, among a group of runs.',
                }),
              p95: Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({
                  description: 'The 95th percentile duration, in seconds, among a group of runs.',
                }),
              max: Schema.Union([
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
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                )
                .annotate({ description: 'The max duration, in seconds, among a group of runs.' }),
              standard_deviation: Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({
                description: 'The standard deviation, in seconds, among a group of runs.',
              }),
            }).annotate({
              description: 'Metrics relating to the duration of runs for a workflow job.',
            }),
            success_rate: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
            total_credits_used: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({
                description:
                  'The total credits consumed by the job in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
              }),
            throughput: Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'The average number of runs per day.' }),
          }).annotate({ description: "Metrics relating to a workflow job's runs." }),
          window_start: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The timestamp of the first build within the requested reporting window.',
          }),
          window_end: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The timestamp of the last build within the requested reporting window.',
          }),
        }),
      ).annotate({ description: 'Job summary metrics.' }),
      next_page_token: Schema.String.annotate({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
    }).annotate({ description: 'Paginated workflow job summary metrics.' }),
  ),
})

export const getInsightsProjectSlugWorkflowsWorkflowNameSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'project-slug': Schema.String, 'workflow-name': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'all-branches': Schema.optionalKey(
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
      branch: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      metrics: Schema.Struct({
        total_runs: Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
          )
          .annotate({
            description:
              'The total number of runs, including runs that are still on-hold or running.',
          }),
        successful_runs: Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
          )
          .annotate({ description: 'The number of successful runs.' }),
        mttr: Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
          )
          .annotate({
            description:
              'The mean time to recovery (mean time between failures and their next success) in seconds.',
          }),
        total_credits_used: Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
          )
          .annotate({
            description:
              'The total credits consumed by the workflow in the aggregation window. Note that Insights is not a real time financial reporting tool and should not be used for credit reporting.',
          }),
        failed_runs: Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
          )
          .annotate({ description: 'The number of failed runs.' }),
        success_rate: Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
        completed_runs: Schema.Union([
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
          )
          .annotate({
            description: 'The number of runs that ran to completion within the aggregation window',
          }),
        window_start: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'The timestamp of the first build within the requested reporting window.',
        }),
        duration_metrics: Schema.Struct({
          min: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({ description: 'The minimum duration, in seconds, among a group of runs.' }),
          mean: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({ description: 'The mean duration, in seconds, among a group of runs.' }),
          median: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({ description: 'The median duration, in seconds, among a group of runs.' }),
          p95: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({
              description: 'The 95th percentile duration, in seconds, among a group of runs.',
            }),
          max: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({ description: 'The max duration, in seconds, among a group of runs.' }),
          standard_deviation: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ description: 'The standard deviation, in seconds, among a group of runs.' }),
        }).annotate({ description: 'Metrics relating to the duration of runs for a workflow.' }),
        window_end: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'The timestamp of the last build within the requested reporting window.',
        }),
        throughput: Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({ description: 'The average number of runs per day.' }),
      }).annotate({ description: 'Metrics aggregated across a workflow for a given time window.' }),
      trends: Schema.Struct({
        total_runs: Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({ description: 'The trend value for total number of runs.' }),
        failed_runs: Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({ description: 'The trend value for number of failed runs.' }),
        success_rate: Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({ description: 'The trend value for the success rate.' }),
        p95_duration_secs: Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description:
            'Trend value for the 95th percentile duration for a workflow for a given time window.',
        }),
        median_duration_secs: Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description:
            'Trend value for the 50th percentile duration for a workflow for a given time window.',
        }),
        total_credits_used: Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({ description: 'The trend value for total credits consumed.' }),
        mttr: Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({
          description:
            'trend for mean time to recovery (mean time between failures and their next success).',
        }),
        throughput: Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({ description: 'Trend value for the average number of runs per day.' }),
      }).annotate({
        description: 'Trends for aggregated metrics across a workflow for a given time window.',
      }),
      workflow_names: Schema.Array(Schema.String).annotate({
        description: 'A list of all the workflow names for a given project.',
      }),
    }).annotate({ description: 'Workflow level aggregated metrics and trends response' }),
  ),
})

export const getInsightsProjectSlugWorkflowsWorkflowNameTestMetricsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'project-slug': Schema.String, 'workflow-name': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      branch: Schema.optionalKey(Schema.String),
      'all-branches': Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      average_test_count: Schema.Union([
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
          Schema.isGreaterThanOrEqualToBigInt(0n),
        )
        .annotate({ description: 'The average number of tests executed per run' }),
      most_failed_tests: Schema.Array(
        Schema.Struct({
          p95_duration: Schema.Number.annotate({
            description: 'The 95th percentile duration, in seconds, among a group of test runs.',
          }),
          total_runs: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({ description: 'The total number of times the test was run.' }),
          classname: Schema.String.annotate({ description: 'The class the test belongs to.' }),
          failed_runs: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({ description: 'The number of times the test failed' }),
          flaky: Schema.Boolean.annotate({ description: 'Whether the test is flaky.' }),
          source: Schema.String.annotate({ description: 'The source of the test.' }),
          file: Schema.String.annotate({ description: 'The file the test belongs to.' }),
          job_name: Schema.String.annotate({ description: 'The name of the job.' }),
          test_name: Schema.String.annotate({ description: 'The name of the test.' }),
        }),
      ).annotate({ description: 'Metrics for the most frequently failing tests' }),
      most_failed_tests_extra: Schema.Union([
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
          Schema.isGreaterThanOrEqualToBigInt(0n),
        )
        .annotate({
          description:
            'The number of tests with the same success rate being omitted from most_failed_tests',
        }),
      slowest_tests: Schema.Array(
        Schema.Struct({
          p95_duration: Schema.Number.annotate({
            description: 'The 95th percentile duration, in seconds, among a group of test runs.',
          }),
          total_runs: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({ description: 'The total number of times the test was run.' }),
          classname: Schema.String.annotate({ description: 'The class the test belongs to.' }),
          failed_runs: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({ description: 'The number of times the test failed' }),
          flaky: Schema.Boolean.annotate({ description: 'Whether the test is flaky.' }),
          source: Schema.String.annotate({ description: 'The source of the test.' }),
          file: Schema.String.annotate({ description: 'The file the test belongs to.' }),
          job_name: Schema.String.annotate({ description: 'The name of the job.' }),
          test_name: Schema.String.annotate({ description: 'The name of the test.' }),
        }),
      ).annotate({ description: 'Metrics for the slowest running tests' }),
      slowest_tests_extra: Schema.Union([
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
          Schema.isGreaterThanOrEqualToBigInt(0n),
        )
        .annotate({
          description:
            'The number of tests with the same duration rate being omitted from slowest_tests',
        }),
      total_test_runs: Schema.Union([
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
          Schema.isGreaterThanOrEqualToBigInt(0n),
        )
        .annotate({ description: 'The total number of test runs' }),
      test_runs: Schema.Array(
        Schema.Struct({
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({
              description: 'The number of the pipeline associated with the provided test counts',
            }),
          workflow_id: Schema.Unknown.annotate({
            description: 'The ID of the workflow associated with the provided test counts',
          }),
          success_rate: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ description: 'The success rate calculated from test counts' }),
          test_counts: Schema.Struct({
            error: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({ description: 'The number of tests with the error status' }),
            failure: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({ description: 'The number of tests with the failure status' }),
            skipped: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({ description: 'The number of tests with the skipped status' }),
            success: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({ description: 'The number of tests with the success status' }),
            total: Schema.Union([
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({ description: 'The total number of tests' }),
          }).annotate({ description: 'Test counts for a given pipeline number' }),
        }),
      ).annotate({ description: 'Test counts grouped by pipeline number and workflow id' }),
    }).annotate({ description: 'Project level test metrics response' }),
  ),
})

export const postJobsJobIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'job-id': Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.String.annotate({ description: 'A human-readable message' }),
    }).annotate({ description: 'message response' }),
  ),
})

export const getJobsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(GetJobResponseSchema),
})

export const getMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      avatar_url: Schema.String.annotate({ description: "URL to the user's avatar on the VCS" }),
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The unique ID of the user.',
      }),
      login: Schema.String.annotate({
        description: 'The login information for the user on the VCS.',
      }),
      name: Schema.String.annotate({ description: 'The name of the user.' }),
    }),
  ),
})

export const getMeCollaborationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'The UUID of the organization',
        }),
        'vcs-type': Schema.String.annotate({ description: 'The VCS provider' }),
        name: Schema.String.annotate({ description: 'The name of the organization' }),
        avatar_url: Schema.String.annotate({ description: "URL to the user's avatar on the VCS" }),
        slug: Schema.String.annotate({ description: 'The slug of the organization' }),
      }),
    ),
  ),
})

export const postOrganizationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'The name of the organization.' }),
      vcs_type: Schema.Literals(['github', 'bitbucket', 'circleci']).annotate({
        description: 'The version control system type for the organization.',
        jsonSchemaExamples: ['github'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'The unique ID of the organization.' }),
      name: Schema.String.annotate({ description: 'The name of the organization.' }),
      slug: Schema.String.annotate({
        description:
          'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
      }),
      vcs_type: Schema.Literals(['github', 'bitbucket', 'circleci']).annotate({
        description: 'The version control system type for the organization.',
        jsonSchemaExamples: ['github'],
      }),
      avatar_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The URL for the avatar for the organization.' }),
      ),
    }),
  ),
})

export const getOrganizationOrgSlugOrIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'org-slug-or-id': Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'The unique ID of the organization.' }),
      name: Schema.String.annotate({ description: 'The name of the organization.' }),
      slug: Schema.String.annotate({
        description:
          'Org slug in the form `vcs-slug/org-name`. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug` and replace the `org-name` with the organization ID (found in Organization Settings).',
      }),
      vcs_type: Schema.Literals(['github', 'bitbucket', 'circleci']).annotate({
        description: 'The version control system type for the organization.',
        jsonSchemaExamples: ['github'],
      }),
      avatar_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'The URL for the avatar for the organization.' }),
      ),
    }),
  ),
})

export const deleteOrganizationOrgSlugOrIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'org-slug-or-id': Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.String.annotate({ description: 'A human-readable message' }),
    }).annotate({ description: 'message response' }),
  ),
})

export const postOrganizationOrgSlugOrIdProjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'org-slug-or-id': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'The name of the project',
        jsonSchemaExamples: ['api-preview-docs'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      slug: Schema.String.annotate({
        description:
          'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
        jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
      }),
      name: Schema.String.annotate({
        description: 'The name of the project',
        jsonSchemaExamples: ['api-preview-docs'],
      }),
      id: Schema.String.check(Schema.isUUID()),
      organization_name: Schema.String.annotate({
        description: 'The name of the organization the project belongs to',
        jsonSchemaExamples: ['CircleCI-Public'],
      }),
      organization_slug: Schema.String.annotate({
        description: 'The slug of the organization the project belongs to',
        jsonSchemaExamples: ['gh/CircleCI-Public'],
      }),
      organization_id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The id of the organization the project belongs to',
        jsonSchemaExamples: ['ec6887ec-7d44-4b31-b468-7e552408ee32'],
      }),
      vcs_info: Schema.Struct({
        vcs_url: Schema.String.annotate({
          description: "URL to the repository hosting the project's code",
          jsonSchemaExamples: ['https://github.com/CircleCI-Public/api-preview-docs'],
        }),
        provider: Schema.Literals(['Bitbucket', 'CircleCI', 'GitHub']).annotate({
          description: 'The VCS provider',
        }),
        default_branch: Schema.String.annotate({ jsonSchemaExamples: ['main'] }),
      }).annotate({ description: 'Information about the VCS that hosts the project source code.' }),
    }).annotate({ description: 'NOTE: The definition of Project is subject to change.' }),
  ),
})

export const getOrganizationOrgSlugOrIdUrlOrbAllowListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'org-slug-or-id': Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      items: Schema.Array(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'URL orb allow-list entry UUID.',
            jsonSchemaExamples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'],
          }),
          name: Schema.String.annotate({
            description: 'Name of the URL orb allow-list entry.',
            jsonSchemaExamples: ['Allow URL orbs from raw.githubusercontent.com/CircleCI-Public'],
          }),
          prefix: Schema.Unknown.annotate({
            description:
              'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
            jsonSchemaExamples: [
              'https://raw.githubusercontent.com/CircleCI-Public/orbs/refs/heads/main/',
            ],
          }),
          auth: Schema.Literals(['github-oauth', 'none', 'bitbucket-oauth', 'github-app']).annotate(
            {
              description:
                'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
              jsonSchemaExamples: ['github-app'],
            },
          ),
        }),
      ),
    }),
  ),
})

export const postOrganizationOrgSlugOrIdUrlOrbAllowListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'org-slug-or-id': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'Name of the URL orb allow-list entry.',
        jsonSchemaExamples: ['Allow URL orbs from raw.githubusercontent.com/CircleCI-Public'],
      }),
      prefix: Schema.Unknown.annotate({
        description:
          'URL prefix. URL orb references that start with this prefix will be allowed by this allow-list entry.',
        jsonSchemaExamples: [
          'https://raw.githubusercontent.com/CircleCI-Public/orbs/refs/heads/main/',
        ],
      }),
      auth: Schema.Literals(['github-oauth', 'none', 'bitbucket-oauth', 'github-app']).annotate({
        description:
          'An authentication method to use for fetching URL orb references that match this allow-list entry\'s prefix. Allowed values are "bitbucket-oauth", "github-oauth", "github-app", or "none".',
        jsonSchemaExamples: ['github-app'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'URL orb allow-list entry UUID.',
        jsonSchemaExamples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'],
      }),
      message: Schema.String.annotate({
        description: 'Message describing the outcome of an operation',
        jsonSchemaExamples: ['Created.'],
      }),
    }),
  ),
})

export const deleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'org-slug-or-id': Schema.String, 'allow-list-entry-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'URL orb allow-list entry UUID.',
        jsonSchemaExamples: ['ba98990a-5a00-4cad-b55e-b44117b92e0c'],
      }),
      message: Schema.String.annotate({
        description: 'Message describing the outcome of an operation',
        jsonSchemaExamples: ['Created.'],
      }),
    }),
  ),
})

export const getPipelineHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'org-slug': Schema.optionalKey(Schema.String),
      'page-token': Schema.optionalKey(Schema.String),
      mine: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      items: Schema.Array(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique ID of the pipeline.',
            jsonSchemaExamples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
          }),
          errors: Schema.Array(
            Schema.Struct({
              type: Schema.Literals([
                'config',
                'invalid-trigger-setup',
                'config-fetch',
                'timeout',
                'permission',
                'other',
                'trigger-rule',
                'plan',
              ]).annotate({ description: 'The type of error.' }),
              message: Schema.String.annotate({ description: 'A human-readable error message.' }),
            }).annotate({ description: 'An error with a type and message.' }),
          ).annotate({
            description: 'A sequence of errors that have occurred within the pipeline.',
          }),
          project_slug: Schema.String.annotate({
            description: 'The project-slug for the pipeline.',
            jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
          }),
          updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The date and time the pipeline was last updated.' }),
          ),
          number: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'The number of the pipeline.', jsonSchemaExamples: [25] }),
          trigger_parameters: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([
                Schema.String,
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                Schema.Boolean,
                Schema.Struct({}),
              ]),
            ),
          ),
          state: Schema.Literals([
            'created',
            'errored',
            'setup-pending',
            'setup',
            'pending',
          ]).annotate({ description: 'The current state of the pipeline.' }),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date and time the pipeline was created.' }),
          warnings: Schema.Array(
            Schema.Struct({
              type: Schema.String.annotate({ description: 'The type of warning.' }),
              message: Schema.String.annotate({ description: 'A human-readable warning message.' }),
              description: Schema.String.annotate({
                description: 'A short description of the warning type.',
              }),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A URL with more information about the warning.',
                }),
              ),
            }).annotate({ description: 'A warning with a type and message.' }),
          ).annotate({
            description: 'A sequence of warnings that have occurred within the pipeline.',
          }),
          trigger: Schema.Struct({
            type: Schema.Literals(['scheduled_pipeline', 'explicit', 'api', 'webhook']).annotate({
              description: 'The type of trigger.',
            }),
            received_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The date and time the trigger was received.' }),
            actor: Schema.Struct({
              login: Schema.String.annotate({
                description: 'The login information for the user on the VCS.',
              }),
              avatar_url: Schema.String.annotate({
                description: "URL to the user's avatar on the VCS",
              }),
            }).annotate({ description: 'The user who triggered the Pipeline.' }),
          }).annotate({ description: 'A summary of the trigger.' }),
          vcs: Schema.optionalKey(
            Schema.Struct({
              provider_name: Schema.String.annotate({
                description: 'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                jsonSchemaExamples: ['GitHub'],
              }),
              target_repository_url: Schema.String.annotate({
                description:
                  'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                jsonSchemaExamples: ['https://github.com/CircleCI-Public/api-preview-docs'],
              }),
              branch: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                  jsonSchemaExamples: ['feature/design-new-api'],
                }),
              ),
              review_id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The code review id.',
                  jsonSchemaExamples: ['123'],
                }),
              ),
              review_url: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The code review URL.',
                  jsonSchemaExamples: [
                    'https://github.com/CircleCI-Public/api-preview-docs/pull/123',
                  ],
                }),
              ),
              revision: Schema.String.annotate({
                description: 'The code revision the pipeline ran.',
                jsonSchemaExamples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
              }),
              tag: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                  jsonSchemaExamples: ['v3.1.4159'],
                }),
              ),
              commit: Schema.optionalKey(
                Schema.Struct({
                  subject: Schema.String.annotate({
                    description: 'The subject of the commit message.',
                  }),
                  body: Schema.String.annotate({ description: 'The body of the commit message.' }),
                }).annotate({ description: 'The latest commit in the pipeline.' }),
              ),
              origin_repository_url: Schema.String.annotate({
                description:
                  'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                jsonSchemaExamples: ['https://github.com/CircleCI-Public/api-preview-docs'],
              }),
            }).annotate({ description: 'VCS information for the pipeline.' }),
          ),
        }).annotate({ description: 'A pipeline response.' }),
      ),
      next_page_token: Schema.String.annotate({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
    }).annotate({ description: 'List of pipelines' }),
  ),
})

export const postPipelineContinueHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      'continuation-key': Schema.String.annotate({ description: 'A pipeline continuation key.' }),
      configuration: Schema.String.annotate({
        description: 'A configuration string for the pipeline.',
      }),
      parameters: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String, Schema.Boolean]),
        ).annotate({
          description:
            'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
          jsonSchemaExamples: [{ deploy_prod: true }],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.String.annotate({ description: 'A human-readable message' }),
    }).annotate({ description: 'message response' }),
  ),
})

export const getPipelinePipelineIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'pipeline-id': Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The unique ID of the pipeline.',
        jsonSchemaExamples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
      }),
      errors: Schema.Array(
        Schema.Struct({
          type: Schema.Literals([
            'config',
            'invalid-trigger-setup',
            'config-fetch',
            'timeout',
            'permission',
            'other',
            'trigger-rule',
            'plan',
          ]).annotate({ description: 'The type of error.' }),
          message: Schema.String.annotate({ description: 'A human-readable error message.' }),
        }).annotate({ description: 'An error with a type and message.' }),
      ).annotate({ description: 'A sequence of errors that have occurred within the pipeline.' }),
      project_slug: Schema.String.annotate({
        description: 'The project-slug for the pipeline.',
        jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
      }),
      updated_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'The date and time the pipeline was last updated.' }),
      ),
      number: Schema.Union([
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
        .annotate({ description: 'The number of the pipeline.', jsonSchemaExamples: [25] }),
      trigger_parameters: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Union([
            Schema.String,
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            Schema.Boolean,
            Schema.Struct({}),
          ]),
        ),
      ),
      state: Schema.Literals(['created', 'errored', 'setup-pending', 'setup', 'pending']).annotate({
        description: 'The current state of the pipeline.',
      }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date and time the pipeline was created.' }),
      warnings: Schema.Array(
        Schema.Struct({
          type: Schema.String.annotate({ description: 'The type of warning.' }),
          message: Schema.String.annotate({ description: 'A human-readable warning message.' }),
          description: Schema.String.annotate({
            description: 'A short description of the warning type.',
          }),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A URL with more information about the warning.',
            }),
          ),
        }).annotate({ description: 'A warning with a type and message.' }),
      ).annotate({ description: 'A sequence of warnings that have occurred within the pipeline.' }),
      trigger: Schema.Struct({
        type: Schema.Literals(['scheduled_pipeline', 'explicit', 'api', 'webhook']).annotate({
          description: 'The type of trigger.',
        }),
        received_at: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'The date and time the trigger was received.' }),
        actor: Schema.Struct({
          login: Schema.String.annotate({
            description: 'The login information for the user on the VCS.',
          }),
          avatar_url: Schema.String.annotate({
            description: "URL to the user's avatar on the VCS",
          }),
        }).annotate({ description: 'The user who triggered the Pipeline.' }),
      }).annotate({ description: 'A summary of the trigger.' }),
      vcs: Schema.optionalKey(
        Schema.Struct({
          provider_name: Schema.String.annotate({
            description: 'Name of the VCS provider (e.g. GitHub, Bitbucket).',
            jsonSchemaExamples: ['GitHub'],
          }),
          target_repository_url: Schema.String.annotate({
            description:
              'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
            jsonSchemaExamples: ['https://github.com/CircleCI-Public/api-preview-docs'],
          }),
          branch: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
              jsonSchemaExamples: ['feature/design-new-api'],
            }),
          ),
          review_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The code review id.',
              jsonSchemaExamples: ['123'],
            }),
          ),
          review_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The code review URL.',
              jsonSchemaExamples: ['https://github.com/CircleCI-Public/api-preview-docs/pull/123'],
            }),
          ),
          revision: Schema.String.annotate({
            description: 'The code revision the pipeline ran.',
            jsonSchemaExamples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
          }),
          tag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
              jsonSchemaExamples: ['v3.1.4159'],
            }),
          ),
          commit: Schema.optionalKey(
            Schema.Struct({
              subject: Schema.String.annotate({
                description: 'The subject of the commit message.',
              }),
              body: Schema.String.annotate({ description: 'The body of the commit message.' }),
            }).annotate({ description: 'The latest commit in the pipeline.' }),
          ),
          origin_repository_url: Schema.String.annotate({
            description:
              'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
            jsonSchemaExamples: ['https://github.com/CircleCI-Public/api-preview-docs'],
          }),
        }).annotate({ description: 'VCS information for the pipeline.' }),
      ),
    }).annotate({ description: 'A pipeline response.' }),
  ),
})

export const getPipelinePipelineIdConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'pipeline-id': Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      source: Schema.String.annotate({
        description:
          'The source configuration for the pipeline, before any config compilation has been performed. If there is no config, then this field will be empty.',
      }),
      compiled: Schema.String.annotate({
        description:
          "The compiled configuration for the pipeline, after all orb expansion has been performed. If there were errors processing the pipeline's configuration, then this field may be empty.",
      }),
      'setup-config': Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The setup configuration for the pipeline used for Setup Workflows. If there were errors processing the pipeline's configuration or if setup workflows are not enabled, then this field should not exist",
        }),
      ),
      'compiled-setup-config': Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The compiled setup configuration for the pipeline, after all orb expansion has been performed. If there were errors processing the pipeline's setup workflows, then this field may be empty.",
        }),
      ),
    }).annotate({ description: 'The configuration strings for the pipeline.' }),
  ),
})

export const getPipelinePipelineIdWorkflowHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'pipeline-id': Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ 'page-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      items: Schema.Array(
        Schema.Struct({
          pipeline_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The ID of the pipeline this workflow belongs to.',
            jsonSchemaExamples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
          }),
          canceled_by: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique ID of the workflow.',
          }),
          auto_rerun_number: Schema.optionalKey(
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
              )
              .annotate({
                description:
                  'Present if this workflow was auto-rerun from a previous workflow. The Nth auto-rerun workflow will have auto_rerun_number N',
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
          errored_by: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          tag: Schema.optionalKey(
            Schema.Literal('setup').annotate({
              description: 'Tag used for the workflow',
              jsonSchemaExamples: ['setup'],
            }),
          ),
          status: Schema.Literals([
            'success',
            'running',
            'not_run',
            'failed',
            'error',
            'failing',
            'on_hold',
            'canceled',
            'unauthorized',
          ]).annotate({ description: 'The current status of the workflow.' }),
          started_by: Schema.String.check(Schema.isUUID()),
          max_auto_reruns: Schema.optionalKey(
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
              )
              .annotate({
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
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
          stopped_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date and time the workflow stopped.' }),
        }).annotate({ description: 'A workflow' }),
      ).annotate({ description: 'A list of workflows.' }),
      next_page_token: Schema.String.annotate({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
    }).annotate({ description: 'A list of workflows and associated pagination token.' }),
  ),
})

export const getPipelinePipelineIdValuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ pipeline_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(PipelineValuesSchema),
})

export const getProjectProjectSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      slug: Schema.String.annotate({
        description:
          'Project slug in the form `vcs-slug/org-name/repo-name`. The `/` characters may be URL-escaped. For projects that use GitLab or GitHub App, use `circleci` as the `vcs-slug`, replace `org-name` with the organization ID (found in Organization Settings), and replace `repo-name` with the project ID (found in Project Settings).',
        jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
      }),
      name: Schema.String.annotate({
        description: 'The name of the project',
        jsonSchemaExamples: ['api-preview-docs'],
      }),
      id: Schema.String.check(Schema.isUUID()),
      organization_name: Schema.String.annotate({
        description: 'The name of the organization the project belongs to',
        jsonSchemaExamples: ['CircleCI-Public'],
      }),
      organization_slug: Schema.String.annotate({
        description: 'The slug of the organization the project belongs to',
        jsonSchemaExamples: ['gh/CircleCI-Public'],
      }),
      organization_id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The id of the organization the project belongs to',
        jsonSchemaExamples: ['ec6887ec-7d44-4b31-b468-7e552408ee32'],
      }),
      vcs_info: Schema.Struct({
        vcs_url: Schema.String.annotate({
          description: "URL to the repository hosting the project's code",
          jsonSchemaExamples: ['https://github.com/CircleCI-Public/api-preview-docs'],
        }),
        provider: Schema.Literals(['Bitbucket', 'CircleCI', 'GitHub']).annotate({
          description: 'The VCS provider',
        }),
        default_branch: Schema.String.annotate({ jsonSchemaExamples: ['main'] }),
      }).annotate({ description: 'Information about the VCS that hosts the project source code.' }),
    }).annotate({ description: 'NOTE: The definition of Project is subject to change.' }),
  ),
})

export const deleteProjectProjectSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.String.annotate({ description: 'A human-readable message' }),
    }).annotate({ description: 'message response' }),
  ),
})

export const getProjectProjectSlugCheckoutKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ digest: Schema.optionalKey(Schema.Literals(['sha256', 'md5'])) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      items: Schema.Array(
        Schema.Struct({
          'public-key': Schema.String.annotate({
            description: 'A public SSH key.',
            jsonSchemaExamples: ['ssh-rsa ...'],
          }),
          type: Schema.Literals(['deploy-key', 'github-user-key']).annotate({
            description:
              'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
            jsonSchemaExamples: ['deploy-key'],
          }),
          fingerprint: Schema.String.annotate({
            description: 'An SSH key fingerprint.',
            jsonSchemaExamples: ['c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f'],
          }),
          preferred: Schema.Boolean.annotate({
            description: 'A boolean value that indicates if this key is preferred.',
            jsonSchemaExamples: [true],
          }),
          'created-at': Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The date and time the checkout key was created.',
            jsonSchemaExamples: ['2015-09-21T17:29:21.042Z'],
          }),
        }).annotate({ description: 'A checkout key' }),
      ),
      next_page_token: Schema.String.annotate({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
    }),
  ),
})

export const postProjectProjectSlugCheckoutKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['user-key', 'deploy-key']).annotate({
        description:
          'The type of checkout key to create. This may be either `deploy-key` or `user-key`.',
        jsonSchemaExamples: ['deploy-key'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      'public-key': Schema.String.annotate({
        description: 'A public SSH key.',
        jsonSchemaExamples: ['ssh-rsa ...'],
      }),
      type: Schema.Literals(['deploy-key', 'github-user-key']).annotate({
        description:
          'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
        jsonSchemaExamples: ['deploy-key'],
      }),
      fingerprint: Schema.String.annotate({
        description: 'An SSH key fingerprint.',
        jsonSchemaExamples: ['c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f'],
      }),
      preferred: Schema.Boolean.annotate({
        description: 'A boolean value that indicates if this key is preferred.',
        jsonSchemaExamples: [true],
      }),
      'created-at': Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The date and time the checkout key was created.',
        jsonSchemaExamples: ['2015-09-21T17:29:21.042Z'],
      }),
    }).annotate({ description: 'A checkout key' }),
  ),
})

export const getProjectProjectSlugCheckoutKeyFingerprintHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'project-slug': Schema.String, fingerprint: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      'public-key': Schema.String.annotate({
        description: 'A public SSH key.',
        jsonSchemaExamples: ['ssh-rsa ...'],
      }),
      type: Schema.Literals(['deploy-key', 'github-user-key']).annotate({
        description:
          'The type of checkout key. This may be either `deploy-key` or `github-user-key`.',
        jsonSchemaExamples: ['deploy-key'],
      }),
      fingerprint: Schema.String.annotate({
        description: 'An SSH key fingerprint.',
        jsonSchemaExamples: ['c9:0b:1c:4f:d5:65:56:b9:ad:88:f9:81:2b:37:74:2f'],
      }),
      preferred: Schema.Boolean.annotate({
        description: 'A boolean value that indicates if this key is preferred.',
        jsonSchemaExamples: [true],
      }),
      'created-at': Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The date and time the checkout key was created.',
        jsonSchemaExamples: ['2015-09-21T17:29:21.042Z'],
      }),
    }).annotate({ description: 'A checkout key' }),
  ),
})

export const deleteProjectProjectSlugCheckoutKeyFingerprintHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'project-slug': Schema.String, fingerprint: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.String.annotate({ description: 'A human-readable message' }),
    }).annotate({ description: 'message response' }),
  ),
})

export const getProjectProjectSlugEnvvarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      items: Schema.Array(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name of the environment variable.',
            jsonSchemaExamples: ['foo'],
          }),
          value: Schema.String.annotate({
            description: 'The value of the environment variable.',
            jsonSchemaExamples: ['xxxx1234'],
          }),
          'created-at': Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'The creation timestamp of the environment variable.',
              jsonSchemaExamples: ['#joda/inst 2023-04-14T21:20:14+0000'],
            }),
          ),
        }).annotate({
          description:
            'An environment variable is a map containing a value and an optional timestamp.',
        }),
      ),
      next_page_token: Schema.String.annotate({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
    }),
  ),
})

export const postProjectProjectSlugEnvvarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'The name of the environment variable.',
        jsonSchemaExamples: ['foo'],
      }),
      value: Schema.String.annotate({
        description: 'The value of the environment variable.',
        jsonSchemaExamples: ['xxxx1234'],
      }),
    }).annotate({ description: 'An environment variable request requires a name and a value' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'The name of the environment variable.',
        jsonSchemaExamples: ['foo'],
      }),
      value: Schema.String.annotate({
        description: 'The value of the environment variable.',
        jsonSchemaExamples: ['xxxx1234'],
      }),
      'created-at': Schema.optionalKey(
        Schema.Unknown.annotate({
          description: 'The creation timestamp of the environment variable.',
          jsonSchemaExamples: ['#joda/inst 2023-04-14T21:20:14+0000'],
        }),
      ),
    }).annotate({
      description: 'An environment variable is a map containing a value and an optional timestamp.',
    }),
  ),
})

export const getProjectProjectSlugEnvvarNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'project-slug': Schema.String, name: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'The name of the environment variable.',
        jsonSchemaExamples: ['foo'],
      }),
      value: Schema.String.annotate({
        description: 'The value of the environment variable.',
        jsonSchemaExamples: ['xxxx1234'],
      }),
      'created-at': Schema.optionalKey(
        Schema.Unknown.annotate({
          description: 'The creation timestamp of the environment variable.',
          jsonSchemaExamples: ['#joda/inst 2023-04-14T21:20:14+0000'],
        }),
      ),
    }).annotate({
      description: 'An environment variable is a map containing a value and an optional timestamp.',
    }),
  ),
})

export const deleteProjectProjectSlugEnvvarNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'project-slug': Schema.String, name: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.String.annotate({ description: 'A human-readable message' }),
    }).annotate({ description: 'message response' }),
  ),
})

export const postProjectProjectSlugJobJobNumberCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'job-number': Schema.Unknown, 'project-slug': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.String.annotate({ description: 'A human-readable message' }),
    }).annotate({ description: 'message response' }),
  ),
})

export const getProjectProjectSlugPipelineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      branch: Schema.optionalKey(Schema.String),
      'page-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      items: Schema.Array(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique ID of the pipeline.',
            jsonSchemaExamples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
          }),
          errors: Schema.Array(
            Schema.Struct({
              type: Schema.Literals([
                'config',
                'invalid-trigger-setup',
                'config-fetch',
                'timeout',
                'permission',
                'other',
                'trigger-rule',
                'plan',
              ]).annotate({ description: 'The type of error.' }),
              message: Schema.String.annotate({ description: 'A human-readable error message.' }),
            }).annotate({ description: 'An error with a type and message.' }),
          ).annotate({
            description: 'A sequence of errors that have occurred within the pipeline.',
          }),
          project_slug: Schema.String.annotate({
            description: 'The project-slug for the pipeline.',
            jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
          }),
          updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The date and time the pipeline was last updated.' }),
          ),
          number: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'The number of the pipeline.', jsonSchemaExamples: [25] }),
          trigger_parameters: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([
                Schema.String,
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                Schema.Boolean,
                Schema.Struct({}),
              ]),
            ),
          ),
          state: Schema.Literals([
            'created',
            'errored',
            'setup-pending',
            'setup',
            'pending',
          ]).annotate({ description: 'The current state of the pipeline.' }),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date and time the pipeline was created.' }),
          warnings: Schema.Array(
            Schema.Struct({
              type: Schema.String.annotate({ description: 'The type of warning.' }),
              message: Schema.String.annotate({ description: 'A human-readable warning message.' }),
              description: Schema.String.annotate({
                description: 'A short description of the warning type.',
              }),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A URL with more information about the warning.',
                }),
              ),
            }).annotate({ description: 'A warning with a type and message.' }),
          ).annotate({
            description: 'A sequence of warnings that have occurred within the pipeline.',
          }),
          trigger: Schema.Struct({
            type: Schema.Literals(['scheduled_pipeline', 'explicit', 'api', 'webhook']).annotate({
              description: 'The type of trigger.',
            }),
            received_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The date and time the trigger was received.' }),
            actor: Schema.Struct({
              login: Schema.String.annotate({
                description: 'The login information for the user on the VCS.',
              }),
              avatar_url: Schema.String.annotate({
                description: "URL to the user's avatar on the VCS",
              }),
            }).annotate({ description: 'The user who triggered the Pipeline.' }),
          }).annotate({ description: 'A summary of the trigger.' }),
          vcs: Schema.optionalKey(
            Schema.Struct({
              provider_name: Schema.String.annotate({
                description: 'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                jsonSchemaExamples: ['GitHub'],
              }),
              target_repository_url: Schema.String.annotate({
                description:
                  'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                jsonSchemaExamples: ['https://github.com/CircleCI-Public/api-preview-docs'],
              }),
              branch: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                  jsonSchemaExamples: ['feature/design-new-api'],
                }),
              ),
              review_id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The code review id.',
                  jsonSchemaExamples: ['123'],
                }),
              ),
              review_url: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The code review URL.',
                  jsonSchemaExamples: [
                    'https://github.com/CircleCI-Public/api-preview-docs/pull/123',
                  ],
                }),
              ),
              revision: Schema.String.annotate({
                description: 'The code revision the pipeline ran.',
                jsonSchemaExamples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
              }),
              tag: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                  jsonSchemaExamples: ['v3.1.4159'],
                }),
              ),
              commit: Schema.optionalKey(
                Schema.Struct({
                  subject: Schema.String.annotate({
                    description: 'The subject of the commit message.',
                  }),
                  body: Schema.String.annotate({ description: 'The body of the commit message.' }),
                }).annotate({ description: 'The latest commit in the pipeline.' }),
              ),
              origin_repository_url: Schema.String.annotate({
                description:
                  'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                jsonSchemaExamples: ['https://github.com/CircleCI-Public/api-preview-docs'],
              }),
            }).annotate({ description: 'VCS information for the pipeline.' }),
          ),
        }).annotate({ description: 'A pipeline response.' }),
      ),
      next_page_token: Schema.String.annotate({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
    }).annotate({ description: 'List of pipelines' }),
  ),
})

export const postProjectProjectSlugPipelineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      branch: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
          jsonSchemaExamples: ['feature/design-new-api'],
        }),
      ),
      tag: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
          jsonSchemaExamples: ['v3.1.4159'],
        }),
      ),
      parameters: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String, Schema.Boolean]),
        ).annotate({
          description:
            'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
          jsonSchemaExamples: [{ deploy_prod: true }],
        }),
      ),
    }).annotate({ description: 'The information you can supply when triggering a pipeline.' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The unique ID of the pipeline.',
        jsonSchemaExamples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
      }),
      state: Schema.Literals(['created', 'errored', 'setup-pending', 'setup', 'pending']).annotate({
        description: 'The current state of the pipeline.',
      }),
      number: Schema.Union([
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
        .annotate({ description: 'The number of the pipeline.', jsonSchemaExamples: [25] }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date and time the pipeline was created.' }),
    }).annotate({ description: 'A pipeline creation response.' }),
  ),
})

export const getProjectProjectSlugPipelineMineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ 'page-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      items: Schema.Array(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique ID of the pipeline.',
            jsonSchemaExamples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
          }),
          errors: Schema.Array(
            Schema.Struct({
              type: Schema.Literals([
                'config',
                'invalid-trigger-setup',
                'config-fetch',
                'timeout',
                'permission',
                'other',
                'trigger-rule',
                'plan',
              ]).annotate({ description: 'The type of error.' }),
              message: Schema.String.annotate({ description: 'A human-readable error message.' }),
            }).annotate({ description: 'An error with a type and message.' }),
          ).annotate({
            description: 'A sequence of errors that have occurred within the pipeline.',
          }),
          project_slug: Schema.String.annotate({
            description: 'The project-slug for the pipeline.',
            jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
          }),
          updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The date and time the pipeline was last updated.' }),
          ),
          number: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'The number of the pipeline.', jsonSchemaExamples: [25] }),
          trigger_parameters: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([
                Schema.String,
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                Schema.Boolean,
                Schema.Struct({}),
              ]),
            ),
          ),
          state: Schema.Literals([
            'created',
            'errored',
            'setup-pending',
            'setup',
            'pending',
          ]).annotate({ description: 'The current state of the pipeline.' }),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date and time the pipeline was created.' }),
          warnings: Schema.Array(
            Schema.Struct({
              type: Schema.String.annotate({ description: 'The type of warning.' }),
              message: Schema.String.annotate({ description: 'A human-readable warning message.' }),
              description: Schema.String.annotate({
                description: 'A short description of the warning type.',
              }),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A URL with more information about the warning.',
                }),
              ),
            }).annotate({ description: 'A warning with a type and message.' }),
          ).annotate({
            description: 'A sequence of warnings that have occurred within the pipeline.',
          }),
          trigger: Schema.Struct({
            type: Schema.Literals(['scheduled_pipeline', 'explicit', 'api', 'webhook']).annotate({
              description: 'The type of trigger.',
            }),
            received_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The date and time the trigger was received.' }),
            actor: Schema.Struct({
              login: Schema.String.annotate({
                description: 'The login information for the user on the VCS.',
              }),
              avatar_url: Schema.String.annotate({
                description: "URL to the user's avatar on the VCS",
              }),
            }).annotate({ description: 'The user who triggered the Pipeline.' }),
          }).annotate({ description: 'A summary of the trigger.' }),
          vcs: Schema.optionalKey(
            Schema.Struct({
              provider_name: Schema.String.annotate({
                description: 'Name of the VCS provider (e.g. GitHub, Bitbucket).',
                jsonSchemaExamples: ['GitHub'],
              }),
              target_repository_url: Schema.String.annotate({
                description:
                  'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
                jsonSchemaExamples: ['https://github.com/CircleCI-Public/api-preview-docs'],
              }),
              branch: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
                  jsonSchemaExamples: ['feature/design-new-api'],
                }),
              ),
              review_id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The code review id.',
                  jsonSchemaExamples: ['123'],
                }),
              ),
              review_url: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The code review URL.',
                  jsonSchemaExamples: [
                    'https://github.com/CircleCI-Public/api-preview-docs/pull/123',
                  ],
                }),
              ),
              revision: Schema.String.annotate({
                description: 'The code revision the pipeline ran.',
                jsonSchemaExamples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
              }),
              tag: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
                  jsonSchemaExamples: ['v3.1.4159'],
                }),
              ),
              commit: Schema.optionalKey(
                Schema.Struct({
                  subject: Schema.String.annotate({
                    description: 'The subject of the commit message.',
                  }),
                  body: Schema.String.annotate({ description: 'The body of the commit message.' }),
                }).annotate({ description: 'The latest commit in the pipeline.' }),
              ),
              origin_repository_url: Schema.String.annotate({
                description:
                  'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
                jsonSchemaExamples: ['https://github.com/CircleCI-Public/api-preview-docs'],
              }),
            }).annotate({ description: 'VCS information for the pipeline.' }),
          ),
        }).annotate({ description: 'A pipeline response.' }),
      ),
      next_page_token: Schema.String.annotate({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
    }).annotate({ description: 'List of pipelines' }),
  ),
})

export const getProjectProjectSlugPipelinePipelineNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'project-slug': Schema.String, 'pipeline-number': Schema.Unknown }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The unique ID of the pipeline.',
        jsonSchemaExamples: ['5034460f-c7c4-4c43-9457-de07e2029e7b'],
      }),
      errors: Schema.Array(
        Schema.Struct({
          type: Schema.Literals([
            'config',
            'invalid-trigger-setup',
            'config-fetch',
            'timeout',
            'permission',
            'other',
            'trigger-rule',
            'plan',
          ]).annotate({ description: 'The type of error.' }),
          message: Schema.String.annotate({ description: 'A human-readable error message.' }),
        }).annotate({ description: 'An error with a type and message.' }),
      ).annotate({ description: 'A sequence of errors that have occurred within the pipeline.' }),
      project_slug: Schema.String.annotate({
        description: 'The project-slug for the pipeline.',
        jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
      }),
      updated_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'The date and time the pipeline was last updated.' }),
      ),
      number: Schema.Union([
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
        .annotate({ description: 'The number of the pipeline.', jsonSchemaExamples: [25] }),
      trigger_parameters: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Union([
            Schema.String,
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            Schema.Boolean,
            Schema.Struct({}),
          ]),
        ),
      ),
      state: Schema.Literals(['created', 'errored', 'setup-pending', 'setup', 'pending']).annotate({
        description: 'The current state of the pipeline.',
      }),
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date and time the pipeline was created.' }),
      warnings: Schema.Array(
        Schema.Struct({
          type: Schema.String.annotate({ description: 'The type of warning.' }),
          message: Schema.String.annotate({ description: 'A human-readable warning message.' }),
          description: Schema.String.annotate({
            description: 'A short description of the warning type.',
          }),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A URL with more information about the warning.',
            }),
          ),
        }).annotate({ description: 'A warning with a type and message.' }),
      ).annotate({ description: 'A sequence of warnings that have occurred within the pipeline.' }),
      trigger: Schema.Struct({
        type: Schema.Literals(['scheduled_pipeline', 'explicit', 'api', 'webhook']).annotate({
          description: 'The type of trigger.',
        }),
        received_at: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'The date and time the trigger was received.' }),
        actor: Schema.Struct({
          login: Schema.String.annotate({
            description: 'The login information for the user on the VCS.',
          }),
          avatar_url: Schema.String.annotate({
            description: "URL to the user's avatar on the VCS",
          }),
        }).annotate({ description: 'The user who triggered the Pipeline.' }),
      }).annotate({ description: 'A summary of the trigger.' }),
      vcs: Schema.optionalKey(
        Schema.Struct({
          provider_name: Schema.String.annotate({
            description: 'Name of the VCS provider (e.g. GitHub, Bitbucket).',
            jsonSchemaExamples: ['GitHub'],
          }),
          target_repository_url: Schema.String.annotate({
            description:
              'URL for the repository the trigger targets (i.e. the repository where the PR will be merged). For fork-PR pipelines, this is the URL to the parent repo. For other pipelines, the `origin_` and `target_repository_url`s will be the same.',
            jsonSchemaExamples: ['https://github.com/CircleCI-Public/api-preview-docs'],
          }),
          branch: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The branch where the pipeline ran. The HEAD commit on this branch was used for the pipeline. Note that `branch` and `tag` are mutually exclusive. To trigger a pipeline for a PR by number use `pull/<number>/head` for the PR ref or `pull/<number>/merge` for the merge ref (GitHub only).',
              jsonSchemaExamples: ['feature/design-new-api'],
            }),
          ),
          review_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The code review id.',
              jsonSchemaExamples: ['123'],
            }),
          ),
          review_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The code review URL.',
              jsonSchemaExamples: ['https://github.com/CircleCI-Public/api-preview-docs/pull/123'],
            }),
          ),
          revision: Schema.String.annotate({
            description: 'The code revision the pipeline ran.',
            jsonSchemaExamples: ['f454a02b5d10fcccfd7d9dd7608a76d6493a98b4'],
          }),
          tag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The tag used by the pipeline. The commit that this tag points to was used for the pipeline. Note that `branch` and `tag` are mutually exclusive.',
              jsonSchemaExamples: ['v3.1.4159'],
            }),
          ),
          commit: Schema.optionalKey(
            Schema.Struct({
              subject: Schema.String.annotate({
                description: 'The subject of the commit message.',
              }),
              body: Schema.String.annotate({ description: 'The body of the commit message.' }),
            }).annotate({ description: 'The latest commit in the pipeline.' }),
          ),
          origin_repository_url: Schema.String.annotate({
            description:
              'URL for the repository where the trigger originated. For fork-PR pipelines, this is the URL to the fork. For other pipelines the `origin_` and `target_repository_url`s will be the same.',
            jsonSchemaExamples: ['https://github.com/CircleCI-Public/api-preview-docs'],
          }),
        }).annotate({ description: 'VCS information for the pipeline.' }),
      ),
    }).annotate({ description: 'A pipeline response.' }),
  ),
})

export const getProjectProjectSlugScheduleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ 'page-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      items: Schema.Array(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique ID of the schedule.',
          }),
          timetable: Schema.Union([
            Schema.Struct({
              'per-hour': Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
              }),
              'hours-of-day': Schema.Array(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Hour in a day in UTC, value must be between 0 and 24',
                }),
              ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
              'days-of-week': Schema.Array(
                Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
                  description: 'Day in a week, in three letters format',
                }),
              ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
              'days-of-month': Schema.optionalKey(
                Schema.Array(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Day in a month, between 1 and 31.',
                  }),
                ).annotate({
                  description:
                    'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
                }),
              ),
              months: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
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
                  ]).annotate({ description: 'Month, in three letters format.' }),
                ).annotate({ description: 'Months in which the schedule triggers.' }),
              ),
            }),
            Schema.Struct({
              'per-hour': Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Number of times a schedule triggers per hour, value must be between 1 and 60',
              }),
              'hours-of-day': Schema.Array(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Hour in a day in UTC, value must be between 0 and 24',
                }),
              ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
              'days-of-month': Schema.Array(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Day in a month, between 1 and 31.',
                }),
              ).annotate({
                description:
                  'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
              }),
              'days-of-week': Schema.optionalKey(
                Schema.Array(
                  Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
                    description: 'Day in a week, in three letters format',
                  }),
                ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
              ),
              months: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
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
                  ]).annotate({ description: 'Month, in three letters format.' }),
                ).annotate({ description: 'Months in which the schedule triggers.' }),
              ),
            }),
          ]).annotate({ description: 'Timetable that specifies when a schedule triggers.' }),
          'updated-at': Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date and time the pipeline was last updated.' }),
          name: Schema.String.annotate({ description: 'Name of the schedule.' }),
          'created-at': Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date and time the pipeline was created.' }),
          'project-slug': Schema.String.annotate({
            description: 'The project-slug for the schedule',
            jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
          }),
          parameters: Schema.Record(
            Schema.String,
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String, Schema.Boolean]),
          ).annotate({
            description:
              'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
            jsonSchemaExamples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
          }),
          actor: Schema.Struct({
            avatar_url: Schema.String.annotate({
              description: "URL to the user's avatar on the VCS",
            }),
            id: Schema.String.check(Schema.isUUID()).annotate({
              description: 'The unique ID of the user.',
            }),
            login: Schema.String.annotate({
              description: 'The login information for the user on the VCS.',
            }),
            name: Schema.String.annotate({ description: 'The name of the user.' }),
          }).annotate({
            description: 'The attribution actor who will run the scheduled pipeline.',
          }),
          description: Schema.String.annotate({ description: 'Description of the schedule.' }),
        }).annotate({ description: 'A schedule response' }),
      ),
      next_page_token: Schema.String.annotate({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
    }).annotate({ description: 'A sequence of schedules' }),
  ),
})

export const postProjectProjectSlugScheduleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ 'project-slug': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.annotate({ description: 'Name of the schedule.' }),
      timetable: Schema.Union([
        Schema.Struct({
          'per-hour': Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Number of times a schedule triggers per hour, value must be between 1 and 60',
          }),
          'hours-of-day': Schema.Array(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Hour in a day in UTC, value must be between 0 and 24',
            }),
          ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
          'days-of-week': Schema.Array(
            Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
              description: 'Day in a week, in three letters format',
            }),
          ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
          'days-of-month': Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Day in a month, between 1 and 31.',
              }),
            ).annotate({
              description:
                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
            }),
          ),
          months: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              ]).annotate({ description: 'Month, in three letters format.' }),
            ).annotate({ description: 'Months in which the schedule triggers.' }),
          ),
        }),
        Schema.Struct({
          'per-hour': Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Number of times a schedule triggers per hour, value must be between 1 and 60',
          }),
          'hours-of-day': Schema.Array(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Hour in a day in UTC, value must be between 0 and 24',
            }),
          ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
          'days-of-month': Schema.Array(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Day in a month, between 1 and 31.',
            }),
          ).annotate({
            description:
              'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
          }),
          'days-of-week': Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
                description: 'Day in a week, in three letters format',
              }),
            ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
          ),
          months: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              ]).annotate({ description: 'Month, in three letters format.' }),
            ).annotate({ description: 'Months in which the schedule triggers.' }),
          ),
        }),
      ]).annotate({ description: 'Timetable that specifies when a schedule triggers.' }),
      'attribution-actor': Schema.Literals(['current', 'system']).annotate({
        description: 'The attribution-actor of the scheduled pipeline.',
        jsonSchemaExamples: ['current'],
      }),
      parameters: Schema.Record(
        Schema.String,
        Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String, Schema.Boolean]),
      ).annotate({
        description:
          'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
        jsonSchemaExamples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
      }),
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'Description of the schedule.' }),
      ),
    }).annotate({ description: 'The parameters for a create schedule request' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The unique ID of the schedule.',
      }),
      timetable: Schema.Union([
        Schema.Struct({
          'per-hour': Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Number of times a schedule triggers per hour, value must be between 1 and 60',
          }),
          'hours-of-day': Schema.Array(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Hour in a day in UTC, value must be between 0 and 24',
            }),
          ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
          'days-of-week': Schema.Array(
            Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
              description: 'Day in a week, in three letters format',
            }),
          ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
          'days-of-month': Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Day in a month, between 1 and 31.',
              }),
            ).annotate({
              description:
                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
            }),
          ),
          months: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              ]).annotate({ description: 'Month, in three letters format.' }),
            ).annotate({ description: 'Months in which the schedule triggers.' }),
          ),
        }),
        Schema.Struct({
          'per-hour': Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Number of times a schedule triggers per hour, value must be between 1 and 60',
          }),
          'hours-of-day': Schema.Array(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Hour in a day in UTC, value must be between 0 and 24',
            }),
          ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
          'days-of-month': Schema.Array(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Day in a month, between 1 and 31.',
            }),
          ).annotate({
            description:
              'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
          }),
          'days-of-week': Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
                description: 'Day in a week, in three letters format',
              }),
            ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
          ),
          months: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              ]).annotate({ description: 'Month, in three letters format.' }),
            ).annotate({ description: 'Months in which the schedule triggers.' }),
          ),
        }),
      ]).annotate({ description: 'Timetable that specifies when a schedule triggers.' }),
      'updated-at': Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date and time the pipeline was last updated.' }),
      name: Schema.String.annotate({ description: 'Name of the schedule.' }),
      'created-at': Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date and time the pipeline was created.' }),
      'project-slug': Schema.String.annotate({
        description: 'The project-slug for the schedule',
        jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
      }),
      parameters: Schema.Record(
        Schema.String,
        Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String, Schema.Boolean]),
      ).annotate({
        description:
          'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
        jsonSchemaExamples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
      }),
      actor: Schema.Struct({
        avatar_url: Schema.String.annotate({ description: "URL to the user's avatar on the VCS" }),
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'The unique ID of the user.',
        }),
        login: Schema.String.annotate({
          description: 'The login information for the user on the VCS.',
        }),
        name: Schema.String.annotate({ description: 'The name of the user.' }),
      }).annotate({ description: 'The attribution actor who will run the scheduled pipeline.' }),
      description: Schema.String.annotate({ description: 'Description of the schedule.' }),
    }).annotate({ description: 'A schedule response' }),
  ),
})

export const getProjectProviderOrganizationProjectSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider: Schema.Literals(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
      organization: Schema.String,
      project: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectSettingsSchema),
})

export const patchProjectProviderOrganizationProjectSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider: Schema.Literals(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
      organization: Schema.String,
      project: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(ProjectSettingsSchema),
  response: Schema.toStandardSchemaV1(ProjectSettingsSchema),
})

export const postProjectProviderOrganizationProjectPipelineRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      provider: Schema.Literals(['github', 'gh', 'bitbucket', 'bb', 'circleci']),
      organization: Schema.String,
      project: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(TriggerPipelineRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([PipelineNotTriggeredResponseSchema, PipelineTriggeredResponseSchema]),
  ),
})

export const getScheduleScheduleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'schedule-id': Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The unique ID of the schedule.',
      }),
      timetable: Schema.Union([
        Schema.Struct({
          'per-hour': Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Number of times a schedule triggers per hour, value must be between 1 and 60',
          }),
          'hours-of-day': Schema.Array(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Hour in a day in UTC, value must be between 0 and 24',
            }),
          ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
          'days-of-week': Schema.Array(
            Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
              description: 'Day in a week, in three letters format',
            }),
          ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
          'days-of-month': Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Day in a month, between 1 and 31.',
              }),
            ).annotate({
              description:
                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
            }),
          ),
          months: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              ]).annotate({ description: 'Month, in three letters format.' }),
            ).annotate({ description: 'Months in which the schedule triggers.' }),
          ),
        }),
        Schema.Struct({
          'per-hour': Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Number of times a schedule triggers per hour, value must be between 1 and 60',
          }),
          'hours-of-day': Schema.Array(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Hour in a day in UTC, value must be between 0 and 24',
            }),
          ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
          'days-of-month': Schema.Array(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Day in a month, between 1 and 31.',
            }),
          ).annotate({
            description:
              'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
          }),
          'days-of-week': Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
                description: 'Day in a week, in three letters format',
              }),
            ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
          ),
          months: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              ]).annotate({ description: 'Month, in three letters format.' }),
            ).annotate({ description: 'Months in which the schedule triggers.' }),
          ),
        }),
      ]).annotate({ description: 'Timetable that specifies when a schedule triggers.' }),
      'updated-at': Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date and time the pipeline was last updated.' }),
      name: Schema.String.annotate({ description: 'Name of the schedule.' }),
      'created-at': Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date and time the pipeline was created.' }),
      'project-slug': Schema.String.annotate({
        description: 'The project-slug for the schedule',
        jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
      }),
      parameters: Schema.Record(
        Schema.String,
        Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String, Schema.Boolean]),
      ).annotate({
        description:
          'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
        jsonSchemaExamples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
      }),
      actor: Schema.Struct({
        avatar_url: Schema.String.annotate({ description: "URL to the user's avatar on the VCS" }),
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'The unique ID of the user.',
        }),
        login: Schema.String.annotate({
          description: 'The login information for the user on the VCS.',
        }),
        name: Schema.String.annotate({ description: 'The name of the user.' }),
      }).annotate({ description: 'The attribution actor who will run the scheduled pipeline.' }),
      description: Schema.String.annotate({ description: 'Description of the schedule.' }),
    }).annotate({ description: 'A schedule response' }),
  ),
})

export const deleteScheduleScheduleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'schedule-id': Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.String.annotate({ description: 'A human-readable message' }),
    }).annotate({ description: 'message response' }),
  ),
})

export const patchScheduleScheduleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ 'schedule-id': Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'Description of the schedule.' }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the schedule.' })),
      timetable: Schema.optionalKey(
        Schema.Struct({
          'per-hour': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Number of times a schedule triggers per hour, value must be between 1 and 60',
            }),
          ),
          'hours-of-day': Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Hour in a day in UTC, value must be between 0 and 24',
              }),
            ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
          ),
          'days-of-week': Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
                description: 'Day in a week, in three letters format',
              }),
            ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
          ),
          'days-of-month': Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Day in a month, between 1 and 31.',
              }),
            ).annotate({
              description:
                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
            }),
          ),
          months: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              ]).annotate({ description: 'Month, in three letters format.' }),
            ).annotate({ description: 'Months in which the schedule triggers.' }),
          ),
        }).annotate({ description: 'Timetable that specifies when a schedule triggers.' }),
      ),
      'attribution-actor': Schema.optionalKey(
        Schema.Literals(['current', 'system']).annotate({
          description: 'The attribution-actor of the scheduled pipeline.',
          jsonSchemaExamples: ['current'],
        }),
      ),
      parameters: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String, Schema.Boolean]),
        ).annotate({
          description:
            'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
          jsonSchemaExamples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
        }),
      ),
    }).annotate({ description: 'The parameters for an update schedule request' }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The unique ID of the schedule.',
      }),
      timetable: Schema.Union([
        Schema.Struct({
          'per-hour': Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Number of times a schedule triggers per hour, value must be between 1 and 60',
          }),
          'hours-of-day': Schema.Array(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Hour in a day in UTC, value must be between 0 and 24',
            }),
          ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
          'days-of-week': Schema.Array(
            Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
              description: 'Day in a week, in three letters format',
            }),
          ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
          'days-of-month': Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Day in a month, between 1 and 31.',
              }),
            ).annotate({
              description:
                'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
            }),
          ),
          months: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              ]).annotate({ description: 'Month, in three letters format.' }),
            ).annotate({ description: 'Months in which the schedule triggers.' }),
          ),
        }),
        Schema.Struct({
          'per-hour': Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Number of times a schedule triggers per hour, value must be between 1 and 60',
          }),
          'hours-of-day': Schema.Array(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Hour in a day in UTC, value must be between 0 and 24',
            }),
          ).annotate({ description: 'Hours in a day in which the schedule triggers.' }),
          'days-of-month': Schema.Array(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Day in a month, between 1 and 31.',
            }),
          ).annotate({
            description:
              'Days in a month in which the schedule triggers. This is mutually exclusive with days in a week.',
          }),
          'days-of-week': Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['TUE', 'SAT', 'SUN', 'MON', 'THU', 'WED', 'FRI']).annotate({
                description: 'Day in a week, in three letters format',
              }),
            ).annotate({ description: 'Days in a week in which the schedule triggers.' }),
          ),
          months: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              ]).annotate({ description: 'Month, in three letters format.' }),
            ).annotate({ description: 'Months in which the schedule triggers.' }),
          ),
        }),
      ]).annotate({ description: 'Timetable that specifies when a schedule triggers.' }),
      'updated-at': Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date and time the pipeline was last updated.' }),
      name: Schema.String.annotate({ description: 'Name of the schedule.' }),
      'created-at': Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The date and time the pipeline was created.' }),
      'project-slug': Schema.String.annotate({
        description: 'The project-slug for the schedule',
        jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
      }),
      parameters: Schema.Record(
        Schema.String,
        Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String, Schema.Boolean]),
      ).annotate({
        description:
          'Pipeline parameters represented as key-value pairs. Must contain branch or tag.',
        jsonSchemaExamples: [{ deploy_prod: true, branch: 'feature/design-new-api' }],
      }),
      actor: Schema.Struct({
        avatar_url: Schema.String.annotate({ description: "URL to the user's avatar on the VCS" }),
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'The unique ID of the user.',
        }),
        login: Schema.String.annotate({
          description: 'The login information for the user on the VCS.',
        }),
        name: Schema.String.annotate({ description: 'The name of the user.' }),
      }).annotate({ description: 'The attribution actor who will run the scheduled pipeline.' }),
      description: Schema.String.annotate({ description: 'Description of the schedule.' }),
    }).annotate({ description: 'A schedule response' }),
  ),
})

export const getUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      avatar_url: Schema.String.annotate({ description: "URL to the user's avatar on the VCS" }),
      id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The unique ID of the user.',
      }),
      login: Schema.String.annotate({
        description: 'The login information for the user on the VCS.',
      }),
      name: Schema.String.annotate({ description: 'The name of the user.' }),
    }),
  ),
})

export const postWorkflowIdApproveApprovalRequestIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      approval_request_id: Schema.String.check(Schema.isUUID()),
      id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.String.annotate({ description: 'A human-readable message' }),
    }).annotate({ description: 'message response' }),
  ),
})

export const postWorkflowIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message: Schema.String.annotate({ description: 'A human-readable message' }),
    }).annotate({ description: 'message response' }),
  ),
})

export const getWorkflowIdJobHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      items: Schema.Array(
        Schema.Struct({
          canceled_by: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The unique ID of the user.',
            }),
          ),
          dependencies: Schema.Array(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The unique ID of the job.',
            }),
          ).annotate({
            description:
              'A sequence of the unique job IDs for the jobs that this job depends upon in the workflow.',
          }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The number of the job.', jsonSchemaExamples: [1] }),
          ),
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The unique ID of the job.',
          }),
          started_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The date and time the job started.' }),
          name: Schema.String.annotate({ description: 'The name of the job.' }),
          approved_by: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The unique ID of the user.',
            }),
          ),
          project_slug: Schema.String.annotate({
            description: 'The project-slug for the job.',
            jsonSchemaExamples: ['gh/CircleCI-Public/api-preview-docs'],
          }),
          status: Schema.Literals([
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
          ]).annotate({ description: 'The current status of the job.' }),
          type: Schema.Literals(['build', 'approval']).annotate({
            description: 'The type of job.',
          }),
          requires: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Array(
                Schema.Literals(['success', 'not_run', 'failed', 'canceled', 'unauthorized']),
              ).annotate({
                description:
                  'A sequence of statuses that the job must have one of to satisfy a dependency.',
              }),
            ).annotate({
              description:
                'A sequence of the unique jobs and required statuses that this job depends upon in the workflow.',
              jsonSchemaExamples: [
                {
                  'd212e286-9962-4ed7-92e2-8699622ed720': ['success'],
                  '74be7583-44de-42a6-be75-8344de52a6f2': ['failed', 'canceled'],
                  'a3349b77-90f7-4a39-b49b-7790f7da3943': ['success', 'failed', 'canceled'],
                },
              ],
            }),
          ),
          stopped_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The time when the job stopped.' }),
          ),
          approval_request_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The unique ID of the job.',
            }),
          ),
        }).annotate({ description: 'Job' }),
      ),
      next_page_token: Schema.String.annotate({
        description:
          'A token to pass as a `page-token` query parameter to return the next page of results.',
      }),
    }),
  ),
})

export const postWorkflowIdRerunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      enable_ssh: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether to enable SSH access for the triggering user on the newly-rerun job. Requires the jobs parameter to be used and so is mutually exclusive with the from_failed parameter.',
          jsonSchemaExamples: [false],
        }),
      ),
      from_failed: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether to rerun the workflow from the failed job. Mutually exclusive with the jobs parameter.',
          jsonSchemaExamples: [false],
        }),
      ),
      jobs: Schema.optionalKey(
        Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
          description: 'A list of job IDs to rerun.',
          jsonSchemaExamples: [
            ['c65b68ef-e73b-4bf2-be9a-7a322a9df150', '5e957edd-5e8c-4985-9178-5d0d69561822'],
          ],
        }),
      ),
      sparse_tree: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Completes rerun using sparse trees logic, an optimization for workflows that have disconnected subgraphs. Requires jobs parameter and so is mutually exclusive with the from_failed parameter.',
          jsonSchemaExamples: [false],
        }),
      ),
    }).annotate({
      description: 'The information you can supply when rerunning a workflow.',
      jsonSchemaExamples: [{ enable_ssh: true, jobs: ['c65b68ef-e73b-4bf2-be9a-7a322a9df150'] }],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      workflow_id: Schema.String.check(Schema.isUUID()).annotate({
        description: 'The ID of the newly-created workflow.',
        jsonSchemaExamples: ['0e53027b-521a-4c40-9042-47e72b3c63a3'],
      }),
    }).annotate({ description: 'A response to rerunning a workflow' }),
  ),
})

export const getWorkflowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(WorkflowSchema),
})

export const getOrgOrgIDOidcCustomClaimsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ClaimResponseSchema),
})

export const deleteOrgOrgIDOidcCustomClaimsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ claims: Schema.String })),
  response: Schema.toStandardSchemaV1(ClaimResponseSchema),
})

export const patchOrgOrgIDOidcCustomClaimsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(PatchClaimsRequestSchema),
  response: Schema.toStandardSchemaV1(ClaimResponseSchema),
})

export const getOrgOrgIDProjectProjectIDOidcCustomClaimsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orgID: Schema.String.check(Schema.isUUID()),
      projectID: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClaimResponseSchema),
})

export const deleteOrgOrgIDProjectProjectIDOidcCustomClaimsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orgID: Schema.String.check(Schema.isUUID()),
      projectID: Schema.String.check(Schema.isUUID()),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ claims: Schema.String })),
  response: Schema.toStandardSchemaV1(ClaimResponseSchema),
})

export const patchOrgOrgIDProjectProjectIDOidcCustomClaimsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      orgID: Schema.String.check(Schema.isUUID()),
      projectID: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchClaimsRequestSchema),
  response: Schema.toStandardSchemaV1(ClaimResponseSchema),
})

export const getOwnerOwnerIDContextContextDecisionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ownerID: Schema.String, context: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      before: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      branch: Schema.optionalKey(Schema.String),
      project_id: Schema.optionalKey(Schema.String),
      build_number: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DecisionLogSchema)),
})

export const postOwnerOwnerIDContextContextDecisionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ownerID: Schema.String, context: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ input: Schema.String, metadata: Schema.optionalKey(Schema.Struct({})) }),
  ),
  response: Schema.toStandardSchemaV1(DecisionSchema),
})

export const getOwnerOwnerIDContextContextDecisionSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ownerID: Schema.String, context: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DecisionSettingsSchema),
})

export const patchOwnerOwnerIDContextContextDecisionSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ownerID: Schema.String, context: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(DecisionSettingsSchema),
  response: Schema.toStandardSchemaV1(DecisionSettingsSchema),
})

export const getOwnerOwnerIDContextContextDecisionDecisionIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ownerID: Schema.String, context: Schema.String, decisionID: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DecisionLogSchema),
})

export const getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ownerID: Schema.String, context: Schema.String, decisionID: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(PolicyBundleSchema),
})

export const getOwnerOwnerIDContextContextPolicyBundleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ownerID: Schema.String, context: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(PolicyBundleSchema),
})

export const postOwnerOwnerIDContextContextPolicyBundleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ownerID: Schema.String, context: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      dry: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(BundlePayloadSchema),
  response: Schema.toStandardSchemaV1(BundleDiffSchema),
})

export const getOwnerOwnerIDContextContextPolicyBundlePolicyNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ownerID: Schema.String, context: Schema.String, policyName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(PolicySchema),
})

export const getContextHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'owner-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      'owner-slug': Schema.optionalKey(Schema.String),
      'owner-type': Schema.optionalKey(Schema.Literals(['account', 'organization'])),
      'page-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContextListSchema),
})

export const postContextHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ContextCreatedSchema),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'The unique ID of the context.',
        }),
        name: Schema.String.annotate({ description: 'The user-defined name of the context.' }),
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
})

export const getContextContextIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ context_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(ContextSchema),
})

export const deleteContextContextIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ context_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(DeleteContextResponseSchema),
})

export const getContextContextIdEnvironmentVariableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ context_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ 'page-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(EnvVarListSchema),
})

export const putContextContextIdEnvironmentVariableEnvVarNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      context_id: Schema.String.check(Schema.isUUID()),
      env_var_name: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        value: Schema.String.annotate({
          description: 'The value of the environment variable',
          jsonSchemaExamples: ['some-secret-value'],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['value'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(UpdateEnvVarSchema),
})

export const deleteContextContextIdEnvironmentVariableEnvVarNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      context_id: Schema.String.check(Schema.isUUID()),
      env_var_name: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteEnvVarSchema),
})

export const getContextContextIdRestrictionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ context_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(ContextProjectRestrictionsListSchema),
})

export const postContextContextIdRestrictionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ context_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        restriction_type: Schema.optionalKey(
          Schema.Literals(['project', 'expression', 'group']).annotate({
            description: 'Type of the restriction.',
          }),
        ),
        restriction_value: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Value used to evaluate the restriction. If the `restriction_type`\nis `project`, this will be the project UUID. If the `restriction_type`\nis `expression`, this will be the expression rule.\n',
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['restriction_type', 'restriction_value'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(RestrictionCreatedSchema),
})

export const deleteContextContextIdRestrictionsRestrictionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      context_id: Schema.String.check(Schema.isUUID()),
      restriction_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(RestrictionDeletedSchema),
})

export const getOrganizationsOrgIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      'page-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GroupsSchema),
})

export const postOrganizationsOrgIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.String.annotate({ description: 'Name of the group' }),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'Description to describe the group' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['name', 'description'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const getOrganizationsOrgIdGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ org_id: Schema.String, group_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const deleteOrganizationsOrgIdGroupsGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ org_id: Schema.String, group_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        message: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Group deleted.'))),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['message'].includes(key))),
    ),
  ),
})

export const postOrganizationsOrgIdUsageExportJobHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        start: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The start date & time (inclusive) of the range from which data will be pulled. Must be no more than one year ago.',
        }),
        end: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The end date & time (inclusive) of the range from which data will be pulled. Must be no more than 31 days after `start`.',
        }),
        shared_org_ids: Schema.optionalKey(
          Schema.Array(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Additional shared org IDs to to include data for in the generated usage export.',
            }),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['start', 'end', 'shared_org_ids'].includes(key)),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(UsageExportJobSchema),
})

export const getOrganizationsOrgIdUsageExportJobUsageExportJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org_id: Schema.String,
      usage_export_job_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetUsageExportJobStatusSchema),
})

export const getProjectsProjectIdPipelineDefinitionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  response: Schema.toStandardSchemaV1(PipelineDefinitionListSchema),
})

export const postProjectsProjectIdPipelineDefinitionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CreatePipelineDefinitionRequestSchema),
  response: Schema.toStandardSchemaV1(PipelineDefinitionSchema),
})

export const getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String, pipeline_definition_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(PipelineDefinitionSchema),
})

export const deleteProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String, pipeline_definition_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(PipelineDefinitionDeletedSchema),
})

export const patchProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String, pipeline_definition_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdatePipelineDefinitionRequestSchema),
  response: Schema.toStandardSchemaV1(PipelineDefinitionSchema),
})

export const getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project_id: Schema.String, pipeline_definition_id: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(TriggerListSchema),
  })

export const postProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project_id: Schema.String, pipeline_definition_id: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(CreateTriggerRequestSchema),
    response: Schema.toStandardSchemaV1(TriggerSchema),
  })

export const getProjectsProjectIdTriggersTriggerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String, trigger_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TriggerSchema),
})

export const deleteProjectsProjectIdTriggersTriggerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String, trigger_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TriggerDeletedSchema),
})

export const patchProjectsProjectIdTriggersTriggerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ project_id: Schema.String, trigger_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateTriggerRequestSchema),
  response: Schema.toStandardSchemaV1(TriggerSchema),
})

export const postProjectsProjectIdRollbackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })),
  json: Schema.toStandardSchemaV1(RollbackProjectRequestSchema),
  response: Schema.toStandardSchemaV1(RollbackProjectResponseSchema),
})

export const getDeployEnvironmentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'org-id': Schema.String.check(Schema.isUUID()),
      'page-size': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      'page-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedEnvironmentListSchema),
})

export const getDeployEnvironmentsEnvironmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ environment_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(EnvironmentSchema),
})

export const getDeployComponentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'org-id': Schema.String.check(Schema.isUUID()),
      'project-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      'page-size': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      'page-token': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedComponentListSchema),
})

export const getDeployComponentsComponentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ component_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ComponentSchema),
})

export const getDeployComponentsComponentIdVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ component_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ 'environment-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedComponentVersionListSchema),
})

export const getWebhookHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'scope-id': Schema.String.check(Schema.isUUID()),
      'scope-type': Schema.Literal('project'),
      'is-enabled': Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookListSchema),
})

export const postWebhookHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateWebhookRequestSchema),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const getWebhookWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const putWebhookWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateWebhookRequestSchema),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const deleteWebhookWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(WebhookDeletedSchema),
})

export const getOtelExportersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ 'org-id': Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(ExporterListSchema),
})

export const postOtelExportersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateExporterRequestSchema),
  response: Schema.toStandardSchemaV1(ExporterSchema),
})

export const deleteOtelExportersOtelExporterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ otel_exporter_id: Schema.String.check(Schema.isUUID()) }),
  ),
})
