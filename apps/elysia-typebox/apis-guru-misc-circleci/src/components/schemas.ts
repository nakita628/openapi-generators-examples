import { t } from 'elysia'

export const ArtifactSchema = t.Object({
  node_index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  path: t.Optional(t.String()),
  pretty_path: t.Optional(t.String()),
  url: t.Optional(t.String()),
})

export const ArtifactsSchema = t.Array(ArtifactSchema)

export const AwsSchema = t.Object({ keypair: t.Optional(t.Union([t.String(), t.Null()])) })

export const LifecycleSchema = t.UnionEnum(
  ['queued', 'scheduled', 'not_run', 'not_running', 'running', 'finished'],
  { default: undefined },
)

export const StatusSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const PreviousBuildSchema = t.Object(
  {
    build_num: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    build_time_millis: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    status: t.Optional(StatusSchema),
  },
  { description: 'previous build' },
)

export const BuildSchema = t.Object({
  body: t.Optional(t.String({ description: 'commit message body' })),
  branch: t.Optional(t.String()),
  build_time_millis: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  build_url: t.Optional(t.String({ format: 'uri' })),
  committer_email: t.Optional(t.String({ format: 'email' })),
  committer_name: t.Optional(t.String()),
  dont_build: t.Optional(
    t.Union([
      t.String({ description: "reason why we didn't build, if we didn't build" }),
      t.Null(),
    ]),
  ),
  lifecycle: t.Optional(LifecycleSchema),
  previous: t.Optional(PreviousBuildSchema),
  queued_at: t.Optional(t.Date({ description: 'time build was queued' })),
  reponame: t.Optional(t.String()),
  retry_of: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'build_num of the build this is a retry of',
      }),
      t.Null(),
    ]),
  ),
  start_time: t.Optional(t.Date({ description: 'time build started' })),
  stop_time: t.Optional(t.Date({ description: 'time build finished' })),
  subject: t.Optional(t.String()),
  username: t.Optional(t.String()),
  vcs_url: t.Optional(t.String({ format: 'uri' })),
  why: t.Optional(t.String({ description: 'short string explaining the reason we built' })),
})

export const Sha1Schema = t.String()

export const CommitDetailSchema = t.Object({
  author_date: t.Optional(t.Date()),
  author_email: t.Optional(t.String({ format: 'email' })),
  author_login: t.Optional(t.String()),
  author_name: t.Optional(t.String()),
  body: t.Optional(t.String()),
  commit: t.Optional(Sha1Schema),
  commit_url: t.Optional(t.String({ format: 'uri' })),
  committer_date: t.Optional(t.Date()),
  committer_email: t.Optional(t.String({ format: 'email' })),
  committer_login: t.Optional(t.String()),
  committer_name: t.Optional(t.String()),
  subject: t.Optional(t.String()),
})

export const CommitDetailsSchema = t.Array(CommitDetailSchema)

export const UserSchema = t.Object({
  admin: t.Optional(t.Boolean()),
  all_emails: t.Optional(t.Array(t.String({ format: 'email' }))),
  analytics_id: t.Optional(t.String()),
  avatar_url: t.Optional(t.String({ format: 'uri' })),
  basic_email_prefs: t.Optional(t.String()),
  bitbucket: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  bitbucket_authorized: t.Optional(t.Boolean()),
  containers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  created_at: t.Optional(t.Date()),
  days_left_in_trial: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  dev_admin: t.Optional(t.Boolean()),
  enrolled_betas: t.Optional(t.Array(t.String())),
  github_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  github_oauth_scopes: t.Optional(t.Array(t.String())),
  gravatar_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  heroku_api_key: t.Optional(t.Union([t.String(), t.Null()])),
  in_beta_program: t.Optional(t.Boolean()),
  login: t.Optional(t.String()),
  name: t.Optional(t.String()),
  organization_prefs: t.Optional(t.Object({})),
  parallelism: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  plan: t.Optional(t.Union([t.String(), t.Null()])),
  projects: t.Optional(t.Object({})),
  pusher_id: t.Optional(t.String()),
  selected_email: t.Optional(t.String({ format: 'email' })),
  sign_in_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  trial_end: t.Optional(t.Date()),
})

export const BuildDetailSchema = t.Object(
  {
    all_commit_details: t.Optional(CommitDetailsSchema),
    compare: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    job_name: t.Optional(t.String()),
    node: t.Optional(t.Unknown()),
    previous_successful_build: t.Optional(PreviousBuildSchema),
    retries: t.Optional(t.Union([t.Boolean(), t.Null()])),
    ssh_enabled: t.Optional(t.Union([t.Boolean(), t.Null()])),
    timedout: t.Optional(t.Union([t.Boolean(), t.Null()])),
    usage_queued_at: t.Optional(t.Date()),
    user: t.Optional(UserSchema),
  },
  { description: 'previous build' },
)

export const BuildParametersSchema = t.Object(
  {},
  {
    description:
      'Additional environment variables to inject into the build environment. A map of names to values.\n',
  },
)

export const OutcomeSchema = t.UnionEnum(
  ['canceled', 'infrastructure_fail', 'timedout', 'failed', 'no_tests', 'success'],
  { default: undefined },
)

export const BuildSummarySchema = t.Object({
  added_at: t.Optional(t.Date()),
  build_num: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  outcome: t.Optional(OutcomeSchema),
  pushed_at: t.Optional(t.Date()),
  status: t.Optional(StatusSchema),
  vcs_revision: t.Optional(Sha1Schema),
})

export const BuildsSchema = t.Array(BuildSchema)

export const EnvvarSchema = t.Object({
  name: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const EnvvarsSchema = t.Array(EnvvarSchema)

export const KeySchema = t.Object({
  fingerprint: t.Optional(t.String()),
  preferred: t.Optional(t.Boolean()),
  public_key: t.Optional(t.String()),
  time: t.Optional(t.Date({ description: 'when the key was issued' })),
  type: t.Optional(
    t.UnionEnum(['deploy-key', 'github-user-key'], {
      description: 'can be "deploy-key" or "github-user-key"\n',
      default: undefined,
    }),
  ),
})

export const KeysSchema = t.Array(KeySchema)

export const ParallelSchema = t.String({
  description:
    'The number of containers to use to run the build. Default is null and the project default is used.\n',
})

export const StringOrNullSchema = t.Union([t.String(), t.Null()])

export const ScopeSchema = t.UnionEnum(
  ['write-settings', 'view-builds', 'read-settings', 'trigger-builds', 'all', 'status', 'none'],
  { default: undefined },
)

export const ProjectSchema = t.Object({
  aws: t.Optional(AwsSchema),
  branches: t.Optional(t.Object({})),
  campfire_notify_prefs: t.Optional(StringOrNullSchema),
  campfire_room: t.Optional(StringOrNullSchema),
  campfire_subdomain: t.Optional(StringOrNullSchema),
  campfire_token: t.Optional(StringOrNullSchema),
  compile: t.Optional(t.String()),
  default_branch: t.Optional(t.String()),
  dependencies: t.Optional(t.String()),
  extra: t.Optional(t.String()),
  feature_flags: t.Optional(
    t.Object({
      'build-fork-prs': t.Optional(t.Boolean()),
      fleet: t.Optional(t.Union([t.Boolean(), t.Null()])),
      junit: t.Optional(t.Boolean()),
      oss: t.Optional(t.Boolean()),
      osx: t.Optional(t.Boolean()),
      'set-github-status': t.Optional(t.Boolean()),
      'trusty-beta': t.Optional(t.Boolean()),
    }),
  ),
  flowdock_api_token: t.Optional(StringOrNullSchema),
  followed: t.Optional(t.Boolean()),
  has_usable_key: t.Optional(t.Boolean()),
  heroku_deploy_user: t.Optional(StringOrNullSchema),
  hipchat_api_token: t.Optional(StringOrNullSchema),
  hipchat_notify: t.Optional(StringOrNullSchema),
  hipchat_notify_prefs: t.Optional(t.Union([t.String(), t.Null()])),
  hipchat_room: t.Optional(StringOrNullSchema),
  irc_channel: t.Optional(StringOrNullSchema),
  irc_keyword: t.Optional(StringOrNullSchema),
  irc_notify_prefs: t.Optional(StringOrNullSchema),
  irc_password: t.Optional(StringOrNullSchema),
  irc_server: t.Optional(StringOrNullSchema),
  irc_username: t.Optional(StringOrNullSchema),
  language: t.Optional(t.String()),
  oss: t.Optional(t.Boolean()),
  parallel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  reponame: t.Optional(t.String()),
  scopes: t.Optional(t.Array(ScopeSchema)),
  setup: t.Optional(t.String()),
  slack_api_token: t.Optional(StringOrNullSchema),
  slack_channel: t.Optional(StringOrNullSchema),
  slack_channel_override: t.Optional(StringOrNullSchema),
  slack_notify_prefs: t.Optional(StringOrNullSchema),
  slack_subdomain: t.Optional(StringOrNullSchema),
  slack_webhook_url: t.Optional(t.String({ format: 'uri' })),
  ssh_keys: t.Optional(t.Array(t.String())),
  test: t.Optional(t.String()),
  username: t.Optional(t.String()),
  vcs_type: t.Optional(t.String()),
  vcs_url: t.Optional(t.String({ format: 'uri' })),
})

export const ProjectsSchema = t.Array(ProjectSchema)

export const RevisionSchema = t.String({
  description:
    'The specific revision to build.\nDefault is null and the head of the branch is used. Cannot be used with tag parameter.\n',
})

export const TagSchema = t.String({
  description: 'The tag to build. Default is null. Cannot be used with revision parameter.\n',
})

export const TestsSchema = t.Object({
  tests: t.Optional(
    t.Array(
      t.Object({
        classname: t.Optional(t.String()),
        file: t.Optional(t.String()),
        message: t.Optional(t.String()),
        name: t.Optional(t.String()),
        result: t.Optional(StatusSchema),
        run_time: t.Optional(t.Number()),
        source: t.Optional(t.String()),
      }),
    ),
  ),
})
