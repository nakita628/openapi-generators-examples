import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ArtifactSchema = Schema.Struct({
  node_index: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  path: Schema.optionalKey(Schema.String),
  pretty_path: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
})

export type Artifact = Schema.Schema.Type<typeof ArtifactSchema>

export const ArtifactsSchema = Schema.Array(ArtifactSchema)

export type Artifacts = Schema.Schema.Type<typeof ArtifactsSchema>

export const AwsSchema = Schema.Struct({
  keypair: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Aws = Schema.Schema.Type<typeof AwsSchema>

export const LifecycleSchema = Schema.Literals([
  'queued',
  'scheduled',
  'not_run',
  'not_running',
  'running',
  'finished',
])

export type Lifecycle = Schema.Schema.Type<typeof LifecycleSchema>

export const StatusSchema = Schema.Literals([
  'retried',
  'canceled',
  'infrastructure_fail',
  'timedout',
  'not_run',
  'running',
  'failed',
  'queued',
  'scheduled',
  'not_running',
  'no_tests',
  'fixed',
  'success',
])

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const PreviousBuildSchema = Schema.Struct({
  build_num: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  build_time_millis: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  status: Schema.optionalKey(StatusSchema),
}).annotate({ description: 'previous build' })

export type PreviousBuild = Schema.Schema.Type<typeof PreviousBuildSchema>

export const BuildSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String.annotate({ description: 'commit message body' })),
  branch: Schema.optionalKey(Schema.String),
  build_time_millis: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  build_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  committer_email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  committer_name: Schema.optionalKey(Schema.String),
  dont_build: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "reason why we didn't build, if we didn't build",
    }),
  ),
  lifecycle: Schema.optionalKey(LifecycleSchema),
  previous: Schema.optionalKey(PreviousBuildSchema),
  queued_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'time build was queued' }),
  ),
  reponame: Schema.optionalKey(Schema.String),
  retry_of: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'build_num of the build this is a retry of',
    }),
  ),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'time build started' }),
  ),
  stop_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'time build finished' }),
  ),
  subject: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
  vcs_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  why: Schema.optionalKey(
    Schema.String.annotate({ description: 'short string explaining the reason we built' }),
  ),
})

export type Build = Schema.Schema.Type<typeof BuildSchema>

export const Sha1Schema = Schema.String

export type Sha1 = Schema.Schema.Type<typeof Sha1Schema>

export const CommitDetailSchema = Schema.Struct({
  author_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  author_email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  author_login: Schema.optionalKey(Schema.String),
  author_name: Schema.optionalKey(Schema.String),
  body: Schema.optionalKey(Schema.String),
  commit: Schema.optionalKey(Sha1Schema),
  commit_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  committer_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  committer_email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  committer_login: Schema.optionalKey(Schema.String),
  committer_name: Schema.optionalKey(Schema.String),
  subject: Schema.optionalKey(Schema.String),
})

export type CommitDetail = Schema.Schema.Type<typeof CommitDetailSchema>

export const CommitDetailsSchema = Schema.Array(CommitDetailSchema)

export type CommitDetails = Schema.Schema.Type<typeof CommitDetailsSchema>

export const UserSchema = Schema.Struct({
  admin: Schema.optionalKey(Schema.Boolean),
  all_emails: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ),
  ),
  analytics_id: Schema.optionalKey(Schema.String),
  avatar_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  basic_email_prefs: Schema.optionalKey(Schema.String),
  bitbucket: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  bitbucket_authorized: Schema.optionalKey(Schema.Boolean),
  containers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  days_left_in_trial: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  dev_admin: Schema.optionalKey(Schema.Boolean),
  enrolled_betas: Schema.optionalKey(Schema.Array(Schema.String)),
  github_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  github_oauth_scopes: Schema.optionalKey(Schema.Array(Schema.String)),
  gravatar_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  heroku_api_key: Schema.optionalKey(Schema.NullOr(Schema.String)),
  in_beta_program: Schema.optionalKey(Schema.Boolean),
  login: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  organization_prefs: Schema.optionalKey(Schema.Struct({})),
  parallelism: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  plan: Schema.optionalKey(Schema.NullOr(Schema.String)),
  projects: Schema.optionalKey(Schema.Struct({})),
  pusher_id: Schema.optionalKey(Schema.String),
  selected_email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  sign_in_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  trial_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const BuildDetailSchema = Schema.Struct({
  all_commit_details: Schema.optionalKey(CommitDetailsSchema),
  compare: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  job_name: Schema.optionalKey(Schema.String),
  node: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
  previous_successful_build: Schema.optionalKey(PreviousBuildSchema),
  retries: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  ssh_enabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  timedout: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  usage_queued_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'previous build' })

export type BuildDetail = Schema.Schema.Type<typeof BuildDetailSchema>

export const BuildParametersSchema = Schema.Struct({}).annotate({
  description:
    'Additional environment variables to inject into the build environment. A map of names to values.\n',
})

export type BuildParameters = Schema.Schema.Type<typeof BuildParametersSchema>

export const OutcomeSchema = Schema.Literals([
  'canceled',
  'infrastructure_fail',
  'timedout',
  'failed',
  'no_tests',
  'success',
])

export type Outcome = Schema.Schema.Type<typeof OutcomeSchema>

export const BuildSummarySchema = Schema.Struct({
  added_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  build_num: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  outcome: Schema.optionalKey(OutcomeSchema),
  pushed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  status: Schema.optionalKey(StatusSchema),
  vcs_revision: Schema.optionalKey(Sha1Schema),
})

export type BuildSummary = Schema.Schema.Type<typeof BuildSummarySchema>

export const BuildsSchema = Schema.Array(BuildSchema)

export type Builds = Schema.Schema.Type<typeof BuildsSchema>

export const EnvvarSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type Envvar = Schema.Schema.Type<typeof EnvvarSchema>

export const EnvvarsSchema = Schema.Array(EnvvarSchema)

export type Envvars = Schema.Schema.Type<typeof EnvvarsSchema>

export const KeySchema = Schema.Struct({
  fingerprint: Schema.optionalKey(Schema.String),
  preferred: Schema.optionalKey(Schema.Boolean),
  public_key: Schema.optionalKey(Schema.String),
  time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'when the key was issued' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['deploy-key', 'github-user-key']).annotate({
      description: 'can be "deploy-key" or "github-user-key"\n',
    }),
  ),
})

export type Key = Schema.Schema.Type<typeof KeySchema>

export const KeysSchema = Schema.Array(KeySchema)

export type Keys = Schema.Schema.Type<typeof KeysSchema>

export const ParallelSchema = Schema.String.annotate({
  description:
    'The number of containers to use to run the build. Default is null and the project default is used.\n',
})

export type Parallel = Schema.Schema.Type<typeof ParallelSchema>

export const StringOrNullSchema = Schema.NullOr(Schema.String)

export type StringOrNull = Schema.Schema.Type<typeof StringOrNullSchema>

export const ScopeSchema = Schema.Literals([
  'write-settings',
  'view-builds',
  'read-settings',
  'trigger-builds',
  'all',
  'status',
  'none',
])

export type Scope = Schema.Schema.Type<typeof ScopeSchema>

export const ProjectSchema = Schema.Struct({
  aws: Schema.optionalKey(AwsSchema),
  branches: Schema.optionalKey(Schema.Struct({})),
  campfire_notify_prefs: Schema.optionalKey(StringOrNullSchema),
  campfire_room: Schema.optionalKey(StringOrNullSchema),
  campfire_subdomain: Schema.optionalKey(StringOrNullSchema),
  campfire_token: Schema.optionalKey(StringOrNullSchema),
  compile: Schema.optionalKey(Schema.String),
  default_branch: Schema.optionalKey(Schema.String),
  dependencies: Schema.optionalKey(Schema.String),
  extra: Schema.optionalKey(Schema.String),
  feature_flags: Schema.optionalKey(
    Schema.Struct({
      'build-fork-prs': Schema.optionalKey(Schema.Boolean),
      fleet: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
      junit: Schema.optionalKey(Schema.Boolean),
      oss: Schema.optionalKey(Schema.Boolean),
      osx: Schema.optionalKey(Schema.Boolean),
      'set-github-status': Schema.optionalKey(Schema.Boolean),
      'trusty-beta': Schema.optionalKey(Schema.Boolean),
    }),
  ),
  flowdock_api_token: Schema.optionalKey(StringOrNullSchema),
  followed: Schema.optionalKey(Schema.Boolean),
  has_usable_key: Schema.optionalKey(Schema.Boolean),
  heroku_deploy_user: Schema.optionalKey(StringOrNullSchema),
  hipchat_api_token: Schema.optionalKey(StringOrNullSchema),
  hipchat_notify: Schema.optionalKey(StringOrNullSchema),
  hipchat_notify_prefs: Schema.optionalKey(Schema.NullOr(Schema.String)),
  hipchat_room: Schema.optionalKey(StringOrNullSchema),
  irc_channel: Schema.optionalKey(StringOrNullSchema),
  irc_keyword: Schema.optionalKey(StringOrNullSchema),
  irc_notify_prefs: Schema.optionalKey(StringOrNullSchema),
  irc_password: Schema.optionalKey(StringOrNullSchema),
  irc_server: Schema.optionalKey(StringOrNullSchema),
  irc_username: Schema.optionalKey(StringOrNullSchema),
  language: Schema.optionalKey(Schema.String),
  oss: Schema.optionalKey(Schema.Boolean),
  parallel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  reponame: Schema.optionalKey(Schema.String),
  scopes: Schema.optionalKey(Schema.Array(ScopeSchema)),
  setup: Schema.optionalKey(Schema.String),
  slack_api_token: Schema.optionalKey(StringOrNullSchema),
  slack_channel: Schema.optionalKey(StringOrNullSchema),
  slack_channel_override: Schema.optionalKey(StringOrNullSchema),
  slack_notify_prefs: Schema.optionalKey(StringOrNullSchema),
  slack_subdomain: Schema.optionalKey(StringOrNullSchema),
  slack_webhook_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  ssh_keys: Schema.optionalKey(Schema.Array(Schema.String)),
  test: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
  vcs_type: Schema.optionalKey(Schema.String),
  vcs_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
})

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const ProjectsSchema = Schema.Array(ProjectSchema)

export type Projects = Schema.Schema.Type<typeof ProjectsSchema>

export const RevisionSchema = Schema.String.annotate({
  description:
    'The specific revision to build.\nDefault is null and the head of the branch is used. Cannot be used with tag parameter.\n',
})

export type Revision = Schema.Schema.Type<typeof RevisionSchema>

export const TagSchema = Schema.String.annotate({
  description: 'The tag to build. Default is null. Cannot be used with revision parameter.\n',
})

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const TestsSchema = Schema.Struct({
  tests: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        classname: Schema.optionalKey(Schema.String),
        file: Schema.optionalKey(Schema.String),
        message: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
        result: Schema.optionalKey(StatusSchema),
        run_time: Schema.optionalKey(Schema.Number),
        source: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export type Tests = Schema.Schema.Type<typeof TestsSchema>

export const BranchParamsSchema = Schema.String
export const BuildNumParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
export const EnvvarNameParamsSchema = Schema.String
export const FilterParamsSchema = Schema.Literals(['completed', 'successful', 'failed', 'running'])
export const FingerprintParamsSchema = Schema.String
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
  .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(30)))
export const OffsetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const ProjectParamsSchema = Schema.String
export const UsernameParamsSchema = Schema.String

export const ApikeySecurityScheme = { in: 'query', name: 'circle-token', type: 'apiKey' }

export const EnvvarResponse = {
  content: { 'application/json': { schema: EnvvarSchema } },
  description: 'XXX',
}
export const EnvvarsResponse = {
  content: { 'application/json': { schema: EnvvarsSchema } },
  description: 'XXX',
}
export const KeyResponse = {
  content: { 'application/json': { schema: KeySchema } },
  description: 'checkout key',
}

export const getMeHandler = defineHandler({ response: Schema.toStandardSchemaV1(UserSchema) })

export const getProjectUsernameProjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String, project: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      filter: Schema.optionalKey(Schema.Literals(['completed', 'successful', 'failed', 'running'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildsSchema),
})

export const postProjectUsernameProjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String, project: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      build_parameters: Schema.optionalKey(BuildParametersSchema),
      parallel: Schema.optionalKey(ParallelSchema),
      revision: Schema.optionalKey(RevisionSchema),
      tag: Schema.optionalKey(TagSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildSummarySchema),
})

export const deleteProjectUsernameProjectBuildCacheHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String, project: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ status: Schema.optionalKey(Schema.String) })),
})

export const getProjectUsernameProjectCheckoutKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String, project: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(KeysSchema),
})

export const postProjectUsernameProjectCheckoutKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String, project: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Literals(['deploy-key', 'github-user-key'])),
  response: Schema.toStandardSchemaV1(KeySchema),
})

export const getProjectUsernameProjectCheckoutKeyFingerprintHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String, project: Schema.String, fingerprint: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(KeySchema),
})

export const deleteProjectUsernameProjectCheckoutKeyFingerprintHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String, project: Schema.String, fingerprint: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.Literal('OK')) }),
  ),
})

export const getProjectUsernameProjectEnvvarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String, project: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(EnvvarsSchema),
})

export const postProjectUsernameProjectEnvvarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String, project: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(EnvvarSchema),
})

export const getProjectUsernameProjectEnvvarNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String, project: Schema.String, name: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(EnvvarSchema),
})

export const deleteProjectUsernameProjectEnvvarNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String, project: Schema.String, name: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ message: Schema.optionalKey(Schema.Literal('OK')) }),
  ),
})

export const postProjectUsernameProjectSshKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String, project: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'content-type': Schema.Literal('application/json') }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      hostname: Schema.optionalKey(Schema.String),
      private_key: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postProjectUsernameProjectTreeBranchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String, project: Schema.String, branch: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      build_parameters: Schema.optionalKey(BuildParametersSchema),
      parallel: Schema.optionalKey(ParallelSchema),
      revision: Schema.optionalKey(RevisionSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildSchema),
})

export const getProjectUsernameProjectBuildNumHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      project: Schema.String,
      build_num: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildDetailSchema),
})

export const getProjectUsernameProjectBuildNumArtifactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      project: Schema.String,
      build_num: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ArtifactsSchema),
})

export const postProjectUsernameProjectBuildNumCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      project: Schema.String,
      build_num: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildSchema),
})

export const postProjectUsernameProjectBuildNumRetryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      project: Schema.String,
      build_num: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildSchema),
})

export const getProjectUsernameProjectBuildNumTestsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      project: Schema.String,
      build_num: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(TestsSchema),
})

export const getProjectsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ProjectsSchema),
})

export const getRecentBuildsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(BuildsSchema),
})

export const postUserHerokuKeyHandler = defineHandler({})
