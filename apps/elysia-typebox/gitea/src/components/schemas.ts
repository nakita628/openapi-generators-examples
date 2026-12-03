import { t } from 'elysia'

export const APIErrorSchema = t.Object(
  {
    message: t.Optional(t.String({ description: 'Message contains the error description' })),
    url: t.Optional(
      t.String({ format: 'uri', description: 'URL contains the documentation URL for this error' }),
    ),
  },
  { description: 'APIError is an api error with a message' },
)

export const AccessLevelNameSchema = t.UnionEnum(['none', 'read', 'write', 'admin', 'owner'], {
  default: undefined,
})

export const AccessTokenSchema = t.Object(
  {
    created_at: t.Optional(t.Date({ description: 'The timestamp when the token was created' })),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The unique identifier of the access token',
      }),
    ),
    last_used_at: t.Optional(t.Date({ description: 'The timestamp when the token was last used' })),
    name: t.Optional(t.String({ description: 'The name of the access token' })),
    scopes: t.Optional(
      t.Array(t.String(), { description: 'The scopes granted to this access token' }),
    ),
    sha1: t.Optional(t.String({ description: 'The SHA1 hash of the access token' })),
    token_last_eight: t.Optional(
      t.String({ description: 'The last eight characters of the token' }),
    ),
  },
  { title: 'AccessToken represents an API access token.' },
)

export const UserTypeStringSchema = t.UnionEnum(['User', 'Organization', 'Bot'], {
  default: undefined,
})

export const VisibilityStringSchema = t.UnionEnum(['public', 'limited', 'private'], {
  default: undefined,
})

export const UserSchema = t.Object(
  {
    active: t.Optional(t.Boolean({ description: 'Is user active' })),
    avatar_url: t.Optional(t.String({ format: 'uri', description: "URL to the user's avatar" })),
    created: t.Optional(t.Date()),
    description: t.Optional(t.String({ description: "the user's description" })),
    email: t.Optional(t.String({ format: 'email' })),
    followers_count: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'user counts' }),
    ),
    following_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    full_name: t.Optional(t.String({ description: "the user's full name" })),
    html_url: t.Optional(t.String({ format: 'uri', description: "URL to the user's gitea page" })),
    id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: "the user's id" }),
    ),
    is_admin: t.Optional(t.Boolean({ description: 'Is the user an administrator' })),
    language: t.Optional(t.String({ description: 'User locale' })),
    last_login: t.Optional(t.Date()),
    location: t.Optional(t.String({ description: "the user's location" })),
    login: t.Optional(t.String({ description: 'login of the user, same as `username`' })),
    login_name: t.Optional(
      t.String({
        description:
          'identifier of the user, provided by the external authenticator (if configured)',
      }),
    ),
    prohibit_login: t.Optional(t.Boolean({ description: 'Is user login prohibited' })),
    restricted: t.Optional(t.Boolean({ description: 'Is user restricted' })),
    source_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: "The ID of the user's Authentication Source",
      }),
    ),
    starred_repos_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    type: t.Optional(UserTypeStringSchema),
    visibility: t.Optional(VisibilityStringSchema),
    website: t.Optional(t.String({ description: "the user's website" })),
  },
  { description: 'User represents a user' },
)

export const ExternalTrackerSchema = t.Object(
  {
    external_tracker_format: t.Optional(
      t.String({
        description:
          'External Issue Tracker URL Format. Use the placeholders {user}, {repo} and {index} for the username, repository name and issue index.',
      }),
    ),
    external_tracker_regexp_pattern: t.Optional(
      t.String({ description: 'External Issue Tracker issue regular expression' }),
    ),
    external_tracker_style: t.Optional(
      t.String({
        description:
          'External Issue Tracker Number Format, either `numeric`, `alphanumeric`, or `regexp`',
      }),
    ),
    external_tracker_url: t.Optional(
      t.String({ format: 'uri', description: 'URL of external issue tracker.' }),
    ),
  },
  { description: 'ExternalTracker represents settings for external tracker' },
)

export const ExternalWikiSchema = t.Object(
  {
    external_wiki_url: t.Optional(
      t.String({ format: 'uri', description: 'URL of external wiki.' }),
    ),
  },
  { description: 'ExternalWiki represents setting for external wiki' },
)

export const InternalTrackerSchema = t.Object(
  {
    allow_only_contributors_to_track_time: t.Optional(
      t.Boolean({ description: 'Let only contributors track time (Built-in issue tracker)' }),
    ),
    creation_restriction: t.Optional(
      t.String({
        description:
          'who is allowed to create issues: "reader" (default, any user with read access), "member" (must be a collaborator with read access) or "writer" (must be a collaborator with write access).',
      }),
    ),
    enable_issue_dependencies: t.Optional(
      t.Boolean({
        description: 'Enable dependencies for issues and pull requests (Built-in issue tracker)',
      }),
    ),
    enable_time_tracker: t.Optional(
      t.Boolean({ description: 'Enable time tracking (Built-in issue tracker)' }),
    ),
  },
  { description: 'InternalTracker represents settings for internal tracker' },
)

export const ObjectFormatNameSchema = t.UnionEnum(['sha1', 'sha256'], { default: undefined })

export const PermissionSchema = t.Object(
  { admin: t.Optional(t.Boolean()), pull: t.Optional(t.Boolean()), push: t.Optional(t.Boolean()) },
  { description: 'Permission represents a set of permissions' },
)

export const OrganizationSchema = t.Object(
  {
    avatar_url: t.Optional(
      t.String({ format: 'uri', description: "The URL of the organization's avatar" }),
    ),
    description: t.Optional(t.String({ description: 'The description of the organization' })),
    email: t.Optional(t.String({ description: 'The email address of the organization' })),
    full_name: t.Optional(t.String({ description: 'The full display name of the organization' })),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The unique identifier of the organization',
      }),
    ),
    location: t.Optional(t.String({ description: 'The location of the organization' })),
    name: t.Optional(t.String({ description: 'The name of the organization' })),
    repo_admin_change_team_access: t.Optional(
      t.Boolean({ description: 'Whether repository administrators can change team access' }),
    ),
    username: t.Optional(
      t.String({ description: 'username of the organization\ndeprecated', deprecated: true }),
    ),
    visibility: t.Optional(VisibilityStringSchema),
    website: t.Optional(t.String({ description: 'The website URL of the organization' })),
  },
  { description: 'Organization represents an organization' },
)

export const TeamVisibilitySchema = t.UnionEnum(['public', 'limited', 'private'], {
  default: undefined,
})

export const TeamSchema = t.Object(
  {
    can_create_org_repo: t.Optional(
      t.Boolean({ description: 'Whether the team can create repositories in the organization' }),
    ),
    description: t.Optional(t.String({ description: 'The description of the team' })),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The unique identifier of the team',
      }),
    ),
    includes_all_repositories: t.Optional(
      t.Boolean({
        description: 'Whether the team has access to all repositories in the organization',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the team' })),
    organization: t.Optional(OrganizationSchema),
    permission: t.Optional(AccessLevelNameSchema),
    units: t.Optional(
      t.Array(t.String(), {
        example: [
          'repo.code',
          'repo.issues',
          'repo.ext_issues',
          'repo.wiki',
          'repo.pulls',
          'repo.releases',
          'repo.projects',
          'repo.ext_wiki',
        ],
        description:
          'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
        deprecated: true,
      }),
    ),
    units_map: t.Optional(
      t.Record(t.String(), t.String(), {
        example: {
          'repo.code': 'read',
          'repo.ext_issues': 'none',
          'repo.ext_wiki': 'none',
          'repo.issues': 'write',
          'repo.projects': 'none',
          'repo.pulls': 'owner',
          'repo.releases': 'none',
          'repo.wiki': 'admin',
        },
      }),
    ),
    visibility: t.Optional(TeamVisibilitySchema),
  },
  { description: 'Team represents a team in an organization' },
)

export const RepoTransferSchema = t.Object(
  {
    doer: t.Optional(UserSchema),
    recipient: t.Optional(UserSchema),
    teams: t.Optional(t.Array(TeamSchema)),
  },
  { description: 'RepoTransfer represents a pending repo transfer' },
)

export const RepositorySchema = t.Recursive((Self) =>
  t.Object(
    {
      allow_fast_forward_only_merge: t.Optional(t.Boolean()),
      allow_manual_merge: t.Optional(t.Boolean()),
      allow_merge_commits: t.Optional(t.Boolean()),
      allow_merge_update: t.Optional(t.Boolean()),
      allow_rebase: t.Optional(t.Boolean()),
      allow_rebase_explicit: t.Optional(t.Boolean()),
      allow_rebase_update: t.Optional(t.Boolean()),
      allow_squash_merge: t.Optional(t.Boolean()),
      archived: t.Optional(t.Boolean()),
      archived_at: t.Optional(t.Date()),
      autodetect_manual_merge: t.Optional(t.Boolean()),
      avatar_url: t.Optional(t.String({ format: 'uri' })),
      branch_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      clone_url: t.Optional(t.String({ format: 'uri' })),
      created_at: t.Optional(t.Date()),
      default_allow_maintainer_edit: t.Optional(t.Boolean()),
      default_branch: t.Optional(t.String()),
      default_delete_branch_after_merge: t.Optional(t.Boolean()),
      default_merge_style: t.Optional(t.String()),
      default_target_branch: t.Optional(t.String()),
      default_update_style: t.Optional(t.String()),
      description: t.Optional(t.String()),
      empty: t.Optional(t.Boolean()),
      external_tracker: t.Optional(ExternalTrackerSchema),
      external_wiki: t.Optional(ExternalWikiSchema),
      fork: t.Optional(t.Boolean()),
      forks_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      full_name: t.Optional(t.String()),
      has_actions: t.Optional(t.Boolean()),
      has_code: t.Optional(t.Boolean()),
      has_issues: t.Optional(t.Boolean()),
      has_packages: t.Optional(t.Boolean()),
      has_projects: t.Optional(t.Boolean()),
      has_pull_requests: t.Optional(t.Boolean()),
      has_releases: t.Optional(t.Boolean()),
      has_wiki: t.Optional(t.Boolean()),
      html_url: t.Optional(t.String({ format: 'uri' })),
      id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      ignore_whitespace_conflicts: t.Optional(t.Boolean()),
      internal: t.Optional(t.Boolean()),
      internal_tracker: t.Optional(InternalTrackerSchema),
      issues_creation_restriction: t.Optional(
        t.String({
          description: 'who is allowed to create issues: "reader", "member" or "writer"',
        }),
      ),
      language: t.Optional(t.String()),
      languages_url: t.Optional(t.String({ format: 'uri' })),
      licenses: t.Optional(t.Array(t.String())),
      link: t.Optional(t.String()),
      mirror: t.Optional(t.Boolean()),
      mirror_interval: t.Optional(t.String()),
      mirror_last_sync_at: t.Optional(t.Date()),
      mirror_updated: t.Optional(t.Date()),
      name: t.Optional(t.String()),
      object_format_name: t.Optional(ObjectFormatNameSchema),
      open_issues_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      open_pr_counter: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      original_url: t.Optional(t.String({ format: 'uri' })),
      owner: t.Optional(UserSchema),
      parent: t.Optional(Self),
      permissions: t.Optional(PermissionSchema),
      private: t.Optional(t.Boolean()),
      projects_mode: t.Optional(t.String()),
      pull_requests_creation_restriction: t.Optional(
        t.String({
          description: 'who is allowed to create pull requests: "reader", "member" or "writer"',
        }),
      ),
      release_counter: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      repo_transfer: t.Optional(RepoTransferSchema),
      size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      squash_merge_commit_message: t.Optional(t.String()),
      ssh_url: t.Optional(t.String({ format: 'uri' })),
      stars_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      template: t.Optional(t.Boolean()),
      topics: t.Optional(t.Array(t.String())),
      updated_at: t.Optional(t.Date()),
      url: t.Optional(t.String({ format: 'uri' })),
      watchers_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      website: t.Optional(t.String()),
    },
    { description: 'Repository represents a repository' },
  ),
)

export const PullRequestMinimalHeadRepoSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    name: t.Optional(t.String()),
    url: t.Optional(t.String({ format: 'uri' })),
  },
  {
    title:
      'PullRequestMinimalHeadRepo is a minimal description of the repository on one side of a pull request.',
  },
)

export const PullRequestMinimalHeadSchema = t.Object(
  {
    ref: t.Optional(t.String()),
    repo: t.Optional(PullRequestMinimalHeadRepoSchema),
    sha: t.Optional(t.String()),
  },
  { title: 'PullRequestMinimalHead is a minimal description of one side of a pull request.' },
)

export const PullRequestMinimalSchema = t.Object(
  {
    base: t.Optional(PullRequestMinimalHeadSchema),
    head: t.Optional(PullRequestMinimalHeadSchema),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    number: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    url: t.Optional(t.String({ format: 'uri' })),
  },
  {
    description:
      'PullRequestMinimal is the minimal information about a pull request, as\nreturned in the `pull_requests` field of a workflow run.',
  },
)

export const ActionWorkflowRunSchema = t.Object(
  {
    actor: t.Optional(UserSchema),
    artifacts_url: t.Optional(t.String({ format: 'uri' })),
    cancel_url: t.Optional(t.String({ format: 'uri' })),
    completed_at: t.Optional(t.Date()),
    conclusion: t.Optional(t.String()),
    created_at: t.Optional(t.Date()),
    display_title: t.Optional(t.String()),
    event: t.Optional(t.String()),
    head_branch: t.Optional(t.String()),
    head_repository: t.Optional(RepositorySchema),
    head_sha: t.Optional(t.String()),
    html_url: t.Optional(t.String({ format: 'uri' })),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    jobs_url: t.Optional(t.String({ format: 'uri' })),
    logs_url: t.Optional(t.String({ format: 'uri' })),
    path: t.Optional(t.String()),
    previous_attempt_url: t.Optional(
      t.String({
        format: 'uri',
        description:
          'PreviousAttemptURL is the API URL of the previous attempt of this run, e.g. ".../actions/runs/{run_id}/attempts/{attempt-1}".\nIt is set only when the current attempt is > 1 (i.e. a rerun). For the first attempt, or for legacy runs that pre-date ActionRunAttempt, it is null.',
      }),
    ),
    pull_requests: t.Optional(t.Array(PullRequestMinimalSchema)),
    repository: t.Optional(RepositorySchema),
    repository_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    rerun_url: t.Optional(t.String({ format: 'uri' })),
    run_attempt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'RunAttempt is 1-based for runs created after ActionRunAttempt was introduced.\nA value of 0 is a legacy-only sentinel for runs created before attempts existed\nand indicates no corresponding /attempts/{n} resource is available.',
      }),
    ),
    run_number: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    started_at: t.Optional(t.Date()),
    status: t.Optional(t.String()),
    trigger_actor: t.Optional(UserSchema),
    updated_at: t.Optional(t.Date()),
    url: t.Optional(t.String({ format: 'uri' })),
  },
  { description: 'ActionWorkflowRun represents a WorkflowRun' },
)

export const ActionArtifactSchema = t.Object(
  {
    archive_download_url: t.Optional(t.String({ format: 'uri' })),
    created_at: t.Optional(t.Date()),
    expired: t.Optional(t.Boolean()),
    expires_at: t.Optional(t.Date()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    name: t.Optional(t.String()),
    size_in_bytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    updated_at: t.Optional(t.Date()),
    url: t.Optional(t.String({ format: 'uri' })),
    workflow_run: t.Optional(ActionWorkflowRunSchema),
  },
  { description: 'ActionArtifact represents a ActionArtifact' },
)

export const ActionArtifactsResponseSchema = t.Object(
  {
    artifacts: t.Optional(t.Array(ActionArtifactSchema)),
    total_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'ActionArtifactsResponse returns ActionArtifacts' },
)

export const ActionRunnerLabelSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    name: t.Optional(t.String()),
    type: t.Optional(t.String()),
  },
  { description: 'ActionRunnerLabel represents a Runner Label' },
)

export const ActionRunnerSchema = t.Object(
  {
    busy: t.Optional(t.Boolean()),
    disabled: t.Optional(t.Boolean()),
    ephemeral: t.Optional(t.Boolean()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    labels: t.Optional(t.Array(ActionRunnerLabelSchema)),
    name: t.Optional(t.String()),
    status: t.Optional(t.String()),
  },
  { description: 'ActionRunner represents a Runner' },
)

export const ActionRunnersResponseSchema = t.Object(
  {
    runners: t.Optional(t.Array(ActionRunnerSchema)),
    total_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'ActionRunnersResponse returns Runners' },
)

export const ActionTaskSchema = t.Object(
  {
    created_at: t.Optional(t.Date()),
    display_title: t.Optional(
      t.String({ description: 'DisplayTitle is the display title for the workflow run' }),
    ),
    event: t.Optional(
      t.String({ description: 'Event is the type of event that triggered the workflow' }),
    ),
    head_branch: t.Optional(
      t.String({ description: 'HeadBranch is the branch that triggered the workflow' }),
    ),
    head_sha: t.Optional(
      t.String({ description: 'HeadSHA is the commit SHA that triggered the workflow' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'ID is the unique identifier for the action task',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name is the name of the workflow' })),
    run_number: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'RunNumber is the sequential number of the workflow run',
      }),
    ),
    run_started_at: t.Optional(t.Date()),
    status: t.Optional(
      t.String({ description: 'Status indicates the current status of the workflow run' }),
    ),
    updated_at: t.Optional(t.Date()),
    url: t.Optional(
      t.String({ format: 'uri', description: 'URL is the API URL for this workflow run' }),
    ),
    workflow_id: t.Optional(
      t.String({ description: 'WorkflowID is the identifier of the workflow' }),
    ),
  },
  { description: 'ActionTask represents a ActionTask' },
)

export const ActionTaskResponseSchema = t.Object(
  {
    total_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'TotalCount is the total number of workflow runs',
      }),
    ),
    workflow_runs: t.Optional(
      t.Array(ActionTaskSchema, { description: 'Entries contains the list of workflow runs' }),
    ),
  },
  { description: 'ActionTaskResponse returns a ActionTask' },
)

export const ActionVariableSchema = t.Object(
  {
    data: t.Optional(t.String({ description: 'the value of the variable' })),
    description: t.Optional(t.String({ description: 'the description of the variable' })),
    name: t.Optional(t.String({ description: 'the name of the variable' })),
    owner_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'the owner to which the variable belongs',
      }),
    ),
    repo_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'the repository to which the variable belongs',
      }),
    ),
  },
  { description: 'ActionVariable return value of the query API' },
)

export const ActionWorkflowSchema = t.Object(
  {
    badge_url: t.Optional(
      t.String({ format: 'uri', description: 'BadgeURL is the URL for the workflow badge' }),
    ),
    created_at: t.Optional(t.Date()),
    deleted_at: t.Optional(t.Date()),
    html_url: t.Optional(
      t.String({ format: 'uri', description: 'HTMLURL is the web URL for viewing the workflow' }),
    ),
    id: t.Optional(t.String({ description: 'ID is the unique identifier for the workflow' })),
    name: t.Optional(t.String({ description: 'Name is the name of the workflow' })),
    path: t.Optional(t.String({ description: 'Path is the file path of the workflow' })),
    state: t.Optional(
      t.String({ description: 'State indicates if the workflow is active or disabled' }),
    ),
    updated_at: t.Optional(t.Date()),
    url: t.Optional(
      t.String({ format: 'uri', description: 'URL is the API URL for this workflow' }),
    ),
  },
  { description: 'ActionWorkflow represents a ActionWorkflow' },
)

export const ActionWorkflowStepSchema = t.Object(
  {
    completed_at: t.Optional(t.Date()),
    conclusion: t.Optional(t.String()),
    name: t.Optional(t.String()),
    number: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    started_at: t.Optional(t.Date()),
    status: t.Optional(t.String()),
  },
  { description: 'ActionWorkflowStep represents a step of a WorkflowJob' },
)

export const ActionWorkflowJobSchema = t.Object(
  {
    completed_at: t.Optional(t.Date()),
    conclusion: t.Optional(t.String()),
    created_at: t.Optional(t.Date()),
    head_branch: t.Optional(t.String()),
    head_sha: t.Optional(t.String()),
    html_url: t.Optional(t.String({ format: 'uri' })),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    labels: t.Optional(t.Array(t.String())),
    name: t.Optional(t.String()),
    run_attempt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    run_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    run_url: t.Optional(t.String({ format: 'uri' })),
    runner_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    runner_name: t.Optional(t.String()),
    started_at: t.Optional(t.Date()),
    status: t.Optional(t.String()),
    steps: t.Optional(t.Array(ActionWorkflowStepSchema)),
    url: t.Optional(t.String({ format: 'uri' })),
  },
  { description: 'ActionWorkflowJob represents a WorkflowJob' },
)

export const ActionWorkflowJobsResponseSchema = t.Object(
  {
    jobs: t.Optional(t.Array(ActionWorkflowJobSchema)),
    total_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'ActionWorkflowJobsResponse returns ActionWorkflowJobs' },
)

export const ActionWorkflowResponseSchema = t.Object(
  {
    total_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    workflows: t.Optional(t.Array(ActionWorkflowSchema)),
  },
  { description: 'ActionWorkflowResponse returns a ActionWorkflow' },
)

export const ActionWorkflowRunsResponseSchema = t.Object(
  {
    total_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    workflow_runs: t.Optional(t.Array(ActionWorkflowRunSchema)),
  },
  { description: 'ActionWorkflowRunsResponse returns ActionWorkflowRuns' },
)

export const AttachmentSchema = t.Object(
  {
    browser_download_url: t.Optional(
      t.String({ format: 'uri', description: 'DownloadURL is the URL to download the attachment' }),
    ),
    created_at: t.Optional(
      t.Date({ description: 'Created is the time when the attachment was uploaded' }),
    ),
    digest: t.Optional(
      t.String({
        description:
          'Digest is the SHA-256 of the content as "sha256:{hex}", omitted when not recorded at upload',
      }),
    ),
    download_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'DownloadCount is the number of times the attachment has been downloaded',
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'ID is the unique identifier for the attachment',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name is the filename of the attachment' })),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Size is the file size in bytes',
      }),
    ),
    uuid: t.Optional(
      t.String({ description: 'UUID is the unique identifier for the attachment file' }),
    ),
  },
  { description: 'Attachment a generic attachment' },
)

export const CommentSchema = t.Object(
  {
    assets: t.Optional(
      t.Array(AttachmentSchema, {
        description: 'Attachments contains files attached to the comment',
      }),
    ),
    body: t.Optional(t.String({ description: 'Body contains the comment text content' })),
    created_at: t.Optional(t.Date()),
    html_url: t.Optional(
      t.String({ format: 'uri', description: 'HTMLURL is the web URL for viewing the comment' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'ID is the unique identifier for the comment',
      }),
    ),
    issue_url: t.Optional(
      t.String({ format: 'uri', description: 'IssueURL is the API URL for the issue' }),
    ),
    pull_request_url: t.Optional(
      t.String({
        format: 'uri',
        description: 'PRURL is the API URL for the pull request (if applicable)',
      }),
    ),
    updated_at: t.Optional(t.Date()),
    user: t.Optional(UserSchema),
  },
  { description: 'Comment represents a comment on a commit or issue' },
)

export const ActivitySchema = t.Object({
  act_user: t.Optional(UserSchema),
  act_user_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the user who performed the action',
    }),
  ),
  comment: t.Optional(CommentSchema),
  comment_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the comment associated with the activity (if applicable)',
    }),
  ),
  content: t.Optional(
    t.String({ description: 'Additional content or details about the activity' }),
  ),
  created: t.Optional(t.Date({ description: 'The date and time when the activity occurred' })),
  id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The unique identifier of the activity',
    }),
  ),
  is_private: t.Optional(
    t.Boolean({ description: 'Whether this activity is from a private repository' }),
  ),
  op_type: t.Optional(
    t.UnionEnum(
      [
        'create_repo',
        'rename_repo',
        'star_repo',
        'watch_repo',
        'commit_repo',
        'create_issue',
        'create_pull_request',
        'transfer_repo',
        'push_tag',
        'comment_issue',
        'merge_pull_request',
        'close_issue',
        'reopen_issue',
        'close_pull_request',
        'reopen_pull_request',
        'delete_tag',
        'delete_branch',
        'mirror_sync_push',
        'mirror_sync_create',
        'mirror_sync_delete',
        'approve_pull_request',
        'reject_pull_request',
        'comment_pull',
        'publish_release',
        'pull_review_dismissed',
        'pull_request_ready_for_review',
        'auto_merge_pull_request',
      ],
      { description: 'the type of action', default: undefined },
    ),
  ),
  ref_name: t.Optional(
    t.String({
      description: 'The name of the git reference (branch/tag) associated with the activity',
    }),
  ),
  repo: t.Optional(RepositorySchema),
  repo_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the repository associated with the activity',
    }),
  ),
  user_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ID of the user who receives/sees this activity',
    }),
  ),
})

export const RepoWritePermissionSchema = t.UnionEnum(['read', 'write', 'admin'], {
  default: undefined,
})

export const AddCollaboratorOptionSchema = t.Object(
  { permission: t.Optional(RepoWritePermissionSchema) },
  {
    description:
      'AddCollaboratorOption options when adding a user as a collaborator of a repository',
  },
)

export const AddTimeOptionSchema = t.Object(
  {
    created: t.Optional(t.Date()),
    time: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'time in seconds' }),
    user_name: t.Optional(
      t.String({
        description: 'username of the user who spent the time working on the issue (optional)',
      }),
    ),
  },
  { description: 'AddTimeOption options for adding time to an issue' },
)

export const AddToMergeQueueOptionSchema = t.Object(
  {
    head_commit_id: t.Optional(
      t.String({ description: 'Only add the pull request if its head is still this commit' }),
    ),
    jump: t.Optional(
      t.Boolean({
        description:
          'Put the pull request at the front of the queue, even if already queued, requires repository admin',
      }),
    ),
  },
  { description: 'AddToMergeQueueOption options for adding a pull request to the merge queue' },
)

export const AnnotatedTagObjectSchema = t.Object(
  {
    sha: t.Optional(t.String({ description: 'The SHA hash of the tagged object' })),
    type: t.Optional(
      t.String({ description: 'The type of the tagged object (e.g., commit, tree)' }),
    ),
    url: t.Optional(
      t.String({ format: 'uri', description: 'The URL to access the tagged object' }),
    ),
  },
  { description: 'AnnotatedTagObject contains meta information of the tag object' },
)

export const CommitUserSchema = t.Object(
  {
    date: t.Optional(t.String({ description: 'Date is the commit date in string format' })),
    email: t.Optional(
      t.String({ format: 'email', description: "Email is the person's email address" }),
    ),
    name: t.Optional(t.String({ description: "Name is the person's name" })),
  },
  { title: 'CommitUser contains information of a user in the context of a commit.' },
)

export const PayloadUserSchema = t.Object(
  {
    email: t.Optional(t.String({ format: 'email' })),
    name: t.Optional(t.String({ description: 'Full name of the commit author' })),
    username: t.Optional(t.String({ description: 'username of the user' })),
  },
  { description: 'PayloadUser represents the author or committer of a commit' },
)

export const PayloadCommitVerificationSchema = t.Object(
  {
    payload: t.Optional(t.String({ description: 'The signed payload content' })),
    reason: t.Optional(t.String({ description: 'The reason for the verification status' })),
    signature: t.Optional(t.String({ description: 'The GPG signature of the commit' })),
    signer: t.Optional(PayloadUserSchema),
    verified: t.Optional(t.Boolean({ description: 'Whether the commit signature is verified' })),
  },
  { description: 'PayloadCommitVerification represents the GPG verification of a commit' },
)

export const AnnotatedTagSchema = t.Object(
  {
    message: t.Optional(t.String({ description: 'The message associated with the annotated tag' })),
    object: t.Optional(AnnotatedTagObjectSchema),
    sha: t.Optional(t.String({ description: 'The SHA hash of the annotated tag' })),
    tag: t.Optional(t.String({ description: 'The name of the annotated tag' })),
    tagger: t.Optional(CommitUserSchema),
    url: t.Optional(
      t.String({ format: 'uri', description: 'The URL to access the annotated tag' }),
    ),
    verification: t.Optional(PayloadCommitVerificationSchema),
  },
  { description: 'AnnotatedTag represents an annotated tag' },
)

export const IdentitySchema = t.Object(
  {
    email: t.Optional(
      t.String({ format: 'email', description: "Email is the person's email address" }),
    ),
    name: t.Optional(t.String({ description: "Name is the person's name" })),
  },
  { description: "Identity for a person's identity like an author or committer" },
)

export const CommitDateOptionsSchema = t.Object(
  {
    author: t.Optional(t.Date({ description: 'Author is the author date for the commit' })),
    committer: t.Optional(
      t.Date({ description: 'Committer is the committer date for the commit' }),
    ),
  },
  { description: 'CommitDateOptions store dates for GIT_AUTHOR_DATE and GIT_COMMITTER_DATE' },
)

export const ApplyDiffPatchFileOptionsSchema = t.Object(
  {
    author: t.Optional(IdentitySchema),
    branch: t.Optional(
      t.String({
        description:
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
      }),
    ),
    committer: t.Optional(IdentitySchema),
    content: t.String(),
    dates: t.Optional(CommitDateOptionsSchema),
    force_push: t.Optional(
      t.Boolean({
        description: 'force_push (optional) will do a force-push if the new branch already exists',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
      }),
    ),
    new_branch: t.Optional(
      t.String({
        description:
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
      }),
    ),
    signoff: t.Optional(
      t.Boolean({
        description:
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
      }),
    ),
  },
  {
    description:
      'ApplyDiffPatchFileOptions options for applying a diff patch\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
  },
)

export const BadgeSchema = t.Object(
  {
    description: t.Optional(t.String()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    image_url: t.Optional(t.String({ format: 'uri' })),
    slug: t.Optional(t.String()),
  },
  { description: 'Badge represents a user badge' },
)

export const PayloadCommitSchema = t.Object(
  {
    added: t.Optional(t.Array(t.String(), { description: 'List of files added in this commit' })),
    author: t.Optional(PayloadUserSchema),
    committer: t.Optional(PayloadUserSchema),
    id: t.Optional(t.String({ description: 'sha1 hash of the commit' })),
    message: t.Optional(t.String({ description: 'The commit message' })),
    modified: t.Optional(
      t.Array(t.String(), { description: 'List of files modified in this commit' }),
    ),
    removed: t.Optional(
      t.Array(t.String(), { description: 'List of files removed in this commit' }),
    ),
    timestamp: t.Optional(t.Date({ description: 'The timestamp when the commit was made' })),
    tree_id: t.Optional(t.String()),
    url: t.Optional(t.String({ format: 'uri', description: 'The URL to view this commit' })),
    verification: t.Optional(PayloadCommitVerificationSchema),
  },
  { description: 'PayloadCommit represents a commit' },
)

export const BranchSchema = t.Object(
  {
    commit: t.Optional(PayloadCommitSchema),
    effective_branch_protection_name: t.Optional(
      t.String({
        description:
          'EffectiveBranchProtectionName is the name of the effective branch protection rule',
      }),
    ),
    enable_status_check: t.Optional(
      t.Boolean({ description: 'EnableStatusCheck indicates if status checks are enabled' }),
    ),
    name: t.Optional(t.String({ description: 'Name is the branch name' })),
    protected: t.Optional(
      t.Boolean({ description: 'Protected indicates if the branch is protected' }),
    ),
    required_approvals: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'RequiredApprovals is the number of required approvals for pull requests',
      }),
    ),
    status_check_contexts: t.Optional(
      t.Array(t.String(), {
        description: 'StatusCheckContexts contains the list of required status check contexts',
      }),
    ),
    user_can_merge: t.Optional(
      t.Boolean({
        description: 'UserCanMerge indicates if the current user can merge to this branch',
      }),
    ),
    user_can_push: t.Optional(
      t.Boolean({
        description: 'UserCanPush indicates if the current user can push to this branch',
      }),
    ),
  },
  { description: 'Branch represents a repository branch' },
)

export const MergeQueueGroupingStrategySchema = t.UnionEnum(['ALLGREEN', 'HEADGREEN'], {
  default: undefined,
})

export const MergeQueueMergeMethodSchema = t.UnionEnum(
  ['merge', 'rebase', 'rebase-merge', 'squash'],
  { default: undefined },
)

export const BranchProtectionMergeQueueSchema = t.Object(
  {
    check_response_timeout_minutes: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Minutes after which required checks that did not report count as failed',
      }),
    ),
    grouping_strategy: t.Optional(MergeQueueGroupingStrategySchema),
    max_entries_to_build: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Maximum number of queue entries built and tested at the same time, 0 pauses new builds',
      }),
    ),
    max_entries_to_merge: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Maximum number of pull requests merged together',
      }),
    ),
    merge_method: t.Optional(MergeQueueMergeMethodSchema),
    min_entries_to_merge: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Minimum number of pull requests merged together',
      }),
    ),
    min_entries_to_merge_wait_minutes: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Minutes to wait for the minimum group size before merging anyway',
      }),
    ),
  },
  {
    description: 'BranchProtectionMergeQueue holds the merge queue settings of a branch protection',
  },
)

export const BranchProtectionSchema = t.Object(
  {
    approvals_whitelist_teams: t.Optional(t.Array(t.String())),
    approvals_whitelist_username: t.Optional(t.Array(t.String())),
    block_admin_merge_override: t.Optional(t.Boolean()),
    block_on_codeowner_reviews: t.Optional(t.Boolean()),
    block_on_official_review_requests: t.Optional(t.Boolean()),
    block_on_outdated_branch: t.Optional(t.Boolean()),
    block_on_rejected_reviews: t.Optional(t.Boolean()),
    branch_name: t.Optional(t.String()),
    bypass_allowlist_teams: t.Optional(t.Array(t.String())),
    bypass_allowlist_usernames: t.Optional(t.Array(t.String())),
    created_at: t.Optional(t.Date()),
    deletion_allowlist_teams: t.Optional(t.Array(t.String())),
    deletion_allowlist_usernames: t.Optional(t.Array(t.String())),
    dismiss_stale_approvals: t.Optional(t.Boolean()),
    enable_approvals_whitelist: t.Optional(t.Boolean()),
    enable_bypass_allowlist: t.Optional(t.Boolean()),
    enable_deletion: t.Optional(t.Boolean()),
    enable_deletion_allowlist: t.Optional(t.Boolean()),
    enable_force_push: t.Optional(t.Boolean()),
    enable_force_push_allowlist: t.Optional(t.Boolean()),
    enable_merge_whitelist: t.Optional(t.Boolean()),
    enable_push: t.Optional(t.Boolean()),
    enable_push_whitelist: t.Optional(t.Boolean()),
    enable_status_check: t.Optional(t.Boolean()),
    force_push_allowlist_deploy_keys: t.Optional(t.Boolean()),
    force_push_allowlist_teams: t.Optional(t.Array(t.String())),
    force_push_allowlist_usernames: t.Optional(t.Array(t.String())),
    ignore_stale_approvals: t.Optional(t.Boolean()),
    merge_queue: t.Optional(BranchProtectionMergeQueueSchema),
    merge_whitelist_teams: t.Optional(t.Array(t.String())),
    merge_whitelist_usernames: t.Optional(t.Array(t.String())),
    priority: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Priority is the priority of this branch protection rule',
      }),
    ),
    protected_file_patterns: t.Optional(t.String()),
    push_whitelist_deploy_keys: t.Optional(t.Boolean()),
    push_whitelist_teams: t.Optional(t.Array(t.String())),
    push_whitelist_usernames: t.Optional(t.Array(t.String())),
    require_merge_queue: t.Optional(t.Boolean()),
    require_signed_commits: t.Optional(t.Boolean()),
    required_approvals: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    rule_name: t.Optional(
      t.String({ description: 'RuleName is the name of the branch protection rule' }),
    ),
    status_check_contexts: t.Optional(t.Array(t.String())),
    unprotected_file_patterns: t.Optional(t.String()),
    updated_at: t.Optional(t.Date()),
  },
  { description: 'BranchProtection represents a branch protection for a repository' },
)

export const BranchProtectionMergeQueueOptionSchema = t.Object(
  {
    check_response_timeout_minutes: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Minutes after which required checks that did not report count as failed',
      }),
    ),
    grouping_strategy: t.Optional(MergeQueueGroupingStrategySchema),
    max_entries_to_build: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Maximum number of queue entries built and tested at the same time, 0 pauses new builds',
      }),
    ),
    max_entries_to_merge: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Maximum number of pull requests merged together',
      }),
    ),
    merge_method: t.Optional(MergeQueueMergeMethodSchema),
    min_entries_to_merge: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Minimum number of pull requests merged together',
      }),
    ),
    min_entries_to_merge_wait_minutes: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Minutes to wait for the minimum group size before merging anyway',
      }),
    ),
  },
  {
    description:
      'BranchProtectionMergeQueueOption sets merge queue settings of a branch protection, unset fields are kept',
  },
)

export const ChangeFileOperationSchema = t.Object(
  {
    content: t.Optional(
      t.String({ description: 'new or updated file content, it must be base64 encoded' }),
    ),
    from_path: t.Optional(t.String({ description: 'old path of the file to move' })),
    operation: t.UnionEnum(['create', 'update', 'upload', 'rename', 'delete'], {
      description:
        'indicates what to do with the file: "create" for creating a new file, "update" for updating an existing file,\n"upload" for creating or updating a file, "rename" for renaming a file, and "delete" for deleting an existing file.',
      default: undefined,
    }),
    path: t.String({ description: 'path to the existing or new file' }),
    sha: t.Optional(
      t.String({
        description:
          'the blob ID (SHA) for the file that already exists, required for changing existing files',
      }),
    ),
  },
  { description: 'ChangeFileOperation for creating, updating or deleting a file' },
)

export const ChangeFilesOptionsSchema = t.Object(
  {
    author: t.Optional(IdentitySchema),
    branch: t.Optional(
      t.String({
        description:
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
      }),
    ),
    committer: t.Optional(IdentitySchema),
    dates: t.Optional(CommitDateOptionsSchema),
    files: t.Array(ChangeFileOperationSchema, { description: 'list of file operations' }),
    force_push: t.Optional(
      t.Boolean({
        description: 'force_push (optional) will do a force-push if the new branch already exists',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
      }),
    ),
    new_branch: t.Optional(
      t.String({
        description:
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
      }),
    ),
    signoff: t.Optional(
      t.Boolean({
        description:
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
      }),
    ),
  },
  {
    description:
      'ChangeFilesOptions options for creating, updating or deleting multiple files\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
  },
)

export const ChangedFileSchema = t.Object(
  {
    additions: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of lines added to the file',
      }),
    ),
    changes: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The total number of changes to the file',
      }),
    ),
    contents_url: t.Optional(
      t.String({ format: 'uri', description: 'The API URL to get the file contents' }),
    ),
    deletions: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of lines deleted from the file',
      }),
    ),
    filename: t.Optional(t.String({ description: 'The name of the changed file' })),
    html_url: t.Optional(
      t.String({ format: 'uri', description: 'The HTML URL to view the file changes' }),
    ),
    previous_filename: t.Optional(
      t.String({ description: 'The previous filename if the file was renamed' }),
    ),
    raw_url: t.Optional(
      t.String({ format: 'uri', description: 'The raw URL to download the file' }),
    ),
    status: t.Optional(
      t.String({ description: 'The status of the file change (added, modified, deleted, etc.)' }),
    ),
  },
  { description: 'ChangedFile store information about files affected by the pull request' },
)

export const CodeSearchTextMatchTermSchema = t.Object(
  {
    indices: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description: 'Start and end UTF-8 byte offsets in the fragment, end-exclusive',
      }),
    ),
    text: t.Optional(t.String()),
  },
  { title: 'CodeSearchTextMatchTerm is a matched term.' },
)

export const CodeSearchTextMatchSchema = t.Object(
  {
    fragment: t.Optional(t.String()),
    matches: t.Optional(t.Array(CodeSearchTextMatchTermSchema)),
    object_type: t.Optional(t.String()),
    object_url: t.Optional(t.String({ format: 'uri' })),
    property: t.Optional(t.String()),
  },
  { title: 'CodeSearchTextMatch is a matching fragment.' },
)

export const CodeSearchResultItemSchema = t.Object(
  {
    html_url: t.Optional(
      t.String({ format: 'uri', description: 'File URL at the searched commit' }),
    ),
    language: t.Optional(t.String({ description: 'Programming language (Gitea extension)' })),
    name: t.Optional(t.String()),
    path: t.Optional(t.String()),
    repository: t.Optional(RepositorySchema),
    text_matches: t.Optional(t.Array(CodeSearchTextMatchSchema)),
    url: t.Optional(
      t.String({ format: 'uri', description: 'Contents API URL at the searched commit' }),
    ),
  },
  { title: 'CodeSearchResultItem is a matching file.' },
)

export const CodeSearchResultsSchema = t.Object(
  {
    incomplete_results: t.Optional(t.Boolean({ description: 'Search stopped early' })),
    items: t.Optional(t.Array(CodeSearchResultItemSchema)),
    total_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { title: 'CodeSearchResults contains matching files.' },
)

export const CommitStatusStateSchema = t.UnionEnum(
  ['pending', 'running', 'success', 'error', 'failure', 'warning', 'skipped'],
  { default: undefined },
)

export const CommitStatusSchema = t.Object(
  {
    context: t.Optional(
      t.String({ description: 'Context is the unique context identifier for the status' }),
    ),
    created_at: t.Optional(t.Date()),
    creator: t.Optional(UserSchema),
    description: t.Optional(
      t.String({ description: 'Description provides a brief description of the status' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'ID is the unique identifier for the commit status',
      }),
    ),
    status: t.Optional(CommitStatusStateSchema),
    target_url: t.Optional(
      t.String({ format: 'uri', description: 'TargetURL is the URL to link to for more details' }),
    ),
    updated_at: t.Optional(t.Date()),
    url: t.Optional(t.String({ format: 'uri', description: 'URL is the API URL for this status' })),
  },
  { description: 'CommitStatus holds a single status of a single Commit' },
)

export const CombinedStatusSchema = t.Object(
  {
    commit_url: t.Optional(
      t.String({ format: 'uri', description: 'CommitURL is the API URL for the commit' }),
    ),
    repository: t.Optional(RepositorySchema),
    sha: t.Optional(t.String({ description: 'SHA is the commit SHA this status applies to' })),
    state: t.Optional(CommitStatusStateSchema),
    statuses: t.Optional(
      t.Array(CommitStatusSchema, {
        description: 'Statuses contains all individual commit statuses',
      }),
    ),
    total_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'TotalCount is the total number of statuses',
      }),
    ),
    url: t.Optional(
      t.String({ format: 'uri', description: 'URL is the API URL for this combined status' }),
    ),
  },
  {
    description: 'CombinedStatus holds the combined state of several statuses for a single commit',
  },
)

export const CommitMetaSchema = t.Object(
  {
    created: t.Optional(t.Date({ description: 'Created is the time when the commit was created' })),
    sha: t.Optional(t.String({ description: 'SHA is the commit SHA hash' })),
    url: t.Optional(t.String({ format: 'uri', description: 'URL is the API URL for the commit' })),
  },
  { title: 'CommitMeta contains meta information of a commit in terms of API.' },
)

export const RepoCommitSchema = t.Object(
  {
    author: t.Optional(CommitUserSchema),
    committer: t.Optional(CommitUserSchema),
    message: t.Optional(t.String({ description: 'Message is the commit message' })),
    tree: t.Optional(CommitMetaSchema),
    url: t.Optional(t.String({ format: 'uri', description: 'URL is the API URL for the commit' })),
    verification: t.Optional(PayloadCommitVerificationSchema),
  },
  { title: 'RepoCommit contains information of a commit in the context of a repository.' },
)

export const CommitAffectedFilesSchema = t.Object(
  {
    filename: t.Optional(t.String({ description: 'Filename is the path of the affected file' })),
    status: t.Optional(
      t.String({
        description: 'Status indicates how the file was affected (added, modified, deleted)',
      }),
    ),
  },
  { description: 'CommitAffectedFiles store information about files affected by the commit' },
)

export const CommitStatsSchema = t.Object(
  {
    additions: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Additions is the number of lines added',
      }),
    ),
    deletions: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Deletions is the number of lines deleted',
      }),
    ),
    total: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Total is the total number of lines changed',
      }),
    ),
  },
  { description: 'CommitStats is statistics for a RepoCommit' },
)

export const CommitSchema = t.Object(
  {
    author: t.Optional(UserSchema),
    commit: t.Optional(RepoCommitSchema),
    committer: t.Optional(UserSchema),
    created: t.Optional(t.Date({ description: 'Created is the time when the commit was created' })),
    files: t.Optional(
      t.Array(CommitAffectedFilesSchema, {
        description: 'Files contains information about files affected by the commit',
      }),
    ),
    html_url: t.Optional(
      t.String({ format: 'uri', description: 'HTMLURL is the web URL for viewing the commit' }),
    ),
    parents: t.Optional(
      t.Array(CommitMetaSchema, { description: 'Parents contains the parent commit information' }),
    ),
    sha: t.Optional(t.String({ description: 'SHA is the commit SHA hash' })),
    stats: t.Optional(CommitStatsSchema),
    url: t.Optional(t.String({ format: 'uri', description: 'URL is the API URL for the commit' })),
  },
  { title: 'Commit contains information generated from a Git commit.' },
)

export const CompareSchema = t.Object(
  {
    commits: t.Optional(t.Array(CommitSchema)),
    total_commits: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { title: 'Compare represents a comparison between two commits.' },
)

export const FileLinksResponseSchema = t.Object(
  {
    git: t.Optional(t.String({ description: 'GitURL is the Git API URL for this file' })),
    html: t.Optional(t.String({ description: 'HTMLURL is the web URL for this file' })),
    self: t.Optional(t.String({ description: 'Self is the API URL for this file' })),
  },
  { description: "FileLinksResponse contains the links for a repo's file" },
)

export const ContentsResponseSchema = t.Object(
  {
    _links: t.Optional(FileLinksResponseSchema),
    content: t.Optional(
      t.String({ description: '`content` is populated when `type` is `file`, otherwise null' }),
    ),
    download_url: t.Optional(
      t.String({
        format: 'uri',
        description: 'DownloadURL is the direct download URL for this file',
      }),
    ),
    encoding: t.Optional(
      t.String({ description: '`encoding` is populated when `type` is `file`, otherwise null' }),
    ),
    git_url: t.Optional(
      t.String({ format: 'uri', description: 'GitURL is the Git API URL for this blob or tree' }),
    ),
    html_url: t.Optional(
      t.String({ format: 'uri', description: 'HTMLURL is the web URL for this file or directory' }),
    ),
    last_author_date: t.Optional(t.Date()),
    last_commit_message: t.Optional(
      t.String({
        description: 'LastCommitMessage is the message of the last commit that affected this file',
      }),
    ),
    last_commit_sha: t.Optional(
      t.String({
        description: 'LastCommitSHA is the SHA of the last commit that affected this file',
      }),
    ),
    last_committer_date: t.Optional(t.Date()),
    lfs_oid: t.Optional(
      t.String({ description: 'LfsOid is the Git LFS object ID if this file is stored in LFS' }),
    ),
    lfs_size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'LfsSize is the file size if this file is stored in LFS',
      }),
    ),
    mode: t.Optional(
      t.String({
        description:
          '`mode` is the Git file mode as an octal string, e.g. `100644` (regular), `100755` (executable), `120000` (symlink), `160000` (submodule)',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name is the file or directory name' })),
    path: t.Optional(t.String({ description: 'Path is the full path to the file or directory' })),
    sha: t.Optional(t.String({ description: 'SHA is the Git blob or tree SHA' })),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Size is the file size in bytes',
      }),
    ),
    submodule_git_url: t.Optional(
      t.String({
        format: 'uri',
        description: '`submodule_git_url` is populated when `type` is `submodule`, otherwise null',
      }),
    ),
    target: t.Optional(
      t.String({ description: '`target` is populated when `type` is `symlink`, otherwise null' }),
    ),
    type: t.Optional(
      t.String({ description: '`type` will be `file`, `dir`, `symlink`, or `submodule`' }),
    ),
    url: t.Optional(
      t.String({ format: 'uri', description: 'URL is the API URL for this file or directory' }),
    ),
  },
  {
    description:
      "ContentsResponse contains information about a repo's entry's (dir, file, symlink, submodule) metadata and content",
  },
)

export const ContentsExtResponseSchema = t.Object({
  dir_contents: t.Optional(
    t.Array(ContentsResponseSchema, {
      description: 'DirContents contains directory listing when the path represents a directory',
    }),
  ),
  file_contents: t.Optional(ContentsResponseSchema),
})

export const CreateAccessTokenOptionSchema = t.Object(
  {
    name: t.String(),
    scopes: t.Optional(
      t.Array(t.String(), {
        example: [
          'all',
          'read:activitypub',
          'write:commitstatus',
          'read:issue',
          'write:misc',
          'read:notification',
          'read:organization',
          'read:package',
          'read:repository',
          'read:user',
        ],
      }),
    ),
  },
  { description: 'CreateAccessTokenOption options when create access token' },
)

export const CreateActionWorkflowDispatchSchema = t.Object(
  {
    inputs: t.Optional(t.Record(t.String(), t.String())),
    ref: t.String({ example: 'refs/heads/main' }),
  },
  {
    description:
      'CreateActionWorkflowDispatch represents the payload for triggering a workflow dispatch event',
  },
)

export const CreateBranchProtectionOptionSchema = t.Object(
  {
    approvals_whitelist_teams: t.Optional(t.Array(t.String())),
    approvals_whitelist_username: t.Optional(t.Array(t.String())),
    block_admin_merge_override: t.Optional(t.Boolean()),
    block_on_codeowner_reviews: t.Optional(t.Boolean()),
    block_on_official_review_requests: t.Optional(t.Boolean()),
    block_on_outdated_branch: t.Optional(t.Boolean()),
    block_on_rejected_reviews: t.Optional(t.Boolean()),
    branch_name: t.Optional(t.String()),
    bypass_allowlist_teams: t.Optional(t.Array(t.String())),
    bypass_allowlist_usernames: t.Optional(t.Array(t.String())),
    deletion_allowlist_teams: t.Optional(t.Array(t.String())),
    deletion_allowlist_usernames: t.Optional(t.Array(t.String())),
    dismiss_stale_approvals: t.Optional(t.Boolean()),
    enable_approvals_whitelist: t.Optional(t.Boolean()),
    enable_bypass_allowlist: t.Optional(t.Boolean()),
    enable_deletion: t.Optional(t.Boolean()),
    enable_deletion_allowlist: t.Optional(t.Boolean()),
    enable_force_push: t.Optional(t.Boolean()),
    enable_force_push_allowlist: t.Optional(
      t.Boolean({
        description: 'EnableForcePushAllowlist only takes effect when enable_force_push is true',
      }),
    ),
    enable_merge_whitelist: t.Optional(t.Boolean()),
    enable_push: t.Optional(t.Boolean()),
    enable_push_whitelist: t.Optional(t.Boolean()),
    enable_status_check: t.Optional(t.Boolean()),
    force_push_allowlist_deploy_keys: t.Optional(t.Boolean()),
    force_push_allowlist_teams: t.Optional(t.Array(t.String())),
    force_push_allowlist_usernames: t.Optional(t.Array(t.String())),
    ignore_stale_approvals: t.Optional(t.Boolean()),
    merge_queue: t.Optional(BranchProtectionMergeQueueOptionSchema),
    merge_whitelist_teams: t.Optional(t.Array(t.String())),
    merge_whitelist_usernames: t.Optional(t.Array(t.String())),
    priority: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    protected_file_patterns: t.Optional(t.String()),
    push_whitelist_deploy_keys: t.Optional(t.Boolean()),
    push_whitelist_teams: t.Optional(t.Array(t.String())),
    push_whitelist_usernames: t.Optional(t.Array(t.String())),
    require_merge_queue: t.Optional(t.Boolean()),
    require_signed_commits: t.Optional(t.Boolean()),
    required_approvals: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    rule_name: t.Optional(t.String()),
    status_check_contexts: t.Optional(t.Array(t.String())),
    unprotected_file_patterns: t.Optional(t.String()),
  },
  { description: 'CreateBranchProtectionOption options for creating a branch protection' },
)

export const CreateBranchRepoOptionSchema = t.Object(
  {
    new_branch_name: t.String({ description: 'Name of the branch to create' }),
    old_branch_name: t.Optional(t.String({ description: 'Name of the old branch to create from' })),
    old_ref_name: t.Optional(
      t.String({ description: 'Name of the old branch/tag/commit to create from' }),
    ),
  },
  { description: 'CreateBranchRepoOption options when creating a branch in a repository' },
)

export const CreateDeployKeyTokenOptionSchema = t.Object({
  read_only: t.Optional(
    t.Boolean({ description: 'Describe if the token has only read access or read/write' }),
  ),
  title: t.String({ description: 'Title of the token to add' }),
})

export const CreateEmailOptionSchema = t.Object(
  { emails: t.Optional(t.Array(t.String(), { description: 'email addresses to add' })) },
  { description: 'CreateEmailOption options when creating email addresses' },
)

export const CreateFileOptionsSchema = t.Object(
  {
    author: t.Optional(IdentitySchema),
    branch: t.Optional(
      t.String({
        description:
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
      }),
    ),
    committer: t.Optional(IdentitySchema),
    content: t.String({ description: 'content must be base64 encoded' }),
    dates: t.Optional(CommitDateOptionsSchema),
    force_push: t.Optional(
      t.Boolean({
        description: 'force_push (optional) will do a force-push if the new branch already exists',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
      }),
    ),
    new_branch: t.Optional(
      t.String({
        description:
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
      }),
    ),
    signoff: t.Optional(
      t.Boolean({
        description:
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
      }),
    ),
  },
  {
    description:
      'CreateFileOptions options for creating a file\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
  },
)

export const CreateForkOptionSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'name of the forked repository' })),
    organization: t.Optional(
      t.String({ description: 'organization name, if forking into an organization' }),
    ),
  },
  { description: 'CreateForkOption options for creating a fork' },
)

export const CreateGPGKeyOptionSchema = t.Object(
  {
    armored_public_key: t.String({ description: 'An armored GPG key to add' }),
    armored_signature: t.Optional(
      t.String({ description: 'An optional armored signature for the GPG key' }),
    ),
  },
  { description: 'CreateGPGKeyOption options create user GPG key' },
)

export const CreateHookOptionConfigSchema = t.Record(t.String(), t.String(), {
  description:
    'CreateHookOptionConfig has all config options in it\nrequired are "content_type" and "url" Required',
})

export const CreateHookOptionSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({
        description: 'Whether the webhook should be active upon creation',
        default: false,
      }),
    ),
    authorization_header: t.Optional(
      t.String({ description: 'Authorization header to include in webhook requests' }),
    ),
    branch_filter: t.Optional(
      t.String({
        description: 'Branch filter pattern to determine which branches trigger the webhook',
      }),
    ),
    config: CreateHookOptionConfigSchema,
    events: t.Optional(
      t.Array(t.String(), { description: 'List of events that will trigger this webhook' }),
    ),
    name: t.Optional(t.String({ description: 'Optional human-readable name for the webhook' })),
    type: t.UnionEnum(
      [
        'dingtalk',
        'discord',
        'gitea',
        'gogs',
        'msteams',
        'slack',
        'telegram',
        'feishu',
        'wechatwork',
        'packagist',
      ],
      { description: 'The type of the webhook to create', default: undefined },
    ),
  },
  { description: 'CreateHookOption options when create a hook' },
)

export const CreateIssueCommentOptionSchema = t.Object(
  { body: t.String({ description: 'Body is the comment text content' }) },
  { description: 'CreateIssueCommentOption options for creating a comment on an issue' },
)

export const CreateIssueOptionSchema = t.Object(
  {
    assignee: t.Optional(t.String({ description: 'deprecated', deprecated: true })),
    assignees: t.Optional(t.Array(t.String())),
    body: t.Optional(t.String()),
    closed: t.Optional(t.Boolean()),
    due_date: t.Optional(t.Date()),
    labels: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description: 'list of label ids',
      }),
    ),
    milestone: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'milestone id' }),
    ),
    projects: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description: 'list of project ids',
      }),
    ),
    ref: t.Optional(t.String()),
    title: t.String(),
  },
  { description: 'CreateIssueOption options to create one issue' },
)

export const CreateKeyOptionSchema = t.Object({
  key: t.String({ description: 'An armored SSH key to add' }),
  read_only: t.Optional(
    t.Boolean({ description: 'Describe if the key has only read access or read/write' }),
  ),
  title: t.String({ description: 'Title of the key to add' }),
})

export const CreateLabelOptionSchema = t.Object(
  {
    color: t.String({ example: '#00aabb' }),
    description: t.Optional(
      t.String({
        description: "Description provides additional context about the label's purpose",
      }),
    ),
    exclusive: t.Optional(t.Boolean({ example: false })),
    is_archived: t.Optional(t.Boolean({ example: false })),
    name: t.String({ description: 'Name is the display name for the new label' }),
  },
  { description: 'CreateLabelOption options for creating a label' },
)

export const StateTypeSchema = t.UnionEnum(['open', 'closed'], { default: undefined })

export const CreateMilestoneOptionSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Description provides details about the milestone' }),
    ),
    due_on: t.Optional(t.Date({ description: 'Deadline is the due date for the milestone' })),
    state: t.Optional(StateTypeSchema),
    title: t.Optional(t.String({ description: 'Title is the title of the new milestone' })),
  },
  { description: 'CreateMilestoneOption options for creating a milestone' },
)

export const CreateOAuth2ApplicationOptionsSchema = t.Object(
  {
    confidential_client: t.Optional(
      t.Boolean({ description: 'Whether the client is confidential' }),
    ),
    name: t.Optional(t.String({ description: 'The name of the OAuth2 application' })),
    redirect_uris: t.Optional(
      t.Array(t.String(), { description: 'The list of allowed redirect URIs' }),
    ),
    skip_secondary_authorization: t.Optional(
      t.Boolean({ description: 'Whether to skip secondary authorization' }),
    ),
  },
  { description: 'CreateOAuth2ApplicationOptions holds options to create an oauth2 application' },
)

export const CreateOrUpdateSecretOptionSchema = t.Object(
  {
    data: t.String({ description: 'Data of the secret to update' }),
    description: t.Optional(t.String({ description: 'Description of the secret to update' })),
  },
  { description: 'CreateOrUpdateSecretOption options when creating or updating secret' },
)

export const CreateOrgOptionSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the organization' })),
    email: t.Optional(t.String({ description: 'The email address of the organization' })),
    full_name: t.Optional(t.String({ description: 'The full display name of the organization' })),
    location: t.Optional(t.String({ description: 'The location of the organization' })),
    repo_admin_change_team_access: t.Optional(
      t.Boolean({ description: 'Whether repository administrators can change team access' }),
    ),
    username: t.String({ description: 'username of the organization' }),
    visibility: t.Optional(VisibilityStringSchema),
    website: t.Optional(t.String({ description: 'The website URL of the organization' })),
  },
  { description: 'CreateOrgOption options for creating an organization' },
)

export const CreateProjectColumnOptionSchema = t.Object(
  {
    color: t.Optional(
      t.String({ description: 'Column color in 6-digit hex format, e.g. #FF0000' }),
    ),
    title: t.String(),
  },
  { description: 'CreateProjectColumnOption represents options for creating a project column' },
)

export const CreateProjectOptionSchema = t.Object(
  {
    card_type: t.Optional(t.String({ description: 'Card type: "text_only" or "images_and_text"' })),
    description: t.Optional(t.String()),
    template_type: t.Optional(
      t.String({ description: 'Template type: "none", "basic_kanban" or "bug_triage"' }),
    ),
    title: t.String(),
  },
  { description: 'CreateProjectOption represents options for creating a project' },
)

export const ProjectWorkflowActionsSchema = t.Object(
  {
    add_label_ids: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
    column_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    issue_state: t.Optional(t.String({ description: '"close" or "reopen"' })),
    remove_label_ids: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    ),
  },
  {
    description: 'ProjectWorkflowActions describes what a project workflow does to a matching item',
  },
)

export const ProjectWorkflowFiltersSchema = t.Object(
  {
    issue_type: t.Optional(
      t.String({ description: '"issue" or "pull_request", empty matches both' }),
    ),
    label_ids: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description: 'the item must have all of these labels',
      }),
    ),
    source_column_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'only for item_column_changed',
      }),
    ),
    target_column_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'only for item_column_changed',
      }),
    ),
  },
  { description: 'ProjectWorkflowFilters restricts which items a project workflow runs for' },
)

export const CreateProjectWorkflowOptionSchema = t.Object(
  {
    actions: t.Optional(ProjectWorkflowActionsSchema),
    enabled: t.Optional(t.Boolean({ description: 'defaults to true' })),
    event: t.String(),
    filters: t.Optional(ProjectWorkflowFiltersSchema),
  },
  { description: 'CreateProjectWorkflowOption options for creating a project workflow' },
)

export const CreatePullRequestOptionSchema = t.Object(
  {
    allow_maintainer_edit: t.Optional(
      t.Boolean({ description: 'Whether maintainers can edit the pull request' }),
    ),
    assignee: t.Optional(t.String({ description: 'The primary assignee username' })),
    assignees: t.Optional(t.Array(t.String(), { description: 'The list of assignee usernames' })),
    base: t.Optional(t.String({ description: 'The base branch for the pull request' })),
    body: t.Optional(t.String({ description: 'The description body of the pull request' })),
    due_date: t.Optional(t.Date()),
    head: t.Optional(
      t.String({
        description:
          "The head branch for the pull request, it could be a branch name on the base repository or\na form like `<username>:<branch>` which refers to the user's fork repository's branch.",
      }),
    ),
    labels: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description: 'The list of label IDs to assign to the pull request',
      }),
    ),
    milestone: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The milestone ID to assign to the pull request',
      }),
    ),
    reviewers: t.Optional(t.Array(t.String(), { description: 'The list of reviewer usernames' })),
    team_reviewers: t.Optional(
      t.Array(t.String(), { description: 'The list of team reviewer names' }),
    ),
    title: t.Optional(t.String({ description: 'The title of the pull request' })),
  },
  { description: 'CreatePullRequestOption options when creating a pull request' },
)

export const CreatePullReviewCommentSchema = t.Object(
  {
    body: t.Optional(t.String()),
    new_position: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'if comment to new file line or 0',
      }),
    ),
    old_position: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'if comment to old file line or 0',
      }),
    ),
    path: t.String({ description: 'the tree path' }),
  },
  { description: 'CreatePullReviewComment represent a review comment for creation api' },
)

export const CreatePullReviewCommentReplyOptionsSchema = t.Object(
  { body: t.Optional(t.String()) },
  {
    description:
      'CreatePullReviewCommentReplyOptions are options to reply to a pull request review comment',
  },
)

export const ReviewStateTypeSchema = t.UnionEnum(
  ['APPROVED', 'PENDING', 'COMMENT', 'REQUEST_CHANGES', 'REQUEST_REVIEW'],
  { default: undefined },
)

export const CreatePullReviewOptionsSchema = t.Object(
  {
    body: t.Optional(t.String()),
    comments: t.Optional(t.Array(CreatePullReviewCommentSchema)),
    commit_id: t.Optional(t.String()),
    event: t.Optional(ReviewStateTypeSchema),
  },
  { description: 'CreatePullReviewOptions are options to create a pull request review' },
)

export const CreatePushMirrorOptionSchema = t.Object(
  {
    interval: t.Optional(t.String({ description: 'The sync interval for automatic updates' })),
    remote_address: t.Optional(t.String({ description: 'The remote repository URL to push to' })),
    remote_password: t.Optional(
      t.String({ description: 'The password for authentication with the remote repository' }),
    ),
    remote_username: t.Optional(
      t.String({ description: 'The username for authentication with the remote repository' }),
    ),
    sync_on_commit: t.Optional(t.Boolean({ description: 'Whether to sync on every commit' })),
  },
  {
    title:
      'CreatePushMirrorOption represents need information to create a push mirror of a repository.',
  },
)

export const MakeLatestSchema = t.UnionEnum(['true', 'false', 'legacy'], { default: undefined })

export const CreateReleaseOptionSchema = t.Object(
  {
    body: t.Optional(t.String({ description: 'The release notes or description' })),
    draft: t.Optional(t.Boolean({ description: 'Whether to create the release as a draft' })),
    make_latest: t.Optional(MakeLatestSchema),
    name: t.Optional(t.String({ description: 'The display title of the release' })),
    prerelease: t.Optional(
      t.Boolean({ description: 'Whether to mark the release as a prerelease' }),
    ),
    tag_message: t.Optional(t.String({ description: 'The message for the git tag' })),
    tag_name: t.String(),
    target_commitish: t.Optional(t.String({ description: 'The target commitish for the release' })),
  },
  { description: 'CreateReleaseOption options when creating a release' },
)

export const CreateRepoOptionSchema = t.Object(
  {
    auto_init: t.Optional(
      t.Boolean({ description: 'Whether the repository should be auto-initialized?' }),
    ),
    default_branch: t.Optional(
      t.String({
        description: 'DefaultBranch of the repository (used when initializes and in template)',
      }),
    ),
    description: t.Optional(t.String({ description: 'Description of the repository to create' })),
    gitignores: t.Optional(t.String({ description: 'Gitignores to use' })),
    issue_labels: t.Optional(t.String({ description: 'Label-Set to use' })),
    license: t.Optional(t.String({ description: 'License to use' })),
    name: t.String({ description: 'Name of the repository to create' }),
    object_format_name: t.Optional(ObjectFormatNameSchema),
    private: t.Optional(t.Boolean({ description: 'Whether the repository is private' })),
    readme: t.Optional(t.String({ description: 'Readme of the repository to create' })),
    template: t.Optional(t.Boolean({ description: 'Whether the repository is template' })),
    trust_model: t.Optional(
      t.UnionEnum(['default', 'collaborator', 'committer', 'collaboratorcommitter'], {
        description: 'TrustModel of the repository',
        default: undefined,
      }),
    ),
  },
  { description: 'CreateRepoOption options when creating repository' },
)

export const CreateStatusOptionSchema = t.Object(
  {
    context: t.Optional(
      t.String({ description: 'Context is the unique context identifier for the status' }),
    ),
    description: t.Optional(
      t.String({ description: 'Description provides a brief description of the status' }),
    ),
    state: t.Optional(CommitStatusStateSchema),
    target_url: t.Optional(
      t.String({ format: 'uri', description: 'TargetURL is the URL to link to for more details' }),
    ),
  },
  {
    description:
      'CreateStatusOption holds the information needed to create a new CommitStatus for a Commit',
  },
)

export const CreateTagOptionSchema = t.Object(
  {
    message: t.Optional(t.String({ description: 'The message to associate with the tag' })),
    tag_name: t.String({ description: 'The name of the tag to create' }),
    target: t.Optional(
      t.String({ description: 'The target commit SHA or branch name for the tag' }),
    ),
  },
  { description: 'CreateTagOption options when creating a tag' },
)

export const CreateTagProtectionOptionSchema = t.Object(
  {
    name_pattern: t.Optional(
      t.String({ description: 'The pattern to match tag names for protection' }),
    ),
    whitelist_teams: t.Optional(
      t.Array(t.String(), {
        description: 'List of team names allowed to create/delete protected tags',
      }),
    ),
    whitelist_usernames: t.Optional(
      t.Array(t.String(), {
        description: 'List of usernames allowed to create/delete protected tags',
      }),
    ),
  },
  { description: 'CreateTagProtectionOption options for creating a tag protection' },
)

export const CreateTeamOptionSchema = t.Object(
  {
    can_create_org_repo: t.Optional(
      t.Boolean({ description: 'Whether the team can create repositories in the organization' }),
    ),
    description: t.Optional(t.String({ description: 'The description of the team' })),
    includes_all_repositories: t.Optional(
      t.Boolean({
        description: 'Whether the team has access to all repositories in the organization',
      }),
    ),
    name: t.String(),
    permission: t.Optional(RepoWritePermissionSchema),
    units: t.Optional(
      t.Array(t.String(), {
        example: [
          'repo.actions',
          'repo.packages',
          'repo.code',
          'repo.issues',
          'repo.ext_issues',
          'repo.wiki',
          'repo.pulls',
          'repo.releases',
          'repo.projects',
          'repo.ext_wiki',
        ],
        description:
          'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
        deprecated: true,
      }),
    ),
    units_map: t.Optional(
      t.Record(t.String(), t.String(), {
        example: {
          'repo.actions': 'read',
          'repo.code': 'read',
          'repo.ext_issues': 'none',
          'repo.ext_wiki': 'none',
          'repo.issues': 'write',
          'repo.packages': 'read',
          'repo.projects': 'none',
          'repo.pulls': 'owner',
          'repo.releases': 'none',
          'repo.wiki': 'admin',
        },
      }),
    ),
    visibility: t.Optional(TeamVisibilitySchema),
  },
  { description: 'CreateTeamOption options for creating a team' },
)

export const CreateUserOptionSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        description:
          'For explicitly setting the user creation timestamp. Useful when users are\nmigrated from other systems. When omitted, the user\'s creation timestamp\nwill be set to "now".',
      }),
    ),
    email: t.String(),
    full_name: t.Optional(t.String({ description: 'The full display name of the user' })),
    login_name: t.Optional(
      t.String({
        description:
          'identifier of the user, provided by the external authenticator (if configured)',
      }),
    ),
    must_change_password: t.Optional(
      t.Boolean({ description: 'Whether the user must change password on first login' }),
    ),
    password: t.Optional(t.String({ description: 'The plain text password for the user' })),
    restricted: t.Optional(
      t.Boolean({ description: 'Whether the user has restricted access privileges' }),
    ),
    send_notify: t.Optional(
      t.Boolean({ description: 'Whether to send welcome notification email to the user' }),
    ),
    source_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The authentication source ID to associate with the user',
      }),
    ),
    username: t.String({ description: 'username of the user' }),
    visibility: t.Optional(VisibilityStringSchema),
  },
  { description: 'CreateUserOption create user options' },
)

export const CreateVariableOptionSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Description of the variable to create' })),
    value: t.String({ description: 'Value of the variable to create' }),
  },
  { description: 'CreateVariableOption the option when creating variable' },
)

export const CreateWikiPageOptionsSchema = t.Object(
  {
    content_base64: t.Optional(t.String({ description: 'content must be base64 encoded' })),
    message: t.Optional(
      t.String({ description: 'optional commit message summarizing the change' }),
    ),
    title: t.Optional(t.String({ description: 'page title. leave empty to keep unchanged' })),
  },
  { description: 'CreateWikiPageOptions form for creating wiki' },
)

export const CronSchema = t.Object(
  {
    exec_times: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The total number of times this cron task has been executed',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the cron task' })),
    next: t.Optional(t.Date({ description: 'The next scheduled execution time' })),
    prev: t.Optional(t.Date({ description: 'The previous execution time' })),
    schedule: t.Optional(
      t.String({ description: 'The cron schedule expression (e.g., "0 0 * * *")' }),
    ),
  },
  { description: 'Cron represents a Cron task' },
)

export const UserMetaSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The unique identifier of the user',
      }),
    ),
    login: t.Optional(t.String({ description: 'The username of the user' })),
  },
  { title: 'UserMeta represents minimal user information for the token owner.' },
)

export const CurrentAccessTokenSchema = t.Object(
  {
    created_at: t.Optional(t.Date({ description: 'The timestamp when the token was created' })),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The unique identifier of the access token',
      }),
    ),
    last_used_at: t.Optional(t.Date({ description: 'The timestamp when the token was last used' })),
    name: t.Optional(t.String({ description: 'The name of the access token' })),
    scopes: t.Optional(
      t.Array(t.String(), { description: 'The scopes granted to this access token' }),
    ),
    user: t.Optional(UserMetaSchema),
  },
  { title: 'CurrentAccessToken represents the metadata of the currently authenticated token.' },
)

export const DeleteEmailOptionSchema = t.Object(
  { emails: t.Optional(t.Array(t.String(), { description: 'email addresses to delete' })) },
  { description: 'DeleteEmailOption options when deleting email addresses' },
)

export const DeleteFileOptionsSchema = t.Object(
  {
    author: t.Optional(IdentitySchema),
    branch: t.Optional(
      t.String({
        description:
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
      }),
    ),
    committer: t.Optional(IdentitySchema),
    dates: t.Optional(CommitDateOptionsSchema),
    force_push: t.Optional(
      t.Boolean({
        description: 'force_push (optional) will do a force-push if the new branch already exists',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
      }),
    ),
    new_branch: t.Optional(
      t.String({
        description:
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
      }),
    ),
    sha: t.String({ description: 'the blob ID (SHA) for the file to delete' }),
    signoff: t.Optional(
      t.Boolean({
        description:
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
      }),
    ),
  },
  {
    description:
      'DeleteFileOptions options for deleting a file\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
  },
)

export const DeployKeySchema = t.Object({
  created_at: t.Optional(
    t.Date({ description: 'Created is the time when the deploy-key was added' }),
  ),
  fingerprint: t.Optional(t.String({ description: "Fingerprint is the key's fingerprint" })),
  id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'ID is the unique identifier for the deploy-key',
    }),
  ),
  key: t.Optional(t.String({ description: 'Key contains the actual SSH key content' })),
  key_id: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'KeyID is the associated public key ID',
    }),
  ),
  key_type: t.Optional(
    t.UnionEnum(['ssh', 'token'], {
      description: 'Type tells whether the key authenticates over SSH or with a token over HTTPS',
      default: undefined,
    }),
  ),
  read_only: t.Optional(
    t.Boolean({ description: 'ReadOnly indicates if the key has read-only access' }),
  ),
  repository: t.Optional(RepositorySchema),
  title: t.Optional(t.String({ description: 'Title is the human-readable name for the key' })),
  token: t.Optional(
    t.String({
      description: 'Token is the plaintext token of an HTTPS key, only returned when it is created',
    }),
  ),
  url: t.Optional(
    t.String({ format: 'uri', description: 'URL is the API URL for this deploy-key' }),
  ),
})

export const DismissPullReviewOptionsSchema = t.Object(
  { message: t.Optional(t.String()), priors: t.Optional(t.Boolean()) },
  { description: 'DismissPullReviewOptions are options to dismiss a pull request review' },
)

export const EditActionRunnerOptionSchema = t.Object(
  { disabled: t.Boolean() },
  { title: 'EditActionRunnerOption represents the editable fields for a runner.' },
)

export const EditAttachmentOptionsSchema = t.Object(
  { name: t.Optional(t.String({ description: 'Name is the new filename for the attachment' })) },
  { description: 'EditAttachmentOptions options for editing attachments' },
)

export const EditBranchProtectionOptionSchema = t.Object(
  {
    approvals_whitelist_teams: t.Optional(t.Array(t.String())),
    approvals_whitelist_username: t.Optional(t.Array(t.String())),
    block_admin_merge_override: t.Optional(t.Boolean()),
    block_on_codeowner_reviews: t.Optional(t.Boolean()),
    block_on_official_review_requests: t.Optional(t.Boolean()),
    block_on_outdated_branch: t.Optional(t.Boolean()),
    block_on_rejected_reviews: t.Optional(t.Boolean()),
    bypass_allowlist_teams: t.Optional(t.Array(t.String())),
    bypass_allowlist_usernames: t.Optional(t.Array(t.String())),
    deletion_allowlist_teams: t.Optional(t.Array(t.String())),
    deletion_allowlist_usernames: t.Optional(t.Array(t.String())),
    dismiss_stale_approvals: t.Optional(t.Boolean()),
    enable_approvals_whitelist: t.Optional(t.Boolean()),
    enable_bypass_allowlist: t.Optional(t.Boolean()),
    enable_deletion: t.Optional(t.Boolean()),
    enable_deletion_allowlist: t.Optional(t.Boolean()),
    enable_force_push: t.Optional(t.Boolean()),
    enable_force_push_allowlist: t.Optional(t.Boolean()),
    enable_merge_whitelist: t.Optional(t.Boolean()),
    enable_push: t.Optional(t.Boolean()),
    enable_push_whitelist: t.Optional(t.Boolean()),
    enable_status_check: t.Optional(t.Boolean()),
    force_push_allowlist_deploy_keys: t.Optional(t.Boolean()),
    force_push_allowlist_teams: t.Optional(t.Array(t.String())),
    force_push_allowlist_usernames: t.Optional(t.Array(t.String())),
    ignore_stale_approvals: t.Optional(t.Boolean()),
    merge_queue: t.Optional(BranchProtectionMergeQueueOptionSchema),
    merge_whitelist_teams: t.Optional(t.Array(t.String())),
    merge_whitelist_usernames: t.Optional(t.Array(t.String())),
    priority: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    protected_file_patterns: t.Optional(t.String()),
    push_whitelist_deploy_keys: t.Optional(t.Boolean()),
    push_whitelist_teams: t.Optional(t.Array(t.String())),
    push_whitelist_usernames: t.Optional(t.Array(t.String())),
    require_merge_queue: t.Optional(t.Boolean()),
    require_signed_commits: t.Optional(t.Boolean()),
    required_approvals: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    status_check_contexts: t.Optional(t.Array(t.String())),
    unprotected_file_patterns: t.Optional(t.String()),
  },
  { description: 'EditBranchProtectionOption options for editing a branch protection' },
)

export const EditDeadlineOptionSchema = t.Object(
  {
    due_date: t.Optional(
      t.Date({
        description:
          'Deadline is the updated due date for the issue or pull request, use null or empty string to remove the deadline',
      }),
    ),
  },
  { description: 'EditDeadlineOption options for editing a deadline' },
)

export const EditGitHookOptionSchema = t.Object(
  {
    content: t.Optional(
      t.String({ description: 'Content is the new script content for the hook' }),
    ),
  },
  { description: 'EditGitHookOption options when modifying one Git hook' },
)

export const EditHookOptionSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({ description: 'Whether the webhook is active and will be triggered' }),
    ),
    authorization_header: t.Optional(
      t.String({
        description:
          'Authorization header to include in webhook requests, omitted keeps the current value unless the url changes',
      }),
    ),
    branch_filter: t.Optional(
      t.String({
        description:
          'Branch filter pattern to determine which branches trigger the webhook, omitted keeps the current value',
      }),
    ),
    config: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Configuration settings for the webhook' }),
    ),
    events: t.Optional(
      t.Array(t.String(), {
        description:
          'List of events that trigger this webhook, omitted or empty keeps the current events',
      }),
    ),
    name: t.Optional(t.String({ description: 'Optional human-readable name' })),
  },
  { description: 'EditHookOption options when modify one hook' },
)

export const EditIssueCommentOptionSchema = t.Object(
  { body: t.String({ description: 'Body is the updated comment text content' }) },
  { description: 'EditIssueCommentOption options for editing a comment' },
)

export const EditIssueOptionSchema = t.Object(
  {
    assignee: t.Optional(t.String({ description: 'deprecated', deprecated: true })),
    assignees: t.Optional(t.Array(t.String())),
    body: t.Optional(t.String()),
    content_version: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The current version of the issue content to detect conflicts during editing',
      }),
    ),
    due_date: t.Optional(
      t.Date({
        description:
          'Deadline is the updated due date for the issue, use null or empty string to remove the deadline',
      }),
    ),
    milestone: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    projects: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description: 'list of project ids to set (replaces existing projects)',
      }),
    ),
    ref: t.Optional(t.String()),
    state: t.Optional(t.String()),
    title: t.Optional(t.String()),
    unset_due_date: t.Optional(t.Boolean()),
  },
  { description: 'EditIssueOption options for editing an issue' },
)

export const EditLabelOptionSchema = t.Object(
  {
    color: t.Optional(t.String({ example: '#00aabb' })),
    description: t.Optional(
      t.String({
        description: "Description provides additional context about the label's purpose",
      }),
    ),
    exclusive: t.Optional(t.Boolean({ example: false })),
    is_archived: t.Optional(t.Boolean({ example: false })),
    name: t.Optional(t.String({ description: 'Name is the new display name for the label' })),
  },
  { description: 'EditLabelOption options for editing a label' },
)

export const EditMilestoneOptionSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Description provides updated details about the milestone' }),
    ),
    due_on: t.Optional(
      t.Date({
        description:
          'Deadline is the due date for the milestone, use null or empty string to remove the deadline',
      }),
    ),
    state: t.Optional(StateTypeSchema),
    title: t.Optional(t.String({ description: 'Title is the updated title of the milestone' })),
  },
  { description: 'EditMilestoneOption options for editing a milestone' },
)

export const EditOrgOptionSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the organization' })),
    email: t.Optional(
      t.String({ description: 'The email address of the organization; use empty string to clear' }),
    ),
    full_name: t.Optional(t.String({ description: 'The full display name of the organization' })),
    location: t.Optional(t.String({ description: 'The location of the organization' })),
    repo_admin_change_team_access: t.Optional(
      t.Boolean({ description: 'Whether repository administrators can change team access' }),
    ),
    visibility: t.Optional(VisibilityStringSchema),
    website: t.Optional(t.String({ description: 'The website URL of the organization' })),
  },
  { description: 'EditOrgOption options for editing an organization' },
)

export const EditProjectColumnOptionSchema = t.Object(
  {
    color: t.Optional(
      t.String({ description: 'Column color in 6-digit hex format, e.g. #FF0000' }),
    ),
    sorting: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Position of the column within the project, between -128 and 127',
      }),
    ),
    title: t.Optional(t.String()),
  },
  { description: 'EditProjectColumnOption represents options for editing a project column' },
)

export const EditProjectOptionSchema = t.Object(
  {
    card_type: t.Optional(t.String({ description: 'Card type: "text_only" or "images_and_text"' })),
    description: t.Optional(t.String()),
    state: t.Optional(StateTypeSchema),
    title: t.Optional(t.String()),
  },
  { description: 'EditProjectOption represents options for editing a project' },
)

export const EditProjectWorkflowOptionSchema = t.Object(
  {
    actions: t.Optional(ProjectWorkflowActionsSchema),
    enabled: t.Optional(t.Boolean()),
    filters: t.Optional(ProjectWorkflowFiltersSchema),
  },
  {
    description:
      'EditProjectWorkflowOption options for editing a project workflow, omitted fields are left unchanged',
  },
)

export const EditPullRequestOptionSchema = t.Object(
  {
    allow_maintainer_edit: t.Optional(
      t.Boolean({ description: 'Whether to allow maintainer edits' }),
    ),
    assignee: t.Optional(t.String({ description: 'The new primary assignee username' })),
    assignees: t.Optional(
      t.Array(t.String(), { description: 'The new list of assignee usernames' }),
    ),
    base: t.Optional(t.String({ description: 'The new base branch for the pull request' })),
    body: t.Optional(t.String({ description: 'The new description body for the pull request' })),
    content_version: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The current version of the pull request content to detect conflicts during editing',
      }),
    ),
    due_date: t.Optional(
      t.Date({
        description:
          'Deadline is the updated due date for the pull request, use null or empty string to remove the deadline',
      }),
    ),
    labels: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description: 'The new list of label IDs for the pull request',
      }),
    ),
    milestone: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The new milestone ID for the pull request',
      }),
    ),
    state: t.Optional(t.String({ description: 'The new state for the pull request' })),
    title: t.Optional(t.String({ description: 'The new title for the pull request' })),
    unset_due_date: t.Optional(
      t.Boolean({ description: 'Whether to remove the current deadline' }),
    ),
  },
  { description: 'EditPullRequestOption options when modify pull request' },
)

export const EditReactionOptionSchema = t.Object(
  {
    content: t.Optional(
      t.String({ description: 'The reaction content (e.g., emoji or reaction type)' }),
    ),
  },
  { description: 'EditReactionOption contain the reaction type' },
)

export const EditReleaseOptionSchema = t.Object(
  {
    body: t.Optional(t.String({ description: 'The new release notes or description' })),
    draft: t.Optional(t.Boolean({ description: 'Whether to change the draft status' })),
    make_latest: t.Optional(MakeLatestSchema),
    name: t.Optional(t.String({ description: 'The new display title of the release' })),
    prerelease: t.Optional(t.Boolean({ description: 'Whether to change the prerelease status' })),
    tag_name: t.Optional(t.String({ description: 'The new name of the git tag' })),
    target_commitish: t.Optional(
      t.String({ description: 'The new target commitish for the release' }),
    ),
  },
  { description: 'EditReleaseOption options when editing a release' },
)

export const EditRepoOptionSchema = t.Object(
  {
    allow_fast_forward_only_merge: t.Optional(
      t.Boolean({
        description:
          'either `true` to allow fast-forward-only merging pull requests, or `false` to prevent fast-forward-only merging.',
      }),
    ),
    allow_manual_merge: t.Optional(
      t.Boolean({
        description: 'either `true` to allow mark pr as merged manually, or `false` to prevent it.',
      }),
    ),
    allow_merge_commits: t.Optional(
      t.Boolean({
        description:
          'either `true` to allow merging pull requests with a merge commit, or `false` to prevent merging pull requests with merge commits.',
      }),
    ),
    allow_merge_update: t.Optional(
      t.Boolean({
        description:
          'either `true` to allow updating pull request branch by merge, or `false` to prevent it.',
      }),
    ),
    allow_rebase: t.Optional(
      t.Boolean({
        description:
          'either `true` to allow rebase-merging pull requests, or `false` to prevent rebase-merging.',
      }),
    ),
    allow_rebase_explicit: t.Optional(
      t.Boolean({
        description:
          'either `true` to allow rebase with explicit merge commits (--no-ff), or `false` to prevent rebase with explicit merge commits.',
      }),
    ),
    allow_rebase_update: t.Optional(
      t.Boolean({
        description:
          'either `true` to allow updating pull request branch by rebase, or `false` to prevent it.',
      }),
    ),
    allow_squash_merge: t.Optional(
      t.Boolean({
        description:
          'either `true` to allow squash-merging pull requests, or `false` to prevent squash-merging.',
      }),
    ),
    archived: t.Optional(t.Boolean({ description: 'set to `true` to archive this repository.' })),
    autodetect_manual_merge: t.Optional(
      t.Boolean({
        description:
          'either `true` to enable AutodetectManualMerge, or `false` to prevent it. Note: In some special cases, misjudgments can occur.',
      }),
    ),
    default_allow_maintainer_edit: t.Optional(
      t.Boolean({ description: 'set to `true` to allow edits from maintainers by default' }),
    ),
    default_branch: t.Optional(
      t.String({ description: 'sets the default branch for this repository.' }),
    ),
    default_delete_branch_after_merge: t.Optional(
      t.Boolean({ description: 'set to `true` to delete pr branch after merge by default' }),
    ),
    default_merge_style: t.Optional(
      t.String({
        description:
          'set to a merge style to be used by this repository: "merge", "rebase", "rebase-merge", "squash", or "fast-forward-only".',
      }),
    ),
    default_update_style: t.Optional(
      t.String({
        description: 'set to an update style to be used by this repository: "merge" or "rebase".',
      }),
    ),
    description: t.Optional(t.String({ description: 'a short description of the repository.' })),
    enable_prune: t.Optional(
      t.Boolean({
        description: 'enable prune - remove obsolete remote-tracking references when mirroring',
      }),
    ),
    external_tracker: t.Optional(ExternalTrackerSchema),
    external_wiki: t.Optional(ExternalWikiSchema),
    has_actions: t.Optional(
      t.Boolean({
        description: 'either `true` to enable actions unit, or `false` to disable them.',
      }),
    ),
    has_code: t.Optional(
      t.Boolean({
        description: 'either `true` to enable code for this repository or `false` to disable it.',
      }),
    ),
    has_issues: t.Optional(
      t.Boolean({
        description:
          'either `true` to enable issues for this repository or `false` to disable them.',
      }),
    ),
    has_packages: t.Optional(
      t.Boolean({
        description: 'either `true` to enable packages unit, or `false` to disable them.',
      }),
    ),
    has_projects: t.Optional(
      t.Boolean({
        description: 'either `true` to enable project unit, or `false` to disable them.',
      }),
    ),
    has_pull_requests: t.Optional(
      t.Boolean({
        description: 'either `true` to allow pull requests, or `false` to prevent pull request.',
      }),
    ),
    has_releases: t.Optional(
      t.Boolean({
        description: 'either `true` to enable releases unit, or `false` to disable them.',
      }),
    ),
    has_wiki: t.Optional(
      t.Boolean({
        description:
          'either `true` to enable the wiki for this repository or `false` to disable it.',
      }),
    ),
    ignore_whitespace_conflicts: t.Optional(
      t.Boolean({
        description:
          'either `true` to ignore whitespace for conflicts, or `false` to not ignore whitespace.',
      }),
    ),
    internal_tracker: t.Optional(InternalTrackerSchema),
    mirror_interval: t.Optional(
      t.String({ description: 'set to a string like `8h30m0s` to set the mirror interval time' }),
    ),
    mirror_password: t.Optional(
      t.String({ description: 'authentication password for the remote repository (mirrors)' }),
    ),
    mirror_token: t.Optional(
      t.String({ description: 'authentication token for the remote repository (mirrors)' }),
    ),
    mirror_username: t.Optional(
      t.String({ description: 'authentication username for the remote repository (mirrors)' }),
    ),
    name: t.Optional(t.String({ description: 'name of the repository' })),
    private: t.Optional(
      t.Boolean({
        description:
          'either `true` to make the repository private or `false` to make it public.\nNote: you will get a 422 error if the organization restricts changing repository visibility to organization\nowners and a non-owner tries to change the value of private.',
      }),
    ),
    projects_mode: t.Optional(
      t.String({
        description:
          '`repo` to only allow repo-level projects, `owner` to only allow owner projects, `all` to allow both.',
      }),
    ),
    pull_requests_creation_restriction: t.Optional(
      t.String({
        description:
          'who is allowed to create pull requests: "reader" (default, any user with read access), "member" (must be a collaborator with read access) or "writer" (must be a collaborator with write access).',
      }),
    ),
    squash_merge_commit_message: t.Optional(
      t.String({
        description:
          'set the default squash merge commit message body: "PR_BODY", "COMMIT_MESSAGES", or "BLANK".',
      }),
    ),
    template: t.Optional(
      t.Boolean({
        description:
          'either `true` to make this repository a template or `false` to make it a normal repository',
      }),
    ),
    website: t.Optional(
      t.String({ description: 'a URL with more information about the repository.' }),
    ),
  },
  { description: "EditRepoOption options when editing a repository's properties" },
)

export const EditTagProtectionOptionSchema = t.Object(
  {
    name_pattern: t.Optional(
      t.String({ description: 'The pattern to match tag names for protection' }),
    ),
    whitelist_teams: t.Optional(
      t.Array(t.String(), {
        description: 'List of team names allowed to create/delete protected tags',
      }),
    ),
    whitelist_usernames: t.Optional(
      t.Array(t.String(), {
        description: 'List of usernames allowed to create/delete protected tags',
      }),
    ),
  },
  { description: 'EditTagProtectionOption options for editing a tag protection' },
)

export const EditTeamOptionSchema = t.Object(
  {
    can_create_org_repo: t.Optional(
      t.Boolean({ description: 'Whether the team can create repositories in the organization' }),
    ),
    description: t.Optional(t.String({ description: 'The description of the team' })),
    includes_all_repositories: t.Optional(
      t.Boolean({
        description: 'Whether the team has access to all repositories in the organization',
      }),
    ),
    name: t.String(),
    permission: t.Optional(RepoWritePermissionSchema),
    units: t.Optional(
      t.Array(t.String(), {
        example: [
          'repo.code',
          'repo.issues',
          'repo.ext_issues',
          'repo.wiki',
          'repo.pulls',
          'repo.releases',
          'repo.projects',
          'repo.ext_wiki',
        ],
        description:
          'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
        deprecated: true,
      }),
    ),
    units_map: t.Optional(
      t.Record(t.String(), t.String(), {
        example: {
          'repo.code': 'read',
          'repo.ext_issues': 'none',
          'repo.ext_wiki': 'none',
          'repo.issues': 'write',
          'repo.projects': 'none',
          'repo.pulls': 'owner',
          'repo.releases': 'none',
          'repo.wiki': 'admin',
        },
      }),
    ),
    visibility: t.Optional(TeamVisibilitySchema),
  },
  { description: 'EditTeamOption options for editing a team' },
)

export const EditUserOptionSchema = t.Object(
  {
    active: t.Optional(t.Boolean({ description: 'Whether the user account is active' })),
    admin: t.Optional(t.Boolean({ description: 'Whether the user has administrator privileges' })),
    allow_create_organization: t.Optional(
      t.Boolean({ description: 'Whether the user can create organizations' }),
    ),
    allow_git_hook: t.Optional(t.Boolean({ description: 'Whether the user can use Git hooks' })),
    allow_import_local: t.Optional(
      t.Boolean({ description: 'Whether the user can import local repositories' }),
    ),
    description: t.Optional(t.String({ description: "The user's personal description or bio" })),
    email: t.Optional(t.String({ format: 'email', description: 'The email address of the user' })),
    full_name: t.Optional(t.String({ description: 'The full display name of the user' })),
    location: t.Optional(t.String({ description: "The user's location or address" })),
    login_name: t.Optional(
      t.String({
        description:
          'identifier of the user, provided by the external authenticator (if configured)',
      }),
    ),
    max_repo_creation: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Maximum number of repositories the user can create',
      }),
    ),
    must_change_password: t.Optional(
      t.Boolean({ description: 'Whether the user must change password on next login' }),
    ),
    password: t.Optional(t.String({ description: 'The plain text password for the user' })),
    prohibit_login: t.Optional(
      t.Boolean({ description: 'Whether the user is prohibited from logging in' }),
    ),
    restricted: t.Optional(
      t.Boolean({ description: 'Whether the user has restricted access privileges' }),
    ),
    source_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The authentication source ID to associate with the user',
    }),
    type: t.Optional(UserTypeStringSchema),
    visibility: t.Optional(VisibilityStringSchema),
    website: t.Optional(t.String({ description: "The user's personal website URL" })),
  },
  { description: 'EditUserOption edit user options' },
)

export const EmailSchema = t.Object(
  {
    email: t.Optional(t.String({ format: 'email', description: 'The email address' })),
    primary: t.Optional(t.Boolean({ description: 'Whether this is the primary email address' })),
    user_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The unique identifier of the user who owns this email',
      }),
    ),
    username: t.Optional(t.String({ description: 'username of the user' })),
    verified: t.Optional(t.Boolean({ description: 'Whether the email address has been verified' })),
  },
  { description: 'Email an email address belonging to a user' },
)

export const FileCommitResponseSchema = t.Object(
  {
    author: t.Optional(CommitUserSchema),
    committer: t.Optional(CommitUserSchema),
    created: t.Optional(t.Date({ description: 'Created is the time when the commit was created' })),
    html_url: t.Optional(
      t.String({ format: 'uri', description: 'HTMLURL is the web URL for viewing this commit' }),
    ),
    message: t.Optional(t.String({ description: 'Message is the commit message' })),
    parents: t.Optional(
      t.Array(CommitMetaSchema, { description: 'Parents contains parent commit metadata' }),
    ),
    sha: t.Optional(t.String({ description: 'SHA is the commit SHA hash' })),
    tree: t.Optional(CommitMetaSchema),
    url: t.Optional(t.String({ format: 'uri', description: 'URL is the API URL for the commit' })),
  },
  {
    title: "FileCommitResponse contains information generated from a Git commit for a repo's file.",
  },
)

export const FileDeleteResponseSchema = t.Object(
  {
    commit: t.Optional(FileCommitResponseSchema),
    content: t.Optional(t.Unknown()),
    verification: t.Optional(PayloadCommitVerificationSchema),
  },
  { description: "FileDeleteResponse contains information about a repo's file that was deleted" },
)

export const FileResponseSchema = t.Object(
  {
    commit: t.Optional(FileCommitResponseSchema),
    content: t.Optional(ContentsResponseSchema),
    verification: t.Optional(PayloadCommitVerificationSchema),
  },
  { description: "FileResponse contains information about a repo's file" },
)

export const FilesResponseSchema = t.Object(
  {
    commit: t.Optional(FileCommitResponseSchema),
    files: t.Optional(
      t.Array(ContentsResponseSchema, {
        description: 'Files contains the list of file contents and metadata',
      }),
    ),
    verification: t.Optional(PayloadCommitVerificationSchema),
  },
  { description: 'FilesResponse contains information about multiple files from a repo' },
)

export const GPGKeyEmailSchema = t.Object(
  {
    email: t.Optional(t.String({ description: 'The email address associated with the GPG key' })),
    verified: t.Optional(t.Boolean({ description: 'Whether the email address has been verified' })),
  },
  { description: 'GPGKeyEmail an email attached to a GPGKey' },
)

export const GPGKeySchema = t.Recursive((Self) =>
  t.Object(
    {
      can_certify: t.Optional(
        t.Boolean({ description: 'Whether the key can be used for certification' }),
      ),
      can_encrypt_comms: t.Optional(
        t.Boolean({ description: 'Whether the key can be used for encrypting communications' }),
      ),
      can_encrypt_storage: t.Optional(
        t.Boolean({ description: 'Whether the key can be used for encrypting storage' }),
      ),
      can_sign: t.Optional(t.Boolean({ description: 'Whether the key can be used for signing' })),
      created_at: t.Optional(
        t.Date({ description: 'The date and time when the GPG key was created' }),
      ),
      emails: t.Optional(
        t.Array(GPGKeyEmailSchema, {
          description: 'List of email addresses associated with this GPG key',
        }),
      ),
      expires_at: t.Optional(t.Date({ description: 'The date and time when the GPG key expires' })),
      id: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'The unique identifier of the GPG key',
        }),
      ),
      key_id: t.Optional(t.String({ description: 'The key ID of the GPG key' })),
      primary_key_id: t.Optional(t.String({ description: 'The primary key ID of the GPG key' })),
      public_key: t.Optional(t.String({ description: 'The public key content in armored format' })),
      subkeys: t.Optional(t.Array(Self, { description: 'List of subkeys of this GPG key' })),
      verified: t.Optional(t.Boolean({ description: 'Whether the GPG key has been verified' })),
    },
    { description: 'GPGKey a user GPG key to sign commit and tag in repository' },
  ),
)

export const GeneralAPISettingsSchema = t.Object(
  {
    default_git_trees_per_page: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'DefaultGitTreesPerPage is the default number of Git tree items per page',
      }),
    ),
    default_max_blob_size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'DefaultMaxBlobSize is the default maximum blob size for API responses',
      }),
    ),
    default_max_response_size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'DefaultMaxResponseSize is the default maximum response size',
      }),
    ),
    default_paging_num: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'DefaultPagingNum is the default number of items per page',
      }),
    ),
    max_response_items: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'MaxResponseItems is the maximum number of items returned in API responses',
      }),
    ),
  },
  { description: 'GeneralAPISettings contains global api settings exposed by it' },
)

export const GeneralAttachmentSettingsSchema = t.Object(
  {
    allowed_types: t.Optional(
      t.String({ description: 'AllowedTypes contains the allowed file types for attachments' }),
    ),
    enabled: t.Optional(
      t.Boolean({ description: 'Enabled indicates if file attachments are enabled' }),
    ),
    max_files: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'MaxFiles is the maximum number of files per attachment',
      }),
    ),
    max_size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'MaxSize is the maximum size for individual attachments',
      }),
    ),
  },
  { description: 'GeneralAttachmentSettings contains global Attachment settings exposed by API' },
)

export const GeneralRepoSettingsSchema = t.Object(
  {
    http_git_disabled: t.Optional(
      t.Boolean({ description: 'HTTPGitDisabled indicates if HTTP Git operations are disabled' }),
    ),
    lfs_disabled: t.Optional(
      t.Boolean({ description: 'LFSDisabled indicates if Git LFS support is disabled' }),
    ),
    migrations_disabled: t.Optional(
      t.Boolean({
        description: 'MigrationsDisabled indicates if repository migrations are disabled',
      }),
    ),
    mirrors_disabled: t.Optional(
      t.Boolean({ description: 'MirrorsDisabled indicates if repository mirroring is disabled' }),
    ),
    stars_disabled: t.Optional(
      t.Boolean({ description: 'StarsDisabled indicates if repository starring is disabled' }),
    ),
    time_tracking_disabled: t.Optional(
      t.Boolean({ description: 'TimeTrackingDisabled indicates if time tracking is disabled' }),
    ),
  },
  { description: 'GeneralRepoSettings contains global repository settings exposed by API' },
)

export const GeneralUISettingsSchema = t.Object(
  {
    allowed_reactions: t.Optional(
      t.Array(t.String(), {
        description: 'AllowedReactions contains the list of allowed emoji reactions',
      }),
    ),
    custom_emojis: t.Optional(
      t.Array(t.String(), { description: 'CustomEmojis contains the list of custom emojis' }),
    ),
    default_theme: t.Optional(t.String({ description: 'DefaultTheme is the default UI theme' })),
  },
  { description: 'GeneralUISettings contains global ui settings exposed by API' },
)

export const GenerateRepoOptionSchema = t.Object(
  {
    avatar: t.Optional(t.Boolean({ description: 'include avatar of the template repo' })),
    default_branch: t.Optional(t.String({ description: 'Default branch of the new repository' })),
    description: t.Optional(t.String({ description: 'Description of the repository to create' })),
    git_content: t.Optional(
      t.Boolean({ description: 'include git content of default branch in template repo' }),
    ),
    git_hooks: t.Optional(t.Boolean({ description: 'include git hooks in template repo' })),
    labels: t.Optional(t.Boolean({ description: 'include labels in template repo' })),
    name: t.String(),
    owner: t.String({
      description:
        "the organization's name or individual user's name who will own the new repository",
    }),
    private: t.Optional(t.Boolean({ description: 'Whether the repository is private' })),
    protected_branch: t.Optional(
      t.Boolean({ description: 'include protected branches in template repo' }),
    ),
    topics: t.Optional(t.Boolean({ description: 'include topics in template repo' })),
    webhooks: t.Optional(t.Boolean({ description: 'include webhooks in template repo' })),
  },
  { description: 'GenerateRepoOption options when creating a repository using a template' },
)

export const GetFilesOptionsSchema = t.Object(
  {
    files: t.Optional(
      t.Array(t.String(), { description: 'Files is the list of file paths to retrieve' }),
    ),
  },
  { description: 'GetFilesOptions options for retrieving metadate and content of multiple files' },
)

export const GitBlobResponseSchema = t.Object(
  {
    content: t.Optional(
      t.String({ description: 'The content of the git blob (may be base64 encoded)' }),
    ),
    encoding: t.Optional(
      t.String({ description: 'The encoding used for the content (e.g., "base64")' }),
    ),
    lfs_oid: t.Optional(
      t.String({ description: 'The LFS object ID if this blob is stored in LFS' }),
    ),
    lfs_size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The size of the LFS object if this blob is stored in LFS',
      }),
    ),
    sha: t.Optional(t.String({ description: 'The SHA hash of the git blob' })),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The size of the git blob in bytes',
      }),
    ),
    url: t.Optional(t.String({ format: 'uri', description: 'The URL to access this git blob' })),
  },
  { description: 'GitBlobResponse represents a git blob' },
)

export const GitEntrySchema = t.Object(
  {
    mode: t.Optional(t.String({ description: 'Mode is the file mode (permissions)' })),
    path: t.Optional(t.String({ description: 'Path is the file or directory path' })),
    sha: t.Optional(t.String({ description: 'SHA is the Git object SHA' })),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Size is the file size in bytes',
      }),
    ),
    type: t.Optional(
      t.String({ description: 'Type indicates if this is a file, directory, or symlink' }),
    ),
    url: t.Optional(
      t.String({ format: 'uri', description: 'URL is the API URL for this tree entry' }),
    ),
  },
  { description: 'GitEntry represents a git tree' },
)

export const GitHookSchema = t.Object(
  {
    content: t.Optional(
      t.String({ description: 'Content contains the script content of the hook' }),
    ),
    is_active: t.Optional(t.Boolean({ description: 'IsActive indicates if the hook is active' })),
    name: t.Optional(t.String({ description: 'Name is the name of the Git hook' })),
  },
  { description: 'GitHook represents a Git repository hook' },
)

export const GitObjectSchema = t.Object(
  {
    sha: t.Optional(t.String({ description: 'The SHA hash of the Git object' })),
    type: t.Optional(
      t.String({ description: 'The type of the Git object (e.g., commit, tag, tree, blob)' }),
    ),
    url: t.Optional(t.String({ format: 'uri', description: 'The URL to access this Git object' })),
  },
  { title: 'GitObject represents a Git object.' },
)

export const GitTreeResponseSchema = t.Object(
  {
    page: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Page is the current page number for pagination',
      }),
    ),
    sha: t.Optional(t.String({ description: 'SHA is the tree object SHA' })),
    total_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'TotalCount is the total number of entries in the tree',
      }),
    ),
    tree: t.Optional(
      t.Array(GitEntrySchema, {
        description: 'Entries contains the tree entries (files and directories)',
      }),
    ),
    truncated: t.Optional(
      t.Boolean({ description: 'Truncated indicates if the response was truncated due to size' }),
    ),
    url: t.Optional(t.String({ format: 'uri', description: 'URL is the API URL for this tree' })),
  },
  { description: 'GitTreeResponse returns a git tree' },
)

export const GitignoreTemplateInfoSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name is the name of the gitignore template' })),
    source: t.Optional(
      t.String({ description: 'Source contains the content of the gitignore template' }),
    ),
  },
  { description: 'GitignoreTemplateInfo name and text of a gitignore template' },
)

export const HookSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({ description: 'Whether the webhook is active and will be triggered' }),
    ),
    authorization_header: t.Optional(
      t.String({ description: 'Authorization header to include in webhook requests' }),
    ),
    branch_filter: t.Optional(
      t.String({
        description: 'Branch filter pattern to determine which branches trigger the webhook',
      }),
    ),
    config: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Configuration settings for the webhook' }),
    ),
    created_at: t.Optional(
      t.Date({ description: 'The date and time when the webhook was created' }),
    ),
    events: t.Optional(
      t.Array(t.String(), { description: 'List of events that trigger this webhook' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The unique identifier of the webhook',
      }),
    ),
    name: t.Optional(t.String({ description: 'Optional human-readable name for the webhook' })),
    type: t.Optional(
      t.String({ description: 'The type of the webhook (e.g., gitea, slack, discord)' }),
    ),
    updated_at: t.Optional(
      t.Date({ description: 'The date and time when the webhook was last updated' }),
    ),
  },
  { description: 'Hook a hook is a web hook when one repository changed' },
)

export const HookDeliveryRequestSchema = t.Object(
  {
    body: t.Optional(t.String({ description: 'The body sent with the delivery' })),
    headers: t.Optional(
      t.Record(t.String(), t.String(), { description: 'The headers sent with the delivery' }),
    ),
    http_method: t.Optional(t.String({ description: 'The HTTP method used for the delivery' })),
    url: t.Optional(t.String({ format: 'uri', description: 'The URL the delivery was sent to' })),
  },
  { description: 'HookDeliveryRequest represents the request information of a webhook delivery' },
)

export const HookDeliveryResponseSchema = t.Object(
  {
    body: t.Optional(t.String({ description: 'The body received in the response' })),
    headers: t.Optional(
      t.Record(t.String(), t.String(), { description: 'The headers received in the response' }),
    ),
    status: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The HTTP status code of the response',
      }),
    ),
  },
  { description: 'HookDeliveryResponse represents the response information of a webhook delivery' },
)

export const HookDeliverySchema = t.Object(
  {
    delivered_at: t.Optional(
      t.Date({ description: 'The date and time when the delivery was sent' }),
    ),
    event_type: t.Optional(
      t.String({ description: 'The event type that triggered this delivery' }),
    ),
    is_delivered: t.Optional(t.Boolean({ description: 'Whether the delivery has been sent' })),
    is_succeeded: t.Optional(
      t.Boolean({ description: 'Whether the delivery was successful (2xx response)' }),
    ),
    request: t.Optional(HookDeliveryRequestSchema),
    response: t.Optional(HookDeliveryResponseSchema),
    uuid: t.Optional(t.String({ description: 'The unique identifier of the delivery' })),
  },
  { description: 'HookDelivery represents a single delivery attempt for a webhook' },
)

export const LabelSchema = t.Object(
  {
    color: t.Optional(t.String({ example: '00aabb' })),
    description: t.Optional(
      t.String({
        description: "Description provides additional context about the label's purpose",
      }),
    ),
    exclusive: t.Optional(t.Boolean({ example: false })),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'ID is the unique identifier for the label',
      }),
    ),
    is_archived: t.Optional(t.Boolean({ example: false })),
    name: t.Optional(t.String({ description: 'Name is the display name of the label' })),
    url: t.Optional(
      t.String({ format: 'uri', description: 'URL is the API endpoint for accessing this label' }),
    ),
  },
  { description: 'Label a label to an issue or a pr' },
)

export const MilestoneSchema = t.Object(
  {
    closed_at: t.Optional(t.Date()),
    closed_issues: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'ClosedIssues is the number of closed issues in this milestone',
      }),
    ),
    created_at: t.Optional(t.Date()),
    description: t.Optional(
      t.String({ description: 'Description provides details about the milestone' }),
    ),
    due_on: t.Optional(t.Date()),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'ID is the unique identifier for the milestone',
      }),
    ),
    open_issues: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'OpenIssues is the number of open issues in this milestone',
      }),
    ),
    state: t.Optional(StateTypeSchema),
    title: t.Optional(t.String({ description: 'Title is the title of the milestone' })),
    updated_at: t.Optional(t.Date()),
  },
  { description: 'Milestone is a collection of issues on one repository' },
)

export const ProjectSchema = t.Object(
  {
    card_type: t.Optional(t.String({ description: 'Card type: "text_only" or "images_and_text"' })),
    closed_at: t.Optional(t.Date()),
    created_at: t.Optional(t.Date()),
    creator: t.Optional(UserSchema),
    creator_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Deprecated: use Creator instead',
        deprecated: true,
      }),
    ),
    description: t.Optional(t.String()),
    html_url: t.Optional(t.String({ format: 'uri' })),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    is_closed: t.Optional(
      t.Boolean({ description: 'Deprecated: use State instead', deprecated: true }),
    ),
    num_closed_issues: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    num_issues: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    num_open_issues: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    owner_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    repo_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    state: t.Optional(StateTypeSchema),
    template_type: t.Optional(
      t.String({ description: 'Template type: "none", "basic_kanban" or "bug_triage"' }),
    ),
    title: t.Optional(t.String()),
    type: t.Optional(
      t.String({ description: 'Project type: "individual", "repository" or "organization"' }),
    ),
    updated_at: t.Optional(
      t.Date({ description: 'null only for legacy rows that carry no update timestamp' }),
    ),
  },
  {
    title: 'Project represents a project.',
    description:
      'Projects track issues and pull requests, standalone note cards are not supported.',
  },
)

export const PullRequestMetaSchema = t.Object(
  {
    draft: t.Optional(t.Boolean()),
    html_url: t.Optional(t.String({ format: 'uri' })),
    merged: t.Optional(t.Boolean()),
    merged_at: t.Optional(t.Date()),
  },
  { description: 'PullRequestMeta PR info if an issue is a PR' },
)

export const RepositoryMetaSchema = t.Object(
  {
    full_name: t.Optional(t.String()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    name: t.Optional(t.String()),
    owner: t.Optional(t.String()),
  },
  { description: 'RepositoryMeta basic repository information' },
)

export const IssueSchema = t.Object(
  {
    assets: t.Optional(t.Array(AttachmentSchema)),
    assignee: t.Optional(UserSchema),
    assignees: t.Optional(t.Array(UserSchema)),
    body: t.Optional(t.String()),
    closed_at: t.Optional(t.Date()),
    comments: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    content_version: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The version of the issue content for optimistic locking',
      }),
    ),
    created_at: t.Optional(t.Date()),
    due_date: t.Optional(t.Date()),
    html_url: t.Optional(t.String({ format: 'uri' })),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    is_locked: t.Optional(t.Boolean()),
    labels: t.Optional(t.Array(LabelSchema)),
    milestone: t.Optional(MilestoneSchema),
    number: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    pin_order: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    projects: t.Optional(t.Array(ProjectSchema)),
    pull_request: t.Optional(PullRequestMetaSchema),
    ref: t.Optional(t.String()),
    repository: t.Optional(RepositoryMetaSchema),
    state: t.Optional(StateTypeSchema),
    time_estimate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    title: t.Optional(t.String()),
    updated_at: t.Optional(t.Date()),
    url: t.Optional(t.String({ format: 'uri' })),
    user: t.Optional(UserSchema),
  },
  { description: 'Issue represents an issue in a repository' },
)

export const IssueAssigneesOptionSchema = t.Object(
  { assignees: t.Optional(t.Array(t.String())) },
  { description: 'IssueAssigneesOption options for adding/removing issue assignees' },
)

export const IssueConfigContactLinkSchema = t.Object({
  about: t.Optional(t.String()),
  name: t.Optional(t.String()),
  url: t.Optional(t.String({ format: 'uri' })),
})

export const IssueConfigSchema = t.Object({
  blank_issues_enabled: t.Optional(t.Boolean()),
  contact_links: t.Optional(t.Array(IssueConfigContactLinkSchema)),
})

export const IssueConfigValidationSchema = t.Object({
  message: t.Optional(t.String()),
  valid: t.Optional(t.Boolean()),
})

export const IssueDeadlineSchema = t.Object(
  { due_date: t.Optional(t.Date()) },
  { description: 'IssueDeadline represents an issue deadline' },
)

export const IssueFormFieldSchema = t.Object(
  {
    attributes: t.Optional(t.Record(t.String(), t.Unknown())),
    id: t.Optional(t.String()),
    type: t.Optional(
      t.UnionEnum(['markdown', 'textarea', 'input', 'dropdown', 'checkboxes'], {
        default: undefined,
      }),
    ),
    validations: t.Optional(t.Record(t.String(), t.Unknown())),
    visible: t.Optional(t.Array(t.UnionEnum(['form', 'content'], { default: undefined }))),
  },
  { description: 'IssueFormField represents a form field' },
)

export const IssueLabelsOptionSchema = t.Object(
  {
    labels: t.Optional(
      t.Array(t.Unknown(), {
        description:
          'Labels can be a list of integers representing label IDs\nor a list of strings representing label names.\nIf a repository label and an organization label share a name,\nthe repository label is used.',
      }),
    ),
  },
  { description: 'IssueLabelsOption a collection of labels' },
)

export const IssueMetaSchema = t.Object(
  {
    index: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    owner: t.Optional(t.String({ description: "owner of the issue's repo" })),
    repo: t.Optional(t.String()),
  },
  { description: 'IssueMeta basic issue information' },
)

export const IssueTemplateStringSliceSchema = t.Array(t.String())

export const IssueTemplateSchema = t.Object(
  {
    about: t.Optional(t.String()),
    assignees: t.Optional(IssueTemplateStringSliceSchema),
    body: t.Optional(t.Array(IssueFormFieldSchema)),
    content: t.Optional(t.String()),
    file_name: t.Optional(t.String()),
    labels: t.Optional(IssueTemplateStringSliceSchema),
    name: t.Optional(t.String()),
    ref: t.Optional(t.String()),
    title: t.Optional(t.String()),
  },
  { description: 'IssueTemplate represents an issue template for a repository' },
)

export const LabelTemplateSchema = t.Object(
  {
    color: t.Optional(t.String({ example: '00aabb' })),
    description: t.Optional(
      t.String({
        description: "Description provides additional context about the label template's purpose",
      }),
    ),
    exclusive: t.Optional(t.Boolean({ example: false })),
    name: t.Optional(t.String({ description: 'Name is the display name of the label template' })),
  },
  { description: 'LabelTemplate info of a Label template' },
)

export const LicenseTemplateInfoSchema = t.Object(
  {
    body: t.Optional(t.String({ description: 'Body contains the full text of the license' })),
    implementation: t.Optional(
      t.String({ description: 'Implementation contains license implementation details' }),
    ),
    key: t.Optional(
      t.String({ description: 'Key is the unique identifier for the license template' }),
    ),
    name: t.Optional(t.String({ description: 'Name is the display name of the license' })),
    url: t.Optional(
      t.String({ format: 'uri', description: 'URL is the reference URL for the license' }),
    ),
  },
  { description: 'LicensesInfo contains information about a License' },
)

export const LicensesTemplateListEntrySchema = t.Object(
  {
    key: t.Optional(
      t.String({ description: 'Key is the unique identifier for the license template' }),
    ),
    name: t.Optional(t.String({ description: 'Name is the display name of the license' })),
    url: t.Optional(
      t.String({ format: 'uri', description: 'URL is the reference URL for the license' }),
    ),
  },
  { description: 'LicensesListEntry is used for the API' },
)

export const LockIssueOptionSchema = t.Object(
  { lock_reason: t.Optional(t.String()) },
  { description: 'LockIssueOption options to lock an issue' },
)

export const MarkdownOptionSchema = t.Object(
  {
    Context: t.Optional(
      t.String({
        description:
          'URL path for rendering issue, media and file links\nExpected format: /subpath/{user}/{repo}/src/{branch, commit, tag}/{identifier/path}/{file/dir}',
      }),
    ),
    Mode: t.Optional(t.String({ description: 'Mode to render (markdown, comment, wiki, file)' })),
    Text: t.Optional(t.String({ description: 'Text markdown to render' })),
    Wiki: t.Optional(t.Boolean({ description: 'Is it a wiki page? (use mode=wiki instead)' })),
  },
  { description: 'MarkdownOption markdown options' },
)

export const MarkupOptionSchema = t.Object(
  {
    Context: t.Optional(
      t.String({
        description:
          'URL path for rendering issue, media and file links\nExpected format: /subpath/{user}/{repo}/src/{branch, commit, tag}/{identifier/path}/{file/dir}',
      }),
    ),
    FilePath: t.Optional(
      t.String({ description: 'File path for detecting extension in file mode' }),
    ),
    Mode: t.Optional(t.String({ description: 'Mode to render (markdown, comment, wiki, file)' })),
    Text: t.Optional(t.String({ description: 'Text markup to render' })),
    Wiki: t.Optional(t.Boolean({ description: 'Is it a wiki page? (use mode=wiki instead)' })),
  },
  { description: 'MarkupOption markup options' },
)

export const MergePullRequestOptionSchema = t.Object(
  {
    delete_branch_after_merge: t.Optional(t.Boolean()),
    do: t.UnionEnum(
      ['merge', 'rebase', 'rebase-merge', 'squash', 'fast-forward-only', 'manually-merged'],
      { default: undefined },
    ),
    force_merge: t.Optional(t.Boolean()),
    head_commit_id: t.Optional(t.String()),
    merge_commit_id: t.Optional(t.String()),
    merge_message_field: t.Optional(t.String()),
    merge_title_field: t.Optional(t.String()),
    merge_when_checks_succeed: t.Optional(
      t.Boolean({
        description:
          'Merge once branch protection requirements like required status checks and approvals are met. Other checks are not awaited.',
      }),
    ),
  },
  { description: 'MergePullRequestForm form for merging Pull Request' },
)

export const MergeQueueEntrySchema = t.Object(
  {
    base_branch: t.Optional(t.String({ description: 'Branch the pull request merges into' })),
    enqueued_at: t.Optional(t.Date()),
    enqueuer: t.Optional(UserSchema),
    head_sha: t.Optional(
      t.String({ description: 'Head commit of the pull request when it was added' }),
    ),
    jump: t.Optional(
      t.Boolean({ description: 'Whether the pull request jumped to the front of the queue' }),
    ),
    merge_group_head_ref: t.Optional(
      t.String({ description: 'Ref of the queue commit, empty until it is built' }),
    ),
    merge_group_head_sha: t.Optional(
      t.String({ description: 'Queue commit testing the pull request, empty until it is built' }),
    ),
    position: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Position in the queue, starting at 1',
      }),
    ),
    pull_request_index: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Index of the pull request',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['queued', 'awaiting_checks', 'mergeable', 'unmergeable'], {
        description: 'queued, awaiting_checks, mergeable or unmergeable',
        default: undefined,
      }),
    ),
  },
  { description: 'MergeQueueEntry is a pull request waiting in a merge queue' },
)

export const MergeUpstreamRequestSchema = t.Object({
  branch: t.Optional(t.String()),
  ff_only: t.Optional(t.Boolean()),
})

export const MergeUpstreamResponseSchema = t.Object({ merge_type: t.Optional(t.String()) })

export const MigrateRepoOptionsSchema = t.Object(
  {
    auth_password: t.Optional(t.String()),
    auth_token: t.Optional(t.String()),
    auth_username: t.Optional(t.String()),
    aws_access_key_id: t.Optional(t.String()),
    aws_secret_access_key: t.Optional(t.String()),
    clone_addr: t.String(),
    description: t.Optional(t.String()),
    issues: t.Optional(t.Boolean()),
    labels: t.Optional(t.Boolean()),
    lfs: t.Optional(t.Boolean()),
    lfs_endpoint: t.Optional(t.String()),
    milestones: t.Optional(t.Boolean()),
    mirror: t.Optional(t.Boolean()),
    mirror_interval: t.Optional(t.String()),
    private: t.Optional(t.Boolean()),
    pull_requests: t.Optional(t.Boolean()),
    releases: t.Optional(t.Boolean()),
    repo_name: t.String(),
    repo_owner: t.Optional(
      t.String({
        description:
          "the organization's name or individual user's name who will own the migrated repository",
      }),
    ),
    service: t.Optional(
      t.UnionEnum(
        [
          'git',
          'github',
          'gitea',
          'gitlab',
          'gogs',
          'onedev',
          'gitbucket',
          'codebase',
          'codecommit',
          'bitbucketserver',
          'forgejo',
          'bitbucket',
        ],
        { default: undefined },
      ),
    ),
    uid: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'deprecated (only for backwards compatibility, use repo_owner instead)',
        deprecated: true,
      }),
    ),
    wiki: t.Optional(t.Boolean()),
  },
  {
    description:
      "MigrateRepoOptions options for migrating repository's\nthis is used to interact with api v1",
  },
)

export const MoveProjectColumnsOptionSchema = t.Object(
  {
    column_ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
      description: 'Every column ID of the project, in the desired left-to-right order',
    }),
  },
  { description: "MoveProjectColumnsOption represents options for reordering a project's columns" },
)

export const MoveProjectIssueOptionSchema = t.Object(
  {
    column_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Target column to move the issue into',
    }),
    sorting: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Position within the column, ascending. Omit to append. Negative values sort above\nthe rest, equal values are ordered newest first.',
      }),
    ),
  },
  { description: 'MoveProjectIssueOption represents options for moving an issue between columns' },
)

export const NewIssuePinsAllowedSchema = t.Object(
  { issues: t.Optional(t.Boolean()), pull_requests: t.Optional(t.Boolean()) },
  {
    description:
      'NewIssuePinsAllowed represents an API response that says if new Issue Pins are allowed',
  },
)

export const NoteSchema = t.Object(
  {
    commit: t.Optional(CommitSchema),
    message: t.Optional(t.String({ description: 'The content message of the git note' })),
  },
  { description: 'Note contains information related to a git note' },
)

export const NotificationCountSchema = t.Object(
  {
    new: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'New is the number of unread notifications',
      }),
    ),
  },
  { description: 'NotificationCount number of unread notifications' },
)

export const NotificationSubjectSchema = t.Object(
  {
    html_url: t.Optional(
      t.String({
        format: 'uri',
        description: 'HTMLURL is the web URL for the notification subject',
      }),
    ),
    latest_comment_html_url: t.Optional(
      t.String({
        format: 'uri',
        description: 'LatestCommentHTMLURL is the web URL for the latest comment',
      }),
    ),
    latest_comment_url: t.Optional(
      t.String({
        format: 'uri',
        description: 'LatestCommentURL is the API URL for the latest comment',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['open', 'closed', 'merged'], {
        description: 'State indicates the current state of the notification subject',
        default: undefined,
      }),
    ),
    title: t.Optional(t.String({ description: 'Title is the title of the notification subject' })),
    type: t.Optional(
      t.UnionEnum(['Issue', 'Pull', 'Commit', 'Repository'], {
        description: 'Type indicates the type of the notification subject',
        default: undefined,
      }),
    ),
    url: t.Optional(
      t.String({ format: 'uri', description: 'URL is the API URL for the notification subject' }),
    ),
  },
  { description: 'NotificationSubject contains the notification subject (Issue/Pull/Commit)' },
)

export const NotificationThreadSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'ID is the unique identifier for the notification thread',
      }),
    ),
    pinned: t.Optional(
      t.Boolean({ description: 'Pinned indicates if the notification is pinned' }),
    ),
    repository: t.Optional(RepositorySchema),
    subject: t.Optional(NotificationSubjectSchema),
    unread: t.Optional(
      t.Boolean({ description: 'Unread indicates if the notification has been read' }),
    ),
    updated_at: t.Optional(
      t.Date({ description: 'UpdatedAt is the time when the notification was last updated' }),
    ),
    url: t.Optional(
      t.String({ format: 'uri', description: 'URL is the API URL for this notification thread' }),
    ),
  },
  { description: 'NotificationThread expose Notification on API' },
)

export const OAuth2ApplicationSchema = t.Object(
  {
    client_id: t.Optional(t.String({ description: 'The client ID of the OAuth2 application' })),
    client_secret: t.Optional(
      t.String({ description: 'The client secret of the OAuth2 application' }),
    ),
    confidential_client: t.Optional(
      t.Boolean({ description: 'Whether the client is confidential' }),
    ),
    created: t.Optional(t.Date({ description: 'The timestamp when the application was created' })),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The unique identifier of the OAuth2 application',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the OAuth2 application' })),
    redirect_uris: t.Optional(
      t.Array(t.String(), { description: 'The list of allowed redirect URIs' }),
    ),
    skip_secondary_authorization: t.Optional(
      t.Boolean({ description: 'Whether to skip secondary authorization' }),
    ),
  },
  { title: 'OAuth2Application represents an OAuth2 application.' },
)

export const OrganizationPermissionsSchema = t.Object(
  {
    can_create_repository: t.Optional(
      t.Boolean({ description: 'Whether the user can create repositories in the organization' }),
    ),
    can_read: t.Optional(t.Boolean({ description: 'Whether the user can read the organization' })),
    can_write: t.Optional(
      t.Boolean({ description: 'Whether the user can write to the organization' }),
    ),
    is_admin: t.Optional(
      t.Boolean({ description: 'Whether the user is an admin of the organization' }),
    ),
    is_owner: t.Optional(
      t.Boolean({ description: 'Whether the user is an owner of the organization' }),
    ),
  },
  { description: 'OrganizationPermissions list different users permissions on an organization' },
)

export const PRBranchInfoSchema = t.Object(
  {
    label: t.Optional(t.String({ description: 'The display name of the branch' })),
    ref: t.Optional(t.String({ description: 'The git reference of the branch' })),
    repo: t.Optional(RepositorySchema),
    repo_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The unique identifier of the repository',
      }),
    ),
    sha: t.Optional(t.String({ description: 'The commit SHA of the branch head' })),
  },
  { description: 'PRBranchInfo information about a branch' },
)

export const PackageSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({ description: 'The date and time when the package was created' }),
    ),
    creator: t.Optional(UserSchema),
    html_url: t.Optional(
      t.String({ format: 'uri', description: 'The HTML URL to view the package' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The unique identifier of the package',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the package' })),
    owner: t.Optional(UserSchema),
    repository: t.Optional(RepositorySchema),
    type: t.Optional(
      t.String({ description: 'The type of the package (e.g., npm, maven, docker)' }),
    ),
    version: t.Optional(t.String({ description: 'The version of the package' })),
  },
  { description: 'Package represents a package' },
)

export const PackageFileSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The unique identifier of the package file',
      }),
    ),
    md5: t.Optional(t.String({ description: 'The MD5 hash of the package file' })),
    name: t.Optional(t.String({ description: 'The name of the package file' })),
    properties: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The type specific properties locating the package file, e.g. the distribution and component of a Debian package',
      }),
    ),
    sha1: t.Optional(t.String({ description: 'The SHA1 hash of the package file' })),
    sha256: t.Optional(t.String({ description: 'The SHA256 hash of the package file' })),
    sha512: t.Optional(t.String({ description: 'The SHA512 hash of the package file' })),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The size of the package file in bytes',
      }),
    ),
  },
  { description: 'PackageFile represents a package file' },
)

export const ProjectColumnSchema = t.Object(
  {
    color: t.Optional(t.String()),
    created_at: t.Optional(t.Date()),
    creator: t.Optional(UserSchema),
    default: t.Optional(t.Boolean()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    sorting: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    title: t.Optional(t.String()),
    updated_at: t.Optional(
      t.Date({ description: 'null only for legacy rows that carry no update timestamp' }),
    ),
  },
  { description: 'ProjectColumn represents a project column (board)' },
)

export const ProjectWorkflowSchema = t.Object(
  {
    actions: t.Optional(ProjectWorkflowActionsSchema),
    created_at: t.Optional(t.Date()),
    enabled: t.Optional(t.Boolean()),
    event: t.Optional(
      t.String({
        description:
          'one of item_added_to_project, item_removed_from_project, item_reopened, item_closed, item_column_changed,\ncode_changes_requested, code_review_approved, pull_request_merged',
      }),
    ),
    filters: t.Optional(ProjectWorkflowFiltersSchema),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    updated_at: t.Optional(t.Date()),
  },
  { description: 'ProjectWorkflow represents a project workflow' },
)

export const PublicKeySchema = t.Object(
  {
    created_at: t.Optional(t.Date({ description: 'Created is the time when the key was added' })),
    fingerprint: t.Optional(t.String({ description: "Fingerprint is the key's fingerprint" })),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'ID is the unique identifier for the public key',
      }),
    ),
    key: t.Optional(t.String({ description: 'Key contains the actual SSH public key content' })),
    key_type: t.Optional(t.String({ description: 'KeyType indicates the type of the SSH key' })),
    last_used_at: t.Optional(
      t.Date({ description: 'Updated is the time when the key was last used' }),
    ),
    read_only: t.Optional(
      t.Boolean({ description: 'ReadOnly indicates if the key has read-only access' }),
    ),
    title: t.Optional(t.String({ description: 'Title is the human-readable name for the key' })),
    url: t.Optional(t.String({ format: 'uri', description: 'URL is the API URL for this key' })),
    user: t.Optional(UserSchema),
  },
  { description: 'PublicKey publickey is a user key to push code to repository' },
)

export const PullRequestAutoMergeSchema = t.Object(
  {
    commit_message: t.Optional(
      t.String({ description: 'The message of the resulting merge commit' }),
    ),
    commit_title: t.Optional(t.String({ description: 'The title of the resulting merge commit' })),
    enabled_by: t.Optional(UserSchema),
    merge_method: t.Optional(
      t.String({
        description:
          'The merge method that will be used, eg: "merge", "rebase", "rebase-merge", "squash", "fast-forward-only"',
      }),
    ),
  },
  {
    description:
      'PullRequestAutoMerge represents a pull request scheduled to auto merge when all checks succeed',
  },
)

export const PullRequestSchema = t.Object(
  {
    additions: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of lines added in the pull request',
      }),
    ),
    allow_maintainer_edit: t.Optional(
      t.Boolean({ description: 'Whether maintainers can edit the pull request' }),
    ),
    assignee: t.Optional(UserSchema),
    assignees: t.Optional(
      t.Array(UserSchema, { description: 'The list of users assigned to the pull request' }),
    ),
    auto_merge: t.Optional(PullRequestAutoMergeSchema),
    base: t.Optional(PRBranchInfoSchema),
    body: t.Optional(t.String({ description: 'The description body of the pull request' })),
    changed_files: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of files changed in the pull request',
      }),
    ),
    closed_at: t.Optional(t.Date()),
    comments: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of comments on the pull request',
      }),
    ),
    content_version: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The version of the pull request content for optimistic locking',
      }),
    ),
    created_at: t.Optional(t.Date()),
    deletions: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of lines deleted in the pull request',
      }),
    ),
    diff_url: t.Optional(
      t.String({ format: 'uri', description: 'The URL to download the diff patch' }),
    ),
    draft: t.Optional(t.Boolean({ description: 'Whether the pull request is a draft' })),
    due_date: t.Optional(t.Date()),
    head: t.Optional(PRBranchInfoSchema),
    html_url: t.Optional(
      t.String({ format: 'uri', description: 'The HTML URL to view the pull request' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The unique identifier of the pull request',
      }),
    ),
    is_locked: t.Optional(
      t.Boolean({ description: 'Whether the pull request conversation is locked' }),
    ),
    labels: t.Optional(
      t.Array(LabelSchema, { description: 'The labels attached to the pull request' }),
    ),
    merge_base: t.Optional(t.String({ description: 'The merge base commit SHA' })),
    merge_commit_sha: t.Optional(t.String({ description: 'The SHA of the merge commit' })),
    mergeable: t.Optional(t.Boolean({ description: 'Whether the pull request can be merged' })),
    merged: t.Optional(t.Boolean({ description: 'Whether the pull request has been merged' })),
    merged_at: t.Optional(t.Date()),
    merged_by: t.Optional(UserSchema),
    milestone: t.Optional(MilestoneSchema),
    number: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The pull request number',
      }),
    ),
    patch_url: t.Optional(
      t.String({ format: 'uri', description: 'The URL to download the patch file' }),
    ),
    pin_order: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The pin order for the pull request',
      }),
    ),
    requested_reviewers: t.Optional(
      t.Array(UserSchema, { description: 'The users requested to review the pull request' }),
    ),
    requested_reviewers_teams: t.Optional(
      t.Array(TeamSchema, { description: 'The teams requested to review the pull request' }),
    ),
    review_comments: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'number of review comments made on the diff of a PR review (not including comments on commits or issues in a PR)',
      }),
    ),
    state: t.Optional(StateTypeSchema),
    title: t.Optional(t.String({ description: 'The title of the pull request' })),
    updated_at: t.Optional(t.Date()),
    url: t.Optional(t.String({ format: 'uri', description: 'The API URL of the pull request' })),
    user: t.Optional(UserSchema),
  },
  { description: 'PullRequest represents a pull request' },
)

export const PullReviewSchema = t.Object(
  {
    body: t.Optional(t.String()),
    comments_count: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    commit_id: t.Optional(t.String()),
    dismissed: t.Optional(t.Boolean()),
    html_url: t.Optional(
      t.String({ format: 'uri', description: 'HTMLURL is the web URL for viewing the review' }),
    ),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    official: t.Optional(t.Boolean()),
    pull_request_url: t.Optional(
      t.String({ format: 'uri', description: 'HTMLPullURL is the web URL for the pull request' }),
    ),
    stale: t.Optional(t.Boolean()),
    state: t.Optional(ReviewStateTypeSchema),
    submitted_at: t.Optional(t.Date()),
    team: t.Optional(TeamSchema),
    updated_at: t.Optional(t.Date()),
    user: t.Optional(UserSchema),
  },
  { description: 'PullReview represents a pull request review' },
)

export const PullReviewCommentSchema = t.Object(
  {
    body: t.Optional(t.String()),
    commit_id: t.Optional(t.String()),
    created_at: t.Optional(t.Date()),
    diff_hunk: t.Optional(t.String()),
    html_url: t.Optional(t.String({ format: 'uri' })),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    original_commit_id: t.Optional(t.String()),
    original_position: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
    path: t.Optional(t.String()),
    position: t.Optional(t.Integer({ format: 'uint64', maximum: 9007199254740991 })),
    pull_request_review_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    pull_request_url: t.Optional(t.String({ format: 'uri' })),
    resolver: t.Optional(UserSchema),
    updated_at: t.Optional(t.Date()),
    user: t.Optional(UserSchema),
  },
  { description: 'PullReviewComment represents a comment on a pull request review' },
)

export const PullReviewRequestOptionsSchema = t.Object(
  { reviewers: t.Optional(t.Array(t.String())), team_reviewers: t.Optional(t.Array(t.String())) },
  {
    description:
      'PullReviewRequestOptions are options to add or remove pull request review requests',
  },
)

export const PushMirrorSchema = t.Object(
  {
    created: t.Optional(t.Date()),
    interval: t.Optional(t.String({ description: 'The sync interval for automatic updates' })),
    last_error: t.Optional(
      t.String({ description: 'The last error message encountered during sync' }),
    ),
    last_update: t.Optional(t.Date()),
    remote_address: t.Optional(
      t.String({ description: 'The remote repository URL being mirrored to' }),
    ),
    remote_name: t.Optional(
      t.String({ description: 'The name of the remote in the git configuration' }),
    ),
    repo_name: t.Optional(t.String({ description: 'The name of the source repository' })),
    sync_on_commit: t.Optional(t.Boolean({ description: 'Whether to sync on every commit' })),
  },
  { description: 'PushMirror represents information of a push mirror' },
)

export const ReactionSchema = t.Object(
  {
    content: t.Optional(
      t.String({ description: 'The reaction content (e.g., emoji or reaction type)' }),
    ),
    created_at: t.Optional(
      t.Date({ description: 'The date and time when the reaction was created' }),
    ),
    user: t.Optional(UserSchema),
  },
  { description: 'Reaction contain one reaction' },
)

export const ReferenceSchema = t.Object(
  {
    object: t.Optional(GitObjectSchema),
    ref: t.Optional(
      t.String({ description: 'The name of the Git reference (e.g., refs/heads/main)' }),
    ),
    url: t.Optional(
      t.String({ format: 'uri', description: 'The URL to access this Git reference' }),
    ),
  },
  { title: 'Reference represents a Git reference.' },
)

export const ReleaseSchema = t.Object(
  {
    assets: t.Optional(
      t.Array(AttachmentSchema, { description: 'The files attached to the release' }),
    ),
    author: t.Optional(UserSchema),
    body: t.Optional(t.String({ description: 'The release notes or description' })),
    created_at: t.Optional(t.Date()),
    draft: t.Optional(t.Boolean({ description: 'Whether the release is a draft' })),
    html_url: t.Optional(
      t.String({ format: 'uri', description: 'The HTML URL to view the release' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The unique identifier of the release',
      }),
    ),
    name: t.Optional(t.String({ description: 'The display title of the release' })),
    prerelease: t.Optional(t.Boolean({ description: 'Whether the release is a prerelease' })),
    published_at: t.Optional(t.Date()),
    tag_name: t.Optional(
      t.String({ description: 'The name of the git tag associated with the release' }),
    ),
    tarball_url: t.Optional(
      t.String({ format: 'uri', description: 'The URL to download the tarball archive' }),
    ),
    target_commitish: t.Optional(t.String({ description: 'The target commitish for the release' })),
    upload_url: t.Optional(
      t.String({ format: 'uri', description: 'The URL template for uploading release assets' }),
    ),
    url: t.Optional(t.String({ format: 'uri', description: 'The API URL of the release' })),
    zipball_url: t.Optional(
      t.String({ format: 'uri', description: 'The URL to download the zip archive' }),
    ),
  },
  { description: 'Release represents a repository release' },
)

export const RenameBranchRepoOptionSchema = t.Object(
  { name: t.String({ description: 'New branch name' }) },
  { description: 'RenameBranchRepoOption options when renaming a branch in a repository' },
)

export const RenameOrgOptionSchema = t.Object(
  {
    new_name: t.String({
      description: 'New username for this org. This name cannot be in use yet by any other user.',
    }),
  },
  { description: 'RenameOrgOption options when renaming an organization' },
)

export const RenameUserOptionSchema = t.Object(
  {
    new_username: t.String({
      description: 'New username for this user. This name cannot be in use yet by any other user.',
    }),
  },
  { description: 'RenameUserOption options when renaming a user' },
)

export const RepoCollaboratorPermissionSchema = t.Object(
  {
    permission: t.Optional(AccessLevelNameSchema),
    role_name: t.Optional(t.String({ description: 'RoleName is the name of the permission role' })),
    user: t.Optional(UserSchema),
  },
  { description: 'RepoCollaboratorPermission to get repository permission for a collaborator' },
)

export const RepoTopicOptionsSchema = t.Object(
  { topics: t.Optional(t.Array(t.String(), { description: 'list of topic names' })) },
  { description: 'RepoTopicOptions a collection of repo topic names' },
)

export const RunDetailsSchema = t.Object(
  {
    html_url: t.Optional(t.String({ format: 'uri' })),
    run_url: t.Optional(t.String({ format: 'uri' })),
    workflow_run_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { description: 'RunDetails returns workflow_dispatch runid and url' },
)

export const SearchResultsSchema = t.Object(
  {
    data: t.Optional(
      t.Array(RepositorySchema, { description: 'Data contains the repository search results' }),
    ),
    ok: t.Optional(t.Boolean({ description: 'OK indicates if the search was successful' })),
  },
  { description: 'SearchResults results of a successful search' },
)

export const SecretSchema = t.Object(
  {
    created_at: t.Optional(t.Date()),
    description: t.Optional(t.String({ description: "the secret's description" })),
    name: t.Optional(t.String({ description: "the secret's name" })),
  },
  { description: 'Secret represents a secret' },
)

export const ServerVersionSchema = t.Object(
  { version: t.Optional(t.String({ description: 'Version is the server version string' })) },
  { description: 'ServerVersion wraps the version of the server' },
)

export const StopWatchSchema = t.Object(
  {
    created: t.Optional(
      t.Date({ description: 'Created is the time when the stopwatch was started' }),
    ),
    duration: t.Optional(t.String({ description: 'Duration is a human-readable duration string' })),
    issue_index: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'IssueIndex is the index number of the associated issue',
      }),
    ),
    issue_title: t.Optional(
      t.String({ description: 'IssueTitle is the title of the associated issue' }),
    ),
    repo_name: t.Optional(t.String({ description: 'RepoName is the name of the repository' })),
    repo_owner_name: t.Optional(
      t.String({ description: 'RepoOwnerName is the name of the repository owner' }),
    ),
    seconds: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Seconds is the total elapsed time in seconds',
      }),
    ),
  },
  { description: 'StopWatch represent a running stopwatch' },
)

export const SubmitPullReviewOptionsSchema = t.Object(
  { body: t.Optional(t.String()), event: t.Optional(ReviewStateTypeSchema) },
  { description: 'SubmitPullReviewOptions are options to submit a pending pull request review' },
)

export const TagSchema = t.Object(
  {
    commit: t.Optional(CommitMetaSchema),
    id: t.Optional(t.String({ description: 'The ID (SHA) of the tag' })),
    message: t.Optional(t.String({ description: 'The message associated with the tag' })),
    name: t.Optional(t.String({ description: 'The name of the tag' })),
    tarball_url: t.Optional(
      t.String({ format: 'uri', description: 'The URL to download the tarball archive' }),
    ),
    zipball_url: t.Optional(
      t.String({ format: 'uri', description: 'The URL to download the zipball archive' }),
    ),
  },
  { description: 'Tag represents a repository tag' },
)

export const TagProtectionSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({ description: 'The date and time when the tag protection was created' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The unique identifier of the tag protection',
      }),
    ),
    name_pattern: t.Optional(
      t.String({ description: 'The pattern to match tag names for protection' }),
    ),
    updated_at: t.Optional(
      t.Date({ description: 'The date and time when the tag protection was last updated' }),
    ),
    whitelist_teams: t.Optional(
      t.Array(t.String(), {
        description: 'List of team names allowed to create/delete protected tags',
      }),
    ),
    whitelist_usernames: t.Optional(
      t.Array(t.String(), {
        description: 'List of usernames allowed to create/delete protected tags',
      }),
    ),
  },
  { description: 'TagProtection represents a tag protection' },
)

export const TimeStampSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  description: 'TimeStamp defines a timestamp',
})

export const TrackedTimeSchema = t.Object(
  {
    created: t.Optional(t.Date()),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'ID is the unique identifier for the tracked time entry',
      }),
    ),
    issue: t.Optional(IssueSchema),
    issue_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'deprecated (only for backwards compatibility)',
        deprecated: true,
      }),
    ),
    time: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Time in seconds' }),
    ),
    user_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'deprecated (only for backwards compatibility)',
        deprecated: true,
      }),
    ),
    user_name: t.Optional(t.String({ description: 'username of the user' })),
  },
  { description: 'TrackedTime worked time for an issue / pr' },
)

export const TimelineCommentSchema = t.Object(
  {
    assignee: t.Optional(UserSchema),
    assignee_team: t.Optional(TeamSchema),
    body: t.Optional(t.String({ description: 'Body contains the timeline event content' })),
    created_at: t.Optional(t.Date()),
    dependent_issue: t.Optional(IssueSchema),
    html_url: t.Optional(
      t.String({ format: 'uri', description: 'HTMLURL is the web URL for viewing the comment' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'ID is the unique identifier for the timeline comment',
      }),
    ),
    issue_url: t.Optional(
      t.String({ format: 'uri', description: 'IssueURL is the API URL for the issue' }),
    ),
    label: t.Optional(LabelSchema),
    milestone: t.Optional(MilestoneSchema),
    new_ref: t.Optional(t.String()),
    new_title: t.Optional(t.String()),
    old_milestone: t.Optional(MilestoneSchema),
    old_project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    old_ref: t.Optional(t.String()),
    old_title: t.Optional(t.String()),
    project_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    pull_request_url: t.Optional(
      t.String({
        format: 'uri',
        description: 'PRURL is the API URL for the pull request (if applicable)',
      }),
    ),
    ref_action: t.Optional(t.String()),
    ref_comment: t.Optional(CommentSchema),
    ref_commit_sha: t.Optional(
      t.String({ description: 'commit SHA where issue/PR was referenced' }),
    ),
    ref_issue: t.Optional(IssueSchema),
    removed_assignee: t.Optional(
      t.Boolean({ description: 'whether the assignees were removed or added' }),
    ),
    resolve_doer: t.Optional(UserSchema),
    review_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    tracked_time: t.Optional(TrackedTimeSchema),
    type: t.Optional(t.String({ description: 'Type indicates the type of timeline event' })),
    updated_at: t.Optional(t.Date()),
    user: t.Optional(UserSchema),
  },
  {
    description:
      'TimelineComment represents a timeline comment (comment of any type) on a commit or issue',
  },
)

export const TopicResponseSchema = t.Object(
  {
    created: t.Optional(t.Date({ description: 'The date and time when the topic was created' })),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The unique identifier of the topic',
      }),
    ),
    repo_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of repositories using this topic',
      }),
    ),
    topic_name: t.Optional(t.String({ description: 'The name of the topic' })),
    updated: t.Optional(
      t.Date({ description: 'The date and time when the topic was last updated' }),
    ),
  },
  { description: 'TopicResponse for returning topics' },
)

export const TopicListResponseSchema = t.Object(
  { topics: t.Optional(t.Array(TopicResponseSchema)) },
  { description: 'TopicListResponse returns a list of TopicResponse' },
)

export const TopicNameSchema = t.Object(
  { topics: t.Optional(t.Array(t.String(), { description: 'List of topic names' })) },
  { description: 'TopicName a list of repo topic names' },
)

export const TransferRepoOptionSchema = t.Object(
  {
    new_owner: t.String(),
    team_ids: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description:
          'ID of the team or teams to add to the repository. Teams can only be added to organization-owned repositories.',
      }),
    ),
  },
  { description: "TransferRepoOption options when transfer a repository's ownership" },
)

export const UpdateBranchProtectionPrioriesSchema = t.Object(
  { ids: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))) },
  {
    description:
      'UpdateBranchProtectionPriories a list to update the branch protection rule priorities',
  },
)

export const UpdateBranchRepoOptionSchema = t.Object(
  {
    force: t.Optional(
      t.Boolean({ description: 'Force update even if the change is not a fast-forward' }),
    ),
    new_commit_id: t.String({
      description: 'New commit SHA (or any ref) the branch should point to',
    }),
    old_commit_id: t.Optional(
      t.String({
        description:
          'Expected old commit SHA of the branch; if provided it must match the current tip',
      }),
    ),
  },
  {
    description: 'UpdateBranchRepoOption options when updating a branch reference in a repository',
  },
)

export const UpdateFileOptionsSchema = t.Object(
  {
    author: t.Optional(IdentitySchema),
    branch: t.Optional(
      t.String({
        description:
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
      }),
    ),
    committer: t.Optional(IdentitySchema),
    content: t.String({ description: 'content must be base64 encoded' }),
    dates: t.Optional(CommitDateOptionsSchema),
    force_push: t.Optional(
      t.Boolean({
        description: 'force_push (optional) will do a force-push if the new branch already exists',
      }),
    ),
    from_path: t.Optional(
      t.String({
        description:
          'from_path (optional) is the path of the original file which will be moved/renamed to the path in the URL',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
      }),
    ),
    new_branch: t.Optional(
      t.String({
        description:
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
      }),
    ),
    sha: t.Optional(
      t.String({
        description:
          'the blob ID (SHA) for the file that already exists to update, or leave it empty to create a new file',
      }),
    ),
    signoff: t.Optional(
      t.Boolean({
        description:
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
      }),
    ),
  },
  {
    description:
      'UpdateFileOptions options for updating or creating a file\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
  },
)

export const UpdatePullReviewOptionsSchema = t.Object(
  { body: t.String() },
  {
    description:
      'UpdatePullReviewOptions are options to update the body of a submitted pull request review',
  },
)

export const UpdateRepoAvatarOptionSchema = t.Object(
  { image: t.Optional(t.String({ description: 'image must be base64 encoded' })) },
  { description: 'UpdateRepoAvatarUserOption options when updating the repo avatar' },
)

export const UpdateUserAvatarOptionSchema = t.Object(
  { image: t.Optional(t.String({ description: 'image must be base64 encoded' })) },
  { description: 'UpdateUserAvatarUserOption options when updating the user avatar' },
)

export const UpdateVariableOptionSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Description of the variable to update' })),
    name: t.Optional(
      t.String({
        description:
          "New name for the variable. If the field is empty, the variable name won't be updated.",
      }),
    ),
    value: t.String({ description: 'Value of the variable to update' }),
  },
  { description: 'UpdateVariableOption the option when updating variable' },
)

export const UserBadgeOptionSchema = t.Object(
  { badge_slugs: t.Optional(t.Array(t.String(), { example: ['badge1', 'badge2'] })) },
  { description: 'UserBadgeOption options for link between users and badges' },
)

export const UserHeatmapDataSchema = t.Object(
  {
    contributions: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    timestamp: t.Optional(TimeStampSchema),
  },
  { description: 'UserHeatmapData represents the data needed to create a heatmap' },
)

export const UserSettingsSchema = t.Object(
  {
    description: t.Optional(t.String()),
    diff_view_style: t.Optional(t.String()),
    full_name: t.Optional(t.String()),
    hide_activity: t.Optional(t.Boolean()),
    hide_email: t.Optional(t.Boolean({ description: 'Privacy' })),
    language: t.Optional(t.String()),
    location: t.Optional(t.String()),
    theme: t.Optional(t.String()),
    website: t.Optional(t.String()),
  },
  { description: 'UserSettings represents user settings' },
)

export const UserSettingsOptionsSchema = t.Object(
  {
    description: t.Optional(t.String()),
    diff_view_style: t.Optional(t.String()),
    full_name: t.Optional(t.String()),
    hide_activity: t.Optional(t.Boolean()),
    hide_email: t.Optional(t.Boolean({ description: 'Privacy' })),
    language: t.Optional(t.String()),
    location: t.Optional(t.String()),
    theme: t.Optional(t.String()),
    website: t.Optional(t.String()),
  },
  { description: 'UserSettingsOptions represents options to change user settings' },
)

export const WatchInfoSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({ description: 'The timestamp when the watch status was created' }),
    ),
    ignored: t.Optional(
      t.Boolean({ description: 'Whether notifications for the repository are ignored' }),
    ),
    reason: t.Optional(t.Unknown()),
    repository_url: t.Optional(
      t.String({ format: 'uri', description: 'The URL of the repository being watched' }),
    ),
    subscribed: t.Optional(
      t.Boolean({ description: 'Whether the repository is being watched for notifications' }),
    ),
    url: t.Optional(
      t.String({ format: 'uri', description: 'The URL for managing the watch status' }),
    ),
  },
  { description: 'WatchInfo represents an API watch status of one repository' },
)

export const WikiCommitSchema = t.Object(
  {
    author: t.Optional(CommitUserSchema),
    commiter: t.Optional(CommitUserSchema),
    message: t.Optional(t.String({ description: 'The commit message' })),
    sha: t.Optional(t.String({ description: 'The commit SHA hash' })),
  },
  { description: 'WikiCommit page commit/revision' },
)

export const WikiCommitListSchema = t.Object(
  {
    commits: t.Optional(t.Array(WikiCommitSchema, { description: 'The list of wiki commits' })),
    count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The total count of commits',
      }),
    ),
  },
  { description: 'WikiCommitList commit/revision list' },
)

export const WikiPageSchema = t.Object(
  {
    commit_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of commits that modified this page',
      }),
    ),
    content_base64: t.Optional(t.String({ description: 'Page content, base64 encoded' })),
    footer: t.Optional(t.String({ description: 'The footer content for the wiki page' })),
    html_url: t.Optional(
      t.String({ format: 'uri', description: 'The HTML URL to view the wiki page' }),
    ),
    last_commit: t.Optional(WikiCommitSchema),
    sidebar: t.Optional(t.String({ description: 'The sidebar content for the wiki page' })),
    sub_url: t.Optional(
      t.String({ format: 'uri', description: 'The sub URL path for the wiki page' }),
    ),
    title: t.Optional(t.String({ description: 'The title of the wiki page' })),
  },
  { description: 'WikiPage a wiki page' },
)

export const WikiPageMetaDataSchema = t.Object(
  {
    html_url: t.Optional(
      t.String({ format: 'uri', description: 'The HTML URL to view the wiki page' }),
    ),
    last_commit: t.Optional(WikiCommitSchema),
    sub_url: t.Optional(
      t.String({ format: 'uri', description: 'The sub URL path for the wiki page' }),
    ),
    title: t.Optional(t.String({ description: 'The title of the wiki page' })),
  },
  { description: 'WikiPageMetaData wiki page meta information' },
)
