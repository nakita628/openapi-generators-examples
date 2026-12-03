import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ArtifactSchema = Type.Object(
  {
    node_index: Type.Optional(Type.Integer()),
    path: Type.Optional(Type.String()),
    pretty_path: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'Artifact' },
)

export type Artifact = Static<typeof ArtifactSchema>

export const ArtifactsSchema = Type.Array(ArtifactSchema, { ref: 'Artifacts' })

export type Artifacts = Static<typeof ArtifactsSchema>

export const AwsSchema = Type.Object(
  { keypair: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'Aws' },
)

export type Aws = Static<typeof AwsSchema>

export const LifecycleSchema = Type.Union(
  [
    Type.Literal('queued'),
    Type.Literal('scheduled'),
    Type.Literal('not_run'),
    Type.Literal('not_running'),
    Type.Literal('running'),
    Type.Literal('finished'),
  ],
  { ref: 'Lifecycle' },
)

export type Lifecycle = Static<typeof LifecycleSchema>

export const StatusSchema = Type.Union(
  [
    Type.Literal('retried'),
    Type.Literal('canceled'),
    Type.Literal('infrastructure_fail'),
    Type.Literal('timedout'),
    Type.Literal('not_run'),
    Type.Literal('running'),
    Type.Literal('failed'),
    Type.Literal('queued'),
    Type.Literal('scheduled'),
    Type.Literal('not_running'),
    Type.Literal('no_tests'),
    Type.Literal('fixed'),
    Type.Literal('success'),
  ],
  { ref: 'Status' },
)

export type Status = Static<typeof StatusSchema>

export const PreviousBuildSchema = Type.Object(
  {
    build_num: Type.Optional(Type.Integer()),
    build_time_millis: Type.Optional(Type.Integer()),
    status: Type.Optional(StatusSchema),
  },
  { ref: 'PreviousBuild', description: 'previous build' },
)

export type PreviousBuild = Static<typeof PreviousBuildSchema>

export const BuildSchema = Type.Object(
  {
    body: Type.Optional(Type.String({ description: 'commit message body' })),
    branch: Type.Optional(Type.String()),
    build_time_millis: Type.Optional(Type.Integer()),
    build_url: Type.Optional(Type.String({ format: 'uri' })),
    committer_email: Type.Optional(Type.String({ format: 'email' })),
    committer_name: Type.Optional(Type.String()),
    dont_build: Type.Optional(
      Type.Union([
        Type.String({ description: "reason why we didn't build, if we didn't build" }),
        Type.Null(),
      ]),
    ),
    lifecycle: Type.Optional(LifecycleSchema),
    previous: Type.Optional(PreviousBuildSchema),
    queued_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'time build was queued' }),
    ),
    reponame: Type.Optional(Type.String()),
    retry_of: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'build_num of the build this is a retry of' }),
        Type.Null(),
      ]),
    ),
    start_time: Type.Optional(
      Type.String({ format: 'date-time', description: 'time build started' }),
    ),
    stop_time: Type.Optional(
      Type.String({ format: 'date-time', description: 'time build finished' }),
    ),
    subject: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
    vcs_url: Type.Optional(Type.String({ format: 'uri' })),
    why: Type.Optional(Type.String({ description: 'short string explaining the reason we built' })),
  },
  { ref: 'Build' },
)

export type Build = Static<typeof BuildSchema>

export const Sha1Schema = Type.String({ ref: 'Sha1' })

export type Sha1 = Static<typeof Sha1Schema>

export const CommitDetailSchema = Type.Object(
  {
    author_date: Type.Optional(Type.String({ format: 'date-time' })),
    author_email: Type.Optional(Type.String({ format: 'email' })),
    author_login: Type.Optional(Type.String()),
    author_name: Type.Optional(Type.String()),
    body: Type.Optional(Type.String()),
    commit: Type.Optional(Sha1Schema),
    commit_url: Type.Optional(Type.String({ format: 'uri' })),
    committer_date: Type.Optional(Type.String({ format: 'date-time' })),
    committer_email: Type.Optional(Type.String({ format: 'email' })),
    committer_login: Type.Optional(Type.String()),
    committer_name: Type.Optional(Type.String()),
    subject: Type.Optional(Type.String()),
  },
  { ref: 'CommitDetail' },
)

export type CommitDetail = Static<typeof CommitDetailSchema>

export const CommitDetailsSchema = Type.Array(CommitDetailSchema, { ref: 'CommitDetails' })

export type CommitDetails = Static<typeof CommitDetailsSchema>

export const UserSchema = Type.Object(
  {
    admin: Type.Optional(Type.Boolean()),
    all_emails: Type.Optional(Type.Array(Type.String({ format: 'email' }))),
    analytics_id: Type.Optional(Type.String()),
    avatar_url: Type.Optional(Type.String({ format: 'uri' })),
    basic_email_prefs: Type.Optional(Type.String()),
    bitbucket: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    bitbucket_authorized: Type.Optional(Type.Boolean()),
    containers: Type.Optional(Type.Integer()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    days_left_in_trial: Type.Optional(Type.Integer()),
    dev_admin: Type.Optional(Type.Boolean()),
    enrolled_betas: Type.Optional(Type.Array(Type.String())),
    github_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    github_oauth_scopes: Type.Optional(Type.Array(Type.String())),
    gravatar_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    heroku_api_key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    in_beta_program: Type.Optional(Type.Boolean()),
    login: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    organization_prefs: Type.Optional(Type.Object({})),
    parallelism: Type.Optional(Type.Integer()),
    plan: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    projects: Type.Optional(Type.Object({})),
    pusher_id: Type.Optional(Type.String()),
    selected_email: Type.Optional(Type.String({ format: 'email' })),
    sign_in_count: Type.Optional(Type.Integer()),
    trial_end: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const BuildDetailSchema = Type.Object(
  {
    all_commit_details: Type.Optional(CommitDetailsSchema),
    compare: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
    job_name: Type.Optional(Type.String()),
    node: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    previous_successful_build: Type.Optional(PreviousBuildSchema),
    retries: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    ssh_enabled: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    timedout: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    usage_queued_at: Type.Optional(Type.String({ format: 'date-time' })),
    user: Type.Optional(UserSchema),
  },
  { ref: 'BuildDetail', description: 'previous build' },
)

export type BuildDetail = Static<typeof BuildDetailSchema>

export const BuildParametersSchema = Type.Object(
  {},
  {
    ref: 'BuildParameters',
    description:
      'Additional environment variables to inject into the build environment. A map of names to values.\n',
  },
)

export type BuildParameters = Static<typeof BuildParametersSchema>

export const OutcomeSchema = Type.Union(
  [
    Type.Literal('canceled'),
    Type.Literal('infrastructure_fail'),
    Type.Literal('timedout'),
    Type.Literal('failed'),
    Type.Literal('no_tests'),
    Type.Literal('success'),
  ],
  { ref: 'Outcome' },
)

export type Outcome = Static<typeof OutcomeSchema>

export const BuildSummarySchema = Type.Object(
  {
    added_at: Type.Optional(Type.String({ format: 'date-time' })),
    build_num: Type.Optional(Type.Integer()),
    outcome: Type.Optional(OutcomeSchema),
    pushed_at: Type.Optional(Type.String({ format: 'date-time' })),
    status: Type.Optional(StatusSchema),
    vcs_revision: Type.Optional(Sha1Schema),
  },
  { ref: 'BuildSummary' },
)

export type BuildSummary = Static<typeof BuildSummarySchema>

export const BuildsSchema = Type.Array(BuildSchema, { ref: 'Builds' })

export type Builds = Static<typeof BuildsSchema>

export const EnvvarSchema = Type.Object(
  { name: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
  { ref: 'Envvar' },
)

export type Envvar = Static<typeof EnvvarSchema>

export const EnvvarsSchema = Type.Array(EnvvarSchema, { ref: 'Envvars' })

export type Envvars = Static<typeof EnvvarsSchema>

export const KeySchema = Type.Object(
  {
    fingerprint: Type.Optional(Type.String()),
    preferred: Type.Optional(Type.Boolean()),
    public_key: Type.Optional(Type.String()),
    time: Type.Optional(
      Type.String({ format: 'date-time', description: 'when the key was issued' }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('deploy-key'), Type.Literal('github-user-key')], {
        description: 'can be "deploy-key" or "github-user-key"\n',
      }),
    ),
  },
  { ref: 'Key' },
)

export type Key = Static<typeof KeySchema>

export const KeysSchema = Type.Array(KeySchema, { ref: 'Keys' })

export type Keys = Static<typeof KeysSchema>

export const ParallelSchema = Type.String({
  ref: 'Parallel',
  description:
    'The number of containers to use to run the build. Default is null and the project default is used.\n',
})

export type Parallel = Static<typeof ParallelSchema>

export const StringOrNullSchema = Type.Union([Type.String({ ref: 'StringOrNull' }), Type.Null()])

export type StringOrNull = Static<typeof StringOrNullSchema>

export const ScopeSchema = Type.Union(
  [
    Type.Literal('write-settings'),
    Type.Literal('view-builds'),
    Type.Literal('read-settings'),
    Type.Literal('trigger-builds'),
    Type.Literal('all'),
    Type.Literal('status'),
    Type.Literal('none'),
  ],
  { ref: 'Scope' },
)

export type Scope = Static<typeof ScopeSchema>

export const ProjectSchema = Type.Object(
  {
    aws: Type.Optional(AwsSchema),
    branches: Type.Optional(Type.Object({})),
    campfire_notify_prefs: Type.Optional(StringOrNullSchema),
    campfire_room: Type.Optional(StringOrNullSchema),
    campfire_subdomain: Type.Optional(StringOrNullSchema),
    campfire_token: Type.Optional(StringOrNullSchema),
    compile: Type.Optional(Type.String()),
    default_branch: Type.Optional(Type.String()),
    dependencies: Type.Optional(Type.String()),
    extra: Type.Optional(Type.String()),
    feature_flags: Type.Optional(
      Type.Object({
        'build-fork-prs': Type.Optional(Type.Boolean()),
        fleet: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
        junit: Type.Optional(Type.Boolean()),
        oss: Type.Optional(Type.Boolean()),
        osx: Type.Optional(Type.Boolean()),
        'set-github-status': Type.Optional(Type.Boolean()),
        'trusty-beta': Type.Optional(Type.Boolean()),
      }),
    ),
    flowdock_api_token: Type.Optional(StringOrNullSchema),
    followed: Type.Optional(Type.Boolean()),
    has_usable_key: Type.Optional(Type.Boolean()),
    heroku_deploy_user: Type.Optional(StringOrNullSchema),
    hipchat_api_token: Type.Optional(StringOrNullSchema),
    hipchat_notify: Type.Optional(StringOrNullSchema),
    hipchat_notify_prefs: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hipchat_room: Type.Optional(StringOrNullSchema),
    irc_channel: Type.Optional(StringOrNullSchema),
    irc_keyword: Type.Optional(StringOrNullSchema),
    irc_notify_prefs: Type.Optional(StringOrNullSchema),
    irc_password: Type.Optional(StringOrNullSchema),
    irc_server: Type.Optional(StringOrNullSchema),
    irc_username: Type.Optional(StringOrNullSchema),
    language: Type.Optional(Type.String()),
    oss: Type.Optional(Type.Boolean()),
    parallel: Type.Optional(Type.Integer()),
    reponame: Type.Optional(Type.String()),
    scopes: Type.Optional(Type.Array(ScopeSchema)),
    setup: Type.Optional(Type.String()),
    slack_api_token: Type.Optional(StringOrNullSchema),
    slack_channel: Type.Optional(StringOrNullSchema),
    slack_channel_override: Type.Optional(StringOrNullSchema),
    slack_notify_prefs: Type.Optional(StringOrNullSchema),
    slack_subdomain: Type.Optional(StringOrNullSchema),
    slack_webhook_url: Type.Optional(Type.String({ format: 'uri' })),
    ssh_keys: Type.Optional(Type.Array(Type.String())),
    test: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
    vcs_type: Type.Optional(Type.String()),
    vcs_url: Type.Optional(Type.String({ format: 'uri' })),
  },
  { ref: 'Project' },
)

export type Project = Static<typeof ProjectSchema>

export const ProjectsSchema = Type.Array(ProjectSchema, { ref: 'Projects' })

export type Projects = Static<typeof ProjectsSchema>

export const RevisionSchema = Type.String({
  ref: 'Revision',
  description:
    'The specific revision to build.\nDefault is null and the head of the branch is used. Cannot be used with tag parameter.\n',
})

export type Revision = Static<typeof RevisionSchema>

export const TagSchema = Type.String({
  ref: 'Tag',
  description: 'The tag to build. Default is null. Cannot be used with revision parameter.\n',
})

export type Tag = Static<typeof TagSchema>

export const TestsSchema = Type.Object(
  {
    tests: Type.Optional(
      Type.Array(
        Type.Object({
          classname: Type.Optional(Type.String()),
          file: Type.Optional(Type.String()),
          message: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          result: Type.Optional(StatusSchema),
          run_time: Type.Optional(Type.Number()),
          source: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'Tests' },
)

export type Tests = Static<typeof TestsSchema>

export const BranchParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const BuildNumParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const EnvvarNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('completed'),
      Type.Literal('successful'),
      Type.Literal('failed'),
      Type.Literal('running'),
    ]),
  ),
)
export const FingerprintParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) <= 100,
          () => 'must be <= 100',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const OffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const ProjectParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UsernameParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const ApikeySecurityScheme = { in: 'query', name: 'circle-token', type: 'apiKey' }

export const EnvvarResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(EnvvarSchema)) } },
  description: 'XXX',
}
export const EnvvarsResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(EnvvarsSchema)) } },
  description: 'XXX',
}
export const KeyResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(KeySchema)) } },
  description: 'checkout key',
}
