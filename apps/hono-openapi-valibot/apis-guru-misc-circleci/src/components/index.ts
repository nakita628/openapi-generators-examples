import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ArtifactSchema = v.pipe(
  v.partial(
    v.object({
      node_index: v.pipe(v.number(), v.integer()),
      path: v.string(),
      pretty_path: v.string(),
      url: v.string(),
    }),
  ),
  v.metadata({ ref: 'Artifact' }),
)

export type Artifact = v.InferOutput<typeof ArtifactSchema>

export const ArtifactsSchema = v.pipe(v.array(ArtifactSchema), v.metadata({ ref: 'Artifacts' }))

export type Artifacts = v.InferOutput<typeof ArtifactsSchema>

export const AwsSchema = v.pipe(
  v.partial(v.object({ keypair: v.nullable(v.string()) })),
  v.metadata({ ref: 'Aws' }),
)

export type Aws = v.InferOutput<typeof AwsSchema>

export const LifecycleSchema = v.pipe(
  v.picklist(['queued', 'scheduled', 'not_run', 'not_running', 'running', 'finished']),
  v.metadata({ ref: 'Lifecycle' }),
)

export type Lifecycle = v.InferOutput<typeof LifecycleSchema>

export const StatusSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const PreviousBuildSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        build_num: v.pipe(v.number(), v.integer()),
        build_time_millis: v.pipe(v.number(), v.integer()),
        status: StatusSchema,
      }),
    ),
    v.description('previous build'),
  ),
  v.metadata({ ref: 'PreviousBuild' }),
)

export type PreviousBuild = v.InferOutput<typeof PreviousBuildSchema>

export const BuildSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Build' }),
)

export type Build = v.InferOutput<typeof BuildSchema>

export const Sha1Schema = v.pipe(v.string(), v.metadata({ ref: 'Sha1' }))

export type Sha1 = v.InferOutput<typeof Sha1Schema>

export const CommitDetailSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CommitDetail' }),
)

export type CommitDetail = v.InferOutput<typeof CommitDetailSchema>

export const CommitDetailsSchema = v.pipe(
  v.array(CommitDetailSchema),
  v.metadata({ ref: 'CommitDetails' }),
)

export type CommitDetails = v.InferOutput<typeof CommitDetailsSchema>

export const UserSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const BuildDetailSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BuildDetail' }),
)

export type BuildDetail = v.InferOutput<typeof BuildDetailSchema>

export const BuildParametersSchema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      'Additional environment variables to inject into the build environment. A map of names to values.\n',
    ),
  ),
  v.metadata({ ref: 'BuildParameters' }),
)

export type BuildParameters = v.InferOutput<typeof BuildParametersSchema>

export const OutcomeSchema = v.pipe(
  v.picklist(['canceled', 'infrastructure_fail', 'timedout', 'failed', 'no_tests', 'success']),
  v.metadata({ ref: 'Outcome' }),
)

export type Outcome = v.InferOutput<typeof OutcomeSchema>

export const BuildSummarySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BuildSummary' }),
)

export type BuildSummary = v.InferOutput<typeof BuildSummarySchema>

export const BuildsSchema = v.pipe(v.array(BuildSchema), v.metadata({ ref: 'Builds' }))

export type Builds = v.InferOutput<typeof BuildsSchema>

export const EnvvarSchema = v.pipe(
  v.partial(v.object({ name: v.string(), value: v.string() })),
  v.metadata({ ref: 'Envvar' }),
)

export type Envvar = v.InferOutput<typeof EnvvarSchema>

export const EnvvarsSchema = v.pipe(v.array(EnvvarSchema), v.metadata({ ref: 'Envvars' }))

export type Envvars = v.InferOutput<typeof EnvvarsSchema>

export const KeySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Key' }),
)

export type Key = v.InferOutput<typeof KeySchema>

export const KeysSchema = v.pipe(v.array(KeySchema), v.metadata({ ref: 'Keys' }))

export type Keys = v.InferOutput<typeof KeysSchema>

export const ParallelSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'The number of containers to use to run the build. Default is null and the project default is used.\n',
    ),
  ),
  v.metadata({ ref: 'Parallel' }),
)

export type Parallel = v.InferOutput<typeof ParallelSchema>

export const StringOrNullSchema = v.pipe(
  v.nullable(v.string()),
  v.metadata({ ref: 'StringOrNull' }),
)

export type StringOrNull = v.InferOutput<typeof StringOrNullSchema>

export const ScopeSchema = v.pipe(
  v.picklist([
    'write-settings',
    'view-builds',
    'read-settings',
    'trigger-builds',
    'all',
    'status',
    'none',
  ]),
  v.metadata({ ref: 'Scope' }),
)

export type Scope = v.InferOutput<typeof ScopeSchema>

export const ProjectSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Project' }),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const ProjectsSchema = v.pipe(v.array(ProjectSchema), v.metadata({ ref: 'Projects' }))

export type Projects = v.InferOutput<typeof ProjectsSchema>

export const RevisionSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'The specific revision to build.\nDefault is null and the head of the branch is used. Cannot be used with tag parameter.\n',
    ),
  ),
  v.metadata({ ref: 'Revision' }),
)

export type Revision = v.InferOutput<typeof RevisionSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The tag to build. Default is null. Cannot be used with revision parameter.\n'),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TestsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Tests' }),
)

export type Tests = v.InferOutput<typeof TestsSchema>

export const BranchParamsSchema = resolver(v.string())
export const BuildNumParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const EnvvarNameParamsSchema = resolver(v.string())
export const FilterParamsSchema = resolver(
  v.picklist(['completed', 'successful', 'failed', 'running']),
)
export const FingerprintParamsSchema = resolver(v.string())
export const LimitParamsSchema = resolver(
  v.pipe(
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
)
export const OffsetParamsSchema = resolver(
  v.pipe(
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
)
export const ProjectParamsSchema = resolver(v.string())
export const UsernameParamsSchema = resolver(v.string())

export const ApikeySecurityScheme = { in: 'query', name: 'circle-token', type: 'apiKey' }

export const EnvvarResponse = {
  content: { 'application/json': { schema: resolver(EnvvarSchema) } },
  description: 'XXX',
}
export const EnvvarsResponse = {
  content: { 'application/json': { schema: resolver(EnvvarsSchema) } },
  description: 'XXX',
}
export const KeyResponse = {
  content: { 'application/json': { schema: resolver(KeySchema) } },
  description: 'checkout key',
}
