import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ArtifactSchema = z.object({
  node_index: z.int().exactOptional(),
  path: z.string().exactOptional(),
  pretty_path: z.string().exactOptional(),
  url: z.string().exactOptional(),
})

export type Artifact = z.infer<typeof ArtifactSchema>

export const ArtifactsSchema = z.array(ArtifactSchema)

export type Artifacts = z.infer<typeof ArtifactsSchema>

export const AwsSchema = z.object({ keypair: z.string().nullable().exactOptional() })

export type Aws = z.infer<typeof AwsSchema>

export const LifecycleSchema = z.enum([
  'queued',
  'scheduled',
  'not_run',
  'not_running',
  'running',
  'finished',
])

export type Lifecycle = z.infer<typeof LifecycleSchema>

export const StatusSchema = z.enum([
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

export type Status = z.infer<typeof StatusSchema>

export const PreviousBuildSchema = z
  .object({
    build_num: z.int().exactOptional(),
    build_time_millis: z.int().exactOptional(),
    status: StatusSchema.exactOptional(),
  })
  .meta({ description: 'previous build' })

export type PreviousBuild = z.infer<typeof PreviousBuildSchema>

export const BuildSchema = z.object({
  body: z.string().meta({ description: 'commit message body' }).exactOptional(),
  branch: z.string().exactOptional(),
  build_time_millis: z.int().exactOptional(),
  build_url: z.url().exactOptional(),
  committer_email: z.email().exactOptional(),
  committer_name: z.string().exactOptional(),
  dont_build: z
    .string()
    .nullable()
    .meta({ description: "reason why we didn't build, if we didn't build" })
    .exactOptional(),
  lifecycle: LifecycleSchema.exactOptional(),
  previous: PreviousBuildSchema.exactOptional(),
  queued_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'time build was queued' })
    .exactOptional(),
  reponame: z.string().exactOptional(),
  retry_of: z
    .int()
    .nullable()
    .meta({ description: 'build_num of the build this is a retry of' })
    .exactOptional(),
  start_time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'time build started' })
    .exactOptional(),
  stop_time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'time build finished' })
    .exactOptional(),
  subject: z.string().exactOptional(),
  username: z.string().exactOptional(),
  vcs_url: z.url().exactOptional(),
  why: z
    .string()
    .meta({ description: 'short string explaining the reason we built' })
    .exactOptional(),
})

export type Build = z.infer<typeof BuildSchema>

export const Sha1Schema = z.string()

export type Sha1 = z.infer<typeof Sha1Schema>

export const CommitDetailSchema = z.object({
  author_date: z.iso.datetime({ offset: true }).exactOptional(),
  author_email: z.email().exactOptional(),
  author_login: z.string().exactOptional(),
  author_name: z.string().exactOptional(),
  body: z.string().exactOptional(),
  commit: Sha1Schema.exactOptional(),
  commit_url: z.url().exactOptional(),
  committer_date: z.iso.datetime({ offset: true }).exactOptional(),
  committer_email: z.email().exactOptional(),
  committer_login: z.string().exactOptional(),
  committer_name: z.string().exactOptional(),
  subject: z.string().exactOptional(),
})

export type CommitDetail = z.infer<typeof CommitDetailSchema>

export const CommitDetailsSchema = z.array(CommitDetailSchema)

export type CommitDetails = z.infer<typeof CommitDetailsSchema>

export const UserSchema = z.object({
  admin: z.boolean().exactOptional(),
  all_emails: z.array(z.email()).exactOptional(),
  analytics_id: z.string().exactOptional(),
  avatar_url: z.url().exactOptional(),
  basic_email_prefs: z.string().exactOptional(),
  bitbucket: z.int().nullable().exactOptional(),
  bitbucket_authorized: z.boolean().exactOptional(),
  containers: z.int().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  days_left_in_trial: z.int().exactOptional(),
  dev_admin: z.boolean().exactOptional(),
  enrolled_betas: z.array(z.string()).exactOptional(),
  github_id: z.int().nullable().exactOptional(),
  github_oauth_scopes: z.array(z.string()).exactOptional(),
  gravatar_id: z.int().nullable().exactOptional(),
  heroku_api_key: z.string().nullable().exactOptional(),
  in_beta_program: z.boolean().exactOptional(),
  login: z.string().exactOptional(),
  name: z.string().exactOptional(),
  organization_prefs: z.object({}).exactOptional(),
  parallelism: z.int().exactOptional(),
  plan: z.string().nullable().exactOptional(),
  projects: z.object({}).exactOptional(),
  pusher_id: z.string().exactOptional(),
  selected_email: z.email().exactOptional(),
  sign_in_count: z.int().exactOptional(),
  trial_end: z.iso.datetime({ offset: true }).exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const BuildDetailSchema = z
  .object({
    all_commit_details: CommitDetailsSchema.exactOptional(),
    compare: z.url().nullable().exactOptional(),
    job_name: z.string().exactOptional(),
    node: z.any().nullable().exactOptional(),
    previous_successful_build: PreviousBuildSchema.exactOptional(),
    retries: z.boolean().nullable().exactOptional(),
    ssh_enabled: z.boolean().nullable().exactOptional(),
    timedout: z.boolean().nullable().exactOptional(),
    usage_queued_at: z.iso.datetime({ offset: true }).exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({ description: 'previous build' })

export type BuildDetail = z.infer<typeof BuildDetailSchema>

export const BuildParametersSchema = z
  .object({})
  .meta({
    description:
      'Additional environment variables to inject into the build environment. A map of names to values.\n',
  })

export type BuildParameters = z.infer<typeof BuildParametersSchema>

export const OutcomeSchema = z.enum([
  'canceled',
  'infrastructure_fail',
  'timedout',
  'failed',
  'no_tests',
  'success',
])

export type Outcome = z.infer<typeof OutcomeSchema>

export const BuildSummarySchema = z.object({
  added_at: z.iso.datetime({ offset: true }).exactOptional(),
  build_num: z.int().exactOptional(),
  outcome: OutcomeSchema.exactOptional(),
  pushed_at: z.iso.datetime({ offset: true }).exactOptional(),
  status: StatusSchema.exactOptional(),
  vcs_revision: Sha1Schema.exactOptional(),
})

export type BuildSummary = z.infer<typeof BuildSummarySchema>

export const BuildsSchema = z.array(BuildSchema)

export type Builds = z.infer<typeof BuildsSchema>

export const EnvvarSchema = z.object({
  name: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type Envvar = z.infer<typeof EnvvarSchema>

export const EnvvarsSchema = z.array(EnvvarSchema)

export type Envvars = z.infer<typeof EnvvarsSchema>

export const KeySchema = z.object({
  fingerprint: z.string().exactOptional(),
  preferred: z.boolean().exactOptional(),
  public_key: z.string().exactOptional(),
  time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'when the key was issued' })
    .exactOptional(),
  type: z
    .enum(['deploy-key', 'github-user-key'])
    .meta({ description: 'can be "deploy-key" or "github-user-key"\n' })
    .exactOptional(),
})

export type Key = z.infer<typeof KeySchema>

export const KeysSchema = z.array(KeySchema)

export type Keys = z.infer<typeof KeysSchema>

export const ParallelSchema = z
  .string()
  .meta({
    description:
      'The number of containers to use to run the build. Default is null and the project default is used.\n',
  })

export type Parallel = z.infer<typeof ParallelSchema>

export const StringOrNullSchema = z.string().nullable()

export type StringOrNull = z.infer<typeof StringOrNullSchema>

export const ScopeSchema = z.enum([
  'write-settings',
  'view-builds',
  'read-settings',
  'trigger-builds',
  'all',
  'status',
  'none',
])

export type Scope = z.infer<typeof ScopeSchema>

export const ProjectSchema = z.object({
  aws: AwsSchema.exactOptional(),
  branches: z.object({}).exactOptional(),
  campfire_notify_prefs: StringOrNullSchema.exactOptional(),
  campfire_room: StringOrNullSchema.exactOptional(),
  campfire_subdomain: StringOrNullSchema.exactOptional(),
  campfire_token: StringOrNullSchema.exactOptional(),
  compile: z.string().exactOptional(),
  default_branch: z.string().exactOptional(),
  dependencies: z.string().exactOptional(),
  extra: z.string().exactOptional(),
  feature_flags: z
    .object({
      'build-fork-prs': z.boolean().exactOptional(),
      fleet: z.boolean().nullable().exactOptional(),
      junit: z.boolean().exactOptional(),
      oss: z.boolean().exactOptional(),
      osx: z.boolean().exactOptional(),
      'set-github-status': z.boolean().exactOptional(),
      'trusty-beta': z.boolean().exactOptional(),
    })
    .exactOptional(),
  flowdock_api_token: StringOrNullSchema.exactOptional(),
  followed: z.boolean().exactOptional(),
  has_usable_key: z.boolean().exactOptional(),
  heroku_deploy_user: StringOrNullSchema.exactOptional(),
  hipchat_api_token: StringOrNullSchema.exactOptional(),
  hipchat_notify: StringOrNullSchema.exactOptional(),
  hipchat_notify_prefs: z.string().nullable().exactOptional(),
  hipchat_room: StringOrNullSchema.exactOptional(),
  irc_channel: StringOrNullSchema.exactOptional(),
  irc_keyword: StringOrNullSchema.exactOptional(),
  irc_notify_prefs: StringOrNullSchema.exactOptional(),
  irc_password: StringOrNullSchema.exactOptional(),
  irc_server: StringOrNullSchema.exactOptional(),
  irc_username: StringOrNullSchema.exactOptional(),
  language: z.string().exactOptional(),
  oss: z.boolean().exactOptional(),
  parallel: z.int().exactOptional(),
  reponame: z.string().exactOptional(),
  scopes: z.array(ScopeSchema).exactOptional(),
  setup: z.string().exactOptional(),
  slack_api_token: StringOrNullSchema.exactOptional(),
  slack_channel: StringOrNullSchema.exactOptional(),
  slack_channel_override: StringOrNullSchema.exactOptional(),
  slack_notify_prefs: StringOrNullSchema.exactOptional(),
  slack_subdomain: StringOrNullSchema.exactOptional(),
  slack_webhook_url: z.url().exactOptional(),
  ssh_keys: z.array(z.string()).exactOptional(),
  test: z.string().exactOptional(),
  username: z.string().exactOptional(),
  vcs_type: z.string().exactOptional(),
  vcs_url: z.url().exactOptional(),
})

export type Project = z.infer<typeof ProjectSchema>

export const ProjectsSchema = z.array(ProjectSchema)

export type Projects = z.infer<typeof ProjectsSchema>

export const RevisionSchema = z
  .string()
  .meta({
    description:
      'The specific revision to build.\nDefault is null and the head of the branch is used. Cannot be used with tag parameter.\n',
  })

export type Revision = z.infer<typeof RevisionSchema>

export const TagSchema = z
  .string()
  .meta({
    description: 'The tag to build. Default is null. Cannot be used with revision parameter.\n',
  })

export type Tag = z.infer<typeof TagSchema>

export const TestsSchema = z.object({
  tests: z
    .array(
      z.object({
        classname: z.string().exactOptional(),
        file: z.string().exactOptional(),
        message: z.string().exactOptional(),
        name: z.string().exactOptional(),
        result: StatusSchema.exactOptional(),
        run_time: z.number().exactOptional(),
        source: z.string().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type Tests = z.infer<typeof TestsSchema>

export const BranchParamsSchema = z.string()
export const BuildNumParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const EnvvarNameParamsSchema = z.string()
export const FilterParamsSchema = z.enum(['completed', 'successful', 'failed', 'running'])
export const FingerprintParamsSchema = z.string()
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().max(100),
  )
  .default(30)
export const OffsetParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(0)
export const ProjectParamsSchema = z.string()
export const UsernameParamsSchema = z.string()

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
  param: z.object({ username: z.string(), project: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .default(30)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    filter: z.enum(['completed', 'successful', 'failed', 'running']).exactOptional(),
  }),
  response: BuildsSchema,
})

export const postProjectUsernameProjectHandler = defineHandler({
  param: z.object({ username: z.string(), project: z.string() }),
  json: z.object({
    build_parameters: BuildParametersSchema.exactOptional(),
    parallel: ParallelSchema.exactOptional(),
    revision: RevisionSchema.exactOptional(),
    tag: TagSchema.exactOptional(),
  }),
  response: BuildSummarySchema,
})

export const deleteProjectUsernameProjectBuildCacheHandler = defineHandler({
  param: z.object({ username: z.string(), project: z.string() }),
  response: z.object({ status: z.string().exactOptional() }),
})

export const getProjectUsernameProjectCheckoutKeyHandler = defineHandler({
  param: z.object({ username: z.string(), project: z.string() }),
  response: KeysSchema,
})

export const postProjectUsernameProjectCheckoutKeyHandler = defineHandler({
  param: z.object({ username: z.string(), project: z.string() }),
  json: z.enum(['deploy-key', 'github-user-key']),
  response: KeySchema,
})

export const getProjectUsernameProjectCheckoutKeyFingerprintHandler = defineHandler({
  param: z.object({ username: z.string(), project: z.string(), fingerprint: z.string() }),
  response: KeySchema,
})

export const deleteProjectUsernameProjectCheckoutKeyFingerprintHandler = defineHandler({
  param: z.object({ username: z.string(), project: z.string(), fingerprint: z.string() }),
  response: z.object({ message: z.literal('OK').exactOptional() }),
})

export const getProjectUsernameProjectEnvvarHandler = defineHandler({
  param: z.object({ username: z.string(), project: z.string() }),
  response: EnvvarsSchema,
})

export const postProjectUsernameProjectEnvvarHandler = defineHandler({
  param: z.object({ username: z.string(), project: z.string() }),
  response: EnvvarSchema,
})

export const getProjectUsernameProjectEnvvarNameHandler = defineHandler({
  param: z.object({ username: z.string(), project: z.string(), name: z.string() }),
  response: EnvvarSchema,
})

export const deleteProjectUsernameProjectEnvvarNameHandler = defineHandler({
  param: z.object({ username: z.string(), project: z.string(), name: z.string() }),
  response: z.object({ message: z.literal('OK').exactOptional() }),
})

export const postProjectUsernameProjectSshKeyHandler = defineHandler({
  param: z.object({ username: z.string(), project: z.string() }),
  header: z.object({ 'content-type': z.literal('application/json') }),
  json: z.object({ hostname: z.string().exactOptional(), private_key: z.string().exactOptional() }),
})

export const postProjectUsernameProjectTreeBranchHandler = defineHandler({
  param: z.object({ username: z.string(), project: z.string(), branch: z.string() }),
  json: z.object({
    build_parameters: BuildParametersSchema.exactOptional(),
    parallel: ParallelSchema.exactOptional(),
    revision: RevisionSchema.exactOptional(),
  }),
  response: BuildSchema,
})

export const getProjectUsernameProjectBuildNumHandler = defineHandler({
  param: z.object({
    username: z.string(),
    project: z.string(),
    build_num: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: BuildDetailSchema,
})

export const getProjectUsernameProjectBuildNumArtifactsHandler = defineHandler({
  param: z.object({
    username: z.string(),
    project: z.string(),
    build_num: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ArtifactsSchema,
})

export const postProjectUsernameProjectBuildNumCancelHandler = defineHandler({
  param: z.object({
    username: z.string(),
    project: z.string(),
    build_num: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: BuildSchema,
})

export const postProjectUsernameProjectBuildNumRetryHandler = defineHandler({
  param: z.object({
    username: z.string(),
    project: z.string(),
    build_num: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: BuildSchema,
})

export const getProjectUsernameProjectBuildNumTestsHandler = defineHandler({
  param: z.object({
    username: z.string(),
    project: z.string(),
    build_num: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: TestsSchema,
})

export const getProjectsHandler = defineHandler({ response: ProjectsSchema })

export const getRecentBuildsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .default(30)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
  response: BuildsSchema,
})

export const postUserHerokuKeyHandler = defineHandler({})
