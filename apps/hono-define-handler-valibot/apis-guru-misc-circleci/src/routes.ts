import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ArtifactSchema = v.partial(
  v.object({
    node_index: v.pipe(v.number(), v.integer()),
    path: v.string(),
    pretty_path: v.string(),
    url: v.string(),
  }),
)

export type Artifact = v.InferOutput<typeof ArtifactSchema>

export const ArtifactsSchema = v.array(ArtifactSchema)

export type Artifacts = v.InferOutput<typeof ArtifactsSchema>

export const AwsSchema = v.partial(v.object({ keypair: v.nullable(v.string()) }))

export type Aws = v.InferOutput<typeof AwsSchema>

export const LifecycleSchema = v.picklist([
  'queued',
  'scheduled',
  'not_run',
  'not_running',
  'running',
  'finished',
])

export type Lifecycle = v.InferOutput<typeof LifecycleSchema>

export const StatusSchema = v.picklist([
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

export type Status = v.InferOutput<typeof StatusSchema>

export const PreviousBuildSchema = v.pipe(
  v.partial(
    v.object({
      build_num: v.pipe(v.number(), v.integer()),
      build_time_millis: v.pipe(v.number(), v.integer()),
      status: StatusSchema,
    }),
  ),
  v.description('previous build'),
)

export type PreviousBuild = v.InferOutput<typeof PreviousBuildSchema>

export const BuildSchema = v.partial(
  v.object({
    body: v.pipe(v.string(), v.description('commit message body')),
    branch: v.string(),
    build_time_millis: v.pipe(v.number(), v.integer()),
    build_url: v.pipe(v.string(), v.url()),
    committer_email: v.pipe(v.string(), v.email()),
    committer_name: v.string(),
    dont_build: v.pipe(
      v.nullable(v.string()),
      v.description("reason why we didn't build, if we didn't build"),
    ),
    lifecycle: LifecycleSchema,
    previous: PreviousBuildSchema,
    queued_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('time build was queued'),
    ),
    reponame: v.string(),
    retry_of: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('build_num of the build this is a retry of'),
    ),
    start_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('time build started'),
    ),
    stop_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('time build finished'),
    ),
    subject: v.string(),
    username: v.string(),
    vcs_url: v.pipe(v.string(), v.url()),
    why: v.pipe(v.string(), v.description('short string explaining the reason we built')),
  }),
)

export type Build = v.InferOutput<typeof BuildSchema>

export const Sha1Schema = v.string()

export type Sha1 = v.InferOutput<typeof Sha1Schema>

export const CommitDetailSchema = v.partial(
  v.object({
    author_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    author_email: v.pipe(v.string(), v.email()),
    author_login: v.string(),
    author_name: v.string(),
    body: v.string(),
    commit: Sha1Schema,
    commit_url: v.pipe(v.string(), v.url()),
    committer_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    committer_email: v.pipe(v.string(), v.email()),
    committer_login: v.string(),
    committer_name: v.string(),
    subject: v.string(),
  }),
)

export type CommitDetail = v.InferOutput<typeof CommitDetailSchema>

export const CommitDetailsSchema = v.array(CommitDetailSchema)

export type CommitDetails = v.InferOutput<typeof CommitDetailsSchema>

export const UserSchema = v.partial(
  v.object({
    admin: v.boolean(),
    all_emails: v.array(v.pipe(v.string(), v.email())),
    analytics_id: v.string(),
    avatar_url: v.pipe(v.string(), v.url()),
    basic_email_prefs: v.string(),
    bitbucket: v.nullable(v.pipe(v.number(), v.integer())),
    bitbucket_authorized: v.boolean(),
    containers: v.pipe(v.number(), v.integer()),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    days_left_in_trial: v.pipe(v.number(), v.integer()),
    dev_admin: v.boolean(),
    enrolled_betas: v.array(v.string()),
    github_id: v.nullable(v.pipe(v.number(), v.integer())),
    github_oauth_scopes: v.array(v.string()),
    gravatar_id: v.nullable(v.pipe(v.number(), v.integer())),
    heroku_api_key: v.nullable(v.string()),
    in_beta_program: v.boolean(),
    login: v.string(),
    name: v.string(),
    organization_prefs: v.object({}),
    parallelism: v.pipe(v.number(), v.integer()),
    plan: v.nullable(v.string()),
    projects: v.object({}),
    pusher_id: v.string(),
    selected_email: v.pipe(v.string(), v.email()),
    sign_in_count: v.pipe(v.number(), v.integer()),
    trial_end: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const BuildDetailSchema = v.pipe(
  v.partial(
    v.object({
      all_commit_details: CommitDetailsSchema,
      compare: v.nullable(v.pipe(v.string(), v.url())),
      job_name: v.string(),
      node: v.nullable(v.any()),
      previous_successful_build: PreviousBuildSchema,
      retries: v.nullable(v.boolean()),
      ssh_enabled: v.nullable(v.boolean()),
      timedout: v.nullable(v.boolean()),
      usage_queued_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      user: UserSchema,
    }),
  ),
  v.description('previous build'),
)

export type BuildDetail = v.InferOutput<typeof BuildDetailSchema>

export const BuildParametersSchema = v.pipe(
  v.object({}),
  v.description(
    'Additional environment variables to inject into the build environment. A map of names to values.\n',
  ),
)

export type BuildParameters = v.InferOutput<typeof BuildParametersSchema>

export const OutcomeSchema = v.picklist([
  'canceled',
  'infrastructure_fail',
  'timedout',
  'failed',
  'no_tests',
  'success',
])

export type Outcome = v.InferOutput<typeof OutcomeSchema>

export const BuildSummarySchema = v.partial(
  v.object({
    added_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    build_num: v.pipe(v.number(), v.integer()),
    outcome: OutcomeSchema,
    pushed_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    status: StatusSchema,
    vcs_revision: Sha1Schema,
  }),
)

export type BuildSummary = v.InferOutput<typeof BuildSummarySchema>

export const BuildsSchema = v.array(BuildSchema)

export type Builds = v.InferOutput<typeof BuildsSchema>

export const EnvvarSchema = v.partial(v.object({ name: v.string(), value: v.string() }))

export type Envvar = v.InferOutput<typeof EnvvarSchema>

export const EnvvarsSchema = v.array(EnvvarSchema)

export type Envvars = v.InferOutput<typeof EnvvarsSchema>

export const KeySchema = v.partial(
  v.object({
    fingerprint: v.string(),
    preferred: v.boolean(),
    public_key: v.string(),
    time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('when the key was issued'),
    ),
    type: v.pipe(
      v.picklist(['deploy-key', 'github-user-key']),
      v.description('can be "deploy-key" or "github-user-key"\n'),
    ),
  }),
)

export type Key = v.InferOutput<typeof KeySchema>

export const KeysSchema = v.array(KeySchema)

export type Keys = v.InferOutput<typeof KeysSchema>

export const ParallelSchema = v.pipe(
  v.string(),
  v.description(
    'The number of containers to use to run the build. Default is null and the project default is used.\n',
  ),
)

export type Parallel = v.InferOutput<typeof ParallelSchema>

export const StringOrNullSchema = v.nullable(v.string())

export type StringOrNull = v.InferOutput<typeof StringOrNullSchema>

export const ScopeSchema = v.picklist([
  'write-settings',
  'view-builds',
  'read-settings',
  'trigger-builds',
  'all',
  'status',
  'none',
])

export type Scope = v.InferOutput<typeof ScopeSchema>

export const ProjectSchema = v.partial(
  v.object({
    aws: AwsSchema,
    branches: v.object({}),
    campfire_notify_prefs: StringOrNullSchema,
    campfire_room: StringOrNullSchema,
    campfire_subdomain: StringOrNullSchema,
    campfire_token: StringOrNullSchema,
    compile: v.string(),
    default_branch: v.string(),
    dependencies: v.string(),
    extra: v.string(),
    feature_flags: v.partial(
      v.object({
        'build-fork-prs': v.boolean(),
        fleet: v.nullable(v.boolean()),
        junit: v.boolean(),
        oss: v.boolean(),
        osx: v.boolean(),
        'set-github-status': v.boolean(),
        'trusty-beta': v.boolean(),
      }),
    ),
    flowdock_api_token: StringOrNullSchema,
    followed: v.boolean(),
    has_usable_key: v.boolean(),
    heroku_deploy_user: StringOrNullSchema,
    hipchat_api_token: StringOrNullSchema,
    hipchat_notify: StringOrNullSchema,
    hipchat_notify_prefs: v.nullable(v.string()),
    hipchat_room: StringOrNullSchema,
    irc_channel: StringOrNullSchema,
    irc_keyword: StringOrNullSchema,
    irc_notify_prefs: StringOrNullSchema,
    irc_password: StringOrNullSchema,
    irc_server: StringOrNullSchema,
    irc_username: StringOrNullSchema,
    language: v.string(),
    oss: v.boolean(),
    parallel: v.pipe(v.number(), v.integer()),
    reponame: v.string(),
    scopes: v.array(ScopeSchema),
    setup: v.string(),
    slack_api_token: StringOrNullSchema,
    slack_channel: StringOrNullSchema,
    slack_channel_override: StringOrNullSchema,
    slack_notify_prefs: StringOrNullSchema,
    slack_subdomain: StringOrNullSchema,
    slack_webhook_url: v.pipe(v.string(), v.url()),
    ssh_keys: v.array(v.string()),
    test: v.string(),
    username: v.string(),
    vcs_type: v.string(),
    vcs_url: v.pipe(v.string(), v.url()),
  }),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const ProjectsSchema = v.array(ProjectSchema)

export type Projects = v.InferOutput<typeof ProjectsSchema>

export const RevisionSchema = v.pipe(
  v.string(),
  v.description(
    'The specific revision to build.\nDefault is null and the head of the branch is used. Cannot be used with tag parameter.\n',
  ),
)

export type Revision = v.InferOutput<typeof RevisionSchema>

export const TagSchema = v.pipe(
  v.string(),
  v.description('The tag to build. Default is null. Cannot be used with revision parameter.\n'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TestsSchema = v.partial(
  v.object({
    tests: v.array(
      v.partial(
        v.object({
          classname: v.string(),
          file: v.string(),
          message: v.string(),
          name: v.string(),
          result: StatusSchema,
          run_time: v.number(),
          source: v.string(),
        }),
      ),
    ),
  }),
)

export type Tests = v.InferOutput<typeof TestsSchema>

export const BranchParamsSchema = v.string()
export const BuildNumParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const EnvvarNameParamsSchema = v.string()
export const FilterParamsSchema = v.picklist(['completed', 'successful', 'failed', 'running'])
export const FingerprintParamsSchema = v.string()
export const LimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.maxValue(100),
    ),
    '30',
  ),
  v.metadata({ default: 30 }),
)
export const OffsetParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    '0',
  ),
  v.metadata({ default: 0 }),
)
export const ProjectParamsSchema = v.string()
export const UsernameParamsSchema = v.string()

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

export const getMeHandler = defineHandler({ response: UserSchema })

export const getProjectUsernameProjectHandler = defineHandler({
  param: v.object({ username: v.string(), project: v.string() }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    filter: v.optional(v.picklist(['completed', 'successful', 'failed', 'running'])),
  }),
  response: BuildsSchema,
})

export const postProjectUsernameProjectHandler = defineHandler({
  param: v.object({ username: v.string(), project: v.string() }),
  json: v.partial(
    v.object({
      build_parameters: BuildParametersSchema,
      parallel: ParallelSchema,
      revision: RevisionSchema,
      tag: TagSchema,
    }),
  ),
  response: BuildSummarySchema,
})

export const deleteProjectUsernameProjectBuildCacheHandler = defineHandler({
  param: v.object({ username: v.string(), project: v.string() }),
  response: v.partial(v.object({ status: v.string() })),
})

export const getProjectUsernameProjectCheckoutKeyHandler = defineHandler({
  param: v.object({ username: v.string(), project: v.string() }),
  response: KeysSchema,
})

export const postProjectUsernameProjectCheckoutKeyHandler = defineHandler({
  param: v.object({ username: v.string(), project: v.string() }),
  json: v.picklist(['deploy-key', 'github-user-key']),
  response: KeySchema,
})

export const getProjectUsernameProjectCheckoutKeyFingerprintHandler = defineHandler({
  param: v.object({ username: v.string(), project: v.string(), fingerprint: v.string() }),
  response: KeySchema,
})

export const deleteProjectUsernameProjectCheckoutKeyFingerprintHandler = defineHandler({
  param: v.object({ username: v.string(), project: v.string(), fingerprint: v.string() }),
  response: v.partial(v.object({ message: v.literal('OK') })),
})

export const getProjectUsernameProjectEnvvarHandler = defineHandler({
  param: v.object({ username: v.string(), project: v.string() }),
  response: EnvvarsSchema,
})

export const postProjectUsernameProjectEnvvarHandler = defineHandler({
  param: v.object({ username: v.string(), project: v.string() }),
  response: EnvvarSchema,
})

export const getProjectUsernameProjectEnvvarNameHandler = defineHandler({
  param: v.object({ username: v.string(), project: v.string(), name: v.string() }),
  response: EnvvarSchema,
})

export const deleteProjectUsernameProjectEnvvarNameHandler = defineHandler({
  param: v.object({ username: v.string(), project: v.string(), name: v.string() }),
  response: v.partial(v.object({ message: v.literal('OK') })),
})

export const postProjectUsernameProjectSshKeyHandler = defineHandler({
  param: v.object({ username: v.string(), project: v.string() }),
  header: v.object({ 'content-type': v.literal('application/json') }),
  json: v.partial(v.object({ hostname: v.string(), private_key: v.string() })),
})

export const postProjectUsernameProjectTreeBranchHandler = defineHandler({
  param: v.object({ username: v.string(), project: v.string(), branch: v.string() }),
  json: v.partial(
    v.object({
      build_parameters: BuildParametersSchema,
      parallel: ParallelSchema,
      revision: RevisionSchema,
    }),
  ),
  response: BuildSchema,
})

export const getProjectUsernameProjectBuildNumHandler = defineHandler({
  param: v.object({
    username: v.string(),
    project: v.string(),
    build_num: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: BuildDetailSchema,
})

export const getProjectUsernameProjectBuildNumArtifactsHandler = defineHandler({
  param: v.object({
    username: v.string(),
    project: v.string(),
    build_num: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ArtifactsSchema,
})

export const postProjectUsernameProjectBuildNumCancelHandler = defineHandler({
  param: v.object({
    username: v.string(),
    project: v.string(),
    build_num: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: BuildSchema,
})

export const postProjectUsernameProjectBuildNumRetryHandler = defineHandler({
  param: v.object({
    username: v.string(),
    project: v.string(),
    build_num: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: BuildSchema,
})

export const getProjectUsernameProjectBuildNumTestsHandler = defineHandler({
  param: v.object({
    username: v.string(),
    project: v.string(),
    build_num: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: TestsSchema,
})

export const getProjectsHandler = defineHandler({ response: ProjectsSchema })

export const getRecentBuildsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        '30',
      ),
      v.metadata({ default: 30 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: BuildsSchema,
})

export const postUserHerokuKeyHandler = defineHandler({})
