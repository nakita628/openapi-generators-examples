import { Type, type Static } from 'typebox'

export const APIErrorSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ description: 'Message contains the error description' })),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'URL contains the documentation URL for this error',
      }),
    ),
  },
  { description: 'APIError is an api error with a message' },
)

export type APIError = Static<typeof APIErrorSchema>

export const AccessLevelNameSchema = Type.Union([
  Type.Literal('none'),
  Type.Literal('read'),
  Type.Literal('write'),
  Type.Literal('admin'),
  Type.Literal('owner'),
])

export type AccessLevelName = Static<typeof AccessLevelNameSchema>

export const AccessTokenSchema = Type.Object({
  created_at: Type.Optional(
    Type.String({ format: 'date-time', description: 'The timestamp when the token was created' }),
  ),
  id: Type.Optional(Type.Integer({ description: 'The unique identifier of the access token' })),
  last_used_at: Type.Optional(
    Type.String({ format: 'date-time', description: 'The timestamp when the token was last used' }),
  ),
  name: Type.Optional(Type.String({ description: 'The name of the access token' })),
  scopes: Type.Optional(
    Type.Array(Type.String(), { description: 'The scopes granted to this access token' }),
  ),
  sha1: Type.Optional(Type.String({ description: 'The SHA1 hash of the access token' })),
  token_last_eight: Type.Optional(
    Type.String({ description: 'The last eight characters of the token' }),
  ),
})

export type AccessToken = Static<typeof AccessTokenSchema>

export const UserTypeStringSchema = Type.Union([
  Type.Literal('User'),
  Type.Literal('Organization'),
  Type.Literal('Bot'),
])

export type UserTypeString = Static<typeof UserTypeStringSchema>

export const VisibilityStringSchema = Type.Union([
  Type.Literal('public'),
  Type.Literal('limited'),
  Type.Literal('private'),
])

export type VisibilityString = Static<typeof VisibilityStringSchema>

export const UserSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean({ description: 'Is user active' })),
    avatar_url: Type.Optional(
      Type.String({ format: 'uri', description: "URL to the user's avatar" }),
    ),
    created: Type.Optional(Type.String({ format: 'date-time' })),
    description: Type.Optional(Type.String({ description: "the user's description" })),
    email: Type.Optional(Type.String({ format: 'email' })),
    followers_count: Type.Optional(Type.Integer({ description: 'user counts' })),
    following_count: Type.Optional(Type.Integer()),
    full_name: Type.Optional(Type.String({ description: "the user's full name" })),
    html_url: Type.Optional(
      Type.String({ format: 'uri', description: "URL to the user's gitea page" }),
    ),
    id: Type.Optional(Type.Integer({ description: "the user's id" })),
    is_admin: Type.Optional(Type.Boolean({ description: 'Is the user an administrator' })),
    language: Type.Optional(Type.String({ description: 'User locale' })),
    last_login: Type.Optional(Type.String({ format: 'date-time' })),
    location: Type.Optional(Type.String({ description: "the user's location" })),
    login: Type.Optional(Type.String({ description: 'login of the user, same as `username`' })),
    login_name: Type.Optional(
      Type.String({
        description:
          'identifier of the user, provided by the external authenticator (if configured)',
      }),
    ),
    prohibit_login: Type.Optional(Type.Boolean({ description: 'Is user login prohibited' })),
    restricted: Type.Optional(Type.Boolean({ description: 'Is user restricted' })),
    source_id: Type.Optional(
      Type.Integer({ description: "The ID of the user's Authentication Source" }),
    ),
    starred_repos_count: Type.Optional(Type.Integer()),
    type: Type.Optional(UserTypeStringSchema),
    visibility: Type.Optional(VisibilityStringSchema),
    website: Type.Optional(Type.String({ description: "the user's website" })),
  },
  { description: 'User represents a user' },
)

export type User = Static<typeof UserSchema>

export const ExternalTrackerSchema = Type.Object(
  {
    external_tracker_format: Type.Optional(
      Type.String({
        description:
          'External Issue Tracker URL Format. Use the placeholders {user}, {repo} and {index} for the username, repository name and issue index.',
      }),
    ),
    external_tracker_regexp_pattern: Type.Optional(
      Type.String({ description: 'External Issue Tracker issue regular expression' }),
    ),
    external_tracker_style: Type.Optional(
      Type.String({
        description:
          'External Issue Tracker Number Format, either `numeric`, `alphanumeric`, or `regexp`',
      }),
    ),
    external_tracker_url: Type.Optional(
      Type.String({ format: 'uri', description: 'URL of external issue tracker.' }),
    ),
  },
  { description: 'ExternalTracker represents settings for external tracker' },
)

export type ExternalTracker = Static<typeof ExternalTrackerSchema>

export const ExternalWikiSchema = Type.Object(
  {
    external_wiki_url: Type.Optional(
      Type.String({ format: 'uri', description: 'URL of external wiki.' }),
    ),
  },
  { description: 'ExternalWiki represents setting for external wiki' },
)

export type ExternalWiki = Static<typeof ExternalWikiSchema>

export const InternalTrackerSchema = Type.Object(
  {
    allow_only_contributors_to_track_time: Type.Optional(
      Type.Boolean({ description: 'Let only contributors track time (Built-in issue tracker)' }),
    ),
    creation_restriction: Type.Optional(
      Type.String({
        description:
          'who is allowed to create issues: "reader" (default, any user with read access), "member" (must be a collaborator with read access) or "writer" (must be a collaborator with write access).',
      }),
    ),
    enable_issue_dependencies: Type.Optional(
      Type.Boolean({
        description: 'Enable dependencies for issues and pull requests (Built-in issue tracker)',
      }),
    ),
    enable_time_tracker: Type.Optional(
      Type.Boolean({ description: 'Enable time tracking (Built-in issue tracker)' }),
    ),
  },
  { description: 'InternalTracker represents settings for internal tracker' },
)

export type InternalTracker = Static<typeof InternalTrackerSchema>

export const ObjectFormatNameSchema = Type.Union([Type.Literal('sha1'), Type.Literal('sha256')])

export type ObjectFormatName = Static<typeof ObjectFormatNameSchema>

export const PermissionSchema = Type.Object(
  {
    admin: Type.Optional(Type.Boolean()),
    pull: Type.Optional(Type.Boolean()),
    push: Type.Optional(Type.Boolean()),
  },
  { description: 'Permission represents a set of permissions' },
)

export type Permission = Static<typeof PermissionSchema>

export const OrganizationSchema = Type.Object(
  {
    avatar_url: Type.Optional(
      Type.String({ format: 'uri', description: "The URL of the organization's avatar" }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the organization' })),
    email: Type.Optional(Type.String({ description: 'The email address of the organization' })),
    full_name: Type.Optional(
      Type.String({ description: 'The full display name of the organization' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The unique identifier of the organization' })),
    location: Type.Optional(Type.String({ description: 'The location of the organization' })),
    name: Type.Optional(Type.String({ description: 'The name of the organization' })),
    repo_admin_change_team_access: Type.Optional(
      Type.Boolean({ description: 'Whether repository administrators can change team access' }),
    ),
    username: Type.Optional(
      Type.String({ description: 'username of the organization\ndeprecated', deprecated: true }),
    ),
    visibility: Type.Optional(VisibilityStringSchema),
    website: Type.Optional(Type.String({ description: 'The website URL of the organization' })),
  },
  { description: 'Organization represents an organization' },
)

export type Organization = Static<typeof OrganizationSchema>

export const TeamVisibilitySchema = Type.Union([
  Type.Literal('public'),
  Type.Literal('limited'),
  Type.Literal('private'),
])

export type TeamVisibility = Static<typeof TeamVisibilitySchema>

export const TeamSchema = Type.Object(
  {
    can_create_org_repo: Type.Optional(
      Type.Boolean({ description: 'Whether the team can create repositories in the organization' }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the team' })),
    id: Type.Optional(Type.Integer({ description: 'The unique identifier of the team' })),
    includes_all_repositories: Type.Optional(
      Type.Boolean({
        description: 'Whether the team has access to all repositories in the organization',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the team' })),
    organization: Type.Optional(OrganizationSchema),
    permission: Type.Optional(AccessLevelNameSchema),
    units: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
        examples: [
          [
            'repo.code',
            'repo.issues',
            'repo.ext_issues',
            'repo.wiki',
            'repo.pulls',
            'repo.releases',
            'repo.projects',
            'repo.ext_wiki',
          ],
        ],
        deprecated: true,
      }),
    ),
    units_map: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        examples: [
          {
            'repo.code': 'read',
            'repo.ext_issues': 'none',
            'repo.ext_wiki': 'none',
            'repo.issues': 'write',
            'repo.projects': 'none',
            'repo.pulls': 'owner',
            'repo.releases': 'none',
            'repo.wiki': 'admin',
          },
        ],
      }),
    ),
    visibility: Type.Optional(TeamVisibilitySchema),
  },
  { description: 'Team represents a team in an organization' },
)

export type Team = Static<typeof TeamSchema>

export const RepoTransferSchema = Type.Object(
  {
    doer: Type.Optional(UserSchema),
    recipient: Type.Optional(UserSchema),
    teams: Type.Optional(Type.Array(TeamSchema)),
  },
  { description: 'RepoTransfer represents a pending repo transfer' },
)

export type RepoTransfer = Static<typeof RepoTransferSchema>

export const RepositorySchema = Type.Cyclic(
  {
    RepositorySchema: Type.Object(
      {
        allow_fast_forward_only_merge: Type.Optional(Type.Boolean()),
        allow_manual_merge: Type.Optional(Type.Boolean()),
        allow_merge_commits: Type.Optional(Type.Boolean()),
        allow_merge_update: Type.Optional(Type.Boolean()),
        allow_rebase: Type.Optional(Type.Boolean()),
        allow_rebase_explicit: Type.Optional(Type.Boolean()),
        allow_rebase_update: Type.Optional(Type.Boolean()),
        allow_squash_merge: Type.Optional(Type.Boolean()),
        archived: Type.Optional(Type.Boolean()),
        archived_at: Type.Optional(Type.String({ format: 'date-time' })),
        autodetect_manual_merge: Type.Optional(Type.Boolean()),
        avatar_url: Type.Optional(Type.String({ format: 'uri' })),
        branch_count: Type.Optional(Type.Integer()),
        clone_url: Type.Optional(Type.String({ format: 'uri' })),
        created_at: Type.Optional(Type.String({ format: 'date-time' })),
        default_allow_maintainer_edit: Type.Optional(Type.Boolean()),
        default_branch: Type.Optional(Type.String()),
        default_delete_branch_after_merge: Type.Optional(Type.Boolean()),
        default_merge_style: Type.Optional(Type.String()),
        default_target_branch: Type.Optional(Type.String()),
        default_update_style: Type.Optional(Type.String()),
        description: Type.Optional(Type.String()),
        empty: Type.Optional(Type.Boolean()),
        external_tracker: Type.Optional(ExternalTrackerSchema),
        external_wiki: Type.Optional(ExternalWikiSchema),
        fork: Type.Optional(Type.Boolean()),
        forks_count: Type.Optional(Type.Integer()),
        full_name: Type.Optional(Type.String()),
        has_actions: Type.Optional(Type.Boolean()),
        has_code: Type.Optional(Type.Boolean()),
        has_issues: Type.Optional(Type.Boolean()),
        has_packages: Type.Optional(Type.Boolean()),
        has_projects: Type.Optional(Type.Boolean()),
        has_pull_requests: Type.Optional(Type.Boolean()),
        has_releases: Type.Optional(Type.Boolean()),
        has_wiki: Type.Optional(Type.Boolean()),
        html_url: Type.Optional(Type.String({ format: 'uri' })),
        id: Type.Optional(Type.Integer()),
        ignore_whitespace_conflicts: Type.Optional(Type.Boolean()),
        internal: Type.Optional(Type.Boolean()),
        internal_tracker: Type.Optional(InternalTrackerSchema),
        issues_creation_restriction: Type.Optional(
          Type.String({
            description: 'who is allowed to create issues: "reader", "member" or "writer"',
          }),
        ),
        language: Type.Optional(Type.String()),
        languages_url: Type.Optional(Type.String({ format: 'uri' })),
        licenses: Type.Optional(Type.Array(Type.String())),
        link: Type.Optional(Type.String()),
        mirror: Type.Optional(Type.Boolean()),
        mirror_interval: Type.Optional(Type.String()),
        mirror_last_sync_at: Type.Optional(Type.String({ format: 'date-time' })),
        mirror_updated: Type.Optional(Type.String({ format: 'date-time' })),
        name: Type.Optional(Type.String()),
        object_format_name: Type.Optional(ObjectFormatNameSchema),
        open_issues_count: Type.Optional(Type.Integer()),
        open_pr_counter: Type.Optional(Type.Integer()),
        original_url: Type.Optional(Type.String({ format: 'uri' })),
        owner: Type.Optional(UserSchema),
        parent: Type.Optional(Type.Ref('RepositorySchema')),
        permissions: Type.Optional(PermissionSchema),
        private: Type.Optional(Type.Boolean()),
        projects_mode: Type.Optional(Type.String()),
        pull_requests_creation_restriction: Type.Optional(
          Type.String({
            description: 'who is allowed to create pull requests: "reader", "member" or "writer"',
          }),
        ),
        release_counter: Type.Optional(Type.Integer()),
        repo_transfer: Type.Optional(RepoTransferSchema),
        size: Type.Optional(Type.Integer()),
        squash_merge_commit_message: Type.Optional(Type.String()),
        ssh_url: Type.Optional(Type.String({ format: 'uri' })),
        stars_count: Type.Optional(Type.Integer()),
        template: Type.Optional(Type.Boolean()),
        topics: Type.Optional(Type.Array(Type.String())),
        updated_at: Type.Optional(Type.String({ format: 'date-time' })),
        url: Type.Optional(Type.String({ format: 'uri' })),
        watchers_count: Type.Optional(Type.Integer()),
        website: Type.Optional(Type.String()),
      },
      { description: 'Repository represents a repository' },
    ),
  },
  'RepositorySchema',
)

export type Repository = Static<typeof RepositorySchema>

export const PullRequestMinimalHeadRepoSchema = Type.Object({
  id: Type.Optional(Type.Integer()),
  name: Type.Optional(Type.String()),
  url: Type.Optional(Type.String({ format: 'uri' })),
})

export type PullRequestMinimalHeadRepo = Static<typeof PullRequestMinimalHeadRepoSchema>

export const PullRequestMinimalHeadSchema = Type.Object({
  ref: Type.Optional(Type.String()),
  repo: Type.Optional(PullRequestMinimalHeadRepoSchema),
  sha: Type.Optional(Type.String()),
})

export type PullRequestMinimalHead = Static<typeof PullRequestMinimalHeadSchema>

export const PullRequestMinimalSchema = Type.Object(
  {
    base: Type.Optional(PullRequestMinimalHeadSchema),
    head: Type.Optional(PullRequestMinimalHeadSchema),
    id: Type.Optional(Type.Integer()),
    number: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.String({ format: 'uri' })),
  },
  {
    description:
      'PullRequestMinimal is the minimal information about a pull request, as\nreturned in the `pull_requests` field of a workflow run.',
  },
)

export type PullRequestMinimal = Static<typeof PullRequestMinimalSchema>

export const ActionWorkflowRunSchema = Type.Object(
  {
    actor: Type.Optional(UserSchema),
    artifacts_url: Type.Optional(Type.String({ format: 'uri' })),
    cancel_url: Type.Optional(Type.String({ format: 'uri' })),
    completed_at: Type.Optional(Type.String({ format: 'date-time' })),
    conclusion: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    display_title: Type.Optional(Type.String()),
    event: Type.Optional(Type.String()),
    head_branch: Type.Optional(Type.String()),
    head_repository: Type.Optional(RepositorySchema),
    head_sha: Type.Optional(Type.String()),
    html_url: Type.Optional(Type.String({ format: 'uri' })),
    id: Type.Optional(Type.Integer()),
    jobs_url: Type.Optional(Type.String({ format: 'uri' })),
    logs_url: Type.Optional(Type.String({ format: 'uri' })),
    path: Type.Optional(Type.String()),
    previous_attempt_url: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'PreviousAttemptURL is the API URL of the previous attempt of this run, e.g. ".../actions/runs/{run_id}/attempts/{attempt-1}".\nIt is set only when the current attempt is > 1 (i.e. a rerun). For the first attempt, or for legacy runs that pre-date ActionRunAttempt, it is null.',
      }),
    ),
    pull_requests: Type.Optional(Type.Array(PullRequestMinimalSchema)),
    repository: Type.Optional(RepositorySchema),
    repository_id: Type.Optional(Type.Integer()),
    rerun_url: Type.Optional(Type.String({ format: 'uri' })),
    run_attempt: Type.Optional(
      Type.Integer({
        description:
          'RunAttempt is 1-based for runs created after ActionRunAttempt was introduced.\nA value of 0 is a legacy-only sentinel for runs created before attempts existed\nand indicates no corresponding /attempts/{n} resource is available.',
      }),
    ),
    run_number: Type.Optional(Type.Integer()),
    started_at: Type.Optional(Type.String({ format: 'date-time' })),
    status: Type.Optional(Type.String()),
    trigger_actor: Type.Optional(UserSchema),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    url: Type.Optional(Type.String({ format: 'uri' })),
  },
  { description: 'ActionWorkflowRun represents a WorkflowRun' },
)

export type ActionWorkflowRun = Static<typeof ActionWorkflowRunSchema>

export const ActionArtifactSchema = Type.Object(
  {
    archive_download_url: Type.Optional(Type.String({ format: 'uri' })),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    expired: Type.Optional(Type.Boolean()),
    expires_at: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    size_in_bytes: Type.Optional(Type.Integer()),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    url: Type.Optional(Type.String({ format: 'uri' })),
    workflow_run: Type.Optional(ActionWorkflowRunSchema),
  },
  { description: 'ActionArtifact represents a ActionArtifact' },
)

export type ActionArtifact = Static<typeof ActionArtifactSchema>

export const ActionArtifactsResponseSchema = Type.Object(
  {
    artifacts: Type.Optional(Type.Array(ActionArtifactSchema)),
    total_count: Type.Optional(Type.Integer()),
  },
  { description: 'ActionArtifactsResponse returns ActionArtifacts' },
)

export type ActionArtifactsResponse = Static<typeof ActionArtifactsResponseSchema>

export const ActionRunnerLabelSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { description: 'ActionRunnerLabel represents a Runner Label' },
)

export type ActionRunnerLabel = Static<typeof ActionRunnerLabelSchema>

export const ActionRunnerSchema = Type.Object(
  {
    busy: Type.Optional(Type.Boolean()),
    disabled: Type.Optional(Type.Boolean()),
    ephemeral: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer()),
    labels: Type.Optional(Type.Array(ActionRunnerLabelSchema)),
    name: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
  },
  { description: 'ActionRunner represents a Runner' },
)

export type ActionRunner = Static<typeof ActionRunnerSchema>

export const ActionRunnersResponseSchema = Type.Object(
  {
    runners: Type.Optional(Type.Array(ActionRunnerSchema)),
    total_count: Type.Optional(Type.Integer()),
  },
  { description: 'ActionRunnersResponse returns Runners' },
)

export type ActionRunnersResponse = Static<typeof ActionRunnersResponseSchema>

export const ActionTaskSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    display_title: Type.Optional(
      Type.String({ description: 'DisplayTitle is the display title for the workflow run' }),
    ),
    event: Type.Optional(
      Type.String({ description: 'Event is the type of event that triggered the workflow' }),
    ),
    head_branch: Type.Optional(
      Type.String({ description: 'HeadBranch is the branch that triggered the workflow' }),
    ),
    head_sha: Type.Optional(
      Type.String({ description: 'HeadSHA is the commit SHA that triggered the workflow' }),
    ),
    id: Type.Optional(
      Type.Integer({ description: 'ID is the unique identifier for the action task' }),
    ),
    name: Type.Optional(Type.String({ description: 'Name is the name of the workflow' })),
    run_number: Type.Optional(
      Type.Integer({ description: 'RunNumber is the sequential number of the workflow run' }),
    ),
    run_started_at: Type.Optional(Type.String({ format: 'date-time' })),
    status: Type.Optional(
      Type.String({ description: 'Status indicates the current status of the workflow run' }),
    ),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    url: Type.Optional(
      Type.String({ format: 'uri', description: 'URL is the API URL for this workflow run' }),
    ),
    workflow_id: Type.Optional(
      Type.String({ description: 'WorkflowID is the identifier of the workflow' }),
    ),
  },
  { description: 'ActionTask represents a ActionTask' },
)

export type ActionTask = Static<typeof ActionTaskSchema>

export const ActionTaskResponseSchema = Type.Object(
  {
    total_count: Type.Optional(
      Type.Integer({ description: 'TotalCount is the total number of workflow runs' }),
    ),
    workflow_runs: Type.Optional(
      Type.Array(ActionTaskSchema, { description: 'Entries contains the list of workflow runs' }),
    ),
  },
  { description: 'ActionTaskResponse returns a ActionTask' },
)

export type ActionTaskResponse = Static<typeof ActionTaskResponseSchema>

export const ActionVariableSchema = Type.Object(
  {
    data: Type.Optional(Type.String({ description: 'the value of the variable' })),
    description: Type.Optional(Type.String({ description: 'the description of the variable' })),
    name: Type.Optional(Type.String({ description: 'the name of the variable' })),
    owner_id: Type.Optional(
      Type.Integer({ description: 'the owner to which the variable belongs' }),
    ),
    repo_id: Type.Optional(
      Type.Integer({ description: 'the repository to which the variable belongs' }),
    ),
  },
  { description: 'ActionVariable return value of the query API' },
)

export type ActionVariable = Static<typeof ActionVariableSchema>

export const ActionWorkflowSchema = Type.Object(
  {
    badge_url: Type.Optional(
      Type.String({ format: 'uri', description: 'BadgeURL is the URL for the workflow badge' }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    deleted_at: Type.Optional(Type.String({ format: 'date-time' })),
    html_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'HTMLURL is the web URL for viewing the workflow',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'ID is the unique identifier for the workflow' })),
    name: Type.Optional(Type.String({ description: 'Name is the name of the workflow' })),
    path: Type.Optional(Type.String({ description: 'Path is the file path of the workflow' })),
    state: Type.Optional(
      Type.String({ description: 'State indicates if the workflow is active or disabled' }),
    ),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    url: Type.Optional(
      Type.String({ format: 'uri', description: 'URL is the API URL for this workflow' }),
    ),
  },
  { description: 'ActionWorkflow represents a ActionWorkflow' },
)

export type ActionWorkflow = Static<typeof ActionWorkflowSchema>

export const ActionWorkflowStepSchema = Type.Object(
  {
    completed_at: Type.Optional(Type.String({ format: 'date-time' })),
    conclusion: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    number: Type.Optional(Type.Integer()),
    started_at: Type.Optional(Type.String({ format: 'date-time' })),
    status: Type.Optional(Type.String()),
  },
  { description: 'ActionWorkflowStep represents a step of a WorkflowJob' },
)

export type ActionWorkflowStep = Static<typeof ActionWorkflowStepSchema>

export const ActionWorkflowJobSchema = Type.Object(
  {
    completed_at: Type.Optional(Type.String({ format: 'date-time' })),
    conclusion: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    head_branch: Type.Optional(Type.String()),
    head_sha: Type.Optional(Type.String()),
    html_url: Type.Optional(Type.String({ format: 'uri' })),
    id: Type.Optional(Type.Integer()),
    labels: Type.Optional(Type.Array(Type.String())),
    name: Type.Optional(Type.String()),
    run_attempt: Type.Optional(Type.Integer()),
    run_id: Type.Optional(Type.Integer()),
    run_url: Type.Optional(Type.String({ format: 'uri' })),
    runner_id: Type.Optional(Type.Integer()),
    runner_name: Type.Optional(Type.String()),
    started_at: Type.Optional(Type.String({ format: 'date-time' })),
    status: Type.Optional(Type.String()),
    steps: Type.Optional(Type.Array(ActionWorkflowStepSchema)),
    url: Type.Optional(Type.String({ format: 'uri' })),
  },
  { description: 'ActionWorkflowJob represents a WorkflowJob' },
)

export type ActionWorkflowJob = Static<typeof ActionWorkflowJobSchema>

export const ActionWorkflowJobsResponseSchema = Type.Object(
  {
    jobs: Type.Optional(Type.Array(ActionWorkflowJobSchema)),
    total_count: Type.Optional(Type.Integer()),
  },
  { description: 'ActionWorkflowJobsResponse returns ActionWorkflowJobs' },
)

export type ActionWorkflowJobsResponse = Static<typeof ActionWorkflowJobsResponseSchema>

export const ActionWorkflowResponseSchema = Type.Object(
  {
    total_count: Type.Optional(Type.Integer()),
    workflows: Type.Optional(Type.Array(ActionWorkflowSchema)),
  },
  { description: 'ActionWorkflowResponse returns a ActionWorkflow' },
)

export type ActionWorkflowResponse = Static<typeof ActionWorkflowResponseSchema>

export const ActionWorkflowRunsResponseSchema = Type.Object(
  {
    total_count: Type.Optional(Type.Integer()),
    workflow_runs: Type.Optional(Type.Array(ActionWorkflowRunSchema)),
  },
  { description: 'ActionWorkflowRunsResponse returns ActionWorkflowRuns' },
)

export type ActionWorkflowRunsResponse = Static<typeof ActionWorkflowRunsResponseSchema>

export const AttachmentSchema = Type.Object(
  {
    browser_download_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'DownloadURL is the URL to download the attachment',
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Created is the time when the attachment was uploaded',
      }),
    ),
    digest: Type.Optional(
      Type.String({
        description:
          'Digest is the SHA-256 of the content as "sha256:{hex}", omitted when not recorded at upload',
      }),
    ),
    download_count: Type.Optional(
      Type.Integer({
        description: 'DownloadCount is the number of times the attachment has been downloaded',
      }),
    ),
    id: Type.Optional(
      Type.Integer({ description: 'ID is the unique identifier for the attachment' }),
    ),
    name: Type.Optional(Type.String({ description: 'Name is the filename of the attachment' })),
    size: Type.Optional(Type.Integer({ description: 'Size is the file size in bytes' })),
    uuid: Type.Optional(
      Type.String({ description: 'UUID is the unique identifier for the attachment file' }),
    ),
  },
  { description: 'Attachment a generic attachment' },
)

export type Attachment = Static<typeof AttachmentSchema>

export const CommentSchema = Type.Object(
  {
    assets: Type.Optional(
      Type.Array(AttachmentSchema, {
        description: 'Attachments contains files attached to the comment',
      }),
    ),
    body: Type.Optional(Type.String({ description: 'Body contains the comment text content' })),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    html_url: Type.Optional(
      Type.String({ format: 'uri', description: 'HTMLURL is the web URL for viewing the comment' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'ID is the unique identifier for the comment' })),
    issue_url: Type.Optional(
      Type.String({ format: 'uri', description: 'IssueURL is the API URL for the issue' }),
    ),
    pull_request_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'PRURL is the API URL for the pull request (if applicable)',
      }),
    ),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    user: Type.Optional(UserSchema),
  },
  { description: 'Comment represents a comment on a commit or issue' },
)

export type Comment = Static<typeof CommentSchema>

export const ActivitySchema = Type.Object({
  act_user: Type.Optional(UserSchema),
  act_user_id: Type.Optional(
    Type.Integer({ description: 'The ID of the user who performed the action' }),
  ),
  comment: Type.Optional(CommentSchema),
  comment_id: Type.Optional(
    Type.Integer({
      description: 'The ID of the comment associated with the activity (if applicable)',
    }),
  ),
  content: Type.Optional(
    Type.String({ description: 'Additional content or details about the activity' }),
  ),
  created: Type.Optional(
    Type.String({
      format: 'date-time',
      description: 'The date and time when the activity occurred',
    }),
  ),
  id: Type.Optional(Type.Integer({ description: 'The unique identifier of the activity' })),
  is_private: Type.Optional(
    Type.Boolean({ description: 'Whether this activity is from a private repository' }),
  ),
  op_type: Type.Optional(
    Type.Union(
      [
        Type.Literal('create_repo'),
        Type.Literal('rename_repo'),
        Type.Literal('star_repo'),
        Type.Literal('watch_repo'),
        Type.Literal('commit_repo'),
        Type.Literal('create_issue'),
        Type.Literal('create_pull_request'),
        Type.Literal('transfer_repo'),
        Type.Literal('push_tag'),
        Type.Literal('comment_issue'),
        Type.Literal('merge_pull_request'),
        Type.Literal('close_issue'),
        Type.Literal('reopen_issue'),
        Type.Literal('close_pull_request'),
        Type.Literal('reopen_pull_request'),
        Type.Literal('delete_tag'),
        Type.Literal('delete_branch'),
        Type.Literal('mirror_sync_push'),
        Type.Literal('mirror_sync_create'),
        Type.Literal('mirror_sync_delete'),
        Type.Literal('approve_pull_request'),
        Type.Literal('reject_pull_request'),
        Type.Literal('comment_pull'),
        Type.Literal('publish_release'),
        Type.Literal('pull_review_dismissed'),
        Type.Literal('pull_request_ready_for_review'),
        Type.Literal('auto_merge_pull_request'),
      ],
      { description: 'the type of action' },
    ),
  ),
  ref_name: Type.Optional(
    Type.String({
      description: 'The name of the git reference (branch/tag) associated with the activity',
    }),
  ),
  repo: Type.Optional(RepositorySchema),
  repo_id: Type.Optional(
    Type.Integer({ description: 'The ID of the repository associated with the activity' }),
  ),
  user_id: Type.Optional(
    Type.Integer({ description: 'The ID of the user who receives/sees this activity' }),
  ),
})

export type Activity = Static<typeof ActivitySchema>

export const RepoWritePermissionSchema = Type.Union([
  Type.Literal('read'),
  Type.Literal('write'),
  Type.Literal('admin'),
])

export type RepoWritePermission = Static<typeof RepoWritePermissionSchema>

export const AddCollaboratorOptionSchema = Type.Object(
  { permission: Type.Optional(RepoWritePermissionSchema) },
  {
    description:
      'AddCollaboratorOption options when adding a user as a collaborator of a repository',
  },
)

export type AddCollaboratorOption = Static<typeof AddCollaboratorOptionSchema>

export const AddTimeOptionSchema = Type.Object(
  {
    created: Type.Optional(Type.String({ format: 'date-time' })),
    time: Type.Integer({ description: 'time in seconds' }),
    user_name: Type.Optional(
      Type.String({
        description: 'username of the user who spent the time working on the issue (optional)',
      }),
    ),
  },
  { description: 'AddTimeOption options for adding time to an issue' },
)

export type AddTimeOption = Static<typeof AddTimeOptionSchema>

export const AddToMergeQueueOptionSchema = Type.Object(
  {
    head_commit_id: Type.Optional(
      Type.String({ description: 'Only add the pull request if its head is still this commit' }),
    ),
    jump: Type.Optional(
      Type.Boolean({
        description:
          'Put the pull request at the front of the queue, even if already queued, requires repository admin',
      }),
    ),
  },
  { description: 'AddToMergeQueueOption options for adding a pull request to the merge queue' },
)

export type AddToMergeQueueOption = Static<typeof AddToMergeQueueOptionSchema>

export const AnnotatedTagObjectSchema = Type.Object(
  {
    sha: Type.Optional(Type.String({ description: 'The SHA hash of the tagged object' })),
    type: Type.Optional(
      Type.String({ description: 'The type of the tagged object (e.g., commit, tree)' }),
    ),
    url: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL to access the tagged object' }),
    ),
  },
  { description: 'AnnotatedTagObject contains meta information of the tag object' },
)

export type AnnotatedTagObject = Static<typeof AnnotatedTagObjectSchema>

export const CommitUserSchema = Type.Object({
  date: Type.Optional(Type.String({ description: 'Date is the commit date in string format' })),
  email: Type.Optional(
    Type.String({ format: 'email', description: "Email is the person's email address" }),
  ),
  name: Type.Optional(Type.String({ description: "Name is the person's name" })),
})

export type CommitUser = Static<typeof CommitUserSchema>

export const PayloadUserSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ format: 'email' })),
    name: Type.Optional(Type.String({ description: 'Full name of the commit author' })),
    username: Type.Optional(Type.String({ description: 'username of the user' })),
  },
  { description: 'PayloadUser represents the author or committer of a commit' },
)

export type PayloadUser = Static<typeof PayloadUserSchema>

export const PayloadCommitVerificationSchema = Type.Object(
  {
    payload: Type.Optional(Type.String({ description: 'The signed payload content' })),
    reason: Type.Optional(Type.String({ description: 'The reason for the verification status' })),
    signature: Type.Optional(Type.String({ description: 'The GPG signature of the commit' })),
    signer: Type.Optional(PayloadUserSchema),
    verified: Type.Optional(
      Type.Boolean({ description: 'Whether the commit signature is verified' }),
    ),
  },
  { description: 'PayloadCommitVerification represents the GPG verification of a commit' },
)

export type PayloadCommitVerification = Static<typeof PayloadCommitVerificationSchema>

export const AnnotatedTagSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'The message associated with the annotated tag' }),
    ),
    object: Type.Optional(AnnotatedTagObjectSchema),
    sha: Type.Optional(Type.String({ description: 'The SHA hash of the annotated tag' })),
    tag: Type.Optional(Type.String({ description: 'The name of the annotated tag' })),
    tagger: Type.Optional(CommitUserSchema),
    url: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL to access the annotated tag' }),
    ),
    verification: Type.Optional(PayloadCommitVerificationSchema),
  },
  { description: 'AnnotatedTag represents an annotated tag' },
)

export type AnnotatedTag = Static<typeof AnnotatedTagSchema>

export const IdentitySchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({ format: 'email', description: "Email is the person's email address" }),
    ),
    name: Type.Optional(Type.String({ description: "Name is the person's name" })),
  },
  { description: "Identity for a person's identity like an author or committer" },
)

export type Identity = Static<typeof IdentitySchema>

export const CommitDateOptionsSchema = Type.Object(
  {
    author: Type.Optional(
      Type.String({ format: 'date-time', description: 'Author is the author date for the commit' }),
    ),
    committer: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Committer is the committer date for the commit',
      }),
    ),
  },
  { description: 'CommitDateOptions store dates for GIT_AUTHOR_DATE and GIT_COMMITTER_DATE' },
)

export type CommitDateOptions = Static<typeof CommitDateOptionsSchema>

export const ApplyDiffPatchFileOptionsSchema = Type.Object(
  {
    author: Type.Optional(IdentitySchema),
    branch: Type.Optional(
      Type.String({
        description:
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
      }),
    ),
    committer: Type.Optional(IdentitySchema),
    content: Type.String(),
    dates: Type.Optional(CommitDateOptionsSchema),
    force_push: Type.Optional(
      Type.Boolean({
        description: 'force_push (optional) will do a force-push if the new branch already exists',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
      }),
    ),
    new_branch: Type.Optional(
      Type.String({
        description:
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
      }),
    ),
    signoff: Type.Optional(
      Type.Boolean({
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

export type ApplyDiffPatchFileOptions = Static<typeof ApplyDiffPatchFileOptionsSchema>

export const BadgeSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    image_url: Type.Optional(Type.String({ format: 'uri' })),
    slug: Type.Optional(Type.String()),
  },
  { description: 'Badge represents a user badge' },
)

export type Badge = Static<typeof BadgeSchema>

export const PayloadCommitSchema = Type.Object(
  {
    added: Type.Optional(
      Type.Array(Type.String(), { description: 'List of files added in this commit' }),
    ),
    author: Type.Optional(PayloadUserSchema),
    committer: Type.Optional(PayloadUserSchema),
    id: Type.Optional(Type.String({ description: 'sha1 hash of the commit' })),
    message: Type.Optional(Type.String({ description: 'The commit message' })),
    modified: Type.Optional(
      Type.Array(Type.String(), { description: 'List of files modified in this commit' }),
    ),
    removed: Type.Optional(
      Type.Array(Type.String(), { description: 'List of files removed in this commit' }),
    ),
    timestamp: Type.Optional(
      Type.String({ format: 'date-time', description: 'The timestamp when the commit was made' }),
    ),
    tree_id: Type.Optional(Type.String()),
    url: Type.Optional(Type.String({ format: 'uri', description: 'The URL to view this commit' })),
    verification: Type.Optional(PayloadCommitVerificationSchema),
  },
  { description: 'PayloadCommit represents a commit' },
)

export type PayloadCommit = Static<typeof PayloadCommitSchema>

export const BranchSchema = Type.Object(
  {
    commit: Type.Optional(PayloadCommitSchema),
    effective_branch_protection_name: Type.Optional(
      Type.String({
        description:
          'EffectiveBranchProtectionName is the name of the effective branch protection rule',
      }),
    ),
    enable_status_check: Type.Optional(
      Type.Boolean({ description: 'EnableStatusCheck indicates if status checks are enabled' }),
    ),
    name: Type.Optional(Type.String({ description: 'Name is the branch name' })),
    protected: Type.Optional(
      Type.Boolean({ description: 'Protected indicates if the branch is protected' }),
    ),
    required_approvals: Type.Optional(
      Type.Integer({
        description: 'RequiredApprovals is the number of required approvals for pull requests',
      }),
    ),
    status_check_contexts: Type.Optional(
      Type.Array(Type.String(), {
        description: 'StatusCheckContexts contains the list of required status check contexts',
      }),
    ),
    user_can_merge: Type.Optional(
      Type.Boolean({
        description: 'UserCanMerge indicates if the current user can merge to this branch',
      }),
    ),
    user_can_push: Type.Optional(
      Type.Boolean({
        description: 'UserCanPush indicates if the current user can push to this branch',
      }),
    ),
  },
  { description: 'Branch represents a repository branch' },
)

export type Branch = Static<typeof BranchSchema>

export const MergeQueueGroupingStrategySchema = Type.Union([
  Type.Literal('ALLGREEN'),
  Type.Literal('HEADGREEN'),
])

export type MergeQueueGroupingStrategy = Static<typeof MergeQueueGroupingStrategySchema>

export const MergeQueueMergeMethodSchema = Type.Union([
  Type.Literal('merge'),
  Type.Literal('rebase'),
  Type.Literal('rebase-merge'),
  Type.Literal('squash'),
])

export type MergeQueueMergeMethod = Static<typeof MergeQueueMergeMethodSchema>

export const BranchProtectionMergeQueueSchema = Type.Object(
  {
    check_response_timeout_minutes: Type.Optional(
      Type.Integer({
        description: 'Minutes after which required checks that did not report count as failed',
      }),
    ),
    grouping_strategy: Type.Optional(MergeQueueGroupingStrategySchema),
    max_entries_to_build: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of queue entries built and tested at the same time, 0 pauses new builds',
      }),
    ),
    max_entries_to_merge: Type.Optional(
      Type.Integer({ description: 'Maximum number of pull requests merged together' }),
    ),
    merge_method: Type.Optional(MergeQueueMergeMethodSchema),
    min_entries_to_merge: Type.Optional(
      Type.Integer({ description: 'Minimum number of pull requests merged together' }),
    ),
    min_entries_to_merge_wait_minutes: Type.Optional(
      Type.Integer({
        description: 'Minutes to wait for the minimum group size before merging anyway',
      }),
    ),
  },
  {
    description: 'BranchProtectionMergeQueue holds the merge queue settings of a branch protection',
  },
)

export type BranchProtectionMergeQueue = Static<typeof BranchProtectionMergeQueueSchema>

export const BranchProtectionSchema = Type.Object(
  {
    approvals_whitelist_teams: Type.Optional(Type.Array(Type.String())),
    approvals_whitelist_username: Type.Optional(Type.Array(Type.String())),
    block_admin_merge_override: Type.Optional(Type.Boolean()),
    block_on_codeowner_reviews: Type.Optional(Type.Boolean()),
    block_on_official_review_requests: Type.Optional(Type.Boolean()),
    block_on_outdated_branch: Type.Optional(Type.Boolean()),
    block_on_rejected_reviews: Type.Optional(Type.Boolean()),
    branch_name: Type.Optional(Type.String()),
    bypass_allowlist_teams: Type.Optional(Type.Array(Type.String())),
    bypass_allowlist_usernames: Type.Optional(Type.Array(Type.String())),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    deletion_allowlist_teams: Type.Optional(Type.Array(Type.String())),
    deletion_allowlist_usernames: Type.Optional(Type.Array(Type.String())),
    dismiss_stale_approvals: Type.Optional(Type.Boolean()),
    enable_approvals_whitelist: Type.Optional(Type.Boolean()),
    enable_bypass_allowlist: Type.Optional(Type.Boolean()),
    enable_deletion: Type.Optional(Type.Boolean()),
    enable_deletion_allowlist: Type.Optional(Type.Boolean()),
    enable_force_push: Type.Optional(Type.Boolean()),
    enable_force_push_allowlist: Type.Optional(Type.Boolean()),
    enable_merge_whitelist: Type.Optional(Type.Boolean()),
    enable_push: Type.Optional(Type.Boolean()),
    enable_push_whitelist: Type.Optional(Type.Boolean()),
    enable_status_check: Type.Optional(Type.Boolean()),
    force_push_allowlist_deploy_keys: Type.Optional(Type.Boolean()),
    force_push_allowlist_teams: Type.Optional(Type.Array(Type.String())),
    force_push_allowlist_usernames: Type.Optional(Type.Array(Type.String())),
    ignore_stale_approvals: Type.Optional(Type.Boolean()),
    merge_queue: Type.Optional(BranchProtectionMergeQueueSchema),
    merge_whitelist_teams: Type.Optional(Type.Array(Type.String())),
    merge_whitelist_usernames: Type.Optional(Type.Array(Type.String())),
    priority: Type.Optional(
      Type.Integer({ description: 'Priority is the priority of this branch protection rule' }),
    ),
    protected_file_patterns: Type.Optional(Type.String()),
    push_whitelist_deploy_keys: Type.Optional(Type.Boolean()),
    push_whitelist_teams: Type.Optional(Type.Array(Type.String())),
    push_whitelist_usernames: Type.Optional(Type.Array(Type.String())),
    require_merge_queue: Type.Optional(Type.Boolean()),
    require_signed_commits: Type.Optional(Type.Boolean()),
    required_approvals: Type.Optional(Type.Integer()),
    rule_name: Type.Optional(
      Type.String({ description: 'RuleName is the name of the branch protection rule' }),
    ),
    status_check_contexts: Type.Optional(Type.Array(Type.String())),
    unprotected_file_patterns: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { description: 'BranchProtection represents a branch protection for a repository' },
)

export type BranchProtection = Static<typeof BranchProtectionSchema>

export const BranchProtectionMergeQueueOptionSchema = Type.Object(
  {
    check_response_timeout_minutes: Type.Optional(
      Type.Integer({
        description: 'Minutes after which required checks that did not report count as failed',
      }),
    ),
    grouping_strategy: Type.Optional(MergeQueueGroupingStrategySchema),
    max_entries_to_build: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of queue entries built and tested at the same time, 0 pauses new builds',
      }),
    ),
    max_entries_to_merge: Type.Optional(
      Type.Integer({ description: 'Maximum number of pull requests merged together' }),
    ),
    merge_method: Type.Optional(MergeQueueMergeMethodSchema),
    min_entries_to_merge: Type.Optional(
      Type.Integer({ description: 'Minimum number of pull requests merged together' }),
    ),
    min_entries_to_merge_wait_minutes: Type.Optional(
      Type.Integer({
        description: 'Minutes to wait for the minimum group size before merging anyway',
      }),
    ),
  },
  {
    description:
      'BranchProtectionMergeQueueOption sets merge queue settings of a branch protection, unset fields are kept',
  },
)

export type BranchProtectionMergeQueueOption = Static<typeof BranchProtectionMergeQueueOptionSchema>

export const ChangeFileOperationSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'new or updated file content, it must be base64 encoded' }),
    ),
    from_path: Type.Optional(Type.String({ description: 'old path of the file to move' })),
    operation: Type.Union(
      [
        Type.Literal('create'),
        Type.Literal('update'),
        Type.Literal('upload'),
        Type.Literal('rename'),
        Type.Literal('delete'),
      ],
      {
        description:
          'indicates what to do with the file: "create" for creating a new file, "update" for updating an existing file,\n"upload" for creating or updating a file, "rename" for renaming a file, and "delete" for deleting an existing file.',
      },
    ),
    path: Type.String({ description: 'path to the existing or new file' }),
    sha: Type.Optional(
      Type.String({
        description:
          'the blob ID (SHA) for the file that already exists, required for changing existing files',
      }),
    ),
  },
  { description: 'ChangeFileOperation for creating, updating or deleting a file' },
)

export type ChangeFileOperation = Static<typeof ChangeFileOperationSchema>

export const ChangeFilesOptionsSchema = Type.Object(
  {
    author: Type.Optional(IdentitySchema),
    branch: Type.Optional(
      Type.String({
        description:
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
      }),
    ),
    committer: Type.Optional(IdentitySchema),
    dates: Type.Optional(CommitDateOptionsSchema),
    files: Type.Array(ChangeFileOperationSchema, { description: 'list of file operations' }),
    force_push: Type.Optional(
      Type.Boolean({
        description: 'force_push (optional) will do a force-push if the new branch already exists',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
      }),
    ),
    new_branch: Type.Optional(
      Type.String({
        description:
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
      }),
    ),
    signoff: Type.Optional(
      Type.Boolean({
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

export type ChangeFilesOptions = Static<typeof ChangeFilesOptionsSchema>

export const ChangedFileSchema = Type.Object(
  {
    additions: Type.Optional(
      Type.Integer({ description: 'The number of lines added to the file' }),
    ),
    changes: Type.Optional(
      Type.Integer({ description: 'The total number of changes to the file' }),
    ),
    contents_url: Type.Optional(
      Type.String({ format: 'uri', description: 'The API URL to get the file contents' }),
    ),
    deletions: Type.Optional(
      Type.Integer({ description: 'The number of lines deleted from the file' }),
    ),
    filename: Type.Optional(Type.String({ description: 'The name of the changed file' })),
    html_url: Type.Optional(
      Type.String({ format: 'uri', description: 'The HTML URL to view the file changes' }),
    ),
    previous_filename: Type.Optional(
      Type.String({ description: 'The previous filename if the file was renamed' }),
    ),
    raw_url: Type.Optional(
      Type.String({ format: 'uri', description: 'The raw URL to download the file' }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the file change (added, modified, deleted, etc.)',
      }),
    ),
  },
  { description: 'ChangedFile store information about files affected by the pull request' },
)

export type ChangedFile = Static<typeof ChangedFileSchema>

export const CodeSearchTextMatchTermSchema = Type.Object({
  indices: Type.Optional(
    Type.Array(Type.Integer(), {
      description: 'Start and end UTF-8 byte offsets in the fragment, end-exclusive',
    }),
  ),
  text: Type.Optional(Type.String()),
})

export type CodeSearchTextMatchTerm = Static<typeof CodeSearchTextMatchTermSchema>

export const CodeSearchTextMatchSchema = Type.Object({
  fragment: Type.Optional(Type.String()),
  matches: Type.Optional(Type.Array(CodeSearchTextMatchTermSchema)),
  object_type: Type.Optional(Type.String()),
  object_url: Type.Optional(Type.String({ format: 'uri' })),
  property: Type.Optional(Type.String()),
})

export type CodeSearchTextMatch = Static<typeof CodeSearchTextMatchSchema>

export const CodeSearchResultItemSchema = Type.Object({
  html_url: Type.Optional(
    Type.String({ format: 'uri', description: 'File URL at the searched commit' }),
  ),
  language: Type.Optional(Type.String({ description: 'Programming language (Gitea extension)' })),
  name: Type.Optional(Type.String()),
  path: Type.Optional(Type.String()),
  repository: Type.Optional(RepositorySchema),
  text_matches: Type.Optional(Type.Array(CodeSearchTextMatchSchema)),
  url: Type.Optional(
    Type.String({ format: 'uri', description: 'Contents API URL at the searched commit' }),
  ),
})

export type CodeSearchResultItem = Static<typeof CodeSearchResultItemSchema>

export const CodeSearchResultsSchema = Type.Object({
  incomplete_results: Type.Optional(Type.Boolean({ description: 'Search stopped early' })),
  items: Type.Optional(Type.Array(CodeSearchResultItemSchema)),
  total_count: Type.Optional(Type.Integer()),
})

export type CodeSearchResults = Static<typeof CodeSearchResultsSchema>

export const CommitStatusStateSchema = Type.Union([
  Type.Literal('pending'),
  Type.Literal('running'),
  Type.Literal('success'),
  Type.Literal('error'),
  Type.Literal('failure'),
  Type.Literal('warning'),
  Type.Literal('skipped'),
])

export type CommitStatusState = Static<typeof CommitStatusStateSchema>

export const CommitStatusSchema = Type.Object(
  {
    context: Type.Optional(
      Type.String({ description: 'Context is the unique context identifier for the status' }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    creator: Type.Optional(UserSchema),
    description: Type.Optional(
      Type.String({ description: 'Description provides a brief description of the status' }),
    ),
    id: Type.Optional(
      Type.Integer({ description: 'ID is the unique identifier for the commit status' }),
    ),
    status: Type.Optional(CommitStatusStateSchema),
    target_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'TargetURL is the URL to link to for more details',
      }),
    ),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    url: Type.Optional(
      Type.String({ format: 'uri', description: 'URL is the API URL for this status' }),
    ),
  },
  { description: 'CommitStatus holds a single status of a single Commit' },
)

export type CommitStatus = Static<typeof CommitStatusSchema>

export const CombinedStatusSchema = Type.Object(
  {
    commit_url: Type.Optional(
      Type.String({ format: 'uri', description: 'CommitURL is the API URL for the commit' }),
    ),
    repository: Type.Optional(RepositorySchema),
    sha: Type.Optional(
      Type.String({ description: 'SHA is the commit SHA this status applies to' }),
    ),
    state: Type.Optional(CommitStatusStateSchema),
    statuses: Type.Optional(
      Type.Array(CommitStatusSchema, {
        description: 'Statuses contains all individual commit statuses',
      }),
    ),
    total_count: Type.Optional(
      Type.Integer({ description: 'TotalCount is the total number of statuses' }),
    ),
    url: Type.Optional(
      Type.String({ format: 'uri', description: 'URL is the API URL for this combined status' }),
    ),
  },
  {
    description: 'CombinedStatus holds the combined state of several statuses for a single commit',
  },
)

export type CombinedStatus = Static<typeof CombinedStatusSchema>

export const CommitMetaSchema = Type.Object({
  created: Type.Optional(
    Type.String({
      format: 'date-time',
      description: 'Created is the time when the commit was created',
    }),
  ),
  sha: Type.Optional(Type.String({ description: 'SHA is the commit SHA hash' })),
  url: Type.Optional(
    Type.String({ format: 'uri', description: 'URL is the API URL for the commit' }),
  ),
})

export type CommitMeta = Static<typeof CommitMetaSchema>

export const RepoCommitSchema = Type.Object({
  author: Type.Optional(CommitUserSchema),
  committer: Type.Optional(CommitUserSchema),
  message: Type.Optional(Type.String({ description: 'Message is the commit message' })),
  tree: Type.Optional(CommitMetaSchema),
  url: Type.Optional(
    Type.String({ format: 'uri', description: 'URL is the API URL for the commit' }),
  ),
  verification: Type.Optional(PayloadCommitVerificationSchema),
})

export type RepoCommit = Static<typeof RepoCommitSchema>

export const CommitAffectedFilesSchema = Type.Object(
  {
    filename: Type.Optional(
      Type.String({ description: 'Filename is the path of the affected file' }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'Status indicates how the file was affected (added, modified, deleted)',
      }),
    ),
  },
  { description: 'CommitAffectedFiles store information about files affected by the commit' },
)

export type CommitAffectedFiles = Static<typeof CommitAffectedFilesSchema>

export const CommitStatsSchema = Type.Object(
  {
    additions: Type.Optional(
      Type.Integer({ description: 'Additions is the number of lines added' }),
    ),
    deletions: Type.Optional(
      Type.Integer({ description: 'Deletions is the number of lines deleted' }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'Total is the total number of lines changed' }),
    ),
  },
  { description: 'CommitStats is statistics for a RepoCommit' },
)

export type CommitStats = Static<typeof CommitStatsSchema>

export const CommitSchema = Type.Object({
  author: Type.Optional(UserSchema),
  commit: Type.Optional(RepoCommitSchema),
  committer: Type.Optional(UserSchema),
  created: Type.Optional(
    Type.String({
      format: 'date-time',
      description: 'Created is the time when the commit was created',
    }),
  ),
  files: Type.Optional(
    Type.Array(CommitAffectedFilesSchema, {
      description: 'Files contains information about files affected by the commit',
    }),
  ),
  html_url: Type.Optional(
    Type.String({ format: 'uri', description: 'HTMLURL is the web URL for viewing the commit' }),
  ),
  parents: Type.Optional(
    Type.Array(CommitMetaSchema, { description: 'Parents contains the parent commit information' }),
  ),
  sha: Type.Optional(Type.String({ description: 'SHA is the commit SHA hash' })),
  stats: Type.Optional(CommitStatsSchema),
  url: Type.Optional(
    Type.String({ format: 'uri', description: 'URL is the API URL for the commit' }),
  ),
})

export type Commit = Static<typeof CommitSchema>

export const CompareSchema = Type.Object({
  commits: Type.Optional(Type.Array(CommitSchema)),
  total_commits: Type.Optional(Type.Integer()),
})

export type Compare = Static<typeof CompareSchema>

export const FileLinksResponseSchema = Type.Object(
  {
    git: Type.Optional(Type.String({ description: 'GitURL is the Git API URL for this file' })),
    html: Type.Optional(Type.String({ description: 'HTMLURL is the web URL for this file' })),
    self: Type.Optional(Type.String({ description: 'Self is the API URL for this file' })),
  },
  { description: "FileLinksResponse contains the links for a repo's file" },
)

export type FileLinksResponse = Static<typeof FileLinksResponseSchema>

export const ContentsResponseSchema = Type.Object(
  {
    _links: Type.Optional(FileLinksResponseSchema),
    content: Type.Optional(
      Type.String({ description: '`content` is populated when `type` is `file`, otherwise null' }),
    ),
    download_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'DownloadURL is the direct download URL for this file',
      }),
    ),
    encoding: Type.Optional(
      Type.String({ description: '`encoding` is populated when `type` is `file`, otherwise null' }),
    ),
    git_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'GitURL is the Git API URL for this blob or tree',
      }),
    ),
    html_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'HTMLURL is the web URL for this file or directory',
      }),
    ),
    last_author_date: Type.Optional(Type.String({ format: 'date-time' })),
    last_commit_message: Type.Optional(
      Type.String({
        description: 'LastCommitMessage is the message of the last commit that affected this file',
      }),
    ),
    last_commit_sha: Type.Optional(
      Type.String({
        description: 'LastCommitSHA is the SHA of the last commit that affected this file',
      }),
    ),
    last_committer_date: Type.Optional(Type.String({ format: 'date-time' })),
    lfs_oid: Type.Optional(
      Type.String({ description: 'LfsOid is the Git LFS object ID if this file is stored in LFS' }),
    ),
    lfs_size: Type.Optional(
      Type.Integer({ description: 'LfsSize is the file size if this file is stored in LFS' }),
    ),
    mode: Type.Optional(
      Type.String({
        description:
          '`mode` is the Git file mode as an octal string, e.g. `100644` (regular), `100755` (executable), `120000` (symlink), `160000` (submodule)',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name is the file or directory name' })),
    path: Type.Optional(
      Type.String({ description: 'Path is the full path to the file or directory' }),
    ),
    sha: Type.Optional(Type.String({ description: 'SHA is the Git blob or tree SHA' })),
    size: Type.Optional(Type.Integer({ description: 'Size is the file size in bytes' })),
    submodule_git_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: '`submodule_git_url` is populated when `type` is `submodule`, otherwise null',
      }),
    ),
    target: Type.Optional(
      Type.String({
        description: '`target` is populated when `type` is `symlink`, otherwise null',
      }),
    ),
    type: Type.Optional(
      Type.String({ description: '`type` will be `file`, `dir`, `symlink`, or `submodule`' }),
    ),
    url: Type.Optional(
      Type.String({ format: 'uri', description: 'URL is the API URL for this file or directory' }),
    ),
  },
  {
    description:
      "ContentsResponse contains information about a repo's entry's (dir, file, symlink, submodule) metadata and content",
  },
)

export type ContentsResponse = Static<typeof ContentsResponseSchema>

export const ContentsExtResponseSchema = Type.Object({
  dir_contents: Type.Optional(
    Type.Array(ContentsResponseSchema, {
      description: 'DirContents contains directory listing when the path represents a directory',
    }),
  ),
  file_contents: Type.Optional(ContentsResponseSchema),
})

export type ContentsExtResponse = Static<typeof ContentsExtResponseSchema>

export const CreateAccessTokenOptionSchema = Type.Object(
  {
    name: Type.String(),
    scopes: Type.Optional(
      Type.Array(Type.String(), {
        examples: [
          [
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
        ],
      }),
    ),
  },
  { description: 'CreateAccessTokenOption options when create access token' },
)

export type CreateAccessTokenOption = Static<typeof CreateAccessTokenOptionSchema>

export const CreateActionWorkflowDispatchSchema = Type.Object(
  {
    inputs: Type.Optional(Type.Record(Type.String(), Type.String())),
    ref: Type.String({ examples: ['refs/heads/main'] }),
  },
  {
    description:
      'CreateActionWorkflowDispatch represents the payload for triggering a workflow dispatch event',
  },
)

export type CreateActionWorkflowDispatch = Static<typeof CreateActionWorkflowDispatchSchema>

export const CreateBranchProtectionOptionSchema = Type.Object(
  {
    approvals_whitelist_teams: Type.Optional(Type.Array(Type.String())),
    approvals_whitelist_username: Type.Optional(Type.Array(Type.String())),
    block_admin_merge_override: Type.Optional(Type.Boolean()),
    block_on_codeowner_reviews: Type.Optional(Type.Boolean()),
    block_on_official_review_requests: Type.Optional(Type.Boolean()),
    block_on_outdated_branch: Type.Optional(Type.Boolean()),
    block_on_rejected_reviews: Type.Optional(Type.Boolean()),
    branch_name: Type.Optional(Type.String()),
    bypass_allowlist_teams: Type.Optional(Type.Array(Type.String())),
    bypass_allowlist_usernames: Type.Optional(Type.Array(Type.String())),
    deletion_allowlist_teams: Type.Optional(Type.Array(Type.String())),
    deletion_allowlist_usernames: Type.Optional(Type.Array(Type.String())),
    dismiss_stale_approvals: Type.Optional(Type.Boolean()),
    enable_approvals_whitelist: Type.Optional(Type.Boolean()),
    enable_bypass_allowlist: Type.Optional(Type.Boolean()),
    enable_deletion: Type.Optional(Type.Boolean()),
    enable_deletion_allowlist: Type.Optional(Type.Boolean()),
    enable_force_push: Type.Optional(Type.Boolean()),
    enable_force_push_allowlist: Type.Optional(
      Type.Boolean({
        description: 'EnableForcePushAllowlist only takes effect when enable_force_push is true',
      }),
    ),
    enable_merge_whitelist: Type.Optional(Type.Boolean()),
    enable_push: Type.Optional(Type.Boolean()),
    enable_push_whitelist: Type.Optional(Type.Boolean()),
    enable_status_check: Type.Optional(Type.Boolean()),
    force_push_allowlist_deploy_keys: Type.Optional(Type.Boolean()),
    force_push_allowlist_teams: Type.Optional(Type.Array(Type.String())),
    force_push_allowlist_usernames: Type.Optional(Type.Array(Type.String())),
    ignore_stale_approvals: Type.Optional(Type.Boolean()),
    merge_queue: Type.Optional(BranchProtectionMergeQueueOptionSchema),
    merge_whitelist_teams: Type.Optional(Type.Array(Type.String())),
    merge_whitelist_usernames: Type.Optional(Type.Array(Type.String())),
    priority: Type.Optional(Type.Integer()),
    protected_file_patterns: Type.Optional(Type.String()),
    push_whitelist_deploy_keys: Type.Optional(Type.Boolean()),
    push_whitelist_teams: Type.Optional(Type.Array(Type.String())),
    push_whitelist_usernames: Type.Optional(Type.Array(Type.String())),
    require_merge_queue: Type.Optional(Type.Boolean()),
    require_signed_commits: Type.Optional(Type.Boolean()),
    required_approvals: Type.Optional(Type.Integer()),
    rule_name: Type.Optional(Type.String()),
    status_check_contexts: Type.Optional(Type.Array(Type.String())),
    unprotected_file_patterns: Type.Optional(Type.String()),
  },
  { description: 'CreateBranchProtectionOption options for creating a branch protection' },
)

export type CreateBranchProtectionOption = Static<typeof CreateBranchProtectionOptionSchema>

export const CreateBranchRepoOptionSchema = Type.Object(
  {
    new_branch_name: Type.String({ description: 'Name of the branch to create' }),
    old_branch_name: Type.Optional(
      Type.String({ description: 'Name of the old branch to create from' }),
    ),
    old_ref_name: Type.Optional(
      Type.String({ description: 'Name of the old branch/tag/commit to create from' }),
    ),
  },
  { description: 'CreateBranchRepoOption options when creating a branch in a repository' },
)

export type CreateBranchRepoOption = Static<typeof CreateBranchRepoOptionSchema>

export const CreateDeployKeyTokenOptionSchema = Type.Object({
  read_only: Type.Optional(
    Type.Boolean({ description: 'Describe if the token has only read access or read/write' }),
  ),
  title: Type.String({ description: 'Title of the token to add' }),
})

export type CreateDeployKeyTokenOption = Static<typeof CreateDeployKeyTokenOptionSchema>

export const CreateEmailOptionSchema = Type.Object(
  { emails: Type.Optional(Type.Array(Type.String(), { description: 'email addresses to add' })) },
  { description: 'CreateEmailOption options when creating email addresses' },
)

export type CreateEmailOption = Static<typeof CreateEmailOptionSchema>

export const CreateFileOptionsSchema = Type.Object(
  {
    author: Type.Optional(IdentitySchema),
    branch: Type.Optional(
      Type.String({
        description:
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
      }),
    ),
    committer: Type.Optional(IdentitySchema),
    content: Type.String({ description: 'content must be base64 encoded' }),
    dates: Type.Optional(CommitDateOptionsSchema),
    force_push: Type.Optional(
      Type.Boolean({
        description: 'force_push (optional) will do a force-push if the new branch already exists',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
      }),
    ),
    new_branch: Type.Optional(
      Type.String({
        description:
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
      }),
    ),
    signoff: Type.Optional(
      Type.Boolean({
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

export type CreateFileOptions = Static<typeof CreateFileOptionsSchema>

export const CreateForkOptionSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'name of the forked repository' })),
    organization: Type.Optional(
      Type.String({ description: 'organization name, if forking into an organization' }),
    ),
  },
  { description: 'CreateForkOption options for creating a fork' },
)

export type CreateForkOption = Static<typeof CreateForkOptionSchema>

export const CreateGPGKeyOptionSchema = Type.Object(
  {
    armored_public_key: Type.String({ description: 'An armored GPG key to add' }),
    armored_signature: Type.Optional(
      Type.String({ description: 'An optional armored signature for the GPG key' }),
    ),
  },
  { description: 'CreateGPGKeyOption options create user GPG key' },
)

export type CreateGPGKeyOption = Static<typeof CreateGPGKeyOptionSchema>

export const CreateHookOptionConfigSchema = Type.Record(Type.String(), Type.String(), {
  description:
    'CreateHookOptionConfig has all config options in it\nrequired are "content_type" and "url" Required',
})

export type CreateHookOptionConfig = Static<typeof CreateHookOptionConfigSchema>

export const CreateHookOptionSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({
        description: 'Whether the webhook should be active upon creation',
        default: false,
      }),
    ),
    authorization_header: Type.Optional(
      Type.String({ description: 'Authorization header to include in webhook requests' }),
    ),
    branch_filter: Type.Optional(
      Type.String({
        description: 'Branch filter pattern to determine which branches trigger the webhook',
      }),
    ),
    config: CreateHookOptionConfigSchema,
    events: Type.Optional(
      Type.Array(Type.String(), { description: 'List of events that will trigger this webhook' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Optional human-readable name for the webhook' }),
    ),
    type: Type.Union(
      [
        Type.Literal('dingtalk'),
        Type.Literal('discord'),
        Type.Literal('gitea'),
        Type.Literal('gogs'),
        Type.Literal('msteams'),
        Type.Literal('slack'),
        Type.Literal('telegram'),
        Type.Literal('feishu'),
        Type.Literal('wechatwork'),
        Type.Literal('packagist'),
      ],
      { description: 'The type of the webhook to create' },
    ),
  },
  { description: 'CreateHookOption options when create a hook' },
)

export type CreateHookOption = Static<typeof CreateHookOptionSchema>

export const CreateIssueCommentOptionSchema = Type.Object(
  { body: Type.String({ description: 'Body is the comment text content' }) },
  { description: 'CreateIssueCommentOption options for creating a comment on an issue' },
)

export type CreateIssueCommentOption = Static<typeof CreateIssueCommentOptionSchema>

export const CreateIssueOptionSchema = Type.Object(
  {
    assignee: Type.Optional(Type.String({ description: 'deprecated', deprecated: true })),
    assignees: Type.Optional(Type.Array(Type.String())),
    body: Type.Optional(Type.String()),
    closed: Type.Optional(Type.Boolean()),
    due_date: Type.Optional(Type.String({ format: 'date-time' })),
    labels: Type.Optional(Type.Array(Type.Integer(), { description: 'list of label ids' })),
    milestone: Type.Optional(Type.Integer({ description: 'milestone id' })),
    projects: Type.Optional(Type.Array(Type.Integer(), { description: 'list of project ids' })),
    ref: Type.Optional(Type.String()),
    title: Type.String(),
  },
  { description: 'CreateIssueOption options to create one issue' },
)

export type CreateIssueOption = Static<typeof CreateIssueOptionSchema>

export const CreateKeyOptionSchema = Type.Object({
  key: Type.String({ description: 'An armored SSH key to add' }),
  read_only: Type.Optional(
    Type.Boolean({ description: 'Describe if the key has only read access or read/write' }),
  ),
  title: Type.String({ description: 'Title of the key to add' }),
})

export type CreateKeyOption = Static<typeof CreateKeyOptionSchema>

export const CreateLabelOptionSchema = Type.Object(
  {
    color: Type.String({ examples: ['#00aabb'] }),
    description: Type.Optional(
      Type.String({
        description: "Description provides additional context about the label's purpose",
      }),
    ),
    exclusive: Type.Optional(Type.Boolean({ examples: [false] })),
    is_archived: Type.Optional(Type.Boolean({ examples: [false] })),
    name: Type.String({ description: 'Name is the display name for the new label' }),
  },
  { description: 'CreateLabelOption options for creating a label' },
)

export type CreateLabelOption = Static<typeof CreateLabelOptionSchema>

export const StateTypeSchema = Type.Union([Type.Literal('open'), Type.Literal('closed')])

export type StateType = Static<typeof StateTypeSchema>

export const CreateMilestoneOptionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Description provides details about the milestone' }),
    ),
    due_on: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Deadline is the due date for the milestone',
      }),
    ),
    state: Type.Optional(StateTypeSchema),
    title: Type.Optional(Type.String({ description: 'Title is the title of the new milestone' })),
  },
  { description: 'CreateMilestoneOption options for creating a milestone' },
)

export type CreateMilestoneOption = Static<typeof CreateMilestoneOptionSchema>

export const CreateOAuth2ApplicationOptionsSchema = Type.Object(
  {
    confidential_client: Type.Optional(
      Type.Boolean({ description: 'Whether the client is confidential' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the OAuth2 application' })),
    redirect_uris: Type.Optional(
      Type.Array(Type.String(), { description: 'The list of allowed redirect URIs' }),
    ),
    skip_secondary_authorization: Type.Optional(
      Type.Boolean({ description: 'Whether to skip secondary authorization' }),
    ),
  },
  { description: 'CreateOAuth2ApplicationOptions holds options to create an oauth2 application' },
)

export type CreateOAuth2ApplicationOptions = Static<typeof CreateOAuth2ApplicationOptionsSchema>

export const CreateOrUpdateSecretOptionSchema = Type.Object(
  {
    data: Type.String({ description: 'Data of the secret to update' }),
    description: Type.Optional(Type.String({ description: 'Description of the secret to update' })),
  },
  { description: 'CreateOrUpdateSecretOption options when creating or updating secret' },
)

export type CreateOrUpdateSecretOption = Static<typeof CreateOrUpdateSecretOptionSchema>

export const CreateOrgOptionSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the organization' })),
    email: Type.Optional(Type.String({ description: 'The email address of the organization' })),
    full_name: Type.Optional(
      Type.String({ description: 'The full display name of the organization' }),
    ),
    location: Type.Optional(Type.String({ description: 'The location of the organization' })),
    repo_admin_change_team_access: Type.Optional(
      Type.Boolean({ description: 'Whether repository administrators can change team access' }),
    ),
    username: Type.String({ description: 'username of the organization' }),
    visibility: Type.Optional(VisibilityStringSchema),
    website: Type.Optional(Type.String({ description: 'The website URL of the organization' })),
  },
  { description: 'CreateOrgOption options for creating an organization' },
)

export type CreateOrgOption = Static<typeof CreateOrgOptionSchema>

export const CreateProjectColumnOptionSchema = Type.Object(
  {
    color: Type.Optional(
      Type.String({ description: 'Column color in 6-digit hex format, e.g. #FF0000' }),
    ),
    title: Type.String(),
  },
  { description: 'CreateProjectColumnOption represents options for creating a project column' },
)

export type CreateProjectColumnOption = Static<typeof CreateProjectColumnOptionSchema>

export const CreateProjectOptionSchema = Type.Object(
  {
    card_type: Type.Optional(
      Type.String({ description: 'Card type: "text_only" or "images_and_text"' }),
    ),
    description: Type.Optional(Type.String()),
    template_type: Type.Optional(
      Type.String({ description: 'Template type: "none", "basic_kanban" or "bug_triage"' }),
    ),
    title: Type.String(),
  },
  { description: 'CreateProjectOption represents options for creating a project' },
)

export type CreateProjectOption = Static<typeof CreateProjectOptionSchema>

export const ProjectWorkflowActionsSchema = Type.Object(
  {
    add_label_ids: Type.Optional(Type.Array(Type.Integer())),
    column_id: Type.Optional(Type.Integer()),
    issue_state: Type.Optional(Type.String({ description: '"close" or "reopen"' })),
    remove_label_ids: Type.Optional(Type.Array(Type.Integer())),
  },
  {
    description: 'ProjectWorkflowActions describes what a project workflow does to a matching item',
  },
)

export type ProjectWorkflowActions = Static<typeof ProjectWorkflowActionsSchema>

export const ProjectWorkflowFiltersSchema = Type.Object(
  {
    issue_type: Type.Optional(
      Type.String({ description: '"issue" or "pull_request", empty matches both' }),
    ),
    label_ids: Type.Optional(
      Type.Array(Type.Integer(), { description: 'the item must have all of these labels' }),
    ),
    source_column_id: Type.Optional(Type.Integer({ description: 'only for item_column_changed' })),
    target_column_id: Type.Optional(Type.Integer({ description: 'only for item_column_changed' })),
  },
  { description: 'ProjectWorkflowFilters restricts which items a project workflow runs for' },
)

export type ProjectWorkflowFilters = Static<typeof ProjectWorkflowFiltersSchema>

export const CreateProjectWorkflowOptionSchema = Type.Object(
  {
    actions: Type.Optional(ProjectWorkflowActionsSchema),
    enabled: Type.Optional(Type.Boolean({ description: 'defaults to true' })),
    event: Type.String(),
    filters: Type.Optional(ProjectWorkflowFiltersSchema),
  },
  { description: 'CreateProjectWorkflowOption options for creating a project workflow' },
)

export type CreateProjectWorkflowOption = Static<typeof CreateProjectWorkflowOptionSchema>

export const CreatePullRequestOptionSchema = Type.Object(
  {
    allow_maintainer_edit: Type.Optional(
      Type.Boolean({ description: 'Whether maintainers can edit the pull request' }),
    ),
    assignee: Type.Optional(Type.String({ description: 'The primary assignee username' })),
    assignees: Type.Optional(
      Type.Array(Type.String(), { description: 'The list of assignee usernames' }),
    ),
    base: Type.Optional(Type.String({ description: 'The base branch for the pull request' })),
    body: Type.Optional(Type.String({ description: 'The description body of the pull request' })),
    due_date: Type.Optional(Type.String({ format: 'date-time' })),
    head: Type.Optional(
      Type.String({
        description:
          "The head branch for the pull request, it could be a branch name on the base repository or\na form like `<username>:<branch>` which refers to the user's fork repository's branch.",
      }),
    ),
    labels: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'The list of label IDs to assign to the pull request',
      }),
    ),
    milestone: Type.Optional(
      Type.Integer({ description: 'The milestone ID to assign to the pull request' }),
    ),
    reviewers: Type.Optional(
      Type.Array(Type.String(), { description: 'The list of reviewer usernames' }),
    ),
    team_reviewers: Type.Optional(
      Type.Array(Type.String(), { description: 'The list of team reviewer names' }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the pull request' })),
  },
  { description: 'CreatePullRequestOption options when creating a pull request' },
)

export type CreatePullRequestOption = Static<typeof CreatePullRequestOptionSchema>

export const CreatePullReviewCommentSchema = Type.Object(
  {
    body: Type.Optional(Type.String()),
    new_position: Type.Optional(Type.Integer({ description: 'if comment to new file line or 0' })),
    old_position: Type.Optional(Type.Integer({ description: 'if comment to old file line or 0' })),
    path: Type.String({ description: 'the tree path' }),
  },
  { description: 'CreatePullReviewComment represent a review comment for creation api' },
)

export type CreatePullReviewComment = Static<typeof CreatePullReviewCommentSchema>

export const CreatePullReviewCommentReplyOptionsSchema = Type.Object(
  { body: Type.Optional(Type.String()) },
  {
    description:
      'CreatePullReviewCommentReplyOptions are options to reply to a pull request review comment',
  },
)

export type CreatePullReviewCommentReplyOptions = Static<
  typeof CreatePullReviewCommentReplyOptionsSchema
>

export const ReviewStateTypeSchema = Type.Union([
  Type.Literal('APPROVED'),
  Type.Literal('PENDING'),
  Type.Literal('COMMENT'),
  Type.Literal('REQUEST_CHANGES'),
  Type.Literal('REQUEST_REVIEW'),
])

export type ReviewStateType = Static<typeof ReviewStateTypeSchema>

export const CreatePullReviewOptionsSchema = Type.Object(
  {
    body: Type.Optional(Type.String()),
    comments: Type.Optional(Type.Array(CreatePullReviewCommentSchema)),
    commit_id: Type.Optional(Type.String()),
    event: Type.Optional(ReviewStateTypeSchema),
  },
  { description: 'CreatePullReviewOptions are options to create a pull request review' },
)

export type CreatePullReviewOptions = Static<typeof CreatePullReviewOptionsSchema>

export const CreatePushMirrorOptionSchema = Type.Object({
  interval: Type.Optional(Type.String({ description: 'The sync interval for automatic updates' })),
  remote_address: Type.Optional(
    Type.String({ description: 'The remote repository URL to push to' }),
  ),
  remote_password: Type.Optional(
    Type.String({ description: 'The password for authentication with the remote repository' }),
  ),
  remote_username: Type.Optional(
    Type.String({ description: 'The username for authentication with the remote repository' }),
  ),
  sync_on_commit: Type.Optional(Type.Boolean({ description: 'Whether to sync on every commit' })),
})

export type CreatePushMirrorOption = Static<typeof CreatePushMirrorOptionSchema>

export const MakeLatestSchema = Type.Union([
  Type.Literal('true'),
  Type.Literal('false'),
  Type.Literal('legacy'),
])

export type MakeLatest = Static<typeof MakeLatestSchema>

export const CreateReleaseOptionSchema = Type.Object(
  {
    body: Type.Optional(Type.String({ description: 'The release notes or description' })),
    draft: Type.Optional(Type.Boolean({ description: 'Whether to create the release as a draft' })),
    make_latest: Type.Optional(MakeLatestSchema),
    name: Type.Optional(Type.String({ description: 'The display title of the release' })),
    prerelease: Type.Optional(
      Type.Boolean({ description: 'Whether to mark the release as a prerelease' }),
    ),
    tag_message: Type.Optional(Type.String({ description: 'The message for the git tag' })),
    tag_name: Type.String(),
    target_commitish: Type.Optional(
      Type.String({ description: 'The target commitish for the release' }),
    ),
  },
  { description: 'CreateReleaseOption options when creating a release' },
)

export type CreateReleaseOption = Static<typeof CreateReleaseOptionSchema>

export const CreateRepoOptionSchema = Type.Object(
  {
    auto_init: Type.Optional(
      Type.Boolean({ description: 'Whether the repository should be auto-initialized?' }),
    ),
    default_branch: Type.Optional(
      Type.String({
        description: 'DefaultBranch of the repository (used when initializes and in template)',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Description of the repository to create' }),
    ),
    gitignores: Type.Optional(Type.String({ description: 'Gitignores to use' })),
    issue_labels: Type.Optional(Type.String({ description: 'Label-Set to use' })),
    license: Type.Optional(Type.String({ description: 'License to use' })),
    name: Type.String({ description: 'Name of the repository to create' }),
    object_format_name: Type.Optional(ObjectFormatNameSchema),
    private: Type.Optional(Type.Boolean({ description: 'Whether the repository is private' })),
    readme: Type.Optional(Type.String({ description: 'Readme of the repository to create' })),
    template: Type.Optional(Type.Boolean({ description: 'Whether the repository is template' })),
    trust_model: Type.Optional(
      Type.Union(
        [
          Type.Literal('default'),
          Type.Literal('collaborator'),
          Type.Literal('committer'),
          Type.Literal('collaboratorcommitter'),
        ],
        { description: 'TrustModel of the repository' },
      ),
    ),
  },
  { description: 'CreateRepoOption options when creating repository' },
)

export type CreateRepoOption = Static<typeof CreateRepoOptionSchema>

export const CreateStatusOptionSchema = Type.Object(
  {
    context: Type.Optional(
      Type.String({ description: 'Context is the unique context identifier for the status' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Description provides a brief description of the status' }),
    ),
    state: Type.Optional(CommitStatusStateSchema),
    target_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'TargetURL is the URL to link to for more details',
      }),
    ),
  },
  {
    description:
      'CreateStatusOption holds the information needed to create a new CommitStatus for a Commit',
  },
)

export type CreateStatusOption = Static<typeof CreateStatusOptionSchema>

export const CreateTagOptionSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ description: 'The message to associate with the tag' })),
    tag_name: Type.String({ description: 'The name of the tag to create' }),
    target: Type.Optional(
      Type.String({ description: 'The target commit SHA or branch name for the tag' }),
    ),
  },
  { description: 'CreateTagOption options when creating a tag' },
)

export type CreateTagOption = Static<typeof CreateTagOptionSchema>

export const CreateTagProtectionOptionSchema = Type.Object(
  {
    name_pattern: Type.Optional(
      Type.String({ description: 'The pattern to match tag names for protection' }),
    ),
    whitelist_teams: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of team names allowed to create/delete protected tags',
      }),
    ),
    whitelist_usernames: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of usernames allowed to create/delete protected tags',
      }),
    ),
  },
  { description: 'CreateTagProtectionOption options for creating a tag protection' },
)

export type CreateTagProtectionOption = Static<typeof CreateTagProtectionOptionSchema>

export const CreateTeamOptionSchema = Type.Object(
  {
    can_create_org_repo: Type.Optional(
      Type.Boolean({ description: 'Whether the team can create repositories in the organization' }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the team' })),
    includes_all_repositories: Type.Optional(
      Type.Boolean({
        description: 'Whether the team has access to all repositories in the organization',
      }),
    ),
    name: Type.String(),
    permission: Type.Optional(RepoWritePermissionSchema),
    units: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
        examples: [
          [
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
        ],
        deprecated: true,
      }),
    ),
    units_map: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        examples: [
          {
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
        ],
      }),
    ),
    visibility: Type.Optional(TeamVisibilitySchema),
  },
  { description: 'CreateTeamOption options for creating a team' },
)

export type CreateTeamOption = Static<typeof CreateTeamOptionSchema>

export const CreateUserOptionSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'For explicitly setting the user creation timestamp. Useful when users are\nmigrated from other systems. When omitted, the user\'s creation timestamp\nwill be set to "now".',
      }),
    ),
    email: Type.String(),
    full_name: Type.Optional(Type.String({ description: 'The full display name of the user' })),
    login_name: Type.Optional(
      Type.String({
        description:
          'identifier of the user, provided by the external authenticator (if configured)',
      }),
    ),
    must_change_password: Type.Optional(
      Type.Boolean({ description: 'Whether the user must change password on first login' }),
    ),
    password: Type.Optional(Type.String({ description: 'The plain text password for the user' })),
    restricted: Type.Optional(
      Type.Boolean({ description: 'Whether the user has restricted access privileges' }),
    ),
    send_notify: Type.Optional(
      Type.Boolean({ description: 'Whether to send welcome notification email to the user' }),
    ),
    source_id: Type.Optional(
      Type.Integer({ description: 'The authentication source ID to associate with the user' }),
    ),
    username: Type.String({ description: 'username of the user' }),
    visibility: Type.Optional(VisibilityStringSchema),
  },
  { description: 'CreateUserOption create user options' },
)

export type CreateUserOption = Static<typeof CreateUserOptionSchema>

export const CreateVariableOptionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Description of the variable to create' }),
    ),
    value: Type.String({ description: 'Value of the variable to create' }),
  },
  { description: 'CreateVariableOption the option when creating variable' },
)

export type CreateVariableOption = Static<typeof CreateVariableOptionSchema>

export const CreateWikiPageOptionsSchema = Type.Object(
  {
    content_base64: Type.Optional(Type.String({ description: 'content must be base64 encoded' })),
    message: Type.Optional(
      Type.String({ description: 'optional commit message summarizing the change' }),
    ),
    title: Type.Optional(Type.String({ description: 'page title. leave empty to keep unchanged' })),
  },
  { description: 'CreateWikiPageOptions form for creating wiki' },
)

export type CreateWikiPageOptions = Static<typeof CreateWikiPageOptionsSchema>

export const CronSchema = Type.Object(
  {
    exec_times: Type.Optional(
      Type.Integer({ description: 'The total number of times this cron task has been executed' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the cron task' })),
    next: Type.Optional(
      Type.String({ format: 'date-time', description: 'The next scheduled execution time' }),
    ),
    prev: Type.Optional(
      Type.String({ format: 'date-time', description: 'The previous execution time' }),
    ),
    schedule: Type.Optional(
      Type.String({ description: 'The cron schedule expression (e.g., "0 0 * * *")' }),
    ),
  },
  { description: 'Cron represents a Cron task' },
)

export type Cron = Static<typeof CronSchema>

export const UserMetaSchema = Type.Object({
  id: Type.Optional(Type.Integer({ description: 'The unique identifier of the user' })),
  login: Type.Optional(Type.String({ description: 'The username of the user' })),
})

export type UserMeta = Static<typeof UserMetaSchema>

export const CurrentAccessTokenSchema = Type.Object({
  created_at: Type.Optional(
    Type.String({ format: 'date-time', description: 'The timestamp when the token was created' }),
  ),
  id: Type.Optional(Type.Integer({ description: 'The unique identifier of the access token' })),
  last_used_at: Type.Optional(
    Type.String({ format: 'date-time', description: 'The timestamp when the token was last used' }),
  ),
  name: Type.Optional(Type.String({ description: 'The name of the access token' })),
  scopes: Type.Optional(
    Type.Array(Type.String(), { description: 'The scopes granted to this access token' }),
  ),
  user: Type.Optional(UserMetaSchema),
})

export type CurrentAccessToken = Static<typeof CurrentAccessTokenSchema>

export const DeleteEmailOptionSchema = Type.Object(
  {
    emails: Type.Optional(Type.Array(Type.String(), { description: 'email addresses to delete' })),
  },
  { description: 'DeleteEmailOption options when deleting email addresses' },
)

export type DeleteEmailOption = Static<typeof DeleteEmailOptionSchema>

export const DeleteFileOptionsSchema = Type.Object(
  {
    author: Type.Optional(IdentitySchema),
    branch: Type.Optional(
      Type.String({
        description:
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
      }),
    ),
    committer: Type.Optional(IdentitySchema),
    dates: Type.Optional(CommitDateOptionsSchema),
    force_push: Type.Optional(
      Type.Boolean({
        description: 'force_push (optional) will do a force-push if the new branch already exists',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
      }),
    ),
    new_branch: Type.Optional(
      Type.String({
        description:
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
      }),
    ),
    sha: Type.String({ description: 'the blob ID (SHA) for the file to delete' }),
    signoff: Type.Optional(
      Type.Boolean({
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

export type DeleteFileOptions = Static<typeof DeleteFileOptionsSchema>

export const DeployKeySchema = Type.Object({
  created_at: Type.Optional(
    Type.String({
      format: 'date-time',
      description: 'Created is the time when the deploy-key was added',
    }),
  ),
  fingerprint: Type.Optional(Type.String({ description: "Fingerprint is the key's fingerprint" })),
  id: Type.Optional(
    Type.Integer({ description: 'ID is the unique identifier for the deploy-key' }),
  ),
  key: Type.Optional(Type.String({ description: 'Key contains the actual SSH key content' })),
  key_id: Type.Optional(Type.Integer({ description: 'KeyID is the associated public key ID' })),
  key_type: Type.Optional(
    Type.Union([Type.Literal('ssh'), Type.Literal('token')], {
      description: 'Type tells whether the key authenticates over SSH or with a token over HTTPS',
    }),
  ),
  read_only: Type.Optional(
    Type.Boolean({ description: 'ReadOnly indicates if the key has read-only access' }),
  ),
  repository: Type.Optional(RepositorySchema),
  title: Type.Optional(
    Type.String({ description: 'Title is the human-readable name for the key' }),
  ),
  token: Type.Optional(
    Type.String({
      description: 'Token is the plaintext token of an HTTPS key, only returned when it is created',
    }),
  ),
  url: Type.Optional(
    Type.String({ format: 'uri', description: 'URL is the API URL for this deploy-key' }),
  ),
})

export type DeployKey = Static<typeof DeployKeySchema>

export const DismissPullReviewOptionsSchema = Type.Object(
  { message: Type.Optional(Type.String()), priors: Type.Optional(Type.Boolean()) },
  { description: 'DismissPullReviewOptions are options to dismiss a pull request review' },
)

export type DismissPullReviewOptions = Static<typeof DismissPullReviewOptionsSchema>

export const EditActionRunnerOptionSchema = Type.Object({ disabled: Type.Boolean() })

export type EditActionRunnerOption = Static<typeof EditActionRunnerOptionSchema>

export const EditAttachmentOptionsSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Name is the new filename for the attachment' }),
    ),
  },
  { description: 'EditAttachmentOptions options for editing attachments' },
)

export type EditAttachmentOptions = Static<typeof EditAttachmentOptionsSchema>

export const EditBranchProtectionOptionSchema = Type.Object(
  {
    approvals_whitelist_teams: Type.Optional(Type.Array(Type.String())),
    approvals_whitelist_username: Type.Optional(Type.Array(Type.String())),
    block_admin_merge_override: Type.Optional(Type.Boolean()),
    block_on_codeowner_reviews: Type.Optional(Type.Boolean()),
    block_on_official_review_requests: Type.Optional(Type.Boolean()),
    block_on_outdated_branch: Type.Optional(Type.Boolean()),
    block_on_rejected_reviews: Type.Optional(Type.Boolean()),
    bypass_allowlist_teams: Type.Optional(Type.Array(Type.String())),
    bypass_allowlist_usernames: Type.Optional(Type.Array(Type.String())),
    deletion_allowlist_teams: Type.Optional(Type.Array(Type.String())),
    deletion_allowlist_usernames: Type.Optional(Type.Array(Type.String())),
    dismiss_stale_approvals: Type.Optional(Type.Boolean()),
    enable_approvals_whitelist: Type.Optional(Type.Boolean()),
    enable_bypass_allowlist: Type.Optional(Type.Boolean()),
    enable_deletion: Type.Optional(Type.Boolean()),
    enable_deletion_allowlist: Type.Optional(Type.Boolean()),
    enable_force_push: Type.Optional(Type.Boolean()),
    enable_force_push_allowlist: Type.Optional(Type.Boolean()),
    enable_merge_whitelist: Type.Optional(Type.Boolean()),
    enable_push: Type.Optional(Type.Boolean()),
    enable_push_whitelist: Type.Optional(Type.Boolean()),
    enable_status_check: Type.Optional(Type.Boolean()),
    force_push_allowlist_deploy_keys: Type.Optional(Type.Boolean()),
    force_push_allowlist_teams: Type.Optional(Type.Array(Type.String())),
    force_push_allowlist_usernames: Type.Optional(Type.Array(Type.String())),
    ignore_stale_approvals: Type.Optional(Type.Boolean()),
    merge_queue: Type.Optional(BranchProtectionMergeQueueOptionSchema),
    merge_whitelist_teams: Type.Optional(Type.Array(Type.String())),
    merge_whitelist_usernames: Type.Optional(Type.Array(Type.String())),
    priority: Type.Optional(Type.Integer()),
    protected_file_patterns: Type.Optional(Type.String()),
    push_whitelist_deploy_keys: Type.Optional(Type.Boolean()),
    push_whitelist_teams: Type.Optional(Type.Array(Type.String())),
    push_whitelist_usernames: Type.Optional(Type.Array(Type.String())),
    require_merge_queue: Type.Optional(Type.Boolean()),
    require_signed_commits: Type.Optional(Type.Boolean()),
    required_approvals: Type.Optional(Type.Integer()),
    status_check_contexts: Type.Optional(Type.Array(Type.String())),
    unprotected_file_patterns: Type.Optional(Type.String()),
  },
  { description: 'EditBranchProtectionOption options for editing a branch protection' },
)

export type EditBranchProtectionOption = Static<typeof EditBranchProtectionOptionSchema>

export const EditDeadlineOptionSchema = Type.Object(
  {
    due_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Deadline is the updated due date for the issue or pull request, use null or empty string to remove the deadline',
      }),
    ),
  },
  { description: 'EditDeadlineOption options for editing a deadline' },
)

export type EditDeadlineOption = Static<typeof EditDeadlineOptionSchema>

export const EditGitHookOptionSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'Content is the new script content for the hook' }),
    ),
  },
  { description: 'EditGitHookOption options when modifying one Git hook' },
)

export type EditGitHookOption = Static<typeof EditGitHookOptionSchema>

export const EditHookOptionSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({ description: 'Whether the webhook is active and will be triggered' }),
    ),
    authorization_header: Type.Optional(
      Type.String({
        description:
          'Authorization header to include in webhook requests, omitted keeps the current value unless the url changes',
      }),
    ),
    branch_filter: Type.Optional(
      Type.String({
        description:
          'Branch filter pattern to determine which branches trigger the webhook, omitted keeps the current value',
      }),
    ),
    config: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Configuration settings for the webhook',
      }),
    ),
    events: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of events that trigger this webhook, omitted or empty keeps the current events',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Optional human-readable name' })),
  },
  { description: 'EditHookOption options when modify one hook' },
)

export type EditHookOption = Static<typeof EditHookOptionSchema>

export const EditIssueCommentOptionSchema = Type.Object(
  { body: Type.String({ description: 'Body is the updated comment text content' }) },
  { description: 'EditIssueCommentOption options for editing a comment' },
)

export type EditIssueCommentOption = Static<typeof EditIssueCommentOptionSchema>

export const EditIssueOptionSchema = Type.Object(
  {
    assignee: Type.Optional(Type.String({ description: 'deprecated', deprecated: true })),
    assignees: Type.Optional(Type.Array(Type.String())),
    body: Type.Optional(Type.String()),
    content_version: Type.Optional(
      Type.Integer({
        description: 'The current version of the issue content to detect conflicts during editing',
      }),
    ),
    due_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Deadline is the updated due date for the issue, use null or empty string to remove the deadline',
      }),
    ),
    milestone: Type.Optional(Type.Integer()),
    projects: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'list of project ids to set (replaces existing projects)',
      }),
    ),
    ref: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    unset_due_date: Type.Optional(Type.Boolean()),
  },
  { description: 'EditIssueOption options for editing an issue' },
)

export type EditIssueOption = Static<typeof EditIssueOptionSchema>

export const EditLabelOptionSchema = Type.Object(
  {
    color: Type.Optional(Type.String({ examples: ['#00aabb'] })),
    description: Type.Optional(
      Type.String({
        description: "Description provides additional context about the label's purpose",
      }),
    ),
    exclusive: Type.Optional(Type.Boolean({ examples: [false] })),
    is_archived: Type.Optional(Type.Boolean({ examples: [false] })),
    name: Type.Optional(Type.String({ description: 'Name is the new display name for the label' })),
  },
  { description: 'EditLabelOption options for editing a label' },
)

export type EditLabelOption = Static<typeof EditLabelOptionSchema>

export const EditMilestoneOptionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Description provides updated details about the milestone' }),
    ),
    due_on: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Deadline is the due date for the milestone, use null or empty string to remove the deadline',
      }),
    ),
    state: Type.Optional(StateTypeSchema),
    title: Type.Optional(
      Type.String({ description: 'Title is the updated title of the milestone' }),
    ),
  },
  { description: 'EditMilestoneOption options for editing a milestone' },
)

export type EditMilestoneOption = Static<typeof EditMilestoneOptionSchema>

export const EditOrgOptionSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the organization' })),
    email: Type.Optional(
      Type.String({
        description: 'The email address of the organization; use empty string to clear',
      }),
    ),
    full_name: Type.Optional(
      Type.String({ description: 'The full display name of the organization' }),
    ),
    location: Type.Optional(Type.String({ description: 'The location of the organization' })),
    repo_admin_change_team_access: Type.Optional(
      Type.Boolean({ description: 'Whether repository administrators can change team access' }),
    ),
    visibility: Type.Optional(VisibilityStringSchema),
    website: Type.Optional(Type.String({ description: 'The website URL of the organization' })),
  },
  { description: 'EditOrgOption options for editing an organization' },
)

export type EditOrgOption = Static<typeof EditOrgOptionSchema>

export const EditProjectColumnOptionSchema = Type.Object(
  {
    color: Type.Optional(
      Type.String({ description: 'Column color in 6-digit hex format, e.g. #FF0000' }),
    ),
    sorting: Type.Optional(
      Type.Integer({
        description: 'Position of the column within the project, between -128 and 127',
      }),
    ),
    title: Type.Optional(Type.String()),
  },
  { description: 'EditProjectColumnOption represents options for editing a project column' },
)

export type EditProjectColumnOption = Static<typeof EditProjectColumnOptionSchema>

export const EditProjectOptionSchema = Type.Object(
  {
    card_type: Type.Optional(
      Type.String({ description: 'Card type: "text_only" or "images_and_text"' }),
    ),
    description: Type.Optional(Type.String()),
    state: Type.Optional(StateTypeSchema),
    title: Type.Optional(Type.String()),
  },
  { description: 'EditProjectOption represents options for editing a project' },
)

export type EditProjectOption = Static<typeof EditProjectOptionSchema>

export const EditProjectWorkflowOptionSchema = Type.Object(
  {
    actions: Type.Optional(ProjectWorkflowActionsSchema),
    enabled: Type.Optional(Type.Boolean()),
    filters: Type.Optional(ProjectWorkflowFiltersSchema),
  },
  {
    description:
      'EditProjectWorkflowOption options for editing a project workflow, omitted fields are left unchanged',
  },
)

export type EditProjectWorkflowOption = Static<typeof EditProjectWorkflowOptionSchema>

export const EditPullRequestOptionSchema = Type.Object(
  {
    allow_maintainer_edit: Type.Optional(
      Type.Boolean({ description: 'Whether to allow maintainer edits' }),
    ),
    assignee: Type.Optional(Type.String({ description: 'The new primary assignee username' })),
    assignees: Type.Optional(
      Type.Array(Type.String(), { description: 'The new list of assignee usernames' }),
    ),
    base: Type.Optional(Type.String({ description: 'The new base branch for the pull request' })),
    body: Type.Optional(
      Type.String({ description: 'The new description body for the pull request' }),
    ),
    content_version: Type.Optional(
      Type.Integer({
        description:
          'The current version of the pull request content to detect conflicts during editing',
      }),
    ),
    due_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Deadline is the updated due date for the pull request, use null or empty string to remove the deadline',
      }),
    ),
    labels: Type.Optional(
      Type.Array(Type.Integer(), { description: 'The new list of label IDs for the pull request' }),
    ),
    milestone: Type.Optional(
      Type.Integer({ description: 'The new milestone ID for the pull request' }),
    ),
    state: Type.Optional(Type.String({ description: 'The new state for the pull request' })),
    title: Type.Optional(Type.String({ description: 'The new title for the pull request' })),
    unset_due_date: Type.Optional(
      Type.Boolean({ description: 'Whether to remove the current deadline' }),
    ),
  },
  { description: 'EditPullRequestOption options when modify pull request' },
)

export type EditPullRequestOption = Static<typeof EditPullRequestOptionSchema>

export const EditReactionOptionSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The reaction content (e.g., emoji or reaction type)' }),
    ),
  },
  { description: 'EditReactionOption contain the reaction type' },
)

export type EditReactionOption = Static<typeof EditReactionOptionSchema>

export const EditReleaseOptionSchema = Type.Object(
  {
    body: Type.Optional(Type.String({ description: 'The new release notes or description' })),
    draft: Type.Optional(Type.Boolean({ description: 'Whether to change the draft status' })),
    make_latest: Type.Optional(MakeLatestSchema),
    name: Type.Optional(Type.String({ description: 'The new display title of the release' })),
    prerelease: Type.Optional(
      Type.Boolean({ description: 'Whether to change the prerelease status' }),
    ),
    tag_name: Type.Optional(Type.String({ description: 'The new name of the git tag' })),
    target_commitish: Type.Optional(
      Type.String({ description: 'The new target commitish for the release' }),
    ),
  },
  { description: 'EditReleaseOption options when editing a release' },
)

export type EditReleaseOption = Static<typeof EditReleaseOptionSchema>

export const EditRepoOptionSchema = Type.Object(
  {
    allow_fast_forward_only_merge: Type.Optional(
      Type.Boolean({
        description:
          'either `true` to allow fast-forward-only merging pull requests, or `false` to prevent fast-forward-only merging.',
      }),
    ),
    allow_manual_merge: Type.Optional(
      Type.Boolean({
        description: 'either `true` to allow mark pr as merged manually, or `false` to prevent it.',
      }),
    ),
    allow_merge_commits: Type.Optional(
      Type.Boolean({
        description:
          'either `true` to allow merging pull requests with a merge commit, or `false` to prevent merging pull requests with merge commits.',
      }),
    ),
    allow_merge_update: Type.Optional(
      Type.Boolean({
        description:
          'either `true` to allow updating pull request branch by merge, or `false` to prevent it.',
      }),
    ),
    allow_rebase: Type.Optional(
      Type.Boolean({
        description:
          'either `true` to allow rebase-merging pull requests, or `false` to prevent rebase-merging.',
      }),
    ),
    allow_rebase_explicit: Type.Optional(
      Type.Boolean({
        description:
          'either `true` to allow rebase with explicit merge commits (--no-ff), or `false` to prevent rebase with explicit merge commits.',
      }),
    ),
    allow_rebase_update: Type.Optional(
      Type.Boolean({
        description:
          'either `true` to allow updating pull request branch by rebase, or `false` to prevent it.',
      }),
    ),
    allow_squash_merge: Type.Optional(
      Type.Boolean({
        description:
          'either `true` to allow squash-merging pull requests, or `false` to prevent squash-merging.',
      }),
    ),
    archived: Type.Optional(
      Type.Boolean({ description: 'set to `true` to archive this repository.' }),
    ),
    autodetect_manual_merge: Type.Optional(
      Type.Boolean({
        description:
          'either `true` to enable AutodetectManualMerge, or `false` to prevent it. Note: In some special cases, misjudgments can occur.',
      }),
    ),
    default_allow_maintainer_edit: Type.Optional(
      Type.Boolean({ description: 'set to `true` to allow edits from maintainers by default' }),
    ),
    default_branch: Type.Optional(
      Type.String({ description: 'sets the default branch for this repository.' }),
    ),
    default_delete_branch_after_merge: Type.Optional(
      Type.Boolean({ description: 'set to `true` to delete pr branch after merge by default' }),
    ),
    default_merge_style: Type.Optional(
      Type.String({
        description:
          'set to a merge style to be used by this repository: "merge", "rebase", "rebase-merge", "squash", or "fast-forward-only".',
      }),
    ),
    default_update_style: Type.Optional(
      Type.String({
        description: 'set to an update style to be used by this repository: "merge" or "rebase".',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'a short description of the repository.' }),
    ),
    enable_prune: Type.Optional(
      Type.Boolean({
        description: 'enable prune - remove obsolete remote-tracking references when mirroring',
      }),
    ),
    external_tracker: Type.Optional(ExternalTrackerSchema),
    external_wiki: Type.Optional(ExternalWikiSchema),
    has_actions: Type.Optional(
      Type.Boolean({
        description: 'either `true` to enable actions unit, or `false` to disable them.',
      }),
    ),
    has_code: Type.Optional(
      Type.Boolean({
        description: 'either `true` to enable code for this repository or `false` to disable it.',
      }),
    ),
    has_issues: Type.Optional(
      Type.Boolean({
        description:
          'either `true` to enable issues for this repository or `false` to disable them.',
      }),
    ),
    has_packages: Type.Optional(
      Type.Boolean({
        description: 'either `true` to enable packages unit, or `false` to disable them.',
      }),
    ),
    has_projects: Type.Optional(
      Type.Boolean({
        description: 'either `true` to enable project unit, or `false` to disable them.',
      }),
    ),
    has_pull_requests: Type.Optional(
      Type.Boolean({
        description: 'either `true` to allow pull requests, or `false` to prevent pull request.',
      }),
    ),
    has_releases: Type.Optional(
      Type.Boolean({
        description: 'either `true` to enable releases unit, or `false` to disable them.',
      }),
    ),
    has_wiki: Type.Optional(
      Type.Boolean({
        description:
          'either `true` to enable the wiki for this repository or `false` to disable it.',
      }),
    ),
    ignore_whitespace_conflicts: Type.Optional(
      Type.Boolean({
        description:
          'either `true` to ignore whitespace for conflicts, or `false` to not ignore whitespace.',
      }),
    ),
    internal_tracker: Type.Optional(InternalTrackerSchema),
    mirror_interval: Type.Optional(
      Type.String({
        description: 'set to a string like `8h30m0s` to set the mirror interval time',
      }),
    ),
    mirror_password: Type.Optional(
      Type.String({ description: 'authentication password for the remote repository (mirrors)' }),
    ),
    mirror_token: Type.Optional(
      Type.String({ description: 'authentication token for the remote repository (mirrors)' }),
    ),
    mirror_username: Type.Optional(
      Type.String({ description: 'authentication username for the remote repository (mirrors)' }),
    ),
    name: Type.Optional(Type.String({ description: 'name of the repository' })),
    private: Type.Optional(
      Type.Boolean({
        description:
          'either `true` to make the repository private or `false` to make it public.\nNote: you will get a 422 error if the organization restricts changing repository visibility to organization\nowners and a non-owner tries to change the value of private.',
      }),
    ),
    projects_mode: Type.Optional(
      Type.String({
        description:
          '`repo` to only allow repo-level projects, `owner` to only allow owner projects, `all` to allow both.',
      }),
    ),
    pull_requests_creation_restriction: Type.Optional(
      Type.String({
        description:
          'who is allowed to create pull requests: "reader" (default, any user with read access), "member" (must be a collaborator with read access) or "writer" (must be a collaborator with write access).',
      }),
    ),
    squash_merge_commit_message: Type.Optional(
      Type.String({
        description:
          'set the default squash merge commit message body: "PR_BODY", "COMMIT_MESSAGES", or "BLANK".',
      }),
    ),
    template: Type.Optional(
      Type.Boolean({
        description:
          'either `true` to make this repository a template or `false` to make it a normal repository',
      }),
    ),
    website: Type.Optional(
      Type.String({ description: 'a URL with more information about the repository.' }),
    ),
  },
  { description: "EditRepoOption options when editing a repository's properties" },
)

export type EditRepoOption = Static<typeof EditRepoOptionSchema>

export const EditTagProtectionOptionSchema = Type.Object(
  {
    name_pattern: Type.Optional(
      Type.String({ description: 'The pattern to match tag names for protection' }),
    ),
    whitelist_teams: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of team names allowed to create/delete protected tags',
      }),
    ),
    whitelist_usernames: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of usernames allowed to create/delete protected tags',
      }),
    ),
  },
  { description: 'EditTagProtectionOption options for editing a tag protection' },
)

export type EditTagProtectionOption = Static<typeof EditTagProtectionOptionSchema>

export const EditTeamOptionSchema = Type.Object(
  {
    can_create_org_repo: Type.Optional(
      Type.Boolean({ description: 'Whether the team can create repositories in the organization' }),
    ),
    description: Type.Optional(Type.String({ description: 'The description of the team' })),
    includes_all_repositories: Type.Optional(
      Type.Boolean({
        description: 'Whether the team has access to all repositories in the organization',
      }),
    ),
    name: Type.String(),
    permission: Type.Optional(RepoWritePermissionSchema),
    units: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
        examples: [
          [
            'repo.code',
            'repo.issues',
            'repo.ext_issues',
            'repo.wiki',
            'repo.pulls',
            'repo.releases',
            'repo.projects',
            'repo.ext_wiki',
          ],
        ],
        deprecated: true,
      }),
    ),
    units_map: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        examples: [
          {
            'repo.code': 'read',
            'repo.ext_issues': 'none',
            'repo.ext_wiki': 'none',
            'repo.issues': 'write',
            'repo.projects': 'none',
            'repo.pulls': 'owner',
            'repo.releases': 'none',
            'repo.wiki': 'admin',
          },
        ],
      }),
    ),
    visibility: Type.Optional(TeamVisibilitySchema),
  },
  { description: 'EditTeamOption options for editing a team' },
)

export type EditTeamOption = Static<typeof EditTeamOptionSchema>

export const EditUserOptionSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean({ description: 'Whether the user account is active' })),
    admin: Type.Optional(
      Type.Boolean({ description: 'Whether the user has administrator privileges' }),
    ),
    allow_create_organization: Type.Optional(
      Type.Boolean({ description: 'Whether the user can create organizations' }),
    ),
    allow_git_hook: Type.Optional(
      Type.Boolean({ description: 'Whether the user can use Git hooks' }),
    ),
    allow_import_local: Type.Optional(
      Type.Boolean({ description: 'Whether the user can import local repositories' }),
    ),
    description: Type.Optional(
      Type.String({ description: "The user's personal description or bio" }),
    ),
    email: Type.Optional(
      Type.String({ format: 'email', description: 'The email address of the user' }),
    ),
    full_name: Type.Optional(Type.String({ description: 'The full display name of the user' })),
    location: Type.Optional(Type.String({ description: "The user's location or address" })),
    login_name: Type.Optional(
      Type.String({
        description:
          'identifier of the user, provided by the external authenticator (if configured)',
      }),
    ),
    max_repo_creation: Type.Optional(
      Type.Integer({ description: 'Maximum number of repositories the user can create' }),
    ),
    must_change_password: Type.Optional(
      Type.Boolean({ description: 'Whether the user must change password on next login' }),
    ),
    password: Type.Optional(Type.String({ description: 'The plain text password for the user' })),
    prohibit_login: Type.Optional(
      Type.Boolean({ description: 'Whether the user is prohibited from logging in' }),
    ),
    restricted: Type.Optional(
      Type.Boolean({ description: 'Whether the user has restricted access privileges' }),
    ),
    source_id: Type.Integer({
      description: 'The authentication source ID to associate with the user',
    }),
    type: Type.Optional(UserTypeStringSchema),
    visibility: Type.Optional(VisibilityStringSchema),
    website: Type.Optional(Type.String({ description: "The user's personal website URL" })),
  },
  { description: 'EditUserOption edit user options' },
)

export type EditUserOption = Static<typeof EditUserOptionSchema>

export const EmailSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ format: 'email', description: 'The email address' })),
    primary: Type.Optional(
      Type.Boolean({ description: 'Whether this is the primary email address' }),
    ),
    user_id: Type.Optional(
      Type.Integer({ description: 'The unique identifier of the user who owns this email' }),
    ),
    username: Type.Optional(Type.String({ description: 'username of the user' })),
    verified: Type.Optional(
      Type.Boolean({ description: 'Whether the email address has been verified' }),
    ),
  },
  { description: 'Email an email address belonging to a user' },
)

export type Email = Static<typeof EmailSchema>

export const FileCommitResponseSchema = Type.Object({
  author: Type.Optional(CommitUserSchema),
  committer: Type.Optional(CommitUserSchema),
  created: Type.Optional(
    Type.String({
      format: 'date-time',
      description: 'Created is the time when the commit was created',
    }),
  ),
  html_url: Type.Optional(
    Type.String({ format: 'uri', description: 'HTMLURL is the web URL for viewing this commit' }),
  ),
  message: Type.Optional(Type.String({ description: 'Message is the commit message' })),
  parents: Type.Optional(
    Type.Array(CommitMetaSchema, { description: 'Parents contains parent commit metadata' }),
  ),
  sha: Type.Optional(Type.String({ description: 'SHA is the commit SHA hash' })),
  tree: Type.Optional(CommitMetaSchema),
  url: Type.Optional(
    Type.String({ format: 'uri', description: 'URL is the API URL for the commit' }),
  ),
})

export type FileCommitResponse = Static<typeof FileCommitResponseSchema>

export const FileDeleteResponseSchema = Type.Object(
  {
    commit: Type.Optional(FileCommitResponseSchema),
    content: Type.Optional(
      Type.Any({ description: 'Content is always null for delete operations' }),
    ),
    verification: Type.Optional(PayloadCommitVerificationSchema),
  },
  { description: "FileDeleteResponse contains information about a repo's file that was deleted" },
)

export type FileDeleteResponse = Static<typeof FileDeleteResponseSchema>

export const FileResponseSchema = Type.Object(
  {
    commit: Type.Optional(FileCommitResponseSchema),
    content: Type.Optional(ContentsResponseSchema),
    verification: Type.Optional(PayloadCommitVerificationSchema),
  },
  { description: "FileResponse contains information about a repo's file" },
)

export type FileResponse = Static<typeof FileResponseSchema>

export const FilesResponseSchema = Type.Object(
  {
    commit: Type.Optional(FileCommitResponseSchema),
    files: Type.Optional(
      Type.Array(ContentsResponseSchema, {
        description: 'Files contains the list of file contents and metadata',
      }),
    ),
    verification: Type.Optional(PayloadCommitVerificationSchema),
  },
  { description: 'FilesResponse contains information about multiple files from a repo' },
)

export type FilesResponse = Static<typeof FilesResponseSchema>

export const GPGKeyEmailSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({ description: 'The email address associated with the GPG key' }),
    ),
    verified: Type.Optional(
      Type.Boolean({ description: 'Whether the email address has been verified' }),
    ),
  },
  { description: 'GPGKeyEmail an email attached to a GPGKey' },
)

export type GPGKeyEmail = Static<typeof GPGKeyEmailSchema>

export const GPGKeySchema = Type.Cyclic(
  {
    GPGKeySchema: Type.Object(
      {
        can_certify: Type.Optional(
          Type.Boolean({ description: 'Whether the key can be used for certification' }),
        ),
        can_encrypt_comms: Type.Optional(
          Type.Boolean({
            description: 'Whether the key can be used for encrypting communications',
          }),
        ),
        can_encrypt_storage: Type.Optional(
          Type.Boolean({ description: 'Whether the key can be used for encrypting storage' }),
        ),
        can_sign: Type.Optional(
          Type.Boolean({ description: 'Whether the key can be used for signing' }),
        ),
        created_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The date and time when the GPG key was created',
          }),
        ),
        emails: Type.Optional(
          Type.Array(GPGKeyEmailSchema, {
            description: 'List of email addresses associated with this GPG key',
          }),
        ),
        expires_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The date and time when the GPG key expires',
          }),
        ),
        id: Type.Optional(Type.Integer({ description: 'The unique identifier of the GPG key' })),
        key_id: Type.Optional(Type.String({ description: 'The key ID of the GPG key' })),
        primary_key_id: Type.Optional(
          Type.String({ description: 'The primary key ID of the GPG key' }),
        ),
        public_key: Type.Optional(
          Type.String({ description: 'The public key content in armored format' }),
        ),
        subkeys: Type.Optional(
          Type.Array(Type.Ref('GPGKeySchema'), { description: 'List of subkeys of this GPG key' }),
        ),
        verified: Type.Optional(
          Type.Boolean({ description: 'Whether the GPG key has been verified' }),
        ),
      },
      { description: 'GPGKey a user GPG key to sign commit and tag in repository' },
    ),
  },
  'GPGKeySchema',
)

export type GPGKey = Static<typeof GPGKeySchema>

export const GeneralAPISettingsSchema = Type.Object(
  {
    default_git_trees_per_page: Type.Optional(
      Type.Integer({
        description: 'DefaultGitTreesPerPage is the default number of Git tree items per page',
      }),
    ),
    default_max_blob_size: Type.Optional(
      Type.Integer({
        description: 'DefaultMaxBlobSize is the default maximum blob size for API responses',
      }),
    ),
    default_max_response_size: Type.Optional(
      Type.Integer({ description: 'DefaultMaxResponseSize is the default maximum response size' }),
    ),
    default_paging_num: Type.Optional(
      Type.Integer({ description: 'DefaultPagingNum is the default number of items per page' }),
    ),
    max_response_items: Type.Optional(
      Type.Integer({
        description: 'MaxResponseItems is the maximum number of items returned in API responses',
      }),
    ),
  },
  { description: 'GeneralAPISettings contains global api settings exposed by it' },
)

export type GeneralAPISettings = Static<typeof GeneralAPISettingsSchema>

export const GeneralAttachmentSettingsSchema = Type.Object(
  {
    allowed_types: Type.Optional(
      Type.String({ description: 'AllowedTypes contains the allowed file types for attachments' }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Enabled indicates if file attachments are enabled' }),
    ),
    max_files: Type.Optional(
      Type.Integer({ description: 'MaxFiles is the maximum number of files per attachment' }),
    ),
    max_size: Type.Optional(
      Type.Integer({ description: 'MaxSize is the maximum size for individual attachments' }),
    ),
  },
  { description: 'GeneralAttachmentSettings contains global Attachment settings exposed by API' },
)

export type GeneralAttachmentSettings = Static<typeof GeneralAttachmentSettingsSchema>

export const GeneralRepoSettingsSchema = Type.Object(
  {
    http_git_disabled: Type.Optional(
      Type.Boolean({
        description: 'HTTPGitDisabled indicates if HTTP Git operations are disabled',
      }),
    ),
    lfs_disabled: Type.Optional(
      Type.Boolean({ description: 'LFSDisabled indicates if Git LFS support is disabled' }),
    ),
    migrations_disabled: Type.Optional(
      Type.Boolean({
        description: 'MigrationsDisabled indicates if repository migrations are disabled',
      }),
    ),
    mirrors_disabled: Type.Optional(
      Type.Boolean({
        description: 'MirrorsDisabled indicates if repository mirroring is disabled',
      }),
    ),
    stars_disabled: Type.Optional(
      Type.Boolean({ description: 'StarsDisabled indicates if repository starring is disabled' }),
    ),
    time_tracking_disabled: Type.Optional(
      Type.Boolean({ description: 'TimeTrackingDisabled indicates if time tracking is disabled' }),
    ),
  },
  { description: 'GeneralRepoSettings contains global repository settings exposed by API' },
)

export type GeneralRepoSettings = Static<typeof GeneralRepoSettingsSchema>

export const GeneralUISettingsSchema = Type.Object(
  {
    allowed_reactions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'AllowedReactions contains the list of allowed emoji reactions',
      }),
    ),
    custom_emojis: Type.Optional(
      Type.Array(Type.String(), { description: 'CustomEmojis contains the list of custom emojis' }),
    ),
    default_theme: Type.Optional(
      Type.String({ description: 'DefaultTheme is the default UI theme' }),
    ),
  },
  { description: 'GeneralUISettings contains global ui settings exposed by API' },
)

export type GeneralUISettings = Static<typeof GeneralUISettingsSchema>

export const GenerateRepoOptionSchema = Type.Object(
  {
    avatar: Type.Optional(Type.Boolean({ description: 'include avatar of the template repo' })),
    default_branch: Type.Optional(
      Type.String({ description: 'Default branch of the new repository' }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Description of the repository to create' }),
    ),
    git_content: Type.Optional(
      Type.Boolean({ description: 'include git content of default branch in template repo' }),
    ),
    git_hooks: Type.Optional(Type.Boolean({ description: 'include git hooks in template repo' })),
    labels: Type.Optional(Type.Boolean({ description: 'include labels in template repo' })),
    name: Type.String(),
    owner: Type.String({
      description:
        "the organization's name or individual user's name who will own the new repository",
    }),
    private: Type.Optional(Type.Boolean({ description: 'Whether the repository is private' })),
    protected_branch: Type.Optional(
      Type.Boolean({ description: 'include protected branches in template repo' }),
    ),
    topics: Type.Optional(Type.Boolean({ description: 'include topics in template repo' })),
    webhooks: Type.Optional(Type.Boolean({ description: 'include webhooks in template repo' })),
  },
  { description: 'GenerateRepoOption options when creating a repository using a template' },
)

export type GenerateRepoOption = Static<typeof GenerateRepoOptionSchema>

export const GetFilesOptionsSchema = Type.Object(
  {
    files: Type.Optional(
      Type.Array(Type.String(), { description: 'Files is the list of file paths to retrieve' }),
    ),
  },
  { description: 'GetFilesOptions options for retrieving metadate and content of multiple files' },
)

export type GetFilesOptions = Static<typeof GetFilesOptionsSchema>

export const GitBlobResponseSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The content of the git blob (may be base64 encoded)' }),
    ),
    encoding: Type.Optional(
      Type.String({ description: 'The encoding used for the content (e.g., "base64")' }),
    ),
    lfs_oid: Type.Optional(
      Type.String({ description: 'The LFS object ID if this blob is stored in LFS' }),
    ),
    lfs_size: Type.Optional(
      Type.Integer({ description: 'The size of the LFS object if this blob is stored in LFS' }),
    ),
    sha: Type.Optional(Type.String({ description: 'The SHA hash of the git blob' })),
    size: Type.Optional(Type.Integer({ description: 'The size of the git blob in bytes' })),
    url: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL to access this git blob' }),
    ),
  },
  { description: 'GitBlobResponse represents a git blob' },
)

export type GitBlobResponse = Static<typeof GitBlobResponseSchema>

export const GitEntrySchema = Type.Object(
  {
    mode: Type.Optional(Type.String({ description: 'Mode is the file mode (permissions)' })),
    path: Type.Optional(Type.String({ description: 'Path is the file or directory path' })),
    sha: Type.Optional(Type.String({ description: 'SHA is the Git object SHA' })),
    size: Type.Optional(Type.Integer({ description: 'Size is the file size in bytes' })),
    type: Type.Optional(
      Type.String({ description: 'Type indicates if this is a file, directory, or symlink' }),
    ),
    url: Type.Optional(
      Type.String({ format: 'uri', description: 'URL is the API URL for this tree entry' }),
    ),
  },
  { description: 'GitEntry represents a git tree' },
)

export type GitEntry = Static<typeof GitEntrySchema>

export const GitHookSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'Content contains the script content of the hook' }),
    ),
    is_active: Type.Optional(
      Type.Boolean({ description: 'IsActive indicates if the hook is active' }),
    ),
    name: Type.Optional(Type.String({ description: 'Name is the name of the Git hook' })),
  },
  { description: 'GitHook represents a Git repository hook' },
)

export type GitHook = Static<typeof GitHookSchema>

export const GitObjectSchema = Type.Object({
  sha: Type.Optional(Type.String({ description: 'The SHA hash of the Git object' })),
  type: Type.Optional(
    Type.String({ description: 'The type of the Git object (e.g., commit, tag, tree, blob)' }),
  ),
  url: Type.Optional(
    Type.String({ format: 'uri', description: 'The URL to access this Git object' }),
  ),
})

export type GitObject = Static<typeof GitObjectSchema>

export const GitTreeResponseSchema = Type.Object(
  {
    page: Type.Optional(
      Type.Integer({ description: 'Page is the current page number for pagination' }),
    ),
    sha: Type.Optional(Type.String({ description: 'SHA is the tree object SHA' })),
    total_count: Type.Optional(
      Type.Integer({ description: 'TotalCount is the total number of entries in the tree' }),
    ),
    tree: Type.Optional(
      Type.Array(GitEntrySchema, {
        description: 'Entries contains the tree entries (files and directories)',
      }),
    ),
    truncated: Type.Optional(
      Type.Boolean({
        description: 'Truncated indicates if the response was truncated due to size',
      }),
    ),
    url: Type.Optional(
      Type.String({ format: 'uri', description: 'URL is the API URL for this tree' }),
    ),
  },
  { description: 'GitTreeResponse returns a git tree' },
)

export type GitTreeResponse = Static<typeof GitTreeResponseSchema>

export const GitignoreTemplateInfoSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name is the name of the gitignore template' })),
    source: Type.Optional(
      Type.String({ description: 'Source contains the content of the gitignore template' }),
    ),
  },
  { description: 'GitignoreTemplateInfo name and text of a gitignore template' },
)

export type GitignoreTemplateInfo = Static<typeof GitignoreTemplateInfoSchema>

export const HookSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({ description: 'Whether the webhook is active and will be triggered' }),
    ),
    authorization_header: Type.Optional(
      Type.String({ description: 'Authorization header to include in webhook requests' }),
    ),
    branch_filter: Type.Optional(
      Type.String({
        description: 'Branch filter pattern to determine which branches trigger the webhook',
      }),
    ),
    config: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Configuration settings for the webhook',
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the webhook was created',
      }),
    ),
    events: Type.Optional(
      Type.Array(Type.String(), { description: 'List of events that trigger this webhook' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The unique identifier of the webhook' })),
    name: Type.Optional(
      Type.String({ description: 'Optional human-readable name for the webhook' }),
    ),
    type: Type.Optional(
      Type.String({ description: 'The type of the webhook (e.g., gitea, slack, discord)' }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the webhook was last updated',
      }),
    ),
  },
  { description: 'Hook a hook is a web hook when one repository changed' },
)

export type Hook = Static<typeof HookSchema>

export const HookDeliveryRequestSchema = Type.Object(
  {
    body: Type.Optional(Type.String({ description: 'The body sent with the delivery' })),
    headers: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The headers sent with the delivery',
      }),
    ),
    http_method: Type.Optional(
      Type.String({ description: 'The HTTP method used for the delivery' }),
    ),
    url: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL the delivery was sent to' }),
    ),
  },
  { description: 'HookDeliveryRequest represents the request information of a webhook delivery' },
)

export type HookDeliveryRequest = Static<typeof HookDeliveryRequestSchema>

export const HookDeliveryResponseSchema = Type.Object(
  {
    body: Type.Optional(Type.String({ description: 'The body received in the response' })),
    headers: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'The headers received in the response',
      }),
    ),
    status: Type.Optional(Type.Integer({ description: 'The HTTP status code of the response' })),
  },
  { description: 'HookDeliveryResponse represents the response information of a webhook delivery' },
)

export type HookDeliveryResponse = Static<typeof HookDeliveryResponseSchema>

export const HookDeliverySchema = Type.Object(
  {
    delivered_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the delivery was sent',
      }),
    ),
    event_type: Type.Optional(
      Type.String({ description: 'The event type that triggered this delivery' }),
    ),
    is_delivered: Type.Optional(
      Type.Boolean({ description: 'Whether the delivery has been sent' }),
    ),
    is_succeeded: Type.Optional(
      Type.Boolean({ description: 'Whether the delivery was successful (2xx response)' }),
    ),
    request: Type.Optional(HookDeliveryRequestSchema),
    response: Type.Optional(HookDeliveryResponseSchema),
    uuid: Type.Optional(Type.String({ description: 'The unique identifier of the delivery' })),
  },
  { description: 'HookDelivery represents a single delivery attempt for a webhook' },
)

export type HookDelivery = Static<typeof HookDeliverySchema>

export const LabelSchema = Type.Object(
  {
    color: Type.Optional(Type.String({ examples: ['00aabb'] })),
    description: Type.Optional(
      Type.String({
        description: "Description provides additional context about the label's purpose",
      }),
    ),
    exclusive: Type.Optional(Type.Boolean({ examples: [false] })),
    id: Type.Optional(Type.Integer({ description: 'ID is the unique identifier for the label' })),
    is_archived: Type.Optional(Type.Boolean({ examples: [false] })),
    name: Type.Optional(Type.String({ description: 'Name is the display name of the label' })),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'URL is the API endpoint for accessing this label',
      }),
    ),
  },
  { description: 'Label a label to an issue or a pr' },
)

export type Label = Static<typeof LabelSchema>

export const MilestoneSchema = Type.Object(
  {
    closed_at: Type.Optional(Type.String({ format: 'date-time' })),
    closed_issues: Type.Optional(
      Type.Integer({
        description: 'ClosedIssues is the number of closed issues in this milestone',
      }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    description: Type.Optional(
      Type.String({ description: 'Description provides details about the milestone' }),
    ),
    due_on: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(
      Type.Integer({ description: 'ID is the unique identifier for the milestone' }),
    ),
    open_issues: Type.Optional(
      Type.Integer({ description: 'OpenIssues is the number of open issues in this milestone' }),
    ),
    state: Type.Optional(StateTypeSchema),
    title: Type.Optional(Type.String({ description: 'Title is the title of the milestone' })),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { description: 'Milestone is a collection of issues on one repository' },
)

export type Milestone = Static<typeof MilestoneSchema>

export const ProjectSchema = Type.Object(
  {
    card_type: Type.Optional(
      Type.String({ description: 'Card type: "text_only" or "images_and_text"' }),
    ),
    closed_at: Type.Optional(Type.String({ format: 'date-time' })),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    creator: Type.Optional(UserSchema),
    creator_id: Type.Optional(
      Type.Integer({ description: 'Deprecated: use Creator instead', deprecated: true }),
    ),
    description: Type.Optional(Type.String()),
    html_url: Type.Optional(Type.String({ format: 'uri' })),
    id: Type.Optional(Type.Integer()),
    is_closed: Type.Optional(
      Type.Boolean({ description: 'Deprecated: use State instead', deprecated: true }),
    ),
    num_closed_issues: Type.Optional(Type.Integer()),
    num_issues: Type.Optional(Type.Integer()),
    num_open_issues: Type.Optional(Type.Integer()),
    owner_id: Type.Optional(Type.Integer()),
    repo_id: Type.Optional(Type.Integer()),
    state: Type.Optional(StateTypeSchema),
    template_type: Type.Optional(
      Type.String({ description: 'Template type: "none", "basic_kanban" or "bug_triage"' }),
    ),
    title: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.String({ description: 'Project type: "individual", "repository" or "organization"' }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'null only for legacy rows that carry no update timestamp',
      }),
    ),
  },
  {
    description:
      'Projects track issues and pull requests, standalone note cards are not supported.',
  },
)

export type Project = Static<typeof ProjectSchema>

export const PullRequestMetaSchema = Type.Object(
  {
    draft: Type.Optional(Type.Boolean()),
    html_url: Type.Optional(Type.String({ format: 'uri' })),
    merged: Type.Optional(Type.Boolean()),
    merged_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { description: 'PullRequestMeta PR info if an issue is a PR' },
)

export type PullRequestMeta = Static<typeof PullRequestMetaSchema>

export const RepositoryMetaSchema = Type.Object(
  {
    full_name: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    owner: Type.Optional(Type.String()),
  },
  { description: 'RepositoryMeta basic repository information' },
)

export type RepositoryMeta = Static<typeof RepositoryMetaSchema>

export const IssueSchema = Type.Object(
  {
    assets: Type.Optional(Type.Array(AttachmentSchema)),
    assignee: Type.Optional(UserSchema),
    assignees: Type.Optional(Type.Array(UserSchema)),
    body: Type.Optional(Type.String()),
    closed_at: Type.Optional(Type.String({ format: 'date-time' })),
    comments: Type.Optional(Type.Integer()),
    content_version: Type.Optional(
      Type.Integer({ description: 'The version of the issue content for optimistic locking' }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    due_date: Type.Optional(Type.String({ format: 'date-time' })),
    html_url: Type.Optional(Type.String({ format: 'uri' })),
    id: Type.Optional(Type.Integer()),
    is_locked: Type.Optional(Type.Boolean()),
    labels: Type.Optional(Type.Array(LabelSchema)),
    milestone: Type.Optional(MilestoneSchema),
    number: Type.Optional(Type.Integer()),
    pin_order: Type.Optional(Type.Integer()),
    projects: Type.Optional(Type.Array(ProjectSchema)),
    pull_request: Type.Optional(PullRequestMetaSchema),
    ref: Type.Optional(Type.String()),
    repository: Type.Optional(RepositoryMetaSchema),
    state: Type.Optional(StateTypeSchema),
    time_estimate: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    url: Type.Optional(Type.String({ format: 'uri' })),
    user: Type.Optional(UserSchema),
  },
  { description: 'Issue represents an issue in a repository' },
)

export type Issue = Static<typeof IssueSchema>

export const IssueAssigneesOptionSchema = Type.Object(
  { assignees: Type.Optional(Type.Array(Type.String())) },
  { description: 'IssueAssigneesOption options for adding/removing issue assignees' },
)

export type IssueAssigneesOption = Static<typeof IssueAssigneesOptionSchema>

export const IssueConfigContactLinkSchema = Type.Object({
  about: Type.Optional(Type.String()),
  name: Type.Optional(Type.String()),
  url: Type.Optional(Type.String({ format: 'uri' })),
})

export type IssueConfigContactLink = Static<typeof IssueConfigContactLinkSchema>

export const IssueConfigSchema = Type.Object({
  blank_issues_enabled: Type.Optional(Type.Boolean()),
  contact_links: Type.Optional(Type.Array(IssueConfigContactLinkSchema)),
})

export type IssueConfig = Static<typeof IssueConfigSchema>

export const IssueConfigValidationSchema = Type.Object({
  message: Type.Optional(Type.String()),
  valid: Type.Optional(Type.Boolean()),
})

export type IssueConfigValidation = Static<typeof IssueConfigValidationSchema>

export const IssueDeadlineSchema = Type.Object(
  { due_date: Type.Optional(Type.String({ format: 'date-time' })) },
  { description: 'IssueDeadline represents an issue deadline' },
)

export type IssueDeadline = Static<typeof IssueDeadlineSchema>

export const IssueFormFieldSchema = Type.Object(
  {
    attributes: Type.Optional(Type.Record(Type.String(), Type.Any())),
    id: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('markdown'),
        Type.Literal('textarea'),
        Type.Literal('input'),
        Type.Literal('dropdown'),
        Type.Literal('checkboxes'),
      ]),
    ),
    validations: Type.Optional(Type.Record(Type.String(), Type.Any())),
    visible: Type.Optional(Type.Array(Type.Union([Type.Literal('form'), Type.Literal('content')]))),
  },
  { description: 'IssueFormField represents a form field' },
)

export type IssueFormField = Static<typeof IssueFormFieldSchema>

export const IssueLabelsOptionSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          'Labels can be a list of integers representing label IDs\nor a list of strings representing label names.\nIf a repository label and an organization label share a name,\nthe repository label is used.',
      }),
    ),
  },
  { description: 'IssueLabelsOption a collection of labels' },
)

export type IssueLabelsOption = Static<typeof IssueLabelsOptionSchema>

export const IssueMetaSchema = Type.Object(
  {
    index: Type.Optional(Type.Integer()),
    owner: Type.Optional(Type.String({ description: "owner of the issue's repo" })),
    repo: Type.Optional(Type.String()),
  },
  { description: 'IssueMeta basic issue information' },
)

export type IssueMeta = Static<typeof IssueMetaSchema>

export const IssueTemplateStringSliceSchema = Type.Array(Type.String())

export type IssueTemplateStringSlice = Static<typeof IssueTemplateStringSliceSchema>

export const IssueTemplateSchema = Type.Object(
  {
    about: Type.Optional(Type.String()),
    assignees: Type.Optional(IssueTemplateStringSliceSchema),
    body: Type.Optional(Type.Array(IssueFormFieldSchema)),
    content: Type.Optional(Type.String()),
    file_name: Type.Optional(Type.String()),
    labels: Type.Optional(IssueTemplateStringSliceSchema),
    name: Type.Optional(Type.String()),
    ref: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
  },
  { description: 'IssueTemplate represents an issue template for a repository' },
)

export type IssueTemplate = Static<typeof IssueTemplateSchema>

export const LabelTemplateSchema = Type.Object(
  {
    color: Type.Optional(Type.String({ examples: ['00aabb'] })),
    description: Type.Optional(
      Type.String({
        description: "Description provides additional context about the label template's purpose",
      }),
    ),
    exclusive: Type.Optional(Type.Boolean({ examples: [false] })),
    name: Type.Optional(
      Type.String({ description: 'Name is the display name of the label template' }),
    ),
  },
  { description: 'LabelTemplate info of a Label template' },
)

export type LabelTemplate = Static<typeof LabelTemplateSchema>

export const LicenseTemplateInfoSchema = Type.Object(
  {
    body: Type.Optional(Type.String({ description: 'Body contains the full text of the license' })),
    implementation: Type.Optional(
      Type.String({ description: 'Implementation contains license implementation details' }),
    ),
    key: Type.Optional(
      Type.String({ description: 'Key is the unique identifier for the license template' }),
    ),
    name: Type.Optional(Type.String({ description: 'Name is the display name of the license' })),
    url: Type.Optional(
      Type.String({ format: 'uri', description: 'URL is the reference URL for the license' }),
    ),
  },
  { description: 'LicensesInfo contains information about a License' },
)

export type LicenseTemplateInfo = Static<typeof LicenseTemplateInfoSchema>

export const LicensesTemplateListEntrySchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({ description: 'Key is the unique identifier for the license template' }),
    ),
    name: Type.Optional(Type.String({ description: 'Name is the display name of the license' })),
    url: Type.Optional(
      Type.String({ format: 'uri', description: 'URL is the reference URL for the license' }),
    ),
  },
  { description: 'LicensesListEntry is used for the API' },
)

export type LicensesTemplateListEntry = Static<typeof LicensesTemplateListEntrySchema>

export const LockIssueOptionSchema = Type.Object(
  { lock_reason: Type.Optional(Type.String()) },
  { description: 'LockIssueOption options to lock an issue' },
)

export type LockIssueOption = Static<typeof LockIssueOptionSchema>

export const MarkdownOptionSchema = Type.Object(
  {
    Context: Type.Optional(
      Type.String({
        description:
          'URL path for rendering issue, media and file links\nExpected format: /subpath/{user}/{repo}/src/{branch, commit, tag}/{identifier/path}/{file/dir}',
      }),
    ),
    Mode: Type.Optional(
      Type.String({ description: 'Mode to render (markdown, comment, wiki, file)' }),
    ),
    Text: Type.Optional(Type.String({ description: 'Text markdown to render' })),
    Wiki: Type.Optional(
      Type.Boolean({ description: 'Is it a wiki page? (use mode=wiki instead)' }),
    ),
  },
  { description: 'MarkdownOption markdown options' },
)

export type MarkdownOption = Static<typeof MarkdownOptionSchema>

export const MarkupOptionSchema = Type.Object(
  {
    Context: Type.Optional(
      Type.String({
        description:
          'URL path for rendering issue, media and file links\nExpected format: /subpath/{user}/{repo}/src/{branch, commit, tag}/{identifier/path}/{file/dir}',
      }),
    ),
    FilePath: Type.Optional(
      Type.String({ description: 'File path for detecting extension in file mode' }),
    ),
    Mode: Type.Optional(
      Type.String({ description: 'Mode to render (markdown, comment, wiki, file)' }),
    ),
    Text: Type.Optional(Type.String({ description: 'Text markup to render' })),
    Wiki: Type.Optional(
      Type.Boolean({ description: 'Is it a wiki page? (use mode=wiki instead)' }),
    ),
  },
  { description: 'MarkupOption markup options' },
)

export type MarkupOption = Static<typeof MarkupOptionSchema>

export const MergePullRequestOptionSchema = Type.Object(
  {
    delete_branch_after_merge: Type.Optional(Type.Boolean()),
    do: Type.Union([
      Type.Literal('merge'),
      Type.Literal('rebase'),
      Type.Literal('rebase-merge'),
      Type.Literal('squash'),
      Type.Literal('fast-forward-only'),
      Type.Literal('manually-merged'),
    ]),
    force_merge: Type.Optional(Type.Boolean()),
    head_commit_id: Type.Optional(Type.String()),
    merge_commit_id: Type.Optional(Type.String()),
    merge_message_field: Type.Optional(Type.String()),
    merge_title_field: Type.Optional(Type.String()),
    merge_when_checks_succeed: Type.Optional(
      Type.Boolean({
        description:
          'Merge once branch protection requirements like required status checks and approvals are met. Other checks are not awaited.',
      }),
    ),
  },
  { description: 'MergePullRequestForm form for merging Pull Request' },
)

export type MergePullRequestOption = Static<typeof MergePullRequestOptionSchema>

export const MergeQueueEntrySchema = Type.Object(
  {
    base_branch: Type.Optional(Type.String({ description: 'Branch the pull request merges into' })),
    enqueued_at: Type.Optional(Type.String({ format: 'date-time' })),
    enqueuer: Type.Optional(UserSchema),
    head_sha: Type.Optional(
      Type.String({ description: 'Head commit of the pull request when it was added' }),
    ),
    jump: Type.Optional(
      Type.Boolean({ description: 'Whether the pull request jumped to the front of the queue' }),
    ),
    merge_group_head_ref: Type.Optional(
      Type.String({ description: 'Ref of the queue commit, empty until it is built' }),
    ),
    merge_group_head_sha: Type.Optional(
      Type.String({
        description: 'Queue commit testing the pull request, empty until it is built',
      }),
    ),
    position: Type.Optional(Type.Integer({ description: 'Position in the queue, starting at 1' })),
    pull_request_index: Type.Optional(Type.Integer({ description: 'Index of the pull request' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('queued'),
          Type.Literal('awaiting_checks'),
          Type.Literal('mergeable'),
          Type.Literal('unmergeable'),
        ],
        { description: 'queued, awaiting_checks, mergeable or unmergeable' },
      ),
    ),
  },
  { description: 'MergeQueueEntry is a pull request waiting in a merge queue' },
)

export type MergeQueueEntry = Static<typeof MergeQueueEntrySchema>

export const MergeUpstreamRequestSchema = Type.Object({
  branch: Type.Optional(Type.String()),
  ff_only: Type.Optional(Type.Boolean()),
})

export type MergeUpstreamRequest = Static<typeof MergeUpstreamRequestSchema>

export const MergeUpstreamResponseSchema = Type.Object({ merge_type: Type.Optional(Type.String()) })

export type MergeUpstreamResponse = Static<typeof MergeUpstreamResponseSchema>

export const MigrateRepoOptionsSchema = Type.Object(
  {
    auth_password: Type.Optional(Type.String()),
    auth_token: Type.Optional(Type.String()),
    auth_username: Type.Optional(Type.String()),
    aws_access_key_id: Type.Optional(Type.String()),
    aws_secret_access_key: Type.Optional(Type.String()),
    clone_addr: Type.String(),
    description: Type.Optional(Type.String()),
    issues: Type.Optional(Type.Boolean()),
    labels: Type.Optional(Type.Boolean()),
    lfs: Type.Optional(Type.Boolean()),
    lfs_endpoint: Type.Optional(Type.String()),
    milestones: Type.Optional(Type.Boolean()),
    mirror: Type.Optional(Type.Boolean()),
    mirror_interval: Type.Optional(Type.String()),
    private: Type.Optional(Type.Boolean()),
    pull_requests: Type.Optional(Type.Boolean()),
    releases: Type.Optional(Type.Boolean()),
    repo_name: Type.String(),
    repo_owner: Type.Optional(
      Type.String({
        description:
          "the organization's name or individual user's name who will own the migrated repository",
      }),
    ),
    service: Type.Optional(
      Type.Union([
        Type.Literal('git'),
        Type.Literal('github'),
        Type.Literal('gitea'),
        Type.Literal('gitlab'),
        Type.Literal('gogs'),
        Type.Literal('onedev'),
        Type.Literal('gitbucket'),
        Type.Literal('codebase'),
        Type.Literal('codecommit'),
        Type.Literal('bitbucketserver'),
        Type.Literal('forgejo'),
        Type.Literal('bitbucket'),
      ]),
    ),
    uid: Type.Optional(
      Type.Integer({
        description: 'deprecated (only for backwards compatibility, use repo_owner instead)',
        deprecated: true,
      }),
    ),
    wiki: Type.Optional(Type.Boolean()),
  },
  {
    description:
      "MigrateRepoOptions options for migrating repository's\nthis is used to interact with api v1",
  },
)

export type MigrateRepoOptions = Static<typeof MigrateRepoOptionsSchema>

export const MoveProjectColumnsOptionSchema = Type.Object(
  {
    column_ids: Type.Array(Type.Integer(), {
      description: 'Every column ID of the project, in the desired left-to-right order',
    }),
  },
  { description: "MoveProjectColumnsOption represents options for reordering a project's columns" },
)

export type MoveProjectColumnsOption = Static<typeof MoveProjectColumnsOptionSchema>

export const MoveProjectIssueOptionSchema = Type.Object(
  {
    column_id: Type.Integer({ description: 'Target column to move the issue into' }),
    sorting: Type.Optional(
      Type.Integer({
        description:
          'Position within the column, ascending. Omit to append. Negative values sort above\nthe rest, equal values are ordered newest first.',
      }),
    ),
  },
  { description: 'MoveProjectIssueOption represents options for moving an issue between columns' },
)

export type MoveProjectIssueOption = Static<typeof MoveProjectIssueOptionSchema>

export const NewIssuePinsAllowedSchema = Type.Object(
  { issues: Type.Optional(Type.Boolean()), pull_requests: Type.Optional(Type.Boolean()) },
  {
    description:
      'NewIssuePinsAllowed represents an API response that says if new Issue Pins are allowed',
  },
)

export type NewIssuePinsAllowed = Static<typeof NewIssuePinsAllowedSchema>

export const NoteSchema = Type.Object(
  {
    commit: Type.Optional(CommitSchema),
    message: Type.Optional(Type.String({ description: 'The content message of the git note' })),
  },
  { description: 'Note contains information related to a git note' },
)

export type Note = Static<typeof NoteSchema>

export const NotificationCountSchema = Type.Object(
  {
    new: Type.Optional(Type.Integer({ description: 'New is the number of unread notifications' })),
  },
  { description: 'NotificationCount number of unread notifications' },
)

export type NotificationCount = Static<typeof NotificationCountSchema>

export const NotificationSubjectSchema = Type.Object(
  {
    html_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'HTMLURL is the web URL for the notification subject',
      }),
    ),
    latest_comment_html_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'LatestCommentHTMLURL is the web URL for the latest comment',
      }),
    ),
    latest_comment_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'LatestCommentURL is the API URL for the latest comment',
      }),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('open'), Type.Literal('closed'), Type.Literal('merged')], {
        description: 'State indicates the current state of the notification subject',
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'Title is the title of the notification subject' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('Issue'),
          Type.Literal('Pull'),
          Type.Literal('Commit'),
          Type.Literal('Repository'),
        ],
        { description: 'Type indicates the type of the notification subject' },
      ),
    ),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'URL is the API URL for the notification subject',
      }),
    ),
  },
  { description: 'NotificationSubject contains the notification subject (Issue/Pull/Commit)' },
)

export type NotificationSubject = Static<typeof NotificationSubjectSchema>

export const NotificationThreadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'ID is the unique identifier for the notification thread' }),
    ),
    pinned: Type.Optional(
      Type.Boolean({ description: 'Pinned indicates if the notification is pinned' }),
    ),
    repository: Type.Optional(RepositorySchema),
    subject: Type.Optional(NotificationSubjectSchema),
    unread: Type.Optional(
      Type.Boolean({ description: 'Unread indicates if the notification has been read' }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'UpdatedAt is the time when the notification was last updated',
      }),
    ),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'URL is the API URL for this notification thread',
      }),
    ),
  },
  { description: 'NotificationThread expose Notification on API' },
)

export type NotificationThread = Static<typeof NotificationThreadSchema>

export const OAuth2ApplicationSchema = Type.Object({
  client_id: Type.Optional(Type.String({ description: 'The client ID of the OAuth2 application' })),
  client_secret: Type.Optional(
    Type.String({ description: 'The client secret of the OAuth2 application' }),
  ),
  confidential_client: Type.Optional(
    Type.Boolean({ description: 'Whether the client is confidential' }),
  ),
  created: Type.Optional(
    Type.String({
      format: 'date-time',
      description: 'The timestamp when the application was created',
    }),
  ),
  id: Type.Optional(
    Type.Integer({ description: 'The unique identifier of the OAuth2 application' }),
  ),
  name: Type.Optional(Type.String({ description: 'The name of the OAuth2 application' })),
  redirect_uris: Type.Optional(
    Type.Array(Type.String(), { description: 'The list of allowed redirect URIs' }),
  ),
  skip_secondary_authorization: Type.Optional(
    Type.Boolean({ description: 'Whether to skip secondary authorization' }),
  ),
})

export type OAuth2Application = Static<typeof OAuth2ApplicationSchema>

export const OrganizationPermissionsSchema = Type.Object(
  {
    can_create_repository: Type.Optional(
      Type.Boolean({ description: 'Whether the user can create repositories in the organization' }),
    ),
    can_read: Type.Optional(
      Type.Boolean({ description: 'Whether the user can read the organization' }),
    ),
    can_write: Type.Optional(
      Type.Boolean({ description: 'Whether the user can write to the organization' }),
    ),
    is_admin: Type.Optional(
      Type.Boolean({ description: 'Whether the user is an admin of the organization' }),
    ),
    is_owner: Type.Optional(
      Type.Boolean({ description: 'Whether the user is an owner of the organization' }),
    ),
  },
  { description: 'OrganizationPermissions list different users permissions on an organization' },
)

export type OrganizationPermissions = Static<typeof OrganizationPermissionsSchema>

export const PRBranchInfoSchema = Type.Object(
  {
    label: Type.Optional(Type.String({ description: 'The display name of the branch' })),
    ref: Type.Optional(Type.String({ description: 'The git reference of the branch' })),
    repo: Type.Optional(RepositorySchema),
    repo_id: Type.Optional(
      Type.Integer({ description: 'The unique identifier of the repository' }),
    ),
    sha: Type.Optional(Type.String({ description: 'The commit SHA of the branch head' })),
  },
  { description: 'PRBranchInfo information about a branch' },
)

export type PRBranchInfo = Static<typeof PRBranchInfoSchema>

export const PackageSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the package was created',
      }),
    ),
    creator: Type.Optional(UserSchema),
    html_url: Type.Optional(
      Type.String({ format: 'uri', description: 'The HTML URL to view the package' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The unique identifier of the package' })),
    name: Type.Optional(Type.String({ description: 'The name of the package' })),
    owner: Type.Optional(UserSchema),
    repository: Type.Optional(RepositorySchema),
    type: Type.Optional(
      Type.String({ description: 'The type of the package (e.g., npm, maven, docker)' }),
    ),
    version: Type.Optional(Type.String({ description: 'The version of the package' })),
  },
  { description: 'Package represents a package' },
)

export type Package = Static<typeof PackageSchema>

export const PackageFileSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The unique identifier of the package file' })),
    md5: Type.Optional(Type.String({ description: 'The MD5 hash of the package file' })),
    name: Type.Optional(Type.String({ description: 'The name of the package file' })),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The type specific properties locating the package file, e.g. the distribution and component of a Debian package',
      }),
    ),
    sha1: Type.Optional(Type.String({ description: 'The SHA1 hash of the package file' })),
    sha256: Type.Optional(Type.String({ description: 'The SHA256 hash of the package file' })),
    sha512: Type.Optional(Type.String({ description: 'The SHA512 hash of the package file' })),
    size: Type.Optional(Type.Integer({ description: 'The size of the package file in bytes' })),
  },
  { description: 'PackageFile represents a package file' },
)

export type PackageFile = Static<typeof PackageFileSchema>

export const ProjectColumnSchema = Type.Object(
  {
    color: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    creator: Type.Optional(UserSchema),
    default: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.Integer()),
    project_id: Type.Optional(Type.Integer()),
    sorting: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.String()),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'null only for legacy rows that carry no update timestamp',
      }),
    ),
  },
  { description: 'ProjectColumn represents a project column (board)' },
)

export type ProjectColumn = Static<typeof ProjectColumnSchema>

export const ProjectWorkflowSchema = Type.Object(
  {
    actions: Type.Optional(ProjectWorkflowActionsSchema),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    enabled: Type.Optional(Type.Boolean()),
    event: Type.Optional(
      Type.String({
        description:
          'one of item_added_to_project, item_removed_from_project, item_reopened, item_closed, item_column_changed,\ncode_changes_requested, code_review_approved, pull_request_merged',
      }),
    ),
    filters: Type.Optional(ProjectWorkflowFiltersSchema),
    id: Type.Optional(Type.Integer()),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { description: 'ProjectWorkflow represents a project workflow' },
)

export type ProjectWorkflow = Static<typeof ProjectWorkflowSchema>

export const PublicKeySchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Created is the time when the key was added',
      }),
    ),
    fingerprint: Type.Optional(
      Type.String({ description: "Fingerprint is the key's fingerprint" }),
    ),
    id: Type.Optional(
      Type.Integer({ description: 'ID is the unique identifier for the public key' }),
    ),
    key: Type.Optional(
      Type.String({ description: 'Key contains the actual SSH public key content' }),
    ),
    key_type: Type.Optional(
      Type.String({ description: 'KeyType indicates the type of the SSH key' }),
    ),
    last_used_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Updated is the time when the key was last used',
      }),
    ),
    read_only: Type.Optional(
      Type.Boolean({ description: 'ReadOnly indicates if the key has read-only access' }),
    ),
    title: Type.Optional(
      Type.String({ description: 'Title is the human-readable name for the key' }),
    ),
    url: Type.Optional(
      Type.String({ format: 'uri', description: 'URL is the API URL for this key' }),
    ),
    user: Type.Optional(UserSchema),
  },
  { description: 'PublicKey publickey is a user key to push code to repository' },
)

export type PublicKey = Static<typeof PublicKeySchema>

export const PullRequestAutoMergeSchema = Type.Object(
  {
    commit_message: Type.Optional(
      Type.String({ description: 'The message of the resulting merge commit' }),
    ),
    commit_title: Type.Optional(
      Type.String({ description: 'The title of the resulting merge commit' }),
    ),
    enabled_by: Type.Optional(UserSchema),
    merge_method: Type.Optional(
      Type.String({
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

export type PullRequestAutoMerge = Static<typeof PullRequestAutoMergeSchema>

export const PullRequestSchema = Type.Object(
  {
    additions: Type.Optional(
      Type.Integer({ description: 'The number of lines added in the pull request' }),
    ),
    allow_maintainer_edit: Type.Optional(
      Type.Boolean({ description: 'Whether maintainers can edit the pull request' }),
    ),
    assignee: Type.Optional(UserSchema),
    assignees: Type.Optional(
      Type.Array(UserSchema, { description: 'The list of users assigned to the pull request' }),
    ),
    auto_merge: Type.Optional(PullRequestAutoMergeSchema),
    base: Type.Optional(PRBranchInfoSchema),
    body: Type.Optional(Type.String({ description: 'The description body of the pull request' })),
    changed_files: Type.Optional(
      Type.Integer({ description: 'The number of files changed in the pull request' }),
    ),
    closed_at: Type.Optional(Type.String({ format: 'date-time' })),
    comments: Type.Optional(
      Type.Integer({ description: 'The number of comments on the pull request' }),
    ),
    content_version: Type.Optional(
      Type.Integer({
        description: 'The version of the pull request content for optimistic locking',
      }),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    deletions: Type.Optional(
      Type.Integer({ description: 'The number of lines deleted in the pull request' }),
    ),
    diff_url: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL to download the diff patch' }),
    ),
    draft: Type.Optional(Type.Boolean({ description: 'Whether the pull request is a draft' })),
    due_date: Type.Optional(Type.String({ format: 'date-time' })),
    head: Type.Optional(PRBranchInfoSchema),
    html_url: Type.Optional(
      Type.String({ format: 'uri', description: 'The HTML URL to view the pull request' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The unique identifier of the pull request' })),
    is_locked: Type.Optional(
      Type.Boolean({ description: 'Whether the pull request conversation is locked' }),
    ),
    labels: Type.Optional(
      Type.Array(LabelSchema, { description: 'The labels attached to the pull request' }),
    ),
    merge_base: Type.Optional(Type.String({ description: 'The merge base commit SHA' })),
    merge_commit_sha: Type.Optional(Type.String({ description: 'The SHA of the merge commit' })),
    mergeable: Type.Optional(
      Type.Boolean({ description: 'Whether the pull request can be merged' }),
    ),
    merged: Type.Optional(
      Type.Boolean({ description: 'Whether the pull request has been merged' }),
    ),
    merged_at: Type.Optional(Type.String({ format: 'date-time' })),
    merged_by: Type.Optional(UserSchema),
    milestone: Type.Optional(MilestoneSchema),
    number: Type.Optional(Type.Integer({ description: 'The pull request number' })),
    patch_url: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL to download the patch file' }),
    ),
    pin_order: Type.Optional(Type.Integer({ description: 'The pin order for the pull request' })),
    requested_reviewers: Type.Optional(
      Type.Array(UserSchema, { description: 'The users requested to review the pull request' }),
    ),
    requested_reviewers_teams: Type.Optional(
      Type.Array(TeamSchema, { description: 'The teams requested to review the pull request' }),
    ),
    review_comments: Type.Optional(
      Type.Integer({
        description:
          'number of review comments made on the diff of a PR review (not including comments on commits or issues in a PR)',
      }),
    ),
    state: Type.Optional(StateTypeSchema),
    title: Type.Optional(Type.String({ description: 'The title of the pull request' })),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    url: Type.Optional(
      Type.String({ format: 'uri', description: 'The API URL of the pull request' }),
    ),
    user: Type.Optional(UserSchema),
  },
  { description: 'PullRequest represents a pull request' },
)

export type PullRequest = Static<typeof PullRequestSchema>

export const PullReviewSchema = Type.Object(
  {
    body: Type.Optional(Type.String()),
    comments_count: Type.Optional(Type.Integer()),
    commit_id: Type.Optional(Type.String()),
    dismissed: Type.Optional(Type.Boolean()),
    html_url: Type.Optional(
      Type.String({ format: 'uri', description: 'HTMLURL is the web URL for viewing the review' }),
    ),
    id: Type.Optional(Type.Integer()),
    official: Type.Optional(Type.Boolean()),
    pull_request_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'HTMLPullURL is the web URL for the pull request',
      }),
    ),
    stale: Type.Optional(Type.Boolean()),
    state: Type.Optional(ReviewStateTypeSchema),
    submitted_at: Type.Optional(Type.String({ format: 'date-time' })),
    team: Type.Optional(TeamSchema),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    user: Type.Optional(UserSchema),
  },
  { description: 'PullReview represents a pull request review' },
)

export type PullReview = Static<typeof PullReviewSchema>

export const PullReviewCommentSchema = Type.Object(
  {
    body: Type.Optional(Type.String()),
    commit_id: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    diff_hunk: Type.Optional(Type.String()),
    html_url: Type.Optional(Type.String({ format: 'uri' })),
    id: Type.Optional(Type.Integer()),
    original_commit_id: Type.Optional(Type.String()),
    original_position: Type.Optional(Type.Integer()),
    path: Type.Optional(Type.String()),
    position: Type.Optional(Type.Integer()),
    pull_request_review_id: Type.Optional(Type.Integer()),
    pull_request_url: Type.Optional(Type.String({ format: 'uri' })),
    resolver: Type.Optional(UserSchema),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    user: Type.Optional(UserSchema),
  },
  { description: 'PullReviewComment represents a comment on a pull request review' },
)

export type PullReviewComment = Static<typeof PullReviewCommentSchema>

export const PullReviewRequestOptionsSchema = Type.Object(
  {
    reviewers: Type.Optional(Type.Array(Type.String())),
    team_reviewers: Type.Optional(Type.Array(Type.String())),
  },
  {
    description:
      'PullReviewRequestOptions are options to add or remove pull request review requests',
  },
)

export type PullReviewRequestOptions = Static<typeof PullReviewRequestOptionsSchema>

export const PushMirrorSchema = Type.Object(
  {
    created: Type.Optional(Type.String({ format: 'date-time' })),
    interval: Type.Optional(
      Type.String({ description: 'The sync interval for automatic updates' }),
    ),
    last_error: Type.Optional(
      Type.String({ description: 'The last error message encountered during sync' }),
    ),
    last_update: Type.Optional(Type.String({ format: 'date-time' })),
    remote_address: Type.Optional(
      Type.String({ description: 'The remote repository URL being mirrored to' }),
    ),
    remote_name: Type.Optional(
      Type.String({ description: 'The name of the remote in the git configuration' }),
    ),
    repo_name: Type.Optional(Type.String({ description: 'The name of the source repository' })),
    sync_on_commit: Type.Optional(Type.Boolean({ description: 'Whether to sync on every commit' })),
  },
  { description: 'PushMirror represents information of a push mirror' },
)

export type PushMirror = Static<typeof PushMirrorSchema>

export const ReactionSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The reaction content (e.g., emoji or reaction type)' }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the reaction was created',
      }),
    ),
    user: Type.Optional(UserSchema),
  },
  { description: 'Reaction contain one reaction' },
)

export type Reaction = Static<typeof ReactionSchema>

export const ReferenceSchema = Type.Object({
  object: Type.Optional(GitObjectSchema),
  ref: Type.Optional(
    Type.String({ description: 'The name of the Git reference (e.g., refs/heads/main)' }),
  ),
  url: Type.Optional(
    Type.String({ format: 'uri', description: 'The URL to access this Git reference' }),
  ),
})

export type Reference = Static<typeof ReferenceSchema>

export const ReleaseSchema = Type.Object(
  {
    assets: Type.Optional(
      Type.Array(AttachmentSchema, { description: 'The files attached to the release' }),
    ),
    author: Type.Optional(UserSchema),
    body: Type.Optional(Type.String({ description: 'The release notes or description' })),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    draft: Type.Optional(Type.Boolean({ description: 'Whether the release is a draft' })),
    html_url: Type.Optional(
      Type.String({ format: 'uri', description: 'The HTML URL to view the release' }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The unique identifier of the release' })),
    name: Type.Optional(Type.String({ description: 'The display title of the release' })),
    prerelease: Type.Optional(Type.Boolean({ description: 'Whether the release is a prerelease' })),
    published_at: Type.Optional(Type.String({ format: 'date-time' })),
    tag_name: Type.Optional(
      Type.String({ description: 'The name of the git tag associated with the release' }),
    ),
    tarball_url: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL to download the tarball archive' }),
    ),
    target_commitish: Type.Optional(
      Type.String({ description: 'The target commitish for the release' }),
    ),
    upload_url: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL template for uploading release assets' }),
    ),
    url: Type.Optional(Type.String({ format: 'uri', description: 'The API URL of the release' })),
    zipball_url: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL to download the zip archive' }),
    ),
  },
  { description: 'Release represents a repository release' },
)

export type Release = Static<typeof ReleaseSchema>

export const RenameBranchRepoOptionSchema = Type.Object(
  { name: Type.String({ description: 'New branch name' }) },
  { description: 'RenameBranchRepoOption options when renaming a branch in a repository' },
)

export type RenameBranchRepoOption = Static<typeof RenameBranchRepoOptionSchema>

export const RenameOrgOptionSchema = Type.Object(
  {
    new_name: Type.String({
      description: 'New username for this org. This name cannot be in use yet by any other user.',
    }),
  },
  { description: 'RenameOrgOption options when renaming an organization' },
)

export type RenameOrgOption = Static<typeof RenameOrgOptionSchema>

export const RenameUserOptionSchema = Type.Object(
  {
    new_username: Type.String({
      description: 'New username for this user. This name cannot be in use yet by any other user.',
    }),
  },
  { description: 'RenameUserOption options when renaming a user' },
)

export type RenameUserOption = Static<typeof RenameUserOptionSchema>

export const RepoCollaboratorPermissionSchema = Type.Object(
  {
    permission: Type.Optional(AccessLevelNameSchema),
    role_name: Type.Optional(
      Type.String({ description: 'RoleName is the name of the permission role' }),
    ),
    user: Type.Optional(UserSchema),
  },
  { description: 'RepoCollaboratorPermission to get repository permission for a collaborator' },
)

export type RepoCollaboratorPermission = Static<typeof RepoCollaboratorPermissionSchema>

export const RepoTopicOptionsSchema = Type.Object(
  { topics: Type.Optional(Type.Array(Type.String(), { description: 'list of topic names' })) },
  { description: 'RepoTopicOptions a collection of repo topic names' },
)

export type RepoTopicOptions = Static<typeof RepoTopicOptionsSchema>

export const RunDetailsSchema = Type.Object(
  {
    html_url: Type.Optional(Type.String({ format: 'uri' })),
    run_url: Type.Optional(Type.String({ format: 'uri' })),
    workflow_run_id: Type.Optional(Type.Integer()),
  },
  { description: 'RunDetails returns workflow_dispatch runid and url' },
)

export type RunDetails = Static<typeof RunDetailsSchema>

export const SearchResultsSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(RepositorySchema, { description: 'Data contains the repository search results' }),
    ),
    ok: Type.Optional(Type.Boolean({ description: 'OK indicates if the search was successful' })),
  },
  { description: 'SearchResults results of a successful search' },
)

export type SearchResults = Static<typeof SearchResultsSchema>

export const SecretSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    description: Type.Optional(Type.String({ description: "the secret's description" })),
    name: Type.Optional(Type.String({ description: "the secret's name" })),
  },
  { description: 'Secret represents a secret' },
)

export type Secret = Static<typeof SecretSchema>

export const ServerVersionSchema = Type.Object(
  { version: Type.Optional(Type.String({ description: 'Version is the server version string' })) },
  { description: 'ServerVersion wraps the version of the server' },
)

export type ServerVersion = Static<typeof ServerVersionSchema>

export const StopWatchSchema = Type.Object(
  {
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Created is the time when the stopwatch was started',
      }),
    ),
    duration: Type.Optional(
      Type.String({ description: 'Duration is a human-readable duration string' }),
    ),
    issue_index: Type.Optional(
      Type.Integer({ description: 'IssueIndex is the index number of the associated issue' }),
    ),
    issue_title: Type.Optional(
      Type.String({ description: 'IssueTitle is the title of the associated issue' }),
    ),
    repo_name: Type.Optional(
      Type.String({ description: 'RepoName is the name of the repository' }),
    ),
    repo_owner_name: Type.Optional(
      Type.String({ description: 'RepoOwnerName is the name of the repository owner' }),
    ),
    seconds: Type.Optional(
      Type.Integer({ description: 'Seconds is the total elapsed time in seconds' }),
    ),
  },
  { description: 'StopWatch represent a running stopwatch' },
)

export type StopWatch = Static<typeof StopWatchSchema>

export const SubmitPullReviewOptionsSchema = Type.Object(
  { body: Type.Optional(Type.String()), event: Type.Optional(ReviewStateTypeSchema) },
  { description: 'SubmitPullReviewOptions are options to submit a pending pull request review' },
)

export type SubmitPullReviewOptions = Static<typeof SubmitPullReviewOptionsSchema>

export const TagSchema = Type.Object(
  {
    commit: Type.Optional(CommitMetaSchema),
    id: Type.Optional(Type.String({ description: 'The ID (SHA) of the tag' })),
    message: Type.Optional(Type.String({ description: 'The message associated with the tag' })),
    name: Type.Optional(Type.String({ description: 'The name of the tag' })),
    tarball_url: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL to download the tarball archive' }),
    ),
    zipball_url: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL to download the zipball archive' }),
    ),
  },
  { description: 'Tag represents a repository tag' },
)

export type Tag = Static<typeof TagSchema>

export const TagProtectionSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the tag protection was created',
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The unique identifier of the tag protection' })),
    name_pattern: Type.Optional(
      Type.String({ description: 'The pattern to match tag names for protection' }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the tag protection was last updated',
      }),
    ),
    whitelist_teams: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of team names allowed to create/delete protected tags',
      }),
    ),
    whitelist_usernames: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of usernames allowed to create/delete protected tags',
      }),
    ),
  },
  { description: 'TagProtection represents a tag protection' },
)

export type TagProtection = Static<typeof TagProtectionSchema>

export const TimeStampSchema = Type.Integer({ description: 'TimeStamp defines a timestamp' })

export type TimeStamp = Static<typeof TimeStampSchema>

export const TrackedTimeSchema = Type.Object(
  {
    created: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(
      Type.Integer({ description: 'ID is the unique identifier for the tracked time entry' }),
    ),
    issue: Type.Optional(IssueSchema),
    issue_id: Type.Optional(
      Type.Integer({
        description: 'deprecated (only for backwards compatibility)',
        deprecated: true,
      }),
    ),
    time: Type.Optional(Type.Integer({ description: 'Time in seconds' })),
    user_id: Type.Optional(
      Type.Integer({
        description: 'deprecated (only for backwards compatibility)',
        deprecated: true,
      }),
    ),
    user_name: Type.Optional(Type.String({ description: 'username of the user' })),
  },
  { description: 'TrackedTime worked time for an issue / pr' },
)

export type TrackedTime = Static<typeof TrackedTimeSchema>

export const TimelineCommentSchema = Type.Object(
  {
    assignee: Type.Optional(UserSchema),
    assignee_team: Type.Optional(TeamSchema),
    body: Type.Optional(Type.String({ description: 'Body contains the timeline event content' })),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    dependent_issue: Type.Optional(IssueSchema),
    html_url: Type.Optional(
      Type.String({ format: 'uri', description: 'HTMLURL is the web URL for viewing the comment' }),
    ),
    id: Type.Optional(
      Type.Integer({ description: 'ID is the unique identifier for the timeline comment' }),
    ),
    issue_url: Type.Optional(
      Type.String({ format: 'uri', description: 'IssueURL is the API URL for the issue' }),
    ),
    label: Type.Optional(LabelSchema),
    milestone: Type.Optional(MilestoneSchema),
    new_ref: Type.Optional(Type.String()),
    new_title: Type.Optional(Type.String()),
    old_milestone: Type.Optional(MilestoneSchema),
    old_project_id: Type.Optional(Type.Integer()),
    old_ref: Type.Optional(Type.String()),
    old_title: Type.Optional(Type.String()),
    project_id: Type.Optional(Type.Integer()),
    pull_request_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'PRURL is the API URL for the pull request (if applicable)',
      }),
    ),
    ref_action: Type.Optional(Type.String()),
    ref_comment: Type.Optional(CommentSchema),
    ref_commit_sha: Type.Optional(
      Type.String({ description: 'commit SHA where issue/PR was referenced' }),
    ),
    ref_issue: Type.Optional(IssueSchema),
    removed_assignee: Type.Optional(
      Type.Boolean({ description: 'whether the assignees were removed or added' }),
    ),
    resolve_doer: Type.Optional(UserSchema),
    review_id: Type.Optional(Type.Integer()),
    tracked_time: Type.Optional(TrackedTimeSchema),
    type: Type.Optional(Type.String({ description: 'Type indicates the type of timeline event' })),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    user: Type.Optional(UserSchema),
  },
  {
    description:
      'TimelineComment represents a timeline comment (comment of any type) on a commit or issue',
  },
)

export type TimelineComment = Static<typeof TimelineCommentSchema>

export const TopicResponseSchema = Type.Object(
  {
    created: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the topic was created',
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'The unique identifier of the topic' })),
    repo_count: Type.Optional(
      Type.Integer({ description: 'The number of repositories using this topic' }),
    ),
    topic_name: Type.Optional(Type.String({ description: 'The name of the topic' })),
    updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the topic was last updated',
      }),
    ),
  },
  { description: 'TopicResponse for returning topics' },
)

export type TopicResponse = Static<typeof TopicResponseSchema>

export const TopicListResponseSchema = Type.Object(
  { topics: Type.Optional(Type.Array(TopicResponseSchema)) },
  { description: 'TopicListResponse returns a list of TopicResponse' },
)

export type TopicListResponse = Static<typeof TopicListResponseSchema>

export const TopicNameSchema = Type.Object(
  { topics: Type.Optional(Type.Array(Type.String(), { description: 'List of topic names' })) },
  { description: 'TopicName a list of repo topic names' },
)

export type TopicName = Static<typeof TopicNameSchema>

export const TransferRepoOptionSchema = Type.Object(
  {
    new_owner: Type.String(),
    team_ids: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'ID of the team or teams to add to the repository. Teams can only be added to organization-owned repositories.',
      }),
    ),
  },
  { description: "TransferRepoOption options when transfer a repository's ownership" },
)

export type TransferRepoOption = Static<typeof TransferRepoOptionSchema>

export const UpdateBranchProtectionPrioriesSchema = Type.Object(
  { ids: Type.Optional(Type.Array(Type.Integer())) },
  {
    description:
      'UpdateBranchProtectionPriories a list to update the branch protection rule priorities',
  },
)

export type UpdateBranchProtectionPriories = Static<typeof UpdateBranchProtectionPrioriesSchema>

export const UpdateBranchRepoOptionSchema = Type.Object(
  {
    force: Type.Optional(
      Type.Boolean({ description: 'Force update even if the change is not a fast-forward' }),
    ),
    new_commit_id: Type.String({
      description: 'New commit SHA (or any ref) the branch should point to',
    }),
    old_commit_id: Type.Optional(
      Type.String({
        description:
          'Expected old commit SHA of the branch; if provided it must match the current tip',
      }),
    ),
  },
  {
    description: 'UpdateBranchRepoOption options when updating a branch reference in a repository',
  },
)

export type UpdateBranchRepoOption = Static<typeof UpdateBranchRepoOptionSchema>

export const UpdateFileOptionsSchema = Type.Object(
  {
    author: Type.Optional(IdentitySchema),
    branch: Type.Optional(
      Type.String({
        description:
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
      }),
    ),
    committer: Type.Optional(IdentitySchema),
    content: Type.String({ description: 'content must be base64 encoded' }),
    dates: Type.Optional(CommitDateOptionsSchema),
    force_push: Type.Optional(
      Type.Boolean({
        description: 'force_push (optional) will do a force-push if the new branch already exists',
      }),
    ),
    from_path: Type.Optional(
      Type.String({
        description:
          'from_path (optional) is the path of the original file which will be moved/renamed to the path in the URL',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
      }),
    ),
    new_branch: Type.Optional(
      Type.String({
        description:
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
      }),
    ),
    sha: Type.Optional(
      Type.String({
        description:
          'the blob ID (SHA) for the file that already exists to update, or leave it empty to create a new file',
      }),
    ),
    signoff: Type.Optional(
      Type.Boolean({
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

export type UpdateFileOptions = Static<typeof UpdateFileOptionsSchema>

export const UpdatePullReviewOptionsSchema = Type.Object(
  { body: Type.String() },
  {
    description:
      'UpdatePullReviewOptions are options to update the body of a submitted pull request review',
  },
)

export type UpdatePullReviewOptions = Static<typeof UpdatePullReviewOptionsSchema>

export const UpdateRepoAvatarOptionSchema = Type.Object(
  { image: Type.Optional(Type.String({ description: 'image must be base64 encoded' })) },
  { description: 'UpdateRepoAvatarUserOption options when updating the repo avatar' },
)

export type UpdateRepoAvatarOption = Static<typeof UpdateRepoAvatarOptionSchema>

export const UpdateUserAvatarOptionSchema = Type.Object(
  { image: Type.Optional(Type.String({ description: 'image must be base64 encoded' })) },
  { description: 'UpdateUserAvatarUserOption options when updating the user avatar' },
)

export type UpdateUserAvatarOption = Static<typeof UpdateUserAvatarOptionSchema>

export const UpdateVariableOptionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Description of the variable to update' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "New name for the variable. If the field is empty, the variable name won't be updated.",
      }),
    ),
    value: Type.String({ description: 'Value of the variable to update' }),
  },
  { description: 'UpdateVariableOption the option when updating variable' },
)

export type UpdateVariableOption = Static<typeof UpdateVariableOptionSchema>

export const UserBadgeOptionSchema = Type.Object(
  { badge_slugs: Type.Optional(Type.Array(Type.String(), { examples: [['badge1', 'badge2']] })) },
  { description: 'UserBadgeOption options for link between users and badges' },
)

export type UserBadgeOption = Static<typeof UserBadgeOptionSchema>

export const UserHeatmapDataSchema = Type.Object(
  { contributions: Type.Optional(Type.Integer()), timestamp: Type.Optional(TimeStampSchema) },
  { description: 'UserHeatmapData represents the data needed to create a heatmap' },
)

export type UserHeatmapData = Static<typeof UserHeatmapDataSchema>

export const UserSettingsSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    diff_view_style: Type.Optional(Type.String()),
    full_name: Type.Optional(Type.String()),
    hide_activity: Type.Optional(Type.Boolean()),
    hide_email: Type.Optional(Type.Boolean({ description: 'Privacy' })),
    language: Type.Optional(Type.String()),
    location: Type.Optional(Type.String()),
    theme: Type.Optional(Type.String()),
    website: Type.Optional(Type.String()),
  },
  { description: 'UserSettings represents user settings' },
)

export type UserSettings = Static<typeof UserSettingsSchema>

export const UserSettingsOptionsSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    diff_view_style: Type.Optional(Type.String()),
    full_name: Type.Optional(Type.String()),
    hide_activity: Type.Optional(Type.Boolean()),
    hide_email: Type.Optional(Type.Boolean({ description: 'Privacy' })),
    language: Type.Optional(Type.String()),
    location: Type.Optional(Type.String()),
    theme: Type.Optional(Type.String()),
    website: Type.Optional(Type.String()),
  },
  { description: 'UserSettingsOptions represents options to change user settings' },
)

export type UserSettingsOptions = Static<typeof UserSettingsOptionsSchema>

export const WatchInfoSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp when the watch status was created',
      }),
    ),
    ignored: Type.Optional(
      Type.Boolean({ description: 'Whether notifications for the repository are ignored' }),
    ),
    reason: Type.Optional(Type.Any({ description: 'The reason for the current watch status' })),
    repository_url: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL of the repository being watched' }),
    ),
    subscribed: Type.Optional(
      Type.Boolean({ description: 'Whether the repository is being watched for notifications' }),
    ),
    url: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL for managing the watch status' }),
    ),
  },
  { description: 'WatchInfo represents an API watch status of one repository' },
)

export type WatchInfo = Static<typeof WatchInfoSchema>

export const WikiCommitSchema = Type.Object(
  {
    author: Type.Optional(CommitUserSchema),
    commiter: Type.Optional(CommitUserSchema),
    message: Type.Optional(Type.String({ description: 'The commit message' })),
    sha: Type.Optional(Type.String({ description: 'The commit SHA hash' })),
  },
  { description: 'WikiCommit page commit/revision' },
)

export type WikiCommit = Static<typeof WikiCommitSchema>

export const WikiCommitListSchema = Type.Object(
  {
    commits: Type.Optional(
      Type.Array(WikiCommitSchema, { description: 'The list of wiki commits' }),
    ),
    count: Type.Optional(Type.Integer({ description: 'The total count of commits' })),
  },
  { description: 'WikiCommitList commit/revision list' },
)

export type WikiCommitList = Static<typeof WikiCommitListSchema>

export const WikiPageSchema = Type.Object(
  {
    commit_count: Type.Optional(
      Type.Integer({ description: 'The number of commits that modified this page' }),
    ),
    content_base64: Type.Optional(Type.String({ description: 'Page content, base64 encoded' })),
    footer: Type.Optional(Type.String({ description: 'The footer content for the wiki page' })),
    html_url: Type.Optional(
      Type.String({ format: 'uri', description: 'The HTML URL to view the wiki page' }),
    ),
    last_commit: Type.Optional(WikiCommitSchema),
    sidebar: Type.Optional(Type.String({ description: 'The sidebar content for the wiki page' })),
    sub_url: Type.Optional(
      Type.String({ format: 'uri', description: 'The sub URL path for the wiki page' }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the wiki page' })),
  },
  { description: 'WikiPage a wiki page' },
)

export type WikiPage = Static<typeof WikiPageSchema>

export const WikiPageMetaDataSchema = Type.Object(
  {
    html_url: Type.Optional(
      Type.String({ format: 'uri', description: 'The HTML URL to view the wiki page' }),
    ),
    last_commit: Type.Optional(WikiCommitSchema),
    sub_url: Type.Optional(
      Type.String({ format: 'uri', description: 'The sub URL path for the wiki page' }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the wiki page' })),
  },
  { description: 'WikiPageMetaData wiki page meta information' },
)

export type WikiPageMetaData = Static<typeof WikiPageMetaDataSchema>

export const AccessTokenSecurityScheme = {
  description:
    'This authentication option is deprecated and disabled by default. Set DISABLE_QUERY_AUTH_TOKEN=false temporarily to restore it. Please use AuthorizationHeaderToken instead.',
  in: 'query',
  name: 'access_token',
  type: 'apiKey',
}
export const AuthorizationHeaderTokenSecurityScheme = {
  description: 'API tokens must be prepended with "token" followed by a space.',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
export const SudoHeaderSecurityScheme = {
  description: 'Sudo API request as the user provided as the key. Admin privileges are required.',
  in: 'header',
  name: 'Sudo',
  type: 'apiKey',
}
export const SudoParamSecurityScheme = {
  description: 'Sudo API request as the user provided as the key. Admin privileges are required.',
  in: 'query',
  name: 'sudo',
  type: 'apiKey',
}
export const TOTPHeaderSecurityScheme = {
  description:
    'Must be used in combination with BasicAuth if two-factor authentication is enabled.',
  in: 'header',
  name: 'X-GITEA-OTP',
  type: 'apiKey',
}
export const TokenSecurityScheme = {
  description:
    'This authentication option is deprecated and disabled by default. Set DISABLE_QUERY_AUTH_TOKEN=false temporarily to restore it. Please use AuthorizationHeaderToken instead.',
  in: 'query',
  name: 'token',
  type: 'apiKey',
}

export const AccessTokenResponse = {
  content: { 'application/json': { schema: AccessTokenSchema } },
  description: 'AccessToken represents an API access token.',
}
export const AccessTokenListResponse = {
  content: { 'application/json': { schema: Type.Array(AccessTokenSchema) } },
  description: 'AccessTokenList represents a list of API access token.',
}
export const ActionVariableResponse = {
  content: { 'application/json': { schema: ActionVariableSchema } },
  description: 'ActionVariable',
}
export const ActionWorkflowResponse = {
  content: { 'application/json': { schema: ActionWorkflowSchema } },
  description: 'ActionWorkflow',
}
export const ActionWorkflowListResponse = {
  content: { 'application/json': { schema: ActionWorkflowResponseSchema } },
  description: 'ActionWorkflowList',
}
export const ActivityFeedsListResponse = {
  content: { 'application/json': { schema: Type.Array(ActivitySchema) } },
  description: 'ActivityFeedsList',
}
export const AnnotatedTagResponse = {
  content: { 'application/json': { schema: AnnotatedTagSchema } },
  description: 'AnnotatedTag',
}
export const ArtifactResponse = {
  content: { 'application/json': { schema: ActionArtifactSchema } },
  description: 'Artifact',
}
export const ArtifactsListResponse = {
  content: { 'application/json': { schema: ActionArtifactsResponseSchema } },
  description: 'ArtifactsList',
}
export const AttachmentResponse = {
  content: { 'application/json': { schema: AttachmentSchema } },
  description: 'Attachment',
}
export const AttachmentListResponse = {
  content: { 'application/json': { schema: Type.Array(AttachmentSchema) } },
  description: 'AttachmentList',
}
export const BadgeListResponse = {
  content: { 'application/json': { schema: Type.Array(BadgeSchema) } },
  description: 'BadgeList',
}
export const BranchResponse = {
  content: { 'application/json': { schema: BranchSchema } },
  description: 'Branch',
}
export const BranchListResponse = {
  content: { 'application/json': { schema: Type.Array(BranchSchema) } },
  description: 'BranchList',
}
export const BranchProtectionResponse = {
  content: { 'application/json': { schema: BranchProtectionSchema } },
  description: 'BranchProtection',
}
export const BranchProtectionListResponse = {
  content: { 'application/json': { schema: Type.Array(BranchProtectionSchema) } },
  description: 'BranchProtectionList',
}
export const ChangedFileListResponse = {
  content: { 'application/json': { schema: Type.Array(ChangedFileSchema) } },
  description: 'ChangedFileList',
  headers: {
    'X-HasMore': { description: 'True if there is another page', schema: Type.Boolean() },
    'X-Page': { description: 'The current page', schema: Type.Integer() },
    'X-PageCount': { description: 'Total number of pages', schema: Type.Integer() },
    'X-PerPage': { description: 'Files per page', schema: Type.Integer() },
    'X-Total-Count': { description: 'Total file count', schema: Type.Integer() },
  },
}
export const CodeSearchResultsResponse = {
  content: { 'application/json': { schema: CodeSearchResultsSchema } },
  description: 'CodeSearchResults',
}
export const CombinedStatusResponse = {
  content: { 'application/json': { schema: CombinedStatusSchema } },
  description: 'CombinedStatus',
}
export const CommentResponse = {
  content: { 'application/json': { schema: CommentSchema } },
  description: 'Comment',
}
export const CommentListResponse = {
  content: { 'application/json': { schema: Type.Array(CommentSchema) } },
  description: 'CommentList',
}
export const CommitResponse = {
  content: { 'application/json': { schema: CommitSchema } },
  description: 'Commit',
}
export const CommitListResponse = {
  content: { 'application/json': { schema: Type.Array(CommitSchema) } },
  description: 'CommitList',
  headers: {
    'X-HasMore': { description: 'True if there is another page', schema: Type.Boolean() },
    'X-Page': { description: 'The current page', schema: Type.Integer() },
    'X-PageCount': { description: 'Total number of pages', schema: Type.Integer() },
    'X-PerPage': { description: 'Commits per page', schema: Type.Integer() },
    'X-Total-Count': { description: 'Total commit count', schema: Type.Integer() },
  },
}
export const CommitStatusResponse = {
  content: { 'application/json': { schema: CommitStatusSchema } },
  description: 'CommitStatus',
}
export const CommitStatusListResponse = {
  content: { 'application/json': { schema: Type.Array(CommitStatusSchema) } },
  description: 'CommitStatusList',
}
export const CompareResponse = {
  content: { 'application/json': { schema: CompareSchema } },
  description: '',
}
export const ContentsExtResponseResponse = {
  content: { 'application/json': { schema: ContentsExtResponseSchema } },
  description: '',
}
export const ContentsListResponseResponse = {
  content: { 'application/json': { schema: Type.Array(ContentsResponseSchema) } },
  description: 'ContentsListResponse',
}
export const ContentsResponseResponse = {
  content: { 'application/json': { schema: ContentsResponseSchema } },
  description: 'ContentsResponse',
}
export const CronListResponse = {
  content: { 'application/json': { schema: Type.Array(CronSchema) } },
  description: 'CronList',
}
export const CurrentAccessTokenResponse = {
  content: { 'application/json': { schema: CurrentAccessTokenSchema } },
  description: 'CurrentAccessToken represents the currently authenticated access token.',
}
export const DeployKeyResponse = {
  content: { 'application/json': { schema: DeployKeySchema } },
  description: 'DeployKey',
}
export const DeployKeyListResponse = {
  content: { 'application/json': { schema: Type.Array(DeployKeySchema) } },
  description: 'DeployKeyList',
}
export const EmailListResponse = {
  content: { 'application/json': { schema: Type.Array(EmailSchema) } },
  description: 'EmailList',
}
export const FileDeleteResponseResponse = {
  content: { 'application/json': { schema: FileDeleteResponseSchema } },
  description: 'FileDeleteResponse',
}
export const FileResponseResponse = {
  content: { 'application/json': { schema: FileResponseSchema } },
  description: 'FileResponse',
}
export const FilesResponseResponse = {
  content: { 'application/json': { schema: FilesResponseSchema } },
  description: 'FilesResponse',
}
export const GPGKeyResponse = {
  content: { 'application/json': { schema: GPGKeySchema } },
  description: 'GPGKey',
}
export const GPGKeyListResponse = {
  content: { 'application/json': { schema: Type.Array(GPGKeySchema) } },
  description: 'GPGKeyList',
}
export const GeneralAPISettingsResponse = {
  content: { 'application/json': { schema: GeneralAPISettingsSchema } },
  description: 'GeneralAPISettings',
}
export const GeneralAttachmentSettingsResponse = {
  content: { 'application/json': { schema: GeneralAttachmentSettingsSchema } },
  description: 'GeneralAttachmentSettings',
}
export const GeneralRepoSettingsResponse = {
  content: { 'application/json': { schema: GeneralRepoSettingsSchema } },
  description: 'GeneralRepoSettings',
}
export const GeneralUISettingsResponse = {
  content: { 'application/json': { schema: GeneralUISettingsSchema } },
  description: 'GeneralUISettings',
}
export const GitBlobResponseResponse = {
  content: { 'application/json': { schema: GitBlobResponseSchema } },
  description: 'GitBlobResponse',
}
export const GitHookResponse = {
  content: { 'application/json': { schema: GitHookSchema } },
  description: 'GitHook',
}
export const GitHookListResponse = {
  content: { 'application/json': { schema: Type.Array(GitHookSchema) } },
  description: 'GitHookList',
}
export const GitTreeResponseResponse = {
  content: { 'application/json': { schema: GitTreeResponseSchema } },
  description: 'GitTreeResponse',
}
export const GitignoreTemplateInfoResponse = {
  content: { 'application/json': { schema: GitignoreTemplateInfoSchema } },
  description: 'GitignoreTemplateInfo',
}
export const GitignoreTemplateListResponse = {
  content: { 'application/json': { schema: Type.Array(Type.String()) } },
  description: 'GitignoreTemplateList',
}
export const HookResponse = {
  content: { 'application/json': { schema: HookSchema } },
  description: 'Hook',
}
export const HookDeliveryResponse = {
  content: { 'application/json': { schema: HookDeliverySchema } },
  description: 'HookDelivery',
}
export const HookDeliveryListResponse = {
  content: { 'application/json': { schema: Type.Array(HookDeliverySchema) } },
  description: 'HookDeliveryList',
}
export const HookListResponse = {
  content: { 'application/json': { schema: Type.Array(HookSchema) } },
  description: 'HookList',
}
export const IssueResponse = {
  content: { 'application/json': { schema: IssueSchema } },
  description: 'Issue',
}
export const IssueDeadlineResponse = {
  content: { 'application/json': { schema: IssueDeadlineSchema } },
  description: 'IssueDeadline',
}
export const IssueListResponse = {
  content: { 'application/json': { schema: Type.Array(IssueSchema) } },
  description: 'IssueList',
}
export const IssueTemplatesResponse = {
  content: { 'application/json': { schema: Type.Array(IssueTemplateSchema) } },
  description: 'IssueTemplates',
}
export const LabelResponse = {
  content: { 'application/json': { schema: LabelSchema } },
  description: 'Label',
}
export const LabelListResponse = {
  content: { 'application/json': { schema: Type.Array(LabelSchema) } },
  description: 'LabelList',
}
export const LabelTemplateInfoResponse = {
  content: { 'application/json': { schema: Type.Array(LabelTemplateSchema) } },
  description: 'LabelTemplateInfo',
}
export const LabelTemplateListResponse = {
  content: { 'application/json': { schema: Type.Array(Type.String()) } },
  description: 'LabelTemplateList',
}
export const LanguageStatisticsResponse = {
  content: { 'application/json': { schema: Type.Record(Type.String(), Type.Integer()) } },
  description: 'LanguageStatistics',
}
export const LicenseTemplateInfoResponse = {
  content: { 'application/json': { schema: LicenseTemplateInfoSchema } },
  description: 'LicenseTemplateInfo',
}
export const LicenseTemplateListResponse = {
  content: { 'application/json': { schema: Type.Array(LicensesTemplateListEntrySchema) } },
  description: 'LicenseTemplateList',
}
export const LicensesListResponse = {
  content: { 'application/json': { schema: Type.Array(Type.String()) } },
  description: 'LicensesList',
}
export const MarkdownRenderResponse = {
  content: { 'application/json': { schema: Type.String() } },
  description: 'MarkdownRender is a rendered markdown document',
}
export const MarkupRenderResponse = {
  content: { 'application/json': { schema: Type.String() } },
  description: 'MarkupRender is a rendered markup document',
}
export const MergeQueueEntryResponse = {
  content: { 'application/json': { schema: MergeQueueEntrySchema } },
  description: 'MergeQueueEntry',
}
export const MergeQueueEntryListResponse = {
  content: { 'application/json': { schema: Type.Array(MergeQueueEntrySchema) } },
  description: 'MergeQueueEntryList',
}
export const MergeUpstreamResponseResponse = {
  content: { 'application/json': { schema: MergeUpstreamResponseSchema } },
  description: '',
}
export const MilestoneResponse = {
  content: { 'application/json': { schema: MilestoneSchema } },
  description: 'Milestone',
}
export const MilestoneListResponse = {
  content: { 'application/json': { schema: Type.Array(MilestoneSchema) } },
  description: 'MilestoneList',
}
export const NoteResponse = {
  content: { 'application/json': { schema: NoteSchema } },
  description: 'Note',
}
export const NotificationCountResponse = {
  content: { 'application/json': { schema: NotificationCountSchema } },
  description: 'Number of unread notifications',
}
export const NotificationThreadResponse = {
  content: { 'application/json': { schema: NotificationThreadSchema } },
  description: 'NotificationThread',
}
export const NotificationThreadListResponse = {
  content: { 'application/json': { schema: Type.Array(NotificationThreadSchema) } },
  description: 'NotificationThreadList',
}
export const OAuth2ApplicationResponse = {
  content: { 'application/json': { schema: OAuth2ApplicationSchema } },
  description: 'OAuth2Application',
}
export const OAuth2ApplicationListResponse = {
  content: { 'application/json': { schema: Type.Array(OAuth2ApplicationSchema) } },
  description: 'OAuth2ApplicationList represents a list of OAuth2 applications.',
}
export const OrganizationResponse = {
  content: { 'application/json': { schema: OrganizationSchema } },
  description: 'Organization',
}
export const OrganizationListResponse = {
  content: { 'application/json': { schema: Type.Array(OrganizationSchema) } },
  description: 'OrganizationList',
}
export const OrganizationPermissionsResponse = {
  content: { 'application/json': { schema: OrganizationPermissionsSchema } },
  description: 'OrganizationPermissions',
}
export const PackageResponse = {
  content: { 'application/json': { schema: PackageSchema } },
  description: 'Package',
}
export const PackageFileListResponse = {
  content: { 'application/json': { schema: Type.Array(PackageFileSchema) } },
  description: 'PackageFileList',
}
export const PackageListResponse = {
  content: { 'application/json': { schema: Type.Array(PackageSchema) } },
  description: 'PackageList',
}
export const ProjectResponse = {
  content: { 'application/json': { schema: ProjectSchema } },
  description: 'Project',
}
export const ProjectColumnResponse = {
  content: { 'application/json': { schema: ProjectColumnSchema } },
  description: 'ProjectColumn',
}
export const ProjectColumnListResponse = {
  content: { 'application/json': { schema: Type.Array(ProjectColumnSchema) } },
  description: 'ProjectColumnList',
}
export const ProjectListResponse = {
  content: { 'application/json': { schema: Type.Array(ProjectSchema) } },
  description: 'ProjectList',
}
export const ProjectWorkflowResponse = {
  content: { 'application/json': { schema: ProjectWorkflowSchema } },
  description: 'ProjectWorkflow',
}
export const ProjectWorkflowListResponse = {
  content: { 'application/json': { schema: Type.Array(ProjectWorkflowSchema) } },
  description: 'ProjectWorkflowList',
}
export const PublicKeyResponse = {
  content: { 'application/json': { schema: PublicKeySchema } },
  description: 'PublicKey',
}
export const PublicKeyListResponse = {
  content: { 'application/json': { schema: Type.Array(PublicKeySchema) } },
  description: 'PublicKeyList',
}
export const PullRequestResponse = {
  content: { 'application/json': { schema: PullRequestSchema } },
  description: 'PullRequest',
}
export const PullRequestListResponse = {
  content: { 'application/json': { schema: Type.Array(PullRequestSchema) } },
  description: 'PullRequestList',
}
export const PullReviewResponse = {
  content: { 'application/json': { schema: PullReviewSchema } },
  description: 'PullReview',
}
export const PullReviewCommentResponse = {
  content: { 'application/json': { schema: PullReviewCommentSchema } },
  description: 'PullComment',
}
export const PullReviewCommentListResponse = {
  content: { 'application/json': { schema: Type.Array(PullReviewCommentSchema) } },
  description: 'PullCommentList',
}
export const PullReviewListResponse = {
  content: { 'application/json': { schema: Type.Array(PullReviewSchema) } },
  description: 'PullReviewList',
}
export const PushMirrorResponse = {
  content: { 'application/json': { schema: PushMirrorSchema } },
  description: 'PushMirror',
}
export const PushMirrorListResponse = {
  content: { 'application/json': { schema: Type.Array(PushMirrorSchema) } },
  description: 'PushMirrorList',
}
export const ReactionResponse = {
  content: { 'application/json': { schema: ReactionSchema } },
  description: 'Reaction',
}
export const ReactionListResponse = {
  content: { 'application/json': { schema: Type.Array(ReactionSchema) } },
  description: 'ReactionList',
}
export const ReferenceListResponse = {
  content: { 'application/json': { schema: Type.Array(ReferenceSchema) } },
  description: 'ReferenceList',
}
export const RegistrationTokenResponse = {
  description: 'RegistrationToken is response related to registration token',
  headers: { token: { schema: Type.String() } },
}
export const ReleaseResponse = {
  content: { 'application/json': { schema: ReleaseSchema } },
  description: 'Release',
}
export const ReleaseListResponse = {
  content: { 'application/json': { schema: Type.Array(ReleaseSchema) } },
  description: 'ReleaseList',
}
export const RepoCollaboratorPermissionResponse = {
  content: { 'application/json': { schema: RepoCollaboratorPermissionSchema } },
  description: 'RepoCollaboratorPermission',
}
export const RepoIssueConfigResponse = {
  content: { 'application/json': { schema: IssueConfigSchema } },
  description: 'RepoIssueConfig',
}
export const RepoIssueConfigValidationResponse = {
  content: { 'application/json': { schema: IssueConfigValidationSchema } },
  description: 'RepoIssueConfigValidation',
}
export const RepoNewIssuePinsAllowedResponse = {
  content: { 'application/json': { schema: NewIssuePinsAllowedSchema } },
  description: 'RepoNewIssuePinsAllowed',
}
export const RepositoryResponse = {
  content: { 'application/json': { schema: RepositorySchema } },
  description: 'Repository',
}
export const RepositoryListResponse = {
  content: { 'application/json': { schema: Type.Array(RepositorySchema) } },
  description: 'RepositoryList',
}
export const RunDetailsResponse = {
  content: { 'application/json': { schema: RunDetailsSchema } },
  description: 'RunDetails',
}
export const RunnerResponse = {
  content: { 'application/json': { schema: ActionRunnerSchema } },
  description: 'Runner',
}
export const RunnerListResponse = {
  content: { 'application/json': { schema: ActionRunnersResponseSchema } },
  description: 'RunnerList',
}
export const SearchResultsResponse = {
  content: { 'application/json': { schema: SearchResultsSchema } },
  description: 'SearchResults',
}
export const SecretListResponse = {
  content: { 'application/json': { schema: Type.Array(SecretSchema) } },
  description: 'SecretList',
}
export const ServerVersionResponse = {
  content: { 'application/json': { schema: ServerVersionSchema } },
  description: 'ServerVersion',
}
export const StopWatchListResponse = {
  content: { 'application/json': { schema: Type.Array(StopWatchSchema) } },
  description: 'StopWatchList',
}
export const TagResponse = {
  content: { 'application/json': { schema: TagSchema } },
  description: 'Tag',
}
export const TagListResponse = {
  content: { 'application/json': { schema: Type.Array(TagSchema) } },
  description: 'TagList',
}
export const TagProtectionResponse = {
  content: { 'application/json': { schema: TagProtectionSchema } },
  description: 'TagProtection',
}
export const TagProtectionListResponse = {
  content: { 'application/json': { schema: Type.Array(TagProtectionSchema) } },
  description: 'TagProtectionList',
}
export const TasksListResponse = {
  content: { 'application/json': { schema: ActionTaskResponseSchema } },
  description: 'TasksList',
}
export const TeamResponse = {
  content: { 'application/json': { schema: TeamSchema } },
  description: 'Team',
}
export const TeamListResponse = {
  content: { 'application/json': { schema: Type.Array(TeamSchema) } },
  description: 'TeamList',
}
export const TimelineListResponse = {
  content: { 'application/json': { schema: Type.Array(TimelineCommentSchema) } },
  description: 'TimelineList',
}
export const TopicListResponseResponse = {
  content: { 'application/json': { schema: TopicListResponseSchema } },
  description: 'TopicListResponse',
}
export const TopicNamesResponse = {
  content: { 'application/json': { schema: TopicNameSchema } },
  description: 'TopicNames',
}
export const TrackedTimeResponse = {
  content: { 'application/json': { schema: TrackedTimeSchema } },
  description: 'TrackedTime',
}
export const TrackedTimeListResponse = {
  content: { 'application/json': { schema: Type.Array(TrackedTimeSchema) } },
  description: 'TrackedTimeList',
}
export const UserResponse = {
  content: { 'application/json': { schema: UserSchema } },
  description: 'User',
}
export const UserHeatmapDataResponse = {
  content: { 'application/json': { schema: Type.Array(UserHeatmapDataSchema) } },
  description: 'UserHeatmapData',
}
export const UserListResponse = {
  content: { 'application/json': { schema: Type.Array(UserSchema) } },
  description: 'UserList',
}
export const UserSettingsResponse = {
  content: { 'application/json': { schema: UserSettingsSchema } },
  description: 'UserSettings',
}
export const VariableListResponse = {
  content: { 'application/json': { schema: Type.Array(ActionVariableSchema) } },
  description: 'VariableList',
}
export const WatchInfoResponse = {
  content: { 'application/json': { schema: WatchInfoSchema } },
  description: 'WatchInfo',
}
export const WikiCommitListResponse = {
  content: { 'application/json': { schema: WikiCommitListSchema } },
  description: 'WikiCommitList',
}
export const WikiPageResponse = {
  content: { 'application/json': { schema: WikiPageSchema } },
  description: 'WikiPage',
}
export const WikiPageListResponse = {
  content: { 'application/json': { schema: Type.Array(WikiPageMetaDataSchema) } },
  description: 'WikiPageList',
}
export const WorkflowJobResponse = {
  content: { 'application/json': { schema: ActionWorkflowJobSchema } },
  description: 'WorkflowJob',
}
export const WorkflowJobsListResponse = {
  content: { 'application/json': { schema: ActionWorkflowJobsResponseSchema } },
  description: 'WorkflowJobsList',
}
export const WorkflowRunResponse = {
  content: { 'application/json': { schema: ActionWorkflowRunSchema } },
  description: 'WorkflowRun',
}
export const WorkflowRunsListResponse = {
  content: { 'application/json': { schema: ActionWorkflowRunsResponseSchema } },
  description: 'WorkflowRunsList',
}
export const EmptyResponse = { description: 'APIEmpty is an empty response' }
export const ErrorResponse = {
  content: { 'application/json': { schema: APIErrorSchema } },
  description: 'APIError is error format response',
}
export const StringResponse = {
  content: { 'application/json': { schema: Type.String() } },
  description: 'APIString is a string response',
}
