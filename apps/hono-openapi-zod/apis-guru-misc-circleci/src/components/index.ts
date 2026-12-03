import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ArtifactSchema = z
  .object({
    node_index: z.int().exactOptional(),
    path: z.string().exactOptional(),
    pretty_path: z.string().exactOptional(),
    url: z.string().exactOptional(),
  })
  .meta({ ref: 'Artifact' })

export type Artifact = z.infer<typeof ArtifactSchema>

export const ArtifactsSchema = z.array(ArtifactSchema).meta({ ref: 'Artifacts' })

export type Artifacts = z.infer<typeof ArtifactsSchema>

export const AwsSchema = z
  .object({ keypair: z.string().nullable().exactOptional() })
  .meta({ ref: 'Aws' })

export type Aws = z.infer<typeof AwsSchema>

export const LifecycleSchema = z
  .enum(['queued', 'scheduled', 'not_run', 'not_running', 'running', 'finished'])
  .meta({ ref: 'Lifecycle' })

export type Lifecycle = z.infer<typeof LifecycleSchema>

export const StatusSchema = z
  .enum([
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
  .meta({ ref: 'Status' })

export type Status = z.infer<typeof StatusSchema>

export const PreviousBuildSchema = z
  .object({
    build_num: z.int().exactOptional(),
    build_time_millis: z.int().exactOptional(),
    status: StatusSchema.exactOptional(),
  })
  .meta({ description: 'previous build' })
  .meta({ ref: 'PreviousBuild' })

export type PreviousBuild = z.infer<typeof PreviousBuildSchema>

export const BuildSchema = z
  .object({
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
  .meta({ ref: 'Build' })

export type Build = z.infer<typeof BuildSchema>

export const Sha1Schema = z.string().meta({ ref: 'Sha1' })

export type Sha1 = z.infer<typeof Sha1Schema>

export const CommitDetailSchema = z
  .object({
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
  .meta({ ref: 'CommitDetail' })

export type CommitDetail = z.infer<typeof CommitDetailSchema>

export const CommitDetailsSchema = z.array(CommitDetailSchema).meta({ ref: 'CommitDetails' })

export type CommitDetails = z.infer<typeof CommitDetailsSchema>

export const UserSchema = z
  .object({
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
  .meta({ ref: 'User' })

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
  .meta({ ref: 'BuildDetail' })

export type BuildDetail = z.infer<typeof BuildDetailSchema>

export const BuildParametersSchema = z
  .object({})
  .meta({
    description:
      'Additional environment variables to inject into the build environment. A map of names to values.\n',
  })
  .meta({ ref: 'BuildParameters' })

export type BuildParameters = z.infer<typeof BuildParametersSchema>

export const OutcomeSchema = z
  .enum(['canceled', 'infrastructure_fail', 'timedout', 'failed', 'no_tests', 'success'])
  .meta({ ref: 'Outcome' })

export type Outcome = z.infer<typeof OutcomeSchema>

export const BuildSummarySchema = z
  .object({
    added_at: z.iso.datetime({ offset: true }).exactOptional(),
    build_num: z.int().exactOptional(),
    outcome: OutcomeSchema.exactOptional(),
    pushed_at: z.iso.datetime({ offset: true }).exactOptional(),
    status: StatusSchema.exactOptional(),
    vcs_revision: Sha1Schema.exactOptional(),
  })
  .meta({ ref: 'BuildSummary' })

export type BuildSummary = z.infer<typeof BuildSummarySchema>

export const BuildsSchema = z.array(BuildSchema).meta({ ref: 'Builds' })

export type Builds = z.infer<typeof BuildsSchema>

export const EnvvarSchema = z
  .object({ name: z.string().exactOptional(), value: z.string().exactOptional() })
  .meta({ ref: 'Envvar' })

export type Envvar = z.infer<typeof EnvvarSchema>

export const EnvvarsSchema = z.array(EnvvarSchema).meta({ ref: 'Envvars' })

export type Envvars = z.infer<typeof EnvvarsSchema>

export const KeySchema = z
  .object({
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
  .meta({ ref: 'Key' })

export type Key = z.infer<typeof KeySchema>

export const KeysSchema = z.array(KeySchema).meta({ ref: 'Keys' })

export type Keys = z.infer<typeof KeysSchema>

export const ParallelSchema = z
  .string()
  .meta({
    description:
      'The number of containers to use to run the build. Default is null and the project default is used.\n',
  })
  .meta({ ref: 'Parallel' })

export type Parallel = z.infer<typeof ParallelSchema>

export const StringOrNullSchema = z.string().nullable().meta({ ref: 'StringOrNull' })

export type StringOrNull = z.infer<typeof StringOrNullSchema>

export const ScopeSchema = z
  .enum([
    'write-settings',
    'view-builds',
    'read-settings',
    'trigger-builds',
    'all',
    'status',
    'none',
  ])
  .meta({ ref: 'Scope' })

export type Scope = z.infer<typeof ScopeSchema>

export const ProjectSchema = z
  .object({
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
  .meta({ ref: 'Project' })

export type Project = z.infer<typeof ProjectSchema>

export const ProjectsSchema = z.array(ProjectSchema).meta({ ref: 'Projects' })

export type Projects = z.infer<typeof ProjectsSchema>

export const RevisionSchema = z
  .string()
  .meta({
    description:
      'The specific revision to build.\nDefault is null and the head of the branch is used. Cannot be used with tag parameter.\n',
  })
  .meta({ ref: 'Revision' })

export type Revision = z.infer<typeof RevisionSchema>

export const TagSchema = z
  .string()
  .meta({
    description: 'The tag to build. Default is null. Cannot be used with revision parameter.\n',
  })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TestsSchema = z
  .object({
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
  .meta({ ref: 'Tests' })

export type Tests = z.infer<typeof TestsSchema>

export const BranchParamsSchema = resolver(z.string())
export const BuildNumParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const EnvvarNameParamsSchema = resolver(z.string())
export const FilterParamsSchema = resolver(z.enum(['completed', 'successful', 'failed', 'running']))
export const FingerprintParamsSchema = resolver(z.string())
export const LimitParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().max(100),
    )
    .default(30),
)
export const OffsetParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .default(0),
)
export const ProjectParamsSchema = resolver(z.string())
export const UsernameParamsSchema = resolver(z.string())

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
