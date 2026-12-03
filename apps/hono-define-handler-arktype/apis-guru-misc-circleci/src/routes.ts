import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ArtifactSchema = type({
  'node_index?': 'number.integer',
  'path?': 'string',
  'pretty_path?': 'string',
  'url?': 'string',
})

export type Artifact = typeof ArtifactSchema.infer

export const ArtifactsSchema = type(ArtifactSchema).array()

export type Artifacts = typeof ArtifactsSchema.infer

export const AwsSchema = type({ 'keypair?': 'string | null' })

export type Aws = typeof AwsSchema.infer

export const LifecycleSchema = type(
  "'queued' | 'scheduled' | 'not_run' | 'not_running' | 'running' | 'finished'",
)

export type Lifecycle = typeof LifecycleSchema.infer

export const StatusSchema = type(
  "'retried' | 'canceled' | 'infrastructure_fail' | 'timedout' | 'not_run' | 'running' | 'failed' | 'queued' | 'scheduled' | 'not_running' | 'no_tests' | 'fixed' | 'success'",
)

export type Status = typeof StatusSchema.infer

export const PreviousBuildSchema = type({
  'build_num?': 'number.integer',
  'build_time_millis?': 'number.integer',
  'status?': StatusSchema,
}).describe('previous build')

export type PreviousBuild = typeof PreviousBuildSchema.infer

export const BuildSchema = type({
  'body?': type('string').describe('commit message body'),
  'branch?': 'string',
  'build_time_millis?': 'number.integer',
  'build_url?': 'string.url',
  'committer_email?': 'string.email',
  'committer_name?': 'string',
  'dont_build?': type('string | null').describe("reason why we didn't build, if we didn't build"),
  'lifecycle?': LifecycleSchema,
  'previous?': PreviousBuildSchema,
  'queued_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('time build was queued'),
  'reponame?': 'string',
  'retry_of?': type('number.integer | null').describe('build_num of the build this is a retry of'),
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('time build started'),
  'stop_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('time build finished'),
  'subject?': 'string',
  'username?': 'string',
  'vcs_url?': 'string.url',
  'why?': type('string').describe('short string explaining the reason we built'),
})

export type Build = typeof BuildSchema.infer

export const Sha1Schema = type('string')

export type Sha1 = typeof Sha1Schema.infer

export const CommitDetailSchema = type({
  'author_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'author_email?': 'string.email',
  'author_login?': 'string',
  'author_name?': 'string',
  'body?': 'string',
  'commit?': Sha1Schema,
  'commit_url?': 'string.url',
  'committer_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'committer_email?': 'string.email',
  'committer_login?': 'string',
  'committer_name?': 'string',
  'subject?': 'string',
})

export type CommitDetail = typeof CommitDetailSchema.infer

export const CommitDetailsSchema = type(CommitDetailSchema).array()

export type CommitDetails = typeof CommitDetailsSchema.infer

export const UserSchema = type({
  'admin?': 'boolean',
  'all_emails?': 'string.email[]',
  'analytics_id?': 'string',
  'avatar_url?': 'string.url',
  'basic_email_prefs?': 'string',
  'bitbucket?': 'number.integer | null',
  'bitbucket_authorized?': 'boolean',
  'containers?': 'number.integer',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'days_left_in_trial?': 'number.integer',
  'dev_admin?': 'boolean',
  'enrolled_betas?': 'string[]',
  'github_id?': 'number.integer | null',
  'github_oauth_scopes?': 'string[]',
  'gravatar_id?': 'number.integer | null',
  'heroku_api_key?': 'string | null',
  'in_beta_program?': 'boolean',
  'login?': 'string',
  'name?': 'string',
  'organization_prefs?': type({}),
  'parallelism?': 'number.integer',
  'plan?': 'string | null',
  'projects?': type({}),
  'pusher_id?': 'string',
  'selected_email?': 'string.email',
  'sign_in_count?': 'number.integer',
  'trial_end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type User = typeof UserSchema.infer

export const BuildDetailSchema = type({
  'all_commit_details?': CommitDetailsSchema,
  'compare?': 'string.url | null',
  'job_name?': 'string',
  'node?': 'unknown | null',
  'previous_successful_build?': PreviousBuildSchema,
  'retries?': 'boolean | null',
  'ssh_enabled?': 'boolean | null',
  'timedout?': 'boolean | null',
  'usage_queued_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user?': UserSchema,
}).describe('previous build')

export type BuildDetail = typeof BuildDetailSchema.infer

export const BuildParametersSchema = type({}).describe(
  'Additional environment variables to inject into the build environment. A map of names to values.\n',
)

export type BuildParameters = typeof BuildParametersSchema.infer

export const OutcomeSchema = type(
  "'canceled' | 'infrastructure_fail' | 'timedout' | 'failed' | 'no_tests' | 'success'",
)

export type Outcome = typeof OutcomeSchema.infer

export const BuildSummarySchema = type({
  'added_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'build_num?': 'number.integer',
  'outcome?': OutcomeSchema,
  'pushed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'status?': StatusSchema,
  'vcs_revision?': Sha1Schema,
})

export type BuildSummary = typeof BuildSummarySchema.infer

export const BuildsSchema = type(BuildSchema).array()

export type Builds = typeof BuildsSchema.infer

export const EnvvarSchema = type({ 'name?': 'string', 'value?': 'string' })

export type Envvar = typeof EnvvarSchema.infer

export const EnvvarsSchema = type(EnvvarSchema).array()

export type Envvars = typeof EnvvarsSchema.infer

export const KeySchema = type({
  'fingerprint?': 'string',
  'preferred?': 'boolean',
  'public_key?': 'string',
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('when the key was issued'),
  'type?': type("'deploy-key' | 'github-user-key'").describe(
    'can be "deploy-key" or "github-user-key"\n',
  ),
})

export type Key = typeof KeySchema.infer

export const KeysSchema = type(KeySchema).array()

export type Keys = typeof KeysSchema.infer

export const ParallelSchema = type('string').describe(
  'The number of containers to use to run the build. Default is null and the project default is used.\n',
)

export type Parallel = typeof ParallelSchema.infer

export const StringOrNullSchema = type('string | null')

export type StringOrNull = typeof StringOrNullSchema.infer

export const ScopeSchema = type(
  "'write-settings' | 'view-builds' | 'read-settings' | 'trigger-builds' | 'all' | 'status' | 'none'",
)

export type Scope = typeof ScopeSchema.infer

export const ProjectSchema = type({
  'aws?': AwsSchema,
  'branches?': type({}),
  'campfire_notify_prefs?': StringOrNullSchema,
  'campfire_room?': StringOrNullSchema,
  'campfire_subdomain?': StringOrNullSchema,
  'campfire_token?': StringOrNullSchema,
  'compile?': 'string',
  'default_branch?': 'string',
  'dependencies?': 'string',
  'extra?': 'string',
  'feature_flags?': type({
    'build-fork-prs?': 'boolean',
    'fleet?': 'boolean | null',
    'junit?': 'boolean',
    'oss?': 'boolean',
    'osx?': 'boolean',
    'set-github-status?': 'boolean',
    'trusty-beta?': 'boolean',
  }),
  'flowdock_api_token?': StringOrNullSchema,
  'followed?': 'boolean',
  'has_usable_key?': 'boolean',
  'heroku_deploy_user?': StringOrNullSchema,
  'hipchat_api_token?': StringOrNullSchema,
  'hipchat_notify?': StringOrNullSchema,
  'hipchat_notify_prefs?': 'string | null',
  'hipchat_room?': StringOrNullSchema,
  'irc_channel?': StringOrNullSchema,
  'irc_keyword?': StringOrNullSchema,
  'irc_notify_prefs?': StringOrNullSchema,
  'irc_password?': StringOrNullSchema,
  'irc_server?': StringOrNullSchema,
  'irc_username?': StringOrNullSchema,
  'language?': 'string',
  'oss?': 'boolean',
  'parallel?': 'number.integer',
  'reponame?': 'string',
  'scopes?': type(ScopeSchema).array(),
  'setup?': 'string',
  'slack_api_token?': StringOrNullSchema,
  'slack_channel?': StringOrNullSchema,
  'slack_channel_override?': StringOrNullSchema,
  'slack_notify_prefs?': StringOrNullSchema,
  'slack_subdomain?': StringOrNullSchema,
  'slack_webhook_url?': 'string.url',
  'ssh_keys?': 'string[]',
  'test?': 'string',
  'username?': 'string',
  'vcs_type?': 'string',
  'vcs_url?': 'string.url',
})

export type Project = typeof ProjectSchema.infer

export const ProjectsSchema = type(ProjectSchema).array()

export type Projects = typeof ProjectsSchema.infer

export const RevisionSchema = type('string').describe(
  'The specific revision to build.\nDefault is null and the head of the branch is used. Cannot be used with tag parameter.\n',
)

export type Revision = typeof RevisionSchema.infer

export const TagSchema = type('string').describe(
  'The tag to build. Default is null. Cannot be used with revision parameter.\n',
)

export type Tag = typeof TagSchema.infer

export const TestsSchema = type({
  'tests?': type(
    type({
      'classname?': 'string',
      'file?': 'string',
      'message?': 'string',
      'name?': 'string',
      'result?': StatusSchema,
      'run_time?': 'number',
      'source?': 'string',
    }),
  ).array(),
})

export type Tests = typeof TestsSchema.infer

export const BranchParamsSchema = type('string')
export const BuildNumParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const EnvvarNameParamsSchema = type('string')
export const FilterParamsSchema = type("'completed' | 'successful' | 'failed' | 'running'")
export const FingerprintParamsSchema = type('string')
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer <= 100')
export const OffsetParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const ProjectParamsSchema = type('string')
export const UsernameParamsSchema = type('string')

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

export const getMeHandler = defineHandler({ response: { '~standard': UserSchema['~standard'] } })

export const getProjectUsernameProjectHandler = defineHandler({
  param: { '~standard': type({ username: 'string', project: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter?': "'completed' | 'successful' | 'failed' | 'running'",
    })['~standard'],
  },
  response: { '~standard': BuildsSchema['~standard'] },
})

export const postProjectUsernameProjectHandler = defineHandler({
  param: { '~standard': type({ username: 'string', project: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'build_parameters?': BuildParametersSchema,
      'parallel?': ParallelSchema,
      'revision?': RevisionSchema,
      'tag?': TagSchema,
    })['~standard'],
  },
  response: { '~standard': BuildSummarySchema['~standard'] },
})

export const deleteProjectUsernameProjectBuildCacheHandler = defineHandler({
  param: { '~standard': type({ username: 'string', project: 'string' })['~standard'] },
  response: { '~standard': type({ 'status?': 'string' })['~standard'] },
})

export const getProjectUsernameProjectCheckoutKeyHandler = defineHandler({
  param: { '~standard': type({ username: 'string', project: 'string' })['~standard'] },
  response: { '~standard': KeysSchema['~standard'] },
})

export const postProjectUsernameProjectCheckoutKeyHandler = defineHandler({
  param: { '~standard': type({ username: 'string', project: 'string' })['~standard'] },
  json: { '~standard': type("'deploy-key' | 'github-user-key'")['~standard'] },
  response: { '~standard': KeySchema['~standard'] },
})

export const getProjectUsernameProjectCheckoutKeyFingerprintHandler = defineHandler({
  param: {
    '~standard': type({ username: 'string', project: 'string', fingerprint: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': KeySchema['~standard'] },
})

export const deleteProjectUsernameProjectCheckoutKeyFingerprintHandler = defineHandler({
  param: {
    '~standard': type({ username: 'string', project: 'string', fingerprint: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'message?': "'OK'" })['~standard'] },
})

export const getProjectUsernameProjectEnvvarHandler = defineHandler({
  param: { '~standard': type({ username: 'string', project: 'string' })['~standard'] },
  response: { '~standard': EnvvarsSchema['~standard'] },
})

export const postProjectUsernameProjectEnvvarHandler = defineHandler({
  param: { '~standard': type({ username: 'string', project: 'string' })['~standard'] },
  response: { '~standard': EnvvarSchema['~standard'] },
})

export const getProjectUsernameProjectEnvvarNameHandler = defineHandler({
  param: {
    '~standard': type({ username: 'string', project: 'string', name: 'string' })['~standard'],
  },
  response: { '~standard': EnvvarSchema['~standard'] },
})

export const deleteProjectUsernameProjectEnvvarNameHandler = defineHandler({
  param: {
    '~standard': type({ username: 'string', project: 'string', name: 'string' })['~standard'],
  },
  response: { '~standard': type({ 'message?': "'OK'" })['~standard'] },
})

export const postProjectUsernameProjectSshKeyHandler = defineHandler({
  param: { '~standard': type({ username: 'string', project: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': "'application/json'" })['~standard'] },
  json: { '~standard': type({ 'hostname?': 'string', 'private_key?': 'string' })['~standard'] },
})

export const postProjectUsernameProjectTreeBranchHandler = defineHandler({
  param: {
    '~standard': type({ username: 'string', project: 'string', branch: 'string' })['~standard'],
  },
  json: {
    '~standard': type({
      'build_parameters?': BuildParametersSchema,
      'parallel?': ParallelSchema,
      'revision?': RevisionSchema,
    })['~standard'],
  },
  response: { '~standard': BuildSchema['~standard'] },
})

export const getProjectUsernameProjectBuildNumHandler = defineHandler({
  param: {
    '~standard': type({
      username: 'string',
      project: 'string',
      build_num: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': BuildDetailSchema['~standard'] },
})

export const getProjectUsernameProjectBuildNumArtifactsHandler = defineHandler({
  param: {
    '~standard': type({
      username: 'string',
      project: 'string',
      build_num: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ArtifactsSchema['~standard'] },
})

export const postProjectUsernameProjectBuildNumCancelHandler = defineHandler({
  param: {
    '~standard': type({
      username: 'string',
      project: 'string',
      build_num: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': BuildSchema['~standard'] },
})

export const postProjectUsernameProjectBuildNumRetryHandler = defineHandler({
  param: {
    '~standard': type({
      username: 'string',
      project: 'string',
      build_num: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': BuildSchema['~standard'] },
})

export const getProjectUsernameProjectBuildNumTestsHandler = defineHandler({
  param: {
    '~standard': type({
      username: 'string',
      project: 'string',
      build_num: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TestsSchema['~standard'] },
})

export const getProjectsHandler = defineHandler({
  response: { '~standard': ProjectsSchema['~standard'] },
})

export const getRecentBuildsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': BuildsSchema['~standard'] },
})

export const postUserHerokuKeyHandler = defineHandler({})
