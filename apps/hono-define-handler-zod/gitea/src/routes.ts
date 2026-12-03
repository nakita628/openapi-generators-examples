import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const APIErrorSchema = z
  .object({
    message: z
      .string()
      .meta({ description: 'Message contains the error description' })
      .exactOptional(),
    url: z
      .url()
      .meta({ description: 'URL contains the documentation URL for this error' })
      .exactOptional(),
  })
  .meta({ description: 'APIError is an api error with a message' })

export type APIError = z.infer<typeof APIErrorSchema>

export const AccessLevelNameSchema = z.enum(['none', 'read', 'write', 'admin', 'owner'])

export type AccessLevelName = z.infer<typeof AccessLevelNameSchema>

export const AccessTokenSchema = z.object({
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp when the token was created' })
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The unique identifier of the access token' })
    .exactOptional(),
  last_used_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp when the token was last used' })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the access token' }).exactOptional(),
  scopes: z
    .array(z.string())
    .meta({ description: 'The scopes granted to this access token' })
    .exactOptional(),
  sha1: z.string().meta({ description: 'The SHA1 hash of the access token' }).exactOptional(),
  token_last_eight: z
    .string()
    .meta({ description: 'The last eight characters of the token' })
    .exactOptional(),
})

export type AccessToken = z.infer<typeof AccessTokenSchema>

export const UserTypeStringSchema = z.enum(['User', 'Organization', 'Bot'])

export type UserTypeString = z.infer<typeof UserTypeStringSchema>

export const VisibilityStringSchema = z.enum(['public', 'limited', 'private'])

export type VisibilityString = z.infer<typeof VisibilityStringSchema>

export const UserSchema = z
  .object({
    active: z.boolean().meta({ description: 'Is user active' }).exactOptional(),
    avatar_url: z.url().meta({ description: "URL to the user's avatar" }).exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
    description: z.string().meta({ description: "the user's description" }).exactOptional(),
    email: z.email().exactOptional(),
    followers_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'user counts' })
      .exactOptional(),
    following_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    full_name: z.string().meta({ description: "the user's full name" }).exactOptional(),
    html_url: z.url().meta({ description: "URL to the user's gitea page" }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: "the user's id" })
      .exactOptional(),
    is_admin: z.boolean().meta({ description: 'Is the user an administrator' }).exactOptional(),
    language: z.string().meta({ description: 'User locale' }).exactOptional(),
    last_login: z.iso.datetime({ offset: true }).exactOptional(),
    location: z.string().meta({ description: "the user's location" }).exactOptional(),
    login: z
      .string()
      .meta({ description: 'login of the user, same as `username`' })
      .exactOptional(),
    login_name: z
      .string()
      .meta({
        description:
          'identifier of the user, provided by the external authenticator (if configured)',
      })
      .exactOptional(),
    prohibit_login: z.boolean().meta({ description: 'Is user login prohibited' }).exactOptional(),
    restricted: z.boolean().meta({ description: 'Is user restricted' }).exactOptional(),
    source_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: "The ID of the user's Authentication Source" })
      .exactOptional(),
    starred_repos_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    type: UserTypeStringSchema.meta({ description: 'the user type' }).exactOptional(),
    visibility: VisibilityStringSchema.meta({
      description: 'User visibility level option: public, limited, private',
    }).exactOptional(),
    website: z.string().meta({ description: "the user's website" }).exactOptional(),
  })
  .meta({ description: 'User represents a user' })

export type User = z.infer<typeof UserSchema>

export const ExternalTrackerSchema = z
  .object({
    external_tracker_format: z
      .string()
      .meta({
        description:
          'External Issue Tracker URL Format. Use the placeholders {user}, {repo} and {index} for the username, repository name and issue index.',
      })
      .exactOptional(),
    external_tracker_regexp_pattern: z
      .string()
      .meta({ description: 'External Issue Tracker issue regular expression' })
      .exactOptional(),
    external_tracker_style: z
      .string()
      .meta({
        description:
          'External Issue Tracker Number Format, either `numeric`, `alphanumeric`, or `regexp`',
      })
      .exactOptional(),
    external_tracker_url: z
      .url()
      .meta({ description: 'URL of external issue tracker.' })
      .exactOptional(),
  })
  .meta({ description: 'ExternalTracker represents settings for external tracker' })

export type ExternalTracker = z.infer<typeof ExternalTrackerSchema>

export const ExternalWikiSchema = z
  .object({
    external_wiki_url: z.url().meta({ description: 'URL of external wiki.' }).exactOptional(),
  })
  .meta({ description: 'ExternalWiki represents setting for external wiki' })

export type ExternalWiki = z.infer<typeof ExternalWikiSchema>

export const InternalTrackerSchema = z
  .object({
    allow_only_contributors_to_track_time: z
      .boolean()
      .meta({ description: 'Let only contributors track time (Built-in issue tracker)' })
      .exactOptional(),
    creation_restriction: z
      .string()
      .meta({
        description:
          'who is allowed to create issues: "reader" (default, any user with read access), "member" (must be a collaborator with read access) or "writer" (must be a collaborator with write access).',
      })
      .exactOptional(),
    enable_issue_dependencies: z
      .boolean()
      .meta({
        description: 'Enable dependencies for issues and pull requests (Built-in issue tracker)',
      })
      .exactOptional(),
    enable_time_tracker: z
      .boolean()
      .meta({ description: 'Enable time tracking (Built-in issue tracker)' })
      .exactOptional(),
  })
  .meta({ description: 'InternalTracker represents settings for internal tracker' })

export type InternalTracker = z.infer<typeof InternalTrackerSchema>

export const ObjectFormatNameSchema = z.enum(['sha1', 'sha256'])

export type ObjectFormatName = z.infer<typeof ObjectFormatNameSchema>

export const PermissionSchema = z
  .object({
    admin: z.boolean().exactOptional(),
    pull: z.boolean().exactOptional(),
    push: z.boolean().exactOptional(),
  })
  .meta({ description: 'Permission represents a set of permissions' })

export type Permission = z.infer<typeof PermissionSchema>

export const OrganizationSchema = z
  .object({
    avatar_url: z
      .url()
      .meta({ description: "The URL of the organization's avatar" })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the organization' })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'The email address of the organization' })
      .exactOptional(),
    full_name: z
      .string()
      .meta({ description: 'The full display name of the organization' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The unique identifier of the organization' })
      .exactOptional(),
    location: z.string().meta({ description: 'The location of the organization' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the organization' }).exactOptional(),
    repo_admin_change_team_access: z
      .boolean()
      .meta({ description: 'Whether repository administrators can change team access' })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'username of the organization\ndeprecated', deprecated: true })
      .exactOptional(),
    visibility: VisibilityStringSchema.meta({
      description: 'The visibility level of the organization (public, limited, private)',
    }).exactOptional(),
    website: z
      .string()
      .meta({ description: 'The website URL of the organization' })
      .exactOptional(),
  })
  .meta({ description: 'Organization represents an organization' })

export type Organization = z.infer<typeof OrganizationSchema>

export const TeamVisibilitySchema = z.enum(['public', 'limited', 'private'])

export type TeamVisibility = z.infer<typeof TeamVisibilitySchema>

export const TeamSchema = z
  .object({
    can_create_org_repo: z
      .boolean()
      .meta({ description: 'Whether the team can create repositories in the organization' })
      .exactOptional(),
    description: z.string().meta({ description: 'The description of the team' }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The unique identifier of the team' })
      .exactOptional(),
    includes_all_repositories: z
      .boolean()
      .meta({ description: 'Whether the team has access to all repositories in the organization' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the team' }).exactOptional(),
    organization: OrganizationSchema.exactOptional(),
    permission: AccessLevelNameSchema.exactOptional(),
    units: z
      .array(z.string())
      .meta({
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
      })
      .exactOptional(),
    units_map: z
      .record(z.string(), z.string())
      .meta({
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
      })
      .exactOptional(),
    visibility: TeamVisibilitySchema.meta({
      description:
        'Team visibility within the organization. "private" teams are only\nlistable by members and org owners; "limited" teams are listable by\nany organization member; "public" teams are listable by any signed-in\nuser.',
    }).exactOptional(),
  })
  .meta({ description: 'Team represents a team in an organization' })

export type Team = z.infer<typeof TeamSchema>

export const RepoTransferSchema = z
  .object({
    doer: UserSchema.exactOptional(),
    recipient: UserSchema.exactOptional(),
    teams: z.array(TeamSchema).exactOptional(),
  })
  .meta({ description: 'RepoTransfer represents a pending repo transfer' })

export type RepoTransfer = z.infer<typeof RepoTransferSchema>

type RepositoryType = {
  allow_fast_forward_only_merge?: boolean
  allow_manual_merge?: boolean
  allow_merge_commits?: boolean
  allow_merge_update?: boolean
  allow_rebase?: boolean
  allow_rebase_explicit?: boolean
  allow_rebase_update?: boolean
  allow_squash_merge?: boolean
  archived?: boolean
  archived_at?: string
  autodetect_manual_merge?: boolean
  avatar_url?: string
  branch_count?: number
  clone_url?: string
  created_at?: string
  default_allow_maintainer_edit?: boolean
  default_branch?: string
  default_delete_branch_after_merge?: boolean
  default_merge_style?: string
  default_target_branch?: string
  default_update_style?: string
  description?: string
  empty?: boolean
  external_tracker?: z.infer<typeof ExternalTrackerSchema>
  external_wiki?: z.infer<typeof ExternalWikiSchema>
  fork?: boolean
  forks_count?: number
  full_name?: string
  has_actions?: boolean
  has_code?: boolean
  has_issues?: boolean
  has_packages?: boolean
  has_projects?: boolean
  has_pull_requests?: boolean
  has_releases?: boolean
  has_wiki?: boolean
  html_url?: string
  id?: number
  ignore_whitespace_conflicts?: boolean
  internal?: boolean
  internal_tracker?: z.infer<typeof InternalTrackerSchema>
  issues_creation_restriction?: string
  language?: string
  languages_url?: string
  licenses?: string[]
  link?: string
  mirror?: boolean
  mirror_interval?: string
  mirror_last_sync_at?: string
  mirror_updated?: string
  name?: string
  object_format_name?: z.infer<typeof ObjectFormatNameSchema>
  open_issues_count?: number
  open_pr_counter?: number
  original_url?: string
  owner?: z.infer<typeof UserSchema>
  parent?: RepositoryType
  permissions?: z.infer<typeof PermissionSchema>
  private?: boolean
  projects_mode?: string
  pull_requests_creation_restriction?: string
  release_counter?: number
  repo_transfer?: z.infer<typeof RepoTransferSchema>
  size?: number
  squash_merge_commit_message?: string
  ssh_url?: string
  stars_count?: number
  template?: boolean
  topics?: string[]
  updated_at?: string
  url?: string
  watchers_count?: number
  website?: string
}

export const RepositorySchema: z.ZodType<RepositoryType> = z
  .object({
    allow_fast_forward_only_merge: z.boolean().exactOptional(),
    allow_manual_merge: z.boolean().exactOptional(),
    allow_merge_commits: z.boolean().exactOptional(),
    allow_merge_update: z.boolean().exactOptional(),
    allow_rebase: z.boolean().exactOptional(),
    allow_rebase_explicit: z.boolean().exactOptional(),
    allow_rebase_update: z.boolean().exactOptional(),
    allow_squash_merge: z.boolean().exactOptional(),
    archived: z.boolean().exactOptional(),
    archived_at: z.iso.datetime({ offset: true }).exactOptional(),
    autodetect_manual_merge: z.boolean().exactOptional(),
    avatar_url: z.url().exactOptional(),
    branch_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    clone_url: z.url().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    default_allow_maintainer_edit: z.boolean().exactOptional(),
    default_branch: z.string().exactOptional(),
    default_delete_branch_after_merge: z.boolean().exactOptional(),
    default_merge_style: z.string().exactOptional(),
    default_target_branch: z.string().exactOptional(),
    default_update_style: z.string().exactOptional(),
    description: z.string().exactOptional(),
    empty: z.boolean().exactOptional(),
    external_tracker: ExternalTrackerSchema.exactOptional(),
    external_wiki: ExternalWikiSchema.exactOptional(),
    fork: z.boolean().exactOptional(),
    forks_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    full_name: z.string().exactOptional(),
    has_actions: z.boolean().exactOptional(),
    has_code: z.boolean().exactOptional(),
    has_issues: z.boolean().exactOptional(),
    has_packages: z.boolean().exactOptional(),
    has_projects: z.boolean().exactOptional(),
    has_pull_requests: z.boolean().exactOptional(),
    has_releases: z.boolean().exactOptional(),
    has_wiki: z.boolean().exactOptional(),
    html_url: z.url().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    ignore_whitespace_conflicts: z.boolean().exactOptional(),
    internal: z.boolean().exactOptional(),
    internal_tracker: InternalTrackerSchema.exactOptional(),
    issues_creation_restriction: z
      .string()
      .meta({ description: 'who is allowed to create issues: "reader", "member" or "writer"' })
      .exactOptional(),
    language: z.string().exactOptional(),
    languages_url: z.url().exactOptional(),
    licenses: z.array(z.string()).exactOptional(),
    link: z.string().exactOptional(),
    mirror: z.boolean().exactOptional(),
    mirror_interval: z.string().exactOptional(),
    mirror_last_sync_at: z.iso.datetime({ offset: true }).exactOptional(),
    mirror_updated: z.iso.datetime({ offset: true }).exactOptional(),
    name: z.string().exactOptional(),
    object_format_name: ObjectFormatNameSchema.meta({
      description: 'ObjectFormatName of the underlying git repository',
    }).exactOptional(),
    open_issues_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    open_pr_counter: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    original_url: z.url().exactOptional(),
    owner: UserSchema.exactOptional(),
    parent: z.lazy(() => RepositorySchema).exactOptional(),
    permissions: PermissionSchema.exactOptional(),
    private: z.boolean().exactOptional(),
    projects_mode: z.string().exactOptional(),
    pull_requests_creation_restriction: z
      .string()
      .meta({
        description: 'who is allowed to create pull requests: "reader", "member" or "writer"',
      })
      .exactOptional(),
    release_counter: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    repo_transfer: RepoTransferSchema.exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    squash_merge_commit_message: z.string().exactOptional(),
    ssh_url: z.url().exactOptional(),
    stars_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    template: z.boolean().exactOptional(),
    topics: z.array(z.string()).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    url: z.url().exactOptional(),
    watchers_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    website: z.string().exactOptional(),
  })
  .meta({ description: 'Repository represents a repository' })

export type Repository = z.infer<typeof RepositorySchema>

export const PullRequestMinimalHeadRepoSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
  url: z.url().exactOptional(),
})

export type PullRequestMinimalHeadRepo = z.infer<typeof PullRequestMinimalHeadRepoSchema>

export const PullRequestMinimalHeadSchema = z.object({
  ref: z.string().exactOptional(),
  repo: PullRequestMinimalHeadRepoSchema.exactOptional(),
  sha: z.string().exactOptional(),
})

export type PullRequestMinimalHead = z.infer<typeof PullRequestMinimalHeadSchema>

export const PullRequestMinimalSchema = z
  .object({
    base: PullRequestMinimalHeadSchema.exactOptional(),
    head: PullRequestMinimalHeadSchema.exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    number: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    url: z.url().exactOptional(),
  })
  .meta({
    description:
      'PullRequestMinimal is the minimal information about a pull request, as\nreturned in the `pull_requests` field of a workflow run.',
  })

export type PullRequestMinimal = z.infer<typeof PullRequestMinimalSchema>

export const ActionWorkflowRunSchema = z
  .object({
    actor: UserSchema.exactOptional(),
    artifacts_url: z.url().exactOptional(),
    cancel_url: z.url().exactOptional(),
    completed_at: z.iso.datetime({ offset: true }).exactOptional(),
    conclusion: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    display_title: z.string().exactOptional(),
    event: z.string().exactOptional(),
    head_branch: z.string().exactOptional(),
    head_repository: RepositorySchema.exactOptional(),
    head_sha: z.string().exactOptional(),
    html_url: z.url().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    jobs_url: z.url().exactOptional(),
    logs_url: z.url().exactOptional(),
    path: z.string().exactOptional(),
    previous_attempt_url: z
      .url()
      .meta({
        description:
          'PreviousAttemptURL is the API URL of the previous attempt of this run, e.g. ".../actions/runs/{run_id}/attempts/{attempt-1}".\nIt is set only when the current attempt is > 1 (i.e. a rerun). For the first attempt, or for legacy runs that pre-date ActionRunAttempt, it is null.',
      })
      .exactOptional(),
    pull_requests: z.array(PullRequestMinimalSchema).exactOptional(),
    repository: RepositorySchema.exactOptional(),
    repository_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    rerun_url: z.url().exactOptional(),
    run_attempt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'RunAttempt is 1-based for runs created after ActionRunAttempt was introduced.\nA value of 0 is a legacy-only sentinel for runs created before attempts existed\nand indicates no corresponding /attempts/{n} resource is available.',
      })
      .exactOptional(),
    run_number: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    started_at: z.iso.datetime({ offset: true }).exactOptional(),
    status: z.string().exactOptional(),
    trigger_actor: UserSchema.exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    url: z.url().exactOptional(),
  })
  .meta({ description: 'ActionWorkflowRun represents a WorkflowRun' })

export type ActionWorkflowRun = z.infer<typeof ActionWorkflowRunSchema>

export const ActionArtifactSchema = z
  .object({
    archive_download_url: z.url().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    expired: z.boolean().exactOptional(),
    expires_at: z.iso.datetime({ offset: true }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    name: z.string().exactOptional(),
    size_in_bytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    url: z.url().exactOptional(),
    workflow_run: ActionWorkflowRunSchema.exactOptional(),
  })
  .meta({ description: 'ActionArtifact represents a ActionArtifact' })

export type ActionArtifact = z.infer<typeof ActionArtifactSchema>

export const ActionArtifactsResponseSchema = z
  .object({
    artifacts: z.array(ActionArtifactSchema).exactOptional(),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'ActionArtifactsResponse returns ActionArtifacts' })

export type ActionArtifactsResponse = z.infer<typeof ActionArtifactsResponseSchema>

export const ActionRunnerLabelSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    name: z.string().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ description: 'ActionRunnerLabel represents a Runner Label' })

export type ActionRunnerLabel = z.infer<typeof ActionRunnerLabelSchema>

export const ActionRunnerSchema = z
  .object({
    busy: z.boolean().exactOptional(),
    disabled: z.boolean().exactOptional(),
    ephemeral: z.boolean().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    labels: z.array(ActionRunnerLabelSchema).exactOptional(),
    name: z.string().exactOptional(),
    status: z.string().exactOptional(),
  })
  .meta({ description: 'ActionRunner represents a Runner' })

export type ActionRunner = z.infer<typeof ActionRunnerSchema>

export const ActionRunnersResponseSchema = z
  .object({
    runners: z.array(ActionRunnerSchema).exactOptional(),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'ActionRunnersResponse returns Runners' })

export type ActionRunnersResponse = z.infer<typeof ActionRunnersResponseSchema>

export const ActionTaskSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    display_title: z
      .string()
      .meta({ description: 'DisplayTitle is the display title for the workflow run' })
      .exactOptional(),
    event: z
      .string()
      .meta({ description: 'Event is the type of event that triggered the workflow' })
      .exactOptional(),
    head_branch: z
      .string()
      .meta({ description: 'HeadBranch is the branch that triggered the workflow' })
      .exactOptional(),
    head_sha: z
      .string()
      .meta({ description: 'HeadSHA is the commit SHA that triggered the workflow' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID is the unique identifier for the action task' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name is the name of the workflow' }).exactOptional(),
    run_number: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'RunNumber is the sequential number of the workflow run' })
      .exactOptional(),
    run_started_at: z.iso.datetime({ offset: true }).exactOptional(),
    status: z
      .string()
      .meta({ description: 'Status indicates the current status of the workflow run' })
      .exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    url: z.url().meta({ description: 'URL is the API URL for this workflow run' }).exactOptional(),
    workflow_id: z
      .string()
      .meta({ description: 'WorkflowID is the identifier of the workflow' })
      .exactOptional(),
  })
  .meta({ description: 'ActionTask represents a ActionTask' })

export type ActionTask = z.infer<typeof ActionTaskSchema>

export const ActionTaskResponseSchema = z
  .object({
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'TotalCount is the total number of workflow runs' })
      .exactOptional(),
    workflow_runs: z
      .array(ActionTaskSchema)
      .meta({ description: 'Entries contains the list of workflow runs' })
      .exactOptional(),
  })
  .meta({ description: 'ActionTaskResponse returns a ActionTask' })

export type ActionTaskResponse = z.infer<typeof ActionTaskResponseSchema>

export const ActionVariableSchema = z
  .object({
    data: z.string().meta({ description: 'the value of the variable' }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'the description of the variable' })
      .exactOptional(),
    name: z.string().meta({ description: 'the name of the variable' }).exactOptional(),
    owner_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'the owner to which the variable belongs' })
      .exactOptional(),
    repo_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'the repository to which the variable belongs' })
      .exactOptional(),
  })
  .meta({ description: 'ActionVariable return value of the query API' })

export type ActionVariable = z.infer<typeof ActionVariableSchema>

export const ActionWorkflowSchema = z
  .object({
    badge_url: z
      .url()
      .meta({ description: 'BadgeURL is the URL for the workflow badge' })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    deleted_at: z.iso.datetime({ offset: true }).exactOptional(),
    html_url: z
      .url()
      .meta({ description: 'HTMLURL is the web URL for viewing the workflow' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'ID is the unique identifier for the workflow' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name is the name of the workflow' }).exactOptional(),
    path: z.string().meta({ description: 'Path is the file path of the workflow' }).exactOptional(),
    state: z
      .string()
      .meta({ description: 'State indicates if the workflow is active or disabled' })
      .exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    url: z.url().meta({ description: 'URL is the API URL for this workflow' }).exactOptional(),
  })
  .meta({ description: 'ActionWorkflow represents a ActionWorkflow' })

export type ActionWorkflow = z.infer<typeof ActionWorkflowSchema>

export const ActionWorkflowStepSchema = z
  .object({
    completed_at: z.iso.datetime({ offset: true }).exactOptional(),
    conclusion: z.string().exactOptional(),
    name: z.string().exactOptional(),
    number: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    started_at: z.iso.datetime({ offset: true }).exactOptional(),
    status: z.string().exactOptional(),
  })
  .meta({ description: 'ActionWorkflowStep represents a step of a WorkflowJob' })

export type ActionWorkflowStep = z.infer<typeof ActionWorkflowStepSchema>

export const ActionWorkflowJobSchema = z
  .object({
    completed_at: z.iso.datetime({ offset: true }).exactOptional(),
    conclusion: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    head_branch: z.string().exactOptional(),
    head_sha: z.string().exactOptional(),
    html_url: z.url().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    labels: z.array(z.string()).exactOptional(),
    name: z.string().exactOptional(),
    run_attempt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    run_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    run_url: z.url().exactOptional(),
    runner_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    runner_name: z.string().exactOptional(),
    started_at: z.iso.datetime({ offset: true }).exactOptional(),
    status: z.string().exactOptional(),
    steps: z.array(ActionWorkflowStepSchema).exactOptional(),
    url: z.url().exactOptional(),
  })
  .meta({ description: 'ActionWorkflowJob represents a WorkflowJob' })

export type ActionWorkflowJob = z.infer<typeof ActionWorkflowJobSchema>

export const ActionWorkflowJobsResponseSchema = z
  .object({
    jobs: z.array(ActionWorkflowJobSchema).exactOptional(),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'ActionWorkflowJobsResponse returns ActionWorkflowJobs' })

export type ActionWorkflowJobsResponse = z.infer<typeof ActionWorkflowJobsResponseSchema>

export const ActionWorkflowResponseSchema = z
  .object({
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    workflows: z.array(ActionWorkflowSchema).exactOptional(),
  })
  .meta({ description: 'ActionWorkflowResponse returns a ActionWorkflow' })

export type ActionWorkflowResponse = z.infer<typeof ActionWorkflowResponseSchema>

export const ActionWorkflowRunsResponseSchema = z
  .object({
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    workflow_runs: z.array(ActionWorkflowRunSchema).exactOptional(),
  })
  .meta({ description: 'ActionWorkflowRunsResponse returns ActionWorkflowRuns' })

export type ActionWorkflowRunsResponse = z.infer<typeof ActionWorkflowRunsResponseSchema>

export const AttachmentSchema = z
  .object({
    browser_download_url: z
      .url()
      .meta({ description: 'DownloadURL is the URL to download the attachment' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Created is the time when the attachment was uploaded' })
      .exactOptional(),
    digest: z
      .string()
      .meta({
        description:
          'Digest is the SHA-256 of the content as "sha256:{hex}", omitted when not recorded at upload',
      })
      .exactOptional(),
    download_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'DownloadCount is the number of times the attachment has been downloaded',
      })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID is the unique identifier for the attachment' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name is the filename of the attachment' })
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Size is the file size in bytes' })
      .exactOptional(),
    uuid: z
      .string()
      .meta({ description: 'UUID is the unique identifier for the attachment file' })
      .exactOptional(),
  })
  .meta({ description: 'Attachment a generic attachment' })

export type Attachment = z.infer<typeof AttachmentSchema>

export const CommentSchema = z
  .object({
    assets: z
      .array(AttachmentSchema)
      .meta({ description: 'Attachments contains files attached to the comment' })
      .exactOptional(),
    body: z
      .string()
      .meta({ description: 'Body contains the comment text content' })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    html_url: z
      .url()
      .meta({ description: 'HTMLURL is the web URL for viewing the comment' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID is the unique identifier for the comment' })
      .exactOptional(),
    issue_url: z
      .url()
      .meta({ description: 'IssueURL is the API URL for the issue' })
      .exactOptional(),
    pull_request_url: z
      .url()
      .meta({ description: 'PRURL is the API URL for the pull request (if applicable)' })
      .exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({ description: 'Comment represents a comment on a commit or issue' })

export type Comment = z.infer<typeof CommentSchema>

export const ActivitySchema = z.object({
  act_user: UserSchema.exactOptional(),
  act_user_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the user who performed the action' })
    .exactOptional(),
  comment: CommentSchema.exactOptional(),
  comment_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the comment associated with the activity (if applicable)' })
    .exactOptional(),
  content: z
    .string()
    .meta({ description: 'Additional content or details about the activity' })
    .exactOptional(),
  created: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time when the activity occurred' })
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The unique identifier of the activity' })
    .exactOptional(),
  is_private: z
    .boolean()
    .meta({ description: 'Whether this activity is from a private repository' })
    .exactOptional(),
  op_type: z
    .enum([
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
    ])
    .meta({ description: 'the type of action' })
    .exactOptional(),
  ref_name: z
    .string()
    .meta({
      description: 'The name of the git reference (branch/tag) associated with the activity',
    })
    .exactOptional(),
  repo: RepositorySchema.exactOptional(),
  repo_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the repository associated with the activity' })
    .exactOptional(),
  user_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The ID of the user who receives/sees this activity' })
    .exactOptional(),
})

export type Activity = z.infer<typeof ActivitySchema>

export const RepoWritePermissionSchema = z.enum(['read', 'write', 'admin'])

export type RepoWritePermission = z.infer<typeof RepoWritePermissionSchema>

export const AddCollaboratorOptionSchema = z
  .object({
    permission: RepoWritePermissionSchema.meta({
      description: 'Permission level to grant the collaborator',
    }).exactOptional(),
  })
  .meta({
    description:
      'AddCollaboratorOption options when adding a user as a collaborator of a repository',
  })

export type AddCollaboratorOption = z.infer<typeof AddCollaboratorOptionSchema>

export const AddTimeOptionSchema = z
  .object({
    created: z.iso.datetime({ offset: true }).exactOptional(),
    time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'time in seconds' }),
    user_name: z
      .string()
      .meta({
        description: 'username of the user who spent the time working on the issue (optional)',
      })
      .exactOptional(),
  })
  .meta({ description: 'AddTimeOption options for adding time to an issue' })

export type AddTimeOption = z.infer<typeof AddTimeOptionSchema>

export const AddToMergeQueueOptionSchema = z
  .object({
    head_commit_id: z
      .string()
      .meta({ description: 'Only add the pull request if its head is still this commit' })
      .exactOptional(),
    jump: z
      .boolean()
      .meta({
        description:
          'Put the pull request at the front of the queue, even if already queued, requires repository admin',
      })
      .exactOptional(),
  })
  .meta({
    description: 'AddToMergeQueueOption options for adding a pull request to the merge queue',
  })

export type AddToMergeQueueOption = z.infer<typeof AddToMergeQueueOptionSchema>

export const AnnotatedTagObjectSchema = z
  .object({
    sha: z.string().meta({ description: 'The SHA hash of the tagged object' }).exactOptional(),
    type: z
      .string()
      .meta({ description: 'The type of the tagged object (e.g., commit, tree)' })
      .exactOptional(),
    url: z.url().meta({ description: 'The URL to access the tagged object' }).exactOptional(),
  })
  .meta({ description: 'AnnotatedTagObject contains meta information of the tag object' })

export type AnnotatedTagObject = z.infer<typeof AnnotatedTagObjectSchema>

export const CommitUserSchema = z.object({
  date: z
    .string()
    .meta({ description: 'Date is the commit date in string format' })
    .exactOptional(),
  email: z.email().meta({ description: "Email is the person's email address" }).exactOptional(),
  name: z.string().meta({ description: "Name is the person's name" }).exactOptional(),
})

export type CommitUser = z.infer<typeof CommitUserSchema>

export const PayloadUserSchema = z
  .object({
    email: z.email().exactOptional(),
    name: z.string().meta({ description: 'Full name of the commit author' }).exactOptional(),
    username: z.string().meta({ description: 'username of the user' }).exactOptional(),
  })
  .meta({ description: 'PayloadUser represents the author or committer of a commit' })

export type PayloadUser = z.infer<typeof PayloadUserSchema>

export const PayloadCommitVerificationSchema = z
  .object({
    payload: z.string().meta({ description: 'The signed payload content' }).exactOptional(),
    reason: z
      .string()
      .meta({ description: 'The reason for the verification status' })
      .exactOptional(),
    signature: z.string().meta({ description: 'The GPG signature of the commit' }).exactOptional(),
    signer: PayloadUserSchema.exactOptional(),
    verified: z
      .boolean()
      .meta({ description: 'Whether the commit signature is verified' })
      .exactOptional(),
  })
  .meta({ description: 'PayloadCommitVerification represents the GPG verification of a commit' })

export type PayloadCommitVerification = z.infer<typeof PayloadCommitVerificationSchema>

export const AnnotatedTagSchema = z
  .object({
    message: z
      .string()
      .meta({ description: 'The message associated with the annotated tag' })
      .exactOptional(),
    object: AnnotatedTagObjectSchema.exactOptional(),
    sha: z.string().meta({ description: 'The SHA hash of the annotated tag' }).exactOptional(),
    tag: z.string().meta({ description: 'The name of the annotated tag' }).exactOptional(),
    tagger: CommitUserSchema.exactOptional(),
    url: z.url().meta({ description: 'The URL to access the annotated tag' }).exactOptional(),
    verification: PayloadCommitVerificationSchema.exactOptional(),
  })
  .meta({ description: 'AnnotatedTag represents an annotated tag' })

export type AnnotatedTag = z.infer<typeof AnnotatedTagSchema>

export const IdentitySchema = z
  .object({
    email: z.email().meta({ description: "Email is the person's email address" }).exactOptional(),
    name: z.string().meta({ description: "Name is the person's name" }).exactOptional(),
  })
  .meta({ description: "Identity for a person's identity like an author or committer" })

export type Identity = z.infer<typeof IdentitySchema>

export const CommitDateOptionsSchema = z
  .object({
    author: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Author is the author date for the commit' })
      .exactOptional(),
    committer: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Committer is the committer date for the commit' })
      .exactOptional(),
  })
  .meta({ description: 'CommitDateOptions store dates for GIT_AUTHOR_DATE and GIT_COMMITTER_DATE' })

export type CommitDateOptions = z.infer<typeof CommitDateOptionsSchema>

export const ApplyDiffPatchFileOptionsSchema = z
  .object({
    author: IdentitySchema.exactOptional(),
    branch: z
      .string()
      .meta({
        description:
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
      })
      .exactOptional(),
    committer: IdentitySchema.exactOptional(),
    content: z.string(),
    dates: CommitDateOptionsSchema.exactOptional(),
    force_push: z
      .boolean()
      .meta({
        description: 'force_push (optional) will do a force-push if the new branch already exists',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
      })
      .exactOptional(),
    new_branch: z
      .string()
      .meta({
        description:
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
      })
      .exactOptional(),
    signoff: z
      .boolean()
      .meta({
        description:
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ApplyDiffPatchFileOptions options for applying a diff patch\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
  })

export type ApplyDiffPatchFileOptions = z.infer<typeof ApplyDiffPatchFileOptionsSchema>

export const BadgeSchema = z
  .object({
    description: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    image_url: z.url().exactOptional(),
    slug: z.string().exactOptional(),
  })
  .meta({ description: 'Badge represents a user badge' })

export type Badge = z.infer<typeof BadgeSchema>

export const PayloadCommitSchema = z
  .object({
    added: z
      .array(z.string())
      .meta({ description: 'List of files added in this commit' })
      .exactOptional(),
    author: PayloadUserSchema.exactOptional(),
    committer: PayloadUserSchema.exactOptional(),
    id: z.string().meta({ description: 'sha1 hash of the commit' }).exactOptional(),
    message: z.string().meta({ description: 'The commit message' }).exactOptional(),
    modified: z
      .array(z.string())
      .meta({ description: 'List of files modified in this commit' })
      .exactOptional(),
    removed: z
      .array(z.string())
      .meta({ description: 'List of files removed in this commit' })
      .exactOptional(),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp when the commit was made' })
      .exactOptional(),
    tree_id: z.string().exactOptional(),
    url: z.url().meta({ description: 'The URL to view this commit' }).exactOptional(),
    verification: PayloadCommitVerificationSchema.exactOptional(),
  })
  .meta({ description: 'PayloadCommit represents a commit' })

export type PayloadCommit = z.infer<typeof PayloadCommitSchema>

export const BranchSchema = z
  .object({
    commit: PayloadCommitSchema.exactOptional(),
    effective_branch_protection_name: z
      .string()
      .meta({
        description:
          'EffectiveBranchProtectionName is the name of the effective branch protection rule',
      })
      .exactOptional(),
    enable_status_check: z
      .boolean()
      .meta({ description: 'EnableStatusCheck indicates if status checks are enabled' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name is the branch name' }).exactOptional(),
    protected: z
      .boolean()
      .meta({ description: 'Protected indicates if the branch is protected' })
      .exactOptional(),
    required_approvals: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'RequiredApprovals is the number of required approvals for pull requests',
      })
      .exactOptional(),
    status_check_contexts: z
      .array(z.string())
      .meta({
        description: 'StatusCheckContexts contains the list of required status check contexts',
      })
      .exactOptional(),
    user_can_merge: z
      .boolean()
      .meta({ description: 'UserCanMerge indicates if the current user can merge to this branch' })
      .exactOptional(),
    user_can_push: z
      .boolean()
      .meta({ description: 'UserCanPush indicates if the current user can push to this branch' })
      .exactOptional(),
  })
  .meta({ description: 'Branch represents a repository branch' })

export type Branch = z.infer<typeof BranchSchema>

export const MergeQueueGroupingStrategySchema = z.enum(['ALLGREEN', 'HEADGREEN'])

export type MergeQueueGroupingStrategy = z.infer<typeof MergeQueueGroupingStrategySchema>

export const MergeQueueMergeMethodSchema = z.enum(['merge', 'rebase', 'rebase-merge', 'squash'])

export type MergeQueueMergeMethod = z.infer<typeof MergeQueueMergeMethodSchema>

export const BranchProtectionMergeQueueSchema = z
  .object({
    check_response_timeout_minutes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Minutes after which required checks that did not report count as failed',
      })
      .exactOptional(),
    grouping_strategy: MergeQueueGroupingStrategySchema.meta({
      description:
        'ALLGREEN requires every entry to pass, HEADGREEN only the last entry of a group',
    }).exactOptional(),
    max_entries_to_build: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Maximum number of queue entries built and tested at the same time, 0 pauses new builds',
      })
      .exactOptional(),
    max_entries_to_merge: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Maximum number of pull requests merged together' })
      .exactOptional(),
    merge_method: MergeQueueMergeMethodSchema.meta({
      description: 'merge, rebase, rebase-merge or squash',
    }).exactOptional(),
    min_entries_to_merge: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Minimum number of pull requests merged together' })
      .exactOptional(),
    min_entries_to_merge_wait_minutes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Minutes to wait for the minimum group size before merging anyway' })
      .exactOptional(),
  })
  .meta({
    description: 'BranchProtectionMergeQueue holds the merge queue settings of a branch protection',
  })

export type BranchProtectionMergeQueue = z.infer<typeof BranchProtectionMergeQueueSchema>

export const BranchProtectionSchema = z
  .object({
    approvals_whitelist_teams: z.array(z.string()).exactOptional(),
    approvals_whitelist_username: z.array(z.string()).exactOptional(),
    block_admin_merge_override: z.boolean().exactOptional(),
    block_on_codeowner_reviews: z.boolean().exactOptional(),
    block_on_official_review_requests: z.boolean().exactOptional(),
    block_on_outdated_branch: z.boolean().exactOptional(),
    block_on_rejected_reviews: z.boolean().exactOptional(),
    branch_name: z.string().exactOptional(),
    bypass_allowlist_teams: z.array(z.string()).exactOptional(),
    bypass_allowlist_usernames: z.array(z.string()).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    deletion_allowlist_teams: z.array(z.string()).exactOptional(),
    deletion_allowlist_usernames: z.array(z.string()).exactOptional(),
    dismiss_stale_approvals: z.boolean().exactOptional(),
    enable_approvals_whitelist: z.boolean().exactOptional(),
    enable_bypass_allowlist: z.boolean().exactOptional(),
    enable_deletion: z.boolean().exactOptional(),
    enable_deletion_allowlist: z.boolean().exactOptional(),
    enable_force_push: z.boolean().exactOptional(),
    enable_force_push_allowlist: z.boolean().exactOptional(),
    enable_merge_whitelist: z.boolean().exactOptional(),
    enable_push: z.boolean().exactOptional(),
    enable_push_whitelist: z.boolean().exactOptional(),
    enable_status_check: z.boolean().exactOptional(),
    force_push_allowlist_deploy_keys: z.boolean().exactOptional(),
    force_push_allowlist_teams: z.array(z.string()).exactOptional(),
    force_push_allowlist_usernames: z.array(z.string()).exactOptional(),
    ignore_stale_approvals: z.boolean().exactOptional(),
    merge_queue: BranchProtectionMergeQueueSchema.exactOptional(),
    merge_whitelist_teams: z.array(z.string()).exactOptional(),
    merge_whitelist_usernames: z.array(z.string()).exactOptional(),
    priority: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Priority is the priority of this branch protection rule' })
      .exactOptional(),
    protected_file_patterns: z.string().exactOptional(),
    push_whitelist_deploy_keys: z.boolean().exactOptional(),
    push_whitelist_teams: z.array(z.string()).exactOptional(),
    push_whitelist_usernames: z.array(z.string()).exactOptional(),
    require_merge_queue: z.boolean().exactOptional(),
    require_signed_commits: z.boolean().exactOptional(),
    required_approvals: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    rule_name: z
      .string()
      .meta({ description: 'RuleName is the name of the branch protection rule' })
      .exactOptional(),
    status_check_contexts: z.array(z.string()).exactOptional(),
    unprotected_file_patterns: z.string().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ description: 'BranchProtection represents a branch protection for a repository' })

export type BranchProtection = z.infer<typeof BranchProtectionSchema>

export const BranchProtectionMergeQueueOptionSchema = z
  .object({
    check_response_timeout_minutes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Minutes after which required checks that did not report count as failed',
      })
      .exactOptional(),
    grouping_strategy: MergeQueueGroupingStrategySchema.meta({
      description:
        'ALLGREEN requires every entry to pass, HEADGREEN only the last entry of a group',
    }).exactOptional(),
    max_entries_to_build: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Maximum number of queue entries built and tested at the same time, 0 pauses new builds',
      })
      .exactOptional(),
    max_entries_to_merge: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Maximum number of pull requests merged together' })
      .exactOptional(),
    merge_method: MergeQueueMergeMethodSchema.meta({
      description: 'merge, rebase, rebase-merge or squash',
    }).exactOptional(),
    min_entries_to_merge: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Minimum number of pull requests merged together' })
      .exactOptional(),
    min_entries_to_merge_wait_minutes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Minutes to wait for the minimum group size before merging anyway' })
      .exactOptional(),
  })
  .meta({
    description:
      'BranchProtectionMergeQueueOption sets merge queue settings of a branch protection, unset fields are kept',
  })

export type BranchProtectionMergeQueueOption = z.infer<
  typeof BranchProtectionMergeQueueOptionSchema
>

export const ChangeFileOperationSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'new or updated file content, it must be base64 encoded' })
      .exactOptional(),
    from_path: z.string().meta({ description: 'old path of the file to move' }).exactOptional(),
    operation: z
      .enum(['create', 'update', 'upload', 'rename', 'delete'])
      .meta({
        description:
          'indicates what to do with the file: "create" for creating a new file, "update" for updating an existing file,\n"upload" for creating or updating a file, "rename" for renaming a file, and "delete" for deleting an existing file.',
      }),
    path: z.string().meta({ description: 'path to the existing or new file' }),
    sha: z
      .string()
      .meta({
        description:
          'the blob ID (SHA) for the file that already exists, required for changing existing files',
      })
      .exactOptional(),
  })
  .meta({ description: 'ChangeFileOperation for creating, updating or deleting a file' })

export type ChangeFileOperation = z.infer<typeof ChangeFileOperationSchema>

export const ChangeFilesOptionsSchema = z
  .object({
    author: IdentitySchema.exactOptional(),
    branch: z
      .string()
      .meta({
        description:
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
      })
      .exactOptional(),
    committer: IdentitySchema.exactOptional(),
    dates: CommitDateOptionsSchema.exactOptional(),
    files: z.array(ChangeFileOperationSchema).meta({ description: 'list of file operations' }),
    force_push: z
      .boolean()
      .meta({
        description: 'force_push (optional) will do a force-push if the new branch already exists',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
      })
      .exactOptional(),
    new_branch: z
      .string()
      .meta({
        description:
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
      })
      .exactOptional(),
    signoff: z
      .boolean()
      .meta({
        description:
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ChangeFilesOptions options for creating, updating or deleting multiple files\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
  })

export type ChangeFilesOptions = z.infer<typeof ChangeFilesOptionsSchema>

export const ChangedFileSchema = z
  .object({
    additions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of lines added to the file' })
      .exactOptional(),
    changes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The total number of changes to the file' })
      .exactOptional(),
    contents_url: z
      .url()
      .meta({ description: 'The API URL to get the file contents' })
      .exactOptional(),
    deletions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of lines deleted from the file' })
      .exactOptional(),
    filename: z.string().meta({ description: 'The name of the changed file' }).exactOptional(),
    html_url: z
      .url()
      .meta({ description: 'The HTML URL to view the file changes' })
      .exactOptional(),
    previous_filename: z
      .string()
      .meta({ description: 'The previous filename if the file was renamed' })
      .exactOptional(),
    raw_url: z.url().meta({ description: 'The raw URL to download the file' }).exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the file change (added, modified, deleted, etc.)' })
      .exactOptional(),
  })
  .meta({ description: 'ChangedFile store information about files affected by the pull request' })

export type ChangedFile = z.infer<typeof ChangedFileSchema>

export const CodeSearchTextMatchTermSchema = z.object({
  indices: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .meta({ description: 'Start and end UTF-8 byte offsets in the fragment, end-exclusive' })
    .exactOptional(),
  text: z.string().exactOptional(),
})

export type CodeSearchTextMatchTerm = z.infer<typeof CodeSearchTextMatchTermSchema>

export const CodeSearchTextMatchSchema = z.object({
  fragment: z.string().exactOptional(),
  matches: z.array(CodeSearchTextMatchTermSchema).exactOptional(),
  object_type: z.string().exactOptional(),
  object_url: z.url().exactOptional(),
  property: z.string().exactOptional(),
})

export type CodeSearchTextMatch = z.infer<typeof CodeSearchTextMatchSchema>

export const CodeSearchResultItemSchema = z.object({
  html_url: z.url().meta({ description: 'File URL at the searched commit' }).exactOptional(),
  language: z
    .string()
    .meta({ description: 'Programming language (Gitea extension)' })
    .exactOptional(),
  name: z.string().exactOptional(),
  path: z.string().exactOptional(),
  repository: RepositorySchema.exactOptional(),
  text_matches: z.array(CodeSearchTextMatchSchema).exactOptional(),
  url: z.url().meta({ description: 'Contents API URL at the searched commit' }).exactOptional(),
})

export type CodeSearchResultItem = z.infer<typeof CodeSearchResultItemSchema>

export const CodeSearchResultsSchema = z.object({
  incomplete_results: z.boolean().meta({ description: 'Search stopped early' }).exactOptional(),
  items: z.array(CodeSearchResultItemSchema).exactOptional(),
  total_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type CodeSearchResults = z.infer<typeof CodeSearchResultsSchema>

export const CommitStatusStateSchema = z.enum([
  'pending',
  'running',
  'success',
  'error',
  'failure',
  'warning',
  'skipped',
])

export type CommitStatusState = z.infer<typeof CommitStatusStateSchema>

export const CommitStatusSchema = z
  .object({
    context: z
      .string()
      .meta({ description: 'Context is the unique context identifier for the status' })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    creator: UserSchema.exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description provides a brief description of the status' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID is the unique identifier for the commit status' })
      .exactOptional(),
    status: CommitStatusStateSchema.meta({
      description:
        'State represents the status state (pending, running, success, error, failure, warning, skipped)',
    }).exactOptional(),
    target_url: z
      .url()
      .meta({ description: 'TargetURL is the URL to link to for more details' })
      .exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    url: z.url().meta({ description: 'URL is the API URL for this status' }).exactOptional(),
  })
  .meta({ description: 'CommitStatus holds a single status of a single Commit' })

export type CommitStatus = z.infer<typeof CommitStatusSchema>

export const CombinedStatusSchema = z
  .object({
    commit_url: z
      .url()
      .meta({ description: 'CommitURL is the API URL for the commit' })
      .exactOptional(),
    repository: RepositorySchema.exactOptional(),
    sha: z
      .string()
      .meta({ description: 'SHA is the commit SHA this status applies to' })
      .exactOptional(),
    state: CommitStatusStateSchema.meta({
      description: 'State is the overall combined status state',
    }).exactOptional(),
    statuses: z
      .array(CommitStatusSchema)
      .meta({ description: 'Statuses contains all individual commit statuses' })
      .exactOptional(),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'TotalCount is the total number of statuses' })
      .exactOptional(),
    url: z
      .url()
      .meta({ description: 'URL is the API URL for this combined status' })
      .exactOptional(),
  })
  .meta({
    description: 'CombinedStatus holds the combined state of several statuses for a single commit',
  })

export type CombinedStatus = z.infer<typeof CombinedStatusSchema>

export const CommitMetaSchema = z.object({
  created: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Created is the time when the commit was created' })
    .exactOptional(),
  sha: z.string().meta({ description: 'SHA is the commit SHA hash' }).exactOptional(),
  url: z.url().meta({ description: 'URL is the API URL for the commit' }).exactOptional(),
})

export type CommitMeta = z.infer<typeof CommitMetaSchema>

export const RepoCommitSchema = z.object({
  author: CommitUserSchema.exactOptional(),
  committer: CommitUserSchema.exactOptional(),
  message: z.string().meta({ description: 'Message is the commit message' }).exactOptional(),
  tree: CommitMetaSchema.exactOptional(),
  url: z.url().meta({ description: 'URL is the API URL for the commit' }).exactOptional(),
  verification: PayloadCommitVerificationSchema.exactOptional(),
})

export type RepoCommit = z.infer<typeof RepoCommitSchema>

export const CommitAffectedFilesSchema = z
  .object({
    filename: z
      .string()
      .meta({ description: 'Filename is the path of the affected file' })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'Status indicates how the file was affected (added, modified, deleted)',
      })
      .exactOptional(),
  })
  .meta({ description: 'CommitAffectedFiles store information about files affected by the commit' })

export type CommitAffectedFiles = z.infer<typeof CommitAffectedFilesSchema>

export const CommitStatsSchema = z
  .object({
    additions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Additions is the number of lines added' })
      .exactOptional(),
    deletions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Deletions is the number of lines deleted' })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Total is the total number of lines changed' })
      .exactOptional(),
  })
  .meta({ description: 'CommitStats is statistics for a RepoCommit' })

export type CommitStats = z.infer<typeof CommitStatsSchema>

export const CommitSchema = z.object({
  author: UserSchema.exactOptional(),
  commit: RepoCommitSchema.exactOptional(),
  committer: UserSchema.exactOptional(),
  created: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Created is the time when the commit was created' })
    .exactOptional(),
  files: z
    .array(CommitAffectedFilesSchema)
    .meta({ description: 'Files contains information about files affected by the commit' })
    .exactOptional(),
  html_url: z
    .url()
    .meta({ description: 'HTMLURL is the web URL for viewing the commit' })
    .exactOptional(),
  parents: z
    .array(CommitMetaSchema)
    .meta({ description: 'Parents contains the parent commit information' })
    .exactOptional(),
  sha: z.string().meta({ description: 'SHA is the commit SHA hash' }).exactOptional(),
  stats: CommitStatsSchema.exactOptional(),
  url: z.url().meta({ description: 'URL is the API URL for the commit' }).exactOptional(),
})

export type Commit = z.infer<typeof CommitSchema>

export const CompareSchema = z.object({
  commits: z.array(CommitSchema).exactOptional(),
  total_commits: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type Compare = z.infer<typeof CompareSchema>

export const FileLinksResponseSchema = z
  .object({
    git: z
      .string()
      .meta({ description: 'GitURL is the Git API URL for this file' })
      .exactOptional(),
    html: z.string().meta({ description: 'HTMLURL is the web URL for this file' }).exactOptional(),
    self: z.string().meta({ description: 'Self is the API URL for this file' }).exactOptional(),
  })
  .meta({ description: "FileLinksResponse contains the links for a repo's file" })

export type FileLinksResponse = z.infer<typeof FileLinksResponseSchema>

export const ContentsResponseSchema = z
  .object({
    _links: FileLinksResponseSchema.exactOptional(),
    content: z
      .string()
      .meta({ description: '`content` is populated when `type` is `file`, otherwise null' })
      .exactOptional(),
    download_url: z
      .url()
      .meta({ description: 'DownloadURL is the direct download URL for this file' })
      .exactOptional(),
    encoding: z
      .string()
      .meta({ description: '`encoding` is populated when `type` is `file`, otherwise null' })
      .exactOptional(),
    git_url: z
      .url()
      .meta({ description: 'GitURL is the Git API URL for this blob or tree' })
      .exactOptional(),
    html_url: z
      .url()
      .meta({ description: 'HTMLURL is the web URL for this file or directory' })
      .exactOptional(),
    last_author_date: z.iso.datetime({ offset: true }).exactOptional(),
    last_commit_message: z
      .string()
      .meta({
        description: 'LastCommitMessage is the message of the last commit that affected this file',
      })
      .exactOptional(),
    last_commit_sha: z
      .string()
      .meta({ description: 'LastCommitSHA is the SHA of the last commit that affected this file' })
      .exactOptional(),
    last_committer_date: z.iso.datetime({ offset: true }).exactOptional(),
    lfs_oid: z
      .string()
      .meta({ description: 'LfsOid is the Git LFS object ID if this file is stored in LFS' })
      .exactOptional(),
    lfs_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'LfsSize is the file size if this file is stored in LFS' })
      .exactOptional(),
    mode: z
      .string()
      .meta({
        description:
          '`mode` is the Git file mode as an octal string, e.g. `100644` (regular), `100755` (executable), `120000` (symlink), `160000` (submodule)',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name is the file or directory name' }).exactOptional(),
    path: z
      .string()
      .meta({ description: 'Path is the full path to the file or directory' })
      .exactOptional(),
    sha: z.string().meta({ description: 'SHA is the Git blob or tree SHA' }).exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Size is the file size in bytes' })
      .exactOptional(),
    submodule_git_url: z
      .url()
      .meta({
        description: '`submodule_git_url` is populated when `type` is `submodule`, otherwise null',
      })
      .exactOptional(),
    target: z
      .string()
      .meta({ description: '`target` is populated when `type` is `symlink`, otherwise null' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: '`type` will be `file`, `dir`, `symlink`, or `submodule`' })
      .exactOptional(),
    url: z
      .url()
      .meta({ description: 'URL is the API URL for this file or directory' })
      .exactOptional(),
  })
  .meta({
    description:
      "ContentsResponse contains information about a repo's entry's (dir, file, symlink, submodule) metadata and content",
  })

export type ContentsResponse = z.infer<typeof ContentsResponseSchema>

export const ContentsExtResponseSchema = z.object({
  dir_contents: z
    .array(ContentsResponseSchema)
    .meta({
      description: 'DirContents contains directory listing when the path represents a directory',
    })
    .exactOptional(),
  file_contents: ContentsResponseSchema.exactOptional(),
})

export type ContentsExtResponse = z.infer<typeof ContentsExtResponseSchema>

export const CreateAccessTokenOptionSchema = z
  .object({
    name: z.string(),
    scopes: z
      .array(z.string())
      .meta({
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
      })
      .exactOptional(),
  })
  .meta({ description: 'CreateAccessTokenOption options when create access token' })

export type CreateAccessTokenOption = z.infer<typeof CreateAccessTokenOptionSchema>

export const CreateActionWorkflowDispatchSchema = z
  .object({
    inputs: z.record(z.string(), z.string()).exactOptional(),
    ref: z.string().meta({ examples: ['refs/heads/main'] }),
  })
  .meta({
    description:
      'CreateActionWorkflowDispatch represents the payload for triggering a workflow dispatch event',
  })

export type CreateActionWorkflowDispatch = z.infer<typeof CreateActionWorkflowDispatchSchema>

export const CreateBranchProtectionOptionSchema = z
  .object({
    approvals_whitelist_teams: z.array(z.string()).exactOptional(),
    approvals_whitelist_username: z.array(z.string()).exactOptional(),
    block_admin_merge_override: z.boolean().exactOptional(),
    block_on_codeowner_reviews: z.boolean().exactOptional(),
    block_on_official_review_requests: z.boolean().exactOptional(),
    block_on_outdated_branch: z.boolean().exactOptional(),
    block_on_rejected_reviews: z.boolean().exactOptional(),
    branch_name: z.string().exactOptional(),
    bypass_allowlist_teams: z.array(z.string()).exactOptional(),
    bypass_allowlist_usernames: z.array(z.string()).exactOptional(),
    deletion_allowlist_teams: z.array(z.string()).exactOptional(),
    deletion_allowlist_usernames: z.array(z.string()).exactOptional(),
    dismiss_stale_approvals: z.boolean().exactOptional(),
    enable_approvals_whitelist: z.boolean().exactOptional(),
    enable_bypass_allowlist: z.boolean().exactOptional(),
    enable_deletion: z.boolean().exactOptional(),
    enable_deletion_allowlist: z.boolean().exactOptional(),
    enable_force_push: z.boolean().exactOptional(),
    enable_force_push_allowlist: z
      .boolean()
      .meta({
        description: 'EnableForcePushAllowlist only takes effect when enable_force_push is true',
      })
      .exactOptional(),
    enable_merge_whitelist: z.boolean().exactOptional(),
    enable_push: z.boolean().exactOptional(),
    enable_push_whitelist: z.boolean().exactOptional(),
    enable_status_check: z.boolean().exactOptional(),
    force_push_allowlist_deploy_keys: z.boolean().exactOptional(),
    force_push_allowlist_teams: z.array(z.string()).exactOptional(),
    force_push_allowlist_usernames: z.array(z.string()).exactOptional(),
    ignore_stale_approvals: z.boolean().exactOptional(),
    merge_queue: BranchProtectionMergeQueueOptionSchema.exactOptional(),
    merge_whitelist_teams: z.array(z.string()).exactOptional(),
    merge_whitelist_usernames: z.array(z.string()).exactOptional(),
    priority: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    protected_file_patterns: z.string().exactOptional(),
    push_whitelist_deploy_keys: z.boolean().exactOptional(),
    push_whitelist_teams: z.array(z.string()).exactOptional(),
    push_whitelist_usernames: z.array(z.string()).exactOptional(),
    require_merge_queue: z.boolean().exactOptional(),
    require_signed_commits: z.boolean().exactOptional(),
    required_approvals: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    rule_name: z.string().exactOptional(),
    status_check_contexts: z.array(z.string()).exactOptional(),
    unprotected_file_patterns: z.string().exactOptional(),
  })
  .meta({ description: 'CreateBranchProtectionOption options for creating a branch protection' })

export type CreateBranchProtectionOption = z.infer<typeof CreateBranchProtectionOptionSchema>

export const CreateBranchRepoOptionSchema = z
  .object({
    new_branch_name: z.string().meta({ description: 'Name of the branch to create' }),
    old_branch_name: z
      .string()
      .meta({ description: 'Name of the old branch to create from' })
      .exactOptional(),
    old_ref_name: z
      .string()
      .meta({ description: 'Name of the old branch/tag/commit to create from' })
      .exactOptional(),
  })
  .meta({ description: 'CreateBranchRepoOption options when creating a branch in a repository' })

export type CreateBranchRepoOption = z.infer<typeof CreateBranchRepoOptionSchema>

export const CreateDeployKeyTokenOptionSchema = z.object({
  read_only: z
    .boolean()
    .meta({ description: 'Describe if the token has only read access or read/write' })
    .exactOptional(),
  title: z.string().meta({ description: 'Title of the token to add' }),
})

export type CreateDeployKeyTokenOption = z.infer<typeof CreateDeployKeyTokenOptionSchema>

export const CreateEmailOptionSchema = z
  .object({
    emails: z.array(z.string()).meta({ description: 'email addresses to add' }).exactOptional(),
  })
  .meta({ description: 'CreateEmailOption options when creating email addresses' })

export type CreateEmailOption = z.infer<typeof CreateEmailOptionSchema>

export const CreateFileOptionsSchema = z
  .object({
    author: IdentitySchema.exactOptional(),
    branch: z
      .string()
      .meta({
        description:
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
      })
      .exactOptional(),
    committer: IdentitySchema.exactOptional(),
    content: z.string().meta({ description: 'content must be base64 encoded' }),
    dates: CommitDateOptionsSchema.exactOptional(),
    force_push: z
      .boolean()
      .meta({
        description: 'force_push (optional) will do a force-push if the new branch already exists',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
      })
      .exactOptional(),
    new_branch: z
      .string()
      .meta({
        description:
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
      })
      .exactOptional(),
    signoff: z
      .boolean()
      .meta({
        description:
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'CreateFileOptions options for creating a file\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
  })

export type CreateFileOptions = z.infer<typeof CreateFileOptionsSchema>

export const CreateForkOptionSchema = z
  .object({
    name: z.string().meta({ description: 'name of the forked repository' }).exactOptional(),
    organization: z
      .string()
      .meta({ description: 'organization name, if forking into an organization' })
      .exactOptional(),
  })
  .meta({ description: 'CreateForkOption options for creating a fork' })

export type CreateForkOption = z.infer<typeof CreateForkOptionSchema>

export const CreateGPGKeyOptionSchema = z
  .object({
    armored_public_key: z.string().meta({ description: 'An armored GPG key to add' }),
    armored_signature: z
      .string()
      .meta({ description: 'An optional armored signature for the GPG key' })
      .exactOptional(),
  })
  .meta({ description: 'CreateGPGKeyOption options create user GPG key' })

export type CreateGPGKeyOption = z.infer<typeof CreateGPGKeyOptionSchema>

export const CreateHookOptionConfigSchema = z
  .record(z.string(), z.string())
  .meta({
    description:
      'CreateHookOptionConfig has all config options in it\nrequired are "content_type" and "url" Required',
  })

export type CreateHookOptionConfig = z.infer<typeof CreateHookOptionConfigSchema>

export const CreateHookOptionSchema = z
  .object({
    active: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the webhook should be active upon creation' })
      .exactOptional(),
    authorization_header: z
      .string()
      .meta({ description: 'Authorization header to include in webhook requests' })
      .exactOptional(),
    branch_filter: z
      .string()
      .meta({
        description: 'Branch filter pattern to determine which branches trigger the webhook',
      })
      .exactOptional(),
    config: CreateHookOptionConfigSchema,
    events: z
      .array(z.string())
      .meta({ description: 'List of events that will trigger this webhook' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Optional human-readable name for the webhook' })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'The type of the webhook to create' }),
  })
  .meta({ description: 'CreateHookOption options when create a hook' })

export type CreateHookOption = z.infer<typeof CreateHookOptionSchema>

export const CreateIssueCommentOptionSchema = z
  .object({ body: z.string().meta({ description: 'Body is the comment text content' }) })
  .meta({ description: 'CreateIssueCommentOption options for creating a comment on an issue' })

export type CreateIssueCommentOption = z.infer<typeof CreateIssueCommentOptionSchema>

export const CreateIssueOptionSchema = z
  .object({
    assignee: z.string().meta({ description: 'deprecated', deprecated: true }).exactOptional(),
    assignees: z.array(z.string()).exactOptional(),
    body: z.string().exactOptional(),
    closed: z.boolean().exactOptional(),
    due_date: z.iso.datetime({ offset: true }).exactOptional(),
    labels: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({ description: 'list of label ids' })
      .exactOptional(),
    milestone: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'milestone id' })
      .exactOptional(),
    projects: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({ description: 'list of project ids' })
      .exactOptional(),
    ref: z.string().exactOptional(),
    title: z.string(),
  })
  .meta({ description: 'CreateIssueOption options to create one issue' })

export type CreateIssueOption = z.infer<typeof CreateIssueOptionSchema>

export const CreateKeyOptionSchema = z.object({
  key: z.string().meta({ description: 'An armored SSH key to add' }),
  read_only: z
    .boolean()
    .meta({ description: 'Describe if the key has only read access or read/write' })
    .exactOptional(),
  title: z.string().meta({ description: 'Title of the key to add' }),
})

export type CreateKeyOption = z.infer<typeof CreateKeyOptionSchema>

export const CreateLabelOptionSchema = z
  .object({
    color: z.string().meta({ examples: ['#00aabb'] }),
    description: z
      .string()
      .meta({ description: "Description provides additional context about the label's purpose" })
      .exactOptional(),
    exclusive: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    is_archived: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    name: z.string().meta({ description: 'Name is the display name for the new label' }),
  })
  .meta({ description: 'CreateLabelOption options for creating a label' })

export type CreateLabelOption = z.infer<typeof CreateLabelOptionSchema>

export const StateTypeSchema = z.enum(['open', 'closed'])

export type StateType = z.infer<typeof StateTypeSchema>

export const CreateMilestoneOptionSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Description provides details about the milestone' })
      .exactOptional(),
    due_on: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Deadline is the due date for the milestone' })
      .exactOptional(),
    state: StateTypeSchema.meta({
      description: 'State indicates the initial state of the milestone',
    }).exactOptional(),
    title: z
      .string()
      .meta({ description: 'Title is the title of the new milestone' })
      .exactOptional(),
  })
  .meta({ description: 'CreateMilestoneOption options for creating a milestone' })

export type CreateMilestoneOption = z.infer<typeof CreateMilestoneOptionSchema>

export const CreateOAuth2ApplicationOptionsSchema = z
  .object({
    confidential_client: z
      .boolean()
      .meta({ description: 'Whether the client is confidential' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the OAuth2 application' }).exactOptional(),
    redirect_uris: z
      .array(z.string())
      .meta({ description: 'The list of allowed redirect URIs' })
      .exactOptional(),
    skip_secondary_authorization: z
      .boolean()
      .meta({ description: 'Whether to skip secondary authorization' })
      .exactOptional(),
  })
  .meta({
    description: 'CreateOAuth2ApplicationOptions holds options to create an oauth2 application',
  })

export type CreateOAuth2ApplicationOptions = z.infer<typeof CreateOAuth2ApplicationOptionsSchema>

export const CreateOrUpdateSecretOptionSchema = z
  .object({
    data: z.string().meta({ description: 'Data of the secret to update' }),
    description: z
      .string()
      .meta({ description: 'Description of the secret to update' })
      .exactOptional(),
  })
  .meta({ description: 'CreateOrUpdateSecretOption options when creating or updating secret' })

export type CreateOrUpdateSecretOption = z.infer<typeof CreateOrUpdateSecretOptionSchema>

export const CreateOrgOptionSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'The description of the organization' })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'The email address of the organization' })
      .exactOptional(),
    full_name: z
      .string()
      .meta({ description: 'The full display name of the organization' })
      .exactOptional(),
    location: z.string().meta({ description: 'The location of the organization' }).exactOptional(),
    repo_admin_change_team_access: z
      .boolean()
      .meta({ description: 'Whether repository administrators can change team access' })
      .exactOptional(),
    username: z.string().meta({ description: 'username of the organization' }),
    visibility: VisibilityStringSchema.meta({
      description: 'possible values are `public` (default), `limited` or `private`',
    }).exactOptional(),
    website: z
      .string()
      .meta({ description: 'The website URL of the organization' })
      .exactOptional(),
  })
  .meta({ description: 'CreateOrgOption options for creating an organization' })

export type CreateOrgOption = z.infer<typeof CreateOrgOptionSchema>

export const CreateProjectColumnOptionSchema = z
  .object({
    color: z
      .string()
      .meta({ description: 'Column color in 6-digit hex format, e.g. #FF0000' })
      .exactOptional(),
    title: z.string(),
  })
  .meta({
    description: 'CreateProjectColumnOption represents options for creating a project column',
  })

export type CreateProjectColumnOption = z.infer<typeof CreateProjectColumnOptionSchema>

export const CreateProjectOptionSchema = z
  .object({
    card_type: z
      .string()
      .meta({ description: 'Card type: "text_only" or "images_and_text"' })
      .exactOptional(),
    description: z.string().exactOptional(),
    template_type: z
      .string()
      .meta({ description: 'Template type: "none", "basic_kanban" or "bug_triage"' })
      .exactOptional(),
    title: z.string(),
  })
  .meta({ description: 'CreateProjectOption represents options for creating a project' })

export type CreateProjectOption = z.infer<typeof CreateProjectOptionSchema>

export const ProjectWorkflowActionsSchema = z
  .object({
    add_label_ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .exactOptional(),
    column_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    issue_state: z.string().meta({ description: '"close" or "reopen"' }).exactOptional(),
    remove_label_ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .exactOptional(),
  })
  .meta({
    description: 'ProjectWorkflowActions describes what a project workflow does to a matching item',
  })

export type ProjectWorkflowActions = z.infer<typeof ProjectWorkflowActionsSchema>

export const ProjectWorkflowFiltersSchema = z
  .object({
    issue_type: z
      .string()
      .meta({ description: '"issue" or "pull_request", empty matches both' })
      .exactOptional(),
    label_ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({ description: 'the item must have all of these labels' })
      .exactOptional(),
    source_column_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'only for item_column_changed' })
      .exactOptional(),
    target_column_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'only for item_column_changed' })
      .exactOptional(),
  })
  .meta({ description: 'ProjectWorkflowFilters restricts which items a project workflow runs for' })

export type ProjectWorkflowFilters = z.infer<typeof ProjectWorkflowFiltersSchema>

export const CreateProjectWorkflowOptionSchema = z
  .object({
    actions: ProjectWorkflowActionsSchema.exactOptional(),
    enabled: z.boolean().meta({ description: 'defaults to true' }).exactOptional(),
    event: z.string(),
    filters: ProjectWorkflowFiltersSchema.exactOptional(),
  })
  .meta({ description: 'CreateProjectWorkflowOption options for creating a project workflow' })

export type CreateProjectWorkflowOption = z.infer<typeof CreateProjectWorkflowOptionSchema>

export const CreatePullRequestOptionSchema = z
  .object({
    allow_maintainer_edit: z
      .boolean()
      .meta({ description: 'Whether maintainers can edit the pull request' })
      .exactOptional(),
    assignee: z.string().meta({ description: 'The primary assignee username' }).exactOptional(),
    assignees: z
      .array(z.string())
      .meta({ description: 'The list of assignee usernames' })
      .exactOptional(),
    base: z.string().meta({ description: 'The base branch for the pull request' }).exactOptional(),
    body: z
      .string()
      .meta({ description: 'The description body of the pull request' })
      .exactOptional(),
    due_date: z.iso.datetime({ offset: true }).exactOptional(),
    head: z
      .string()
      .meta({
        description:
          "The head branch for the pull request, it could be a branch name on the base repository or\na form like `<username>:<branch>` which refers to the user's fork repository's branch.",
      })
      .exactOptional(),
    labels: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({ description: 'The list of label IDs to assign to the pull request' })
      .exactOptional(),
    milestone: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The milestone ID to assign to the pull request' })
      .exactOptional(),
    reviewers: z
      .array(z.string())
      .meta({ description: 'The list of reviewer usernames' })
      .exactOptional(),
    team_reviewers: z
      .array(z.string())
      .meta({ description: 'The list of team reviewer names' })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the pull request' }).exactOptional(),
  })
  .meta({ description: 'CreatePullRequestOption options when creating a pull request' })

export type CreatePullRequestOption = z.infer<typeof CreatePullRequestOptionSchema>

export const CreatePullReviewCommentSchema = z
  .object({
    body: z.string().exactOptional(),
    new_position: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'if comment to new file line or 0' })
      .exactOptional(),
    old_position: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'if comment to old file line or 0' })
      .exactOptional(),
    path: z.string().meta({ description: 'the tree path' }),
  })
  .meta({ description: 'CreatePullReviewComment represent a review comment for creation api' })

export type CreatePullReviewComment = z.infer<typeof CreatePullReviewCommentSchema>

export const CreatePullReviewCommentReplyOptionsSchema = z
  .object({ body: z.string().exactOptional() })
  .meta({
    description:
      'CreatePullReviewCommentReplyOptions are options to reply to a pull request review comment',
  })

export type CreatePullReviewCommentReplyOptions = z.infer<
  typeof CreatePullReviewCommentReplyOptionsSchema
>

export const ReviewStateTypeSchema = z.enum([
  'APPROVED',
  'PENDING',
  'COMMENT',
  'REQUEST_CHANGES',
  'REQUEST_REVIEW',
])

export type ReviewStateType = z.infer<typeof ReviewStateTypeSchema>

export const CreatePullReviewOptionsSchema = z
  .object({
    body: z.string().exactOptional(),
    comments: z.array(CreatePullReviewCommentSchema).exactOptional(),
    commit_id: z.string().exactOptional(),
    event: ReviewStateTypeSchema.exactOptional(),
  })
  .meta({ description: 'CreatePullReviewOptions are options to create a pull request review' })

export type CreatePullReviewOptions = z.infer<typeof CreatePullReviewOptionsSchema>

export const CreatePushMirrorOptionSchema = z.object({
  interval: z
    .string()
    .meta({ description: 'The sync interval for automatic updates' })
    .exactOptional(),
  remote_address: z
    .string()
    .meta({ description: 'The remote repository URL to push to' })
    .exactOptional(),
  remote_password: z
    .string()
    .meta({ description: 'The password for authentication with the remote repository' })
    .exactOptional(),
  remote_username: z
    .string()
    .meta({ description: 'The username for authentication with the remote repository' })
    .exactOptional(),
  sync_on_commit: z
    .boolean()
    .meta({ description: 'Whether to sync on every commit' })
    .exactOptional(),
})

export type CreatePushMirrorOption = z.infer<typeof CreatePushMirrorOptionSchema>

export const MakeLatestSchema = z.enum(['true', 'false', 'legacy'])

export type MakeLatest = z.infer<typeof MakeLatestSchema>

export const CreateReleaseOptionSchema = z
  .object({
    body: z.string().meta({ description: 'The release notes or description' }).exactOptional(),
    draft: z
      .boolean()
      .meta({ description: 'Whether to create the release as a draft' })
      .exactOptional(),
    make_latest: MakeLatestSchema.meta({
      description:
        '"true" sets the release as the latest, "false" keeps the current latest, "legacy" returns to the newest stable release by date. If omitted, a newly published release becomes the latest only if it is the newest by date',
    }).exactOptional(),
    name: z.string().meta({ description: 'The display title of the release' }).exactOptional(),
    prerelease: z
      .boolean()
      .meta({ description: 'Whether to mark the release as a prerelease' })
      .exactOptional(),
    tag_message: z.string().meta({ description: 'The message for the git tag' }).exactOptional(),
    tag_name: z.string(),
    target_commitish: z
      .string()
      .meta({ description: 'The target commitish for the release' })
      .exactOptional(),
  })
  .meta({ description: 'CreateReleaseOption options when creating a release' })

export type CreateReleaseOption = z.infer<typeof CreateReleaseOptionSchema>

export const CreateRepoOptionSchema = z
  .object({
    auto_init: z
      .boolean()
      .meta({ description: 'Whether the repository should be auto-initialized?' })
      .exactOptional(),
    default_branch: z
      .string()
      .meta({
        description: 'DefaultBranch of the repository (used when initializes and in template)',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description of the repository to create' })
      .exactOptional(),
    gitignores: z.string().meta({ description: 'Gitignores to use' }).exactOptional(),
    issue_labels: z.string().meta({ description: 'Label-Set to use' }).exactOptional(),
    license: z.string().meta({ description: 'License to use' }).exactOptional(),
    name: z.string().meta({ description: 'Name of the repository to create' }),
    object_format_name: ObjectFormatNameSchema.meta({
      description:
        'ObjectFormatName of the underlying git repository, empty string for default (sha1)',
    }).exactOptional(),
    private: z.boolean().meta({ description: 'Whether the repository is private' }).exactOptional(),
    readme: z.string().meta({ description: 'Readme of the repository to create' }).exactOptional(),
    template: z
      .boolean()
      .meta({ description: 'Whether the repository is template' })
      .exactOptional(),
    trust_model: z
      .enum(['default', 'collaborator', 'committer', 'collaboratorcommitter'])
      .meta({ description: 'TrustModel of the repository' })
      .exactOptional(),
  })
  .meta({ description: 'CreateRepoOption options when creating repository' })

export type CreateRepoOption = z.infer<typeof CreateRepoOptionSchema>

export const CreateStatusOptionSchema = z
  .object({
    context: z
      .string()
      .meta({ description: 'Context is the unique context identifier for the status' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description provides a brief description of the status' })
      .exactOptional(),
    state: CommitStatusStateSchema.meta({
      description:
        'State represents the status state to set (pending, running, success, error, failure, warning, skipped)',
    }).exactOptional(),
    target_url: z
      .url()
      .meta({ description: 'TargetURL is the URL to link to for more details' })
      .exactOptional(),
  })
  .meta({
    description:
      'CreateStatusOption holds the information needed to create a new CommitStatus for a Commit',
  })

export type CreateStatusOption = z.infer<typeof CreateStatusOptionSchema>

export const CreateTagOptionSchema = z
  .object({
    message: z
      .string()
      .meta({ description: 'The message to associate with the tag' })
      .exactOptional(),
    tag_name: z.string().meta({ description: 'The name of the tag to create' }),
    target: z
      .string()
      .meta({ description: 'The target commit SHA or branch name for the tag' })
      .exactOptional(),
  })
  .meta({ description: 'CreateTagOption options when creating a tag' })

export type CreateTagOption = z.infer<typeof CreateTagOptionSchema>

export const CreateTagProtectionOptionSchema = z
  .object({
    name_pattern: z
      .string()
      .meta({ description: 'The pattern to match tag names for protection' })
      .exactOptional(),
    whitelist_teams: z
      .array(z.string())
      .meta({ description: 'List of team names allowed to create/delete protected tags' })
      .exactOptional(),
    whitelist_usernames: z
      .array(z.string())
      .meta({ description: 'List of usernames allowed to create/delete protected tags' })
      .exactOptional(),
  })
  .meta({ description: 'CreateTagProtectionOption options for creating a tag protection' })

export type CreateTagProtectionOption = z.infer<typeof CreateTagProtectionOptionSchema>

export const CreateTeamOptionSchema = z
  .object({
    can_create_org_repo: z
      .boolean()
      .meta({ description: 'Whether the team can create repositories in the organization' })
      .exactOptional(),
    description: z.string().meta({ description: 'The description of the team' }).exactOptional(),
    includes_all_repositories: z
      .boolean()
      .meta({ description: 'Whether the team has access to all repositories in the organization' })
      .exactOptional(),
    name: z.string(),
    permission: RepoWritePermissionSchema.meta({
      description: 'All units have this permission (read/write/admin)',
    }).exactOptional(),
    units: z
      .array(z.string())
      .meta({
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
      })
      .exactOptional(),
    units_map: z
      .record(z.string(), z.string())
      .meta({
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
      })
      .exactOptional(),
    visibility: TeamVisibilitySchema.meta({
      description:
        'Team visibility within the organization. Defaults to the instance\'s default team visibility, "private" unless configured.',
    }).exactOptional(),
  })
  .meta({ description: 'CreateTeamOption options for creating a team' })

export type CreateTeamOption = z.infer<typeof CreateTeamOptionSchema>

export const CreateUserOptionSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'For explicitly setting the user creation timestamp. Useful when users are\nmigrated from other systems. When omitted, the user\'s creation timestamp\nwill be set to "now".',
      })
      .exactOptional(),
    email: z.string(),
    full_name: z
      .string()
      .meta({ description: 'The full display name of the user' })
      .exactOptional(),
    login_name: z
      .string()
      .meta({
        description:
          'identifier of the user, provided by the external authenticator (if configured)',
      })
      .exactOptional(),
    must_change_password: z
      .boolean()
      .meta({ description: 'Whether the user must change password on first login' })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'The plain text password for the user' })
      .exactOptional(),
    restricted: z
      .boolean()
      .meta({ description: 'Whether the user has restricted access privileges' })
      .exactOptional(),
    send_notify: z
      .boolean()
      .meta({ description: 'Whether to send welcome notification email to the user' })
      .exactOptional(),
    source_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The authentication source ID to associate with the user' })
      .exactOptional(),
    username: z.string().meta({ description: 'username of the user' }),
    visibility: VisibilityStringSchema.meta({
      description: 'User visibility level: public, limited, or private',
    }).exactOptional(),
  })
  .meta({ description: 'CreateUserOption create user options' })

export type CreateUserOption = z.infer<typeof CreateUserOptionSchema>

export const CreateVariableOptionSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Description of the variable to create' })
      .exactOptional(),
    value: z.string().meta({ description: 'Value of the variable to create' }),
  })
  .meta({ description: 'CreateVariableOption the option when creating variable' })

export type CreateVariableOption = z.infer<typeof CreateVariableOptionSchema>

export const CreateWikiPageOptionsSchema = z
  .object({
    content_base64: z
      .string()
      .meta({ description: 'content must be base64 encoded' })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'optional commit message summarizing the change' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'page title. leave empty to keep unchanged' })
      .exactOptional(),
  })
  .meta({ description: 'CreateWikiPageOptions form for creating wiki' })

export type CreateWikiPageOptions = z.infer<typeof CreateWikiPageOptionsSchema>

export const CronSchema = z
  .object({
    exec_times: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The total number of times this cron task has been executed' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the cron task' }).exactOptional(),
    next: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The next scheduled execution time' })
      .exactOptional(),
    prev: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The previous execution time' })
      .exactOptional(),
    schedule: z
      .string()
      .meta({ description: 'The cron schedule expression (e.g., "0 0 * * *")' })
      .exactOptional(),
  })
  .meta({ description: 'Cron represents a Cron task' })

export type Cron = z.infer<typeof CronSchema>

export const UserMetaSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The unique identifier of the user' })
    .exactOptional(),
  login: z.string().meta({ description: 'The username of the user' }).exactOptional(),
})

export type UserMeta = z.infer<typeof UserMetaSchema>

export const CurrentAccessTokenSchema = z.object({
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp when the token was created' })
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The unique identifier of the access token' })
    .exactOptional(),
  last_used_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp when the token was last used' })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the access token' }).exactOptional(),
  scopes: z
    .array(z.string())
    .meta({ description: 'The scopes granted to this access token' })
    .exactOptional(),
  user: UserMetaSchema.exactOptional(),
})

export type CurrentAccessToken = z.infer<typeof CurrentAccessTokenSchema>

export const DeleteEmailOptionSchema = z
  .object({
    emails: z.array(z.string()).meta({ description: 'email addresses to delete' }).exactOptional(),
  })
  .meta({ description: 'DeleteEmailOption options when deleting email addresses' })

export type DeleteEmailOption = z.infer<typeof DeleteEmailOptionSchema>

export const DeleteFileOptionsSchema = z
  .object({
    author: IdentitySchema.exactOptional(),
    branch: z
      .string()
      .meta({
        description:
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
      })
      .exactOptional(),
    committer: IdentitySchema.exactOptional(),
    dates: CommitDateOptionsSchema.exactOptional(),
    force_push: z
      .boolean()
      .meta({
        description: 'force_push (optional) will do a force-push if the new branch already exists',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
      })
      .exactOptional(),
    new_branch: z
      .string()
      .meta({
        description:
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
      })
      .exactOptional(),
    sha: z.string().meta({ description: 'the blob ID (SHA) for the file to delete' }),
    signoff: z
      .boolean()
      .meta({
        description:
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'DeleteFileOptions options for deleting a file\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
  })

export type DeleteFileOptions = z.infer<typeof DeleteFileOptionsSchema>

export const DeployKeySchema = z.object({
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Created is the time when the deploy-key was added' })
    .exactOptional(),
  fingerprint: z
    .string()
    .meta({ description: "Fingerprint is the key's fingerprint" })
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'ID is the unique identifier for the deploy-key' })
    .exactOptional(),
  key: z.string().meta({ description: 'Key contains the actual SSH key content' }).exactOptional(),
  key_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'KeyID is the associated public key ID' })
    .exactOptional(),
  key_type: z
    .enum(['ssh', 'token'])
    .meta({
      description: 'Type tells whether the key authenticates over SSH or with a token over HTTPS',
    })
    .exactOptional(),
  read_only: z
    .boolean()
    .meta({ description: 'ReadOnly indicates if the key has read-only access' })
    .exactOptional(),
  repository: RepositorySchema.exactOptional(),
  title: z
    .string()
    .meta({ description: 'Title is the human-readable name for the key' })
    .exactOptional(),
  token: z
    .string()
    .meta({
      description: 'Token is the plaintext token of an HTTPS key, only returned when it is created',
    })
    .exactOptional(),
  url: z.url().meta({ description: 'URL is the API URL for this deploy-key' }).exactOptional(),
})

export type DeployKey = z.infer<typeof DeployKeySchema>

export const DismissPullReviewOptionsSchema = z
  .object({ message: z.string().exactOptional(), priors: z.boolean().exactOptional() })
  .meta({ description: 'DismissPullReviewOptions are options to dismiss a pull request review' })

export type DismissPullReviewOptions = z.infer<typeof DismissPullReviewOptionsSchema>

export const EditActionRunnerOptionSchema = z.object({ disabled: z.boolean() })

export type EditActionRunnerOption = z.infer<typeof EditActionRunnerOptionSchema>

export const EditAttachmentOptionsSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name is the new filename for the attachment' })
      .exactOptional(),
  })
  .meta({ description: 'EditAttachmentOptions options for editing attachments' })

export type EditAttachmentOptions = z.infer<typeof EditAttachmentOptionsSchema>

export const EditBranchProtectionOptionSchema = z
  .object({
    approvals_whitelist_teams: z.array(z.string()).exactOptional(),
    approvals_whitelist_username: z.array(z.string()).exactOptional(),
    block_admin_merge_override: z.boolean().exactOptional(),
    block_on_codeowner_reviews: z.boolean().exactOptional(),
    block_on_official_review_requests: z.boolean().exactOptional(),
    block_on_outdated_branch: z.boolean().exactOptional(),
    block_on_rejected_reviews: z.boolean().exactOptional(),
    bypass_allowlist_teams: z.array(z.string()).exactOptional(),
    bypass_allowlist_usernames: z.array(z.string()).exactOptional(),
    deletion_allowlist_teams: z.array(z.string()).exactOptional(),
    deletion_allowlist_usernames: z.array(z.string()).exactOptional(),
    dismiss_stale_approvals: z.boolean().exactOptional(),
    enable_approvals_whitelist: z.boolean().exactOptional(),
    enable_bypass_allowlist: z.boolean().exactOptional(),
    enable_deletion: z.boolean().exactOptional(),
    enable_deletion_allowlist: z.boolean().exactOptional(),
    enable_force_push: z.boolean().exactOptional(),
    enable_force_push_allowlist: z.boolean().exactOptional(),
    enable_merge_whitelist: z.boolean().exactOptional(),
    enable_push: z.boolean().exactOptional(),
    enable_push_whitelist: z.boolean().exactOptional(),
    enable_status_check: z.boolean().exactOptional(),
    force_push_allowlist_deploy_keys: z.boolean().exactOptional(),
    force_push_allowlist_teams: z.array(z.string()).exactOptional(),
    force_push_allowlist_usernames: z.array(z.string()).exactOptional(),
    ignore_stale_approvals: z.boolean().exactOptional(),
    merge_queue: BranchProtectionMergeQueueOptionSchema.exactOptional(),
    merge_whitelist_teams: z.array(z.string()).exactOptional(),
    merge_whitelist_usernames: z.array(z.string()).exactOptional(),
    priority: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    protected_file_patterns: z.string().exactOptional(),
    push_whitelist_deploy_keys: z.boolean().exactOptional(),
    push_whitelist_teams: z.array(z.string()).exactOptional(),
    push_whitelist_usernames: z.array(z.string()).exactOptional(),
    require_merge_queue: z.boolean().exactOptional(),
    require_signed_commits: z.boolean().exactOptional(),
    required_approvals: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    status_check_contexts: z.array(z.string()).exactOptional(),
    unprotected_file_patterns: z.string().exactOptional(),
  })
  .meta({ description: 'EditBranchProtectionOption options for editing a branch protection' })

export type EditBranchProtectionOption = z.infer<typeof EditBranchProtectionOptionSchema>

export const EditDeadlineOptionSchema = z
  .object({
    due_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Deadline is the updated due date for the issue or pull request, use null or empty string to remove the deadline',
      })
      .exactOptional(),
  })
  .meta({ description: 'EditDeadlineOption options for editing a deadline' })

export type EditDeadlineOption = z.infer<typeof EditDeadlineOptionSchema>

export const EditGitHookOptionSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'Content is the new script content for the hook' })
      .exactOptional(),
  })
  .meta({ description: 'EditGitHookOption options when modifying one Git hook' })

export type EditGitHookOption = z.infer<typeof EditGitHookOptionSchema>

export const EditHookOptionSchema = z
  .object({
    active: z
      .boolean()
      .meta({ description: 'Whether the webhook is active and will be triggered' })
      .exactOptional(),
    authorization_header: z
      .string()
      .meta({
        description:
          'Authorization header to include in webhook requests, omitted keeps the current value unless the url changes',
      })
      .exactOptional(),
    branch_filter: z
      .string()
      .meta({
        description:
          'Branch filter pattern to determine which branches trigger the webhook, omitted keeps the current value',
      })
      .exactOptional(),
    config: z
      .record(z.string(), z.string())
      .meta({ description: 'Configuration settings for the webhook' })
      .exactOptional(),
    events: z
      .array(z.string())
      .meta({
        description:
          'List of events that trigger this webhook, omitted or empty keeps the current events',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Optional human-readable name' }).exactOptional(),
  })
  .meta({ description: 'EditHookOption options when modify one hook' })

export type EditHookOption = z.infer<typeof EditHookOptionSchema>

export const EditIssueCommentOptionSchema = z
  .object({ body: z.string().meta({ description: 'Body is the updated comment text content' }) })
  .meta({ description: 'EditIssueCommentOption options for editing a comment' })

export type EditIssueCommentOption = z.infer<typeof EditIssueCommentOptionSchema>

export const EditIssueOptionSchema = z
  .object({
    assignee: z.string().meta({ description: 'deprecated', deprecated: true }).exactOptional(),
    assignees: z.array(z.string()).exactOptional(),
    body: z.string().exactOptional(),
    content_version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The current version of the issue content to detect conflicts during editing',
      })
      .exactOptional(),
    due_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Deadline is the updated due date for the issue, use null or empty string to remove the deadline',
      })
      .exactOptional(),
    milestone: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    projects: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({ description: 'list of project ids to set (replaces existing projects)' })
      .exactOptional(),
    ref: z.string().exactOptional(),
    state: z.string().exactOptional(),
    title: z.string().exactOptional(),
    unset_due_date: z.boolean().exactOptional(),
  })
  .meta({ description: 'EditIssueOption options for editing an issue' })

export type EditIssueOption = z.infer<typeof EditIssueOptionSchema>

export const EditLabelOptionSchema = z
  .object({
    color: z
      .string()
      .meta({ examples: ['#00aabb'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: "Description provides additional context about the label's purpose" })
      .exactOptional(),
    exclusive: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    is_archived: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name is the new display name for the label' })
      .exactOptional(),
  })
  .meta({ description: 'EditLabelOption options for editing a label' })

export type EditLabelOption = z.infer<typeof EditLabelOptionSchema>

export const EditMilestoneOptionSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Description provides updated details about the milestone' })
      .exactOptional(),
    due_on: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Deadline is the due date for the milestone, use null or empty string to remove the deadline',
      })
      .exactOptional(),
    state: StateTypeSchema.meta({
      description: 'State indicates the updated state of the milestone',
    }).exactOptional(),
    title: z
      .string()
      .meta({ description: 'Title is the updated title of the milestone' })
      .exactOptional(),
  })
  .meta({ description: 'EditMilestoneOption options for editing a milestone' })

export type EditMilestoneOption = z.infer<typeof EditMilestoneOptionSchema>

export const EditOrgOptionSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'The description of the organization' })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'The email address of the organization; use empty string to clear' })
      .exactOptional(),
    full_name: z
      .string()
      .meta({ description: 'The full display name of the organization' })
      .exactOptional(),
    location: z.string().meta({ description: 'The location of the organization' }).exactOptional(),
    repo_admin_change_team_access: z
      .boolean()
      .meta({ description: 'Whether repository administrators can change team access' })
      .exactOptional(),
    visibility: VisibilityStringSchema.meta({
      description: 'possible values are `public`, `limited` or `private`',
    }).exactOptional(),
    website: z
      .string()
      .meta({ description: 'The website URL of the organization' })
      .exactOptional(),
  })
  .meta({ description: 'EditOrgOption options for editing an organization' })

export type EditOrgOption = z.infer<typeof EditOrgOptionSchema>

export const EditProjectColumnOptionSchema = z
  .object({
    color: z
      .string()
      .meta({ description: 'Column color in 6-digit hex format, e.g. #FF0000' })
      .exactOptional(),
    sorting: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Position of the column within the project, between -128 and 127' })
      .exactOptional(),
    title: z.string().exactOptional(),
  })
  .meta({ description: 'EditProjectColumnOption represents options for editing a project column' })

export type EditProjectColumnOption = z.infer<typeof EditProjectColumnOptionSchema>

export const EditProjectOptionSchema = z
  .object({
    card_type: z
      .string()
      .meta({ description: 'Card type: "text_only" or "images_and_text"' })
      .exactOptional(),
    description: z.string().exactOptional(),
    state: StateTypeSchema.exactOptional(),
    title: z.string().exactOptional(),
  })
  .meta({ description: 'EditProjectOption represents options for editing a project' })

export type EditProjectOption = z.infer<typeof EditProjectOptionSchema>

export const EditProjectWorkflowOptionSchema = z
  .object({
    actions: ProjectWorkflowActionsSchema.exactOptional(),
    enabled: z.boolean().exactOptional(),
    filters: ProjectWorkflowFiltersSchema.exactOptional(),
  })
  .meta({
    description:
      'EditProjectWorkflowOption options for editing a project workflow, omitted fields are left unchanged',
  })

export type EditProjectWorkflowOption = z.infer<typeof EditProjectWorkflowOptionSchema>

export const EditPullRequestOptionSchema = z
  .object({
    allow_maintainer_edit: z
      .boolean()
      .meta({ description: 'Whether to allow maintainer edits' })
      .exactOptional(),
    assignee: z.string().meta({ description: 'The new primary assignee username' }).exactOptional(),
    assignees: z
      .array(z.string())
      .meta({ description: 'The new list of assignee usernames' })
      .exactOptional(),
    base: z
      .string()
      .meta({ description: 'The new base branch for the pull request' })
      .exactOptional(),
    body: z
      .string()
      .meta({ description: 'The new description body for the pull request' })
      .exactOptional(),
    content_version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The current version of the pull request content to detect conflicts during editing',
      })
      .exactOptional(),
    due_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Deadline is the updated due date for the pull request, use null or empty string to remove the deadline',
      })
      .exactOptional(),
    labels: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({ description: 'The new list of label IDs for the pull request' })
      .exactOptional(),
    milestone: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The new milestone ID for the pull request' })
      .exactOptional(),
    state: z.string().meta({ description: 'The new state for the pull request' }).exactOptional(),
    title: z.string().meta({ description: 'The new title for the pull request' }).exactOptional(),
    unset_due_date: z
      .boolean()
      .meta({ description: 'Whether to remove the current deadline' })
      .exactOptional(),
  })
  .meta({ description: 'EditPullRequestOption options when modify pull request' })

export type EditPullRequestOption = z.infer<typeof EditPullRequestOptionSchema>

export const EditReactionOptionSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The reaction content (e.g., emoji or reaction type)' })
      .exactOptional(),
  })
  .meta({ description: 'EditReactionOption contain the reaction type' })

export type EditReactionOption = z.infer<typeof EditReactionOptionSchema>

export const EditReleaseOptionSchema = z
  .object({
    body: z.string().meta({ description: 'The new release notes or description' }).exactOptional(),
    draft: z.boolean().meta({ description: 'Whether to change the draft status' }).exactOptional(),
    make_latest: MakeLatestSchema.meta({
      description:
        '"true" sets the release as the latest, "false" keeps the current latest, "legacy" returns to the newest stable release by date. If omitted, a newly published release becomes the latest only if it is the newest by date',
    }).exactOptional(),
    name: z.string().meta({ description: 'The new display title of the release' }).exactOptional(),
    prerelease: z
      .boolean()
      .meta({ description: 'Whether to change the prerelease status' })
      .exactOptional(),
    tag_name: z.string().meta({ description: 'The new name of the git tag' }).exactOptional(),
    target_commitish: z
      .string()
      .meta({ description: 'The new target commitish for the release' })
      .exactOptional(),
  })
  .meta({ description: 'EditReleaseOption options when editing a release' })

export type EditReleaseOption = z.infer<typeof EditReleaseOptionSchema>

export const EditRepoOptionSchema = z
  .object({
    allow_fast_forward_only_merge: z
      .boolean()
      .meta({
        description:
          'either `true` to allow fast-forward-only merging pull requests, or `false` to prevent fast-forward-only merging.',
      })
      .exactOptional(),
    allow_manual_merge: z
      .boolean()
      .meta({
        description: 'either `true` to allow mark pr as merged manually, or `false` to prevent it.',
      })
      .exactOptional(),
    allow_merge_commits: z
      .boolean()
      .meta({
        description:
          'either `true` to allow merging pull requests with a merge commit, or `false` to prevent merging pull requests with merge commits.',
      })
      .exactOptional(),
    allow_merge_update: z
      .boolean()
      .meta({
        description:
          'either `true` to allow updating pull request branch by merge, or `false` to prevent it.',
      })
      .exactOptional(),
    allow_rebase: z
      .boolean()
      .meta({
        description:
          'either `true` to allow rebase-merging pull requests, or `false` to prevent rebase-merging.',
      })
      .exactOptional(),
    allow_rebase_explicit: z
      .boolean()
      .meta({
        description:
          'either `true` to allow rebase with explicit merge commits (--no-ff), or `false` to prevent rebase with explicit merge commits.',
      })
      .exactOptional(),
    allow_rebase_update: z
      .boolean()
      .meta({
        description:
          'either `true` to allow updating pull request branch by rebase, or `false` to prevent it.',
      })
      .exactOptional(),
    allow_squash_merge: z
      .boolean()
      .meta({
        description:
          'either `true` to allow squash-merging pull requests, or `false` to prevent squash-merging.',
      })
      .exactOptional(),
    archived: z
      .boolean()
      .meta({ description: 'set to `true` to archive this repository.' })
      .exactOptional(),
    autodetect_manual_merge: z
      .boolean()
      .meta({
        description:
          'either `true` to enable AutodetectManualMerge, or `false` to prevent it. Note: In some special cases, misjudgments can occur.',
      })
      .exactOptional(),
    default_allow_maintainer_edit: z
      .boolean()
      .meta({ description: 'set to `true` to allow edits from maintainers by default' })
      .exactOptional(),
    default_branch: z
      .string()
      .meta({ description: 'sets the default branch for this repository.' })
      .exactOptional(),
    default_delete_branch_after_merge: z
      .boolean()
      .meta({ description: 'set to `true` to delete pr branch after merge by default' })
      .exactOptional(),
    default_merge_style: z
      .string()
      .meta({
        description:
          'set to a merge style to be used by this repository: "merge", "rebase", "rebase-merge", "squash", or "fast-forward-only".',
      })
      .exactOptional(),
    default_update_style: z
      .string()
      .meta({
        description: 'set to an update style to be used by this repository: "merge" or "rebase".',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'a short description of the repository.' })
      .exactOptional(),
    enable_prune: z
      .boolean()
      .meta({
        description: 'enable prune - remove obsolete remote-tracking references when mirroring',
      })
      .exactOptional(),
    external_tracker: ExternalTrackerSchema.exactOptional(),
    external_wiki: ExternalWikiSchema.exactOptional(),
    has_actions: z
      .boolean()
      .meta({ description: 'either `true` to enable actions unit, or `false` to disable them.' })
      .exactOptional(),
    has_code: z
      .boolean()
      .meta({
        description: 'either `true` to enable code for this repository or `false` to disable it.',
      })
      .exactOptional(),
    has_issues: z
      .boolean()
      .meta({
        description:
          'either `true` to enable issues for this repository or `false` to disable them.',
      })
      .exactOptional(),
    has_packages: z
      .boolean()
      .meta({ description: 'either `true` to enable packages unit, or `false` to disable them.' })
      .exactOptional(),
    has_projects: z
      .boolean()
      .meta({ description: 'either `true` to enable project unit, or `false` to disable them.' })
      .exactOptional(),
    has_pull_requests: z
      .boolean()
      .meta({
        description: 'either `true` to allow pull requests, or `false` to prevent pull request.',
      })
      .exactOptional(),
    has_releases: z
      .boolean()
      .meta({ description: 'either `true` to enable releases unit, or `false` to disable them.' })
      .exactOptional(),
    has_wiki: z
      .boolean()
      .meta({
        description:
          'either `true` to enable the wiki for this repository or `false` to disable it.',
      })
      .exactOptional(),
    ignore_whitespace_conflicts: z
      .boolean()
      .meta({
        description:
          'either `true` to ignore whitespace for conflicts, or `false` to not ignore whitespace.',
      })
      .exactOptional(),
    internal_tracker: InternalTrackerSchema.exactOptional(),
    mirror_interval: z
      .string()
      .meta({ description: 'set to a string like `8h30m0s` to set the mirror interval time' })
      .exactOptional(),
    mirror_password: z
      .string()
      .meta({ description: 'authentication password for the remote repository (mirrors)' })
      .exactOptional(),
    mirror_token: z
      .string()
      .meta({ description: 'authentication token for the remote repository (mirrors)' })
      .exactOptional(),
    mirror_username: z
      .string()
      .meta({ description: 'authentication username for the remote repository (mirrors)' })
      .exactOptional(),
    name: z.string().meta({ description: 'name of the repository' }).exactOptional(),
    private: z
      .boolean()
      .meta({
        description:
          'either `true` to make the repository private or `false` to make it public.\nNote: you will get a 422 error if the organization restricts changing repository visibility to organization\nowners and a non-owner tries to change the value of private.',
      })
      .exactOptional(),
    projects_mode: z
      .string()
      .meta({
        description:
          '`repo` to only allow repo-level projects, `owner` to only allow owner projects, `all` to allow both.',
      })
      .exactOptional(),
    pull_requests_creation_restriction: z
      .string()
      .meta({
        description:
          'who is allowed to create pull requests: "reader" (default, any user with read access), "member" (must be a collaborator with read access) or "writer" (must be a collaborator with write access).',
      })
      .exactOptional(),
    squash_merge_commit_message: z
      .string()
      .meta({
        description:
          'set the default squash merge commit message body: "PR_BODY", "COMMIT_MESSAGES", or "BLANK".',
      })
      .exactOptional(),
    template: z
      .boolean()
      .meta({
        description:
          'either `true` to make this repository a template or `false` to make it a normal repository',
      })
      .exactOptional(),
    website: z
      .string()
      .meta({ description: 'a URL with more information about the repository.' })
      .exactOptional(),
  })
  .meta({ description: "EditRepoOption options when editing a repository's properties" })

export type EditRepoOption = z.infer<typeof EditRepoOptionSchema>

export const EditTagProtectionOptionSchema = z
  .object({
    name_pattern: z
      .string()
      .meta({ description: 'The pattern to match tag names for protection' })
      .exactOptional(),
    whitelist_teams: z
      .array(z.string())
      .meta({ description: 'List of team names allowed to create/delete protected tags' })
      .exactOptional(),
    whitelist_usernames: z
      .array(z.string())
      .meta({ description: 'List of usernames allowed to create/delete protected tags' })
      .exactOptional(),
  })
  .meta({ description: 'EditTagProtectionOption options for editing a tag protection' })

export type EditTagProtectionOption = z.infer<typeof EditTagProtectionOptionSchema>

export const EditTeamOptionSchema = z
  .object({
    can_create_org_repo: z
      .boolean()
      .meta({ description: 'Whether the team can create repositories in the organization' })
      .exactOptional(),
    description: z.string().meta({ description: 'The description of the team' }).exactOptional(),
    includes_all_repositories: z
      .boolean()
      .meta({ description: 'Whether the team has access to all repositories in the organization' })
      .exactOptional(),
    name: z.string(),
    permission: RepoWritePermissionSchema.meta({
      description: 'All units have this permission (read/write/admin)',
    }).exactOptional(),
    units: z
      .array(z.string())
      .meta({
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
      })
      .exactOptional(),
    units_map: z
      .record(z.string(), z.string())
      .meta({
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
      })
      .exactOptional(),
    visibility: TeamVisibilitySchema.meta({
      description:
        'Team visibility within the organization. When omitted, visibility is\nleft unchanged.',
    }).exactOptional(),
  })
  .meta({ description: 'EditTeamOption options for editing a team' })

export type EditTeamOption = z.infer<typeof EditTeamOptionSchema>

export const EditUserOptionSchema = z
  .object({
    active: z.boolean().meta({ description: 'Whether the user account is active' }).exactOptional(),
    admin: z
      .boolean()
      .meta({ description: 'Whether the user has administrator privileges' })
      .exactOptional(),
    allow_create_organization: z
      .boolean()
      .meta({ description: 'Whether the user can create organizations' })
      .exactOptional(),
    allow_git_hook: z
      .boolean()
      .meta({ description: 'Whether the user can use Git hooks' })
      .exactOptional(),
    allow_import_local: z
      .boolean()
      .meta({ description: 'Whether the user can import local repositories' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: "The user's personal description or bio" })
      .exactOptional(),
    email: z.email().meta({ description: 'The email address of the user' }).exactOptional(),
    full_name: z
      .string()
      .meta({ description: 'The full display name of the user' })
      .exactOptional(),
    location: z.string().meta({ description: "The user's location or address" }).exactOptional(),
    login_name: z
      .string()
      .meta({
        description:
          'identifier of the user, provided by the external authenticator (if configured)',
      })
      .exactOptional(),
    max_repo_creation: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Maximum number of repositories the user can create' })
      .exactOptional(),
    must_change_password: z
      .boolean()
      .meta({ description: 'Whether the user must change password on next login' })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'The plain text password for the user' })
      .exactOptional(),
    prohibit_login: z
      .boolean()
      .meta({ description: 'Whether the user is prohibited from logging in' })
      .exactOptional(),
    restricted: z
      .boolean()
      .meta({ description: 'Whether the user has restricted access privileges' })
      .exactOptional(),
    source_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The authentication source ID to associate with the user' }),
    type: UserTypeStringSchema.meta({ description: 'The user type' }).exactOptional(),
    visibility: VisibilityStringSchema.meta({
      description: 'User visibility level: public, limited, or private',
    }).exactOptional(),
    website: z.string().meta({ description: "The user's personal website URL" }).exactOptional(),
  })
  .meta({ description: 'EditUserOption edit user options' })

export type EditUserOption = z.infer<typeof EditUserOptionSchema>

export const EmailSchema = z
  .object({
    email: z.email().meta({ description: 'The email address' }).exactOptional(),
    primary: z
      .boolean()
      .meta({ description: 'Whether this is the primary email address' })
      .exactOptional(),
    user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The unique identifier of the user who owns this email' })
      .exactOptional(),
    username: z.string().meta({ description: 'username of the user' }).exactOptional(),
    verified: z
      .boolean()
      .meta({ description: 'Whether the email address has been verified' })
      .exactOptional(),
  })
  .meta({ description: 'Email an email address belonging to a user' })

export type Email = z.infer<typeof EmailSchema>

export const FileCommitResponseSchema = z.object({
  author: CommitUserSchema.exactOptional(),
  committer: CommitUserSchema.exactOptional(),
  created: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Created is the time when the commit was created' })
    .exactOptional(),
  html_url: z
    .url()
    .meta({ description: 'HTMLURL is the web URL for viewing this commit' })
    .exactOptional(),
  message: z.string().meta({ description: 'Message is the commit message' }).exactOptional(),
  parents: z
    .array(CommitMetaSchema)
    .meta({ description: 'Parents contains parent commit metadata' })
    .exactOptional(),
  sha: z.string().meta({ description: 'SHA is the commit SHA hash' }).exactOptional(),
  tree: CommitMetaSchema.exactOptional(),
  url: z.url().meta({ description: 'URL is the API URL for the commit' }).exactOptional(),
})

export type FileCommitResponse = z.infer<typeof FileCommitResponseSchema>

export const FileDeleteResponseSchema = z
  .object({
    commit: FileCommitResponseSchema.exactOptional(),
    content: z
      .any()
      .meta({ description: 'Content is always null for delete operations' })
      .exactOptional(),
    verification: PayloadCommitVerificationSchema.exactOptional(),
  })
  .meta({
    description: "FileDeleteResponse contains information about a repo's file that was deleted",
  })

export type FileDeleteResponse = z.infer<typeof FileDeleteResponseSchema>

export const FileResponseSchema = z
  .object({
    commit: FileCommitResponseSchema.exactOptional(),
    content: ContentsResponseSchema.exactOptional(),
    verification: PayloadCommitVerificationSchema.exactOptional(),
  })
  .meta({ description: "FileResponse contains information about a repo's file" })

export type FileResponse = z.infer<typeof FileResponseSchema>

export const FilesResponseSchema = z
  .object({
    commit: FileCommitResponseSchema.exactOptional(),
    files: z
      .array(ContentsResponseSchema)
      .meta({ description: 'Files contains the list of file contents and metadata' })
      .exactOptional(),
    verification: PayloadCommitVerificationSchema.exactOptional(),
  })
  .meta({ description: 'FilesResponse contains information about multiple files from a repo' })

export type FilesResponse = z.infer<typeof FilesResponseSchema>

export const GPGKeyEmailSchema = z
  .object({
    email: z
      .string()
      .meta({ description: 'The email address associated with the GPG key' })
      .exactOptional(),
    verified: z
      .boolean()
      .meta({ description: 'Whether the email address has been verified' })
      .exactOptional(),
  })
  .meta({ description: 'GPGKeyEmail an email attached to a GPGKey' })

export type GPGKeyEmail = z.infer<typeof GPGKeyEmailSchema>

type GPGKeyType = {
  can_certify?: boolean
  can_encrypt_comms?: boolean
  can_encrypt_storage?: boolean
  can_sign?: boolean
  created_at?: string
  emails?: z.infer<typeof GPGKeyEmailSchema>[]
  expires_at?: string
  id?: number
  key_id?: string
  primary_key_id?: string
  public_key?: string
  subkeys?: GPGKeyType[]
  verified?: boolean
}

export const GPGKeySchema: z.ZodType<GPGKeyType> = z
  .object({
    can_certify: z
      .boolean()
      .meta({ description: 'Whether the key can be used for certification' })
      .exactOptional(),
    can_encrypt_comms: z
      .boolean()
      .meta({ description: 'Whether the key can be used for encrypting communications' })
      .exactOptional(),
    can_encrypt_storage: z
      .boolean()
      .meta({ description: 'Whether the key can be used for encrypting storage' })
      .exactOptional(),
    can_sign: z
      .boolean()
      .meta({ description: 'Whether the key can be used for signing' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the GPG key was created' })
      .exactOptional(),
    emails: z
      .array(GPGKeyEmailSchema)
      .meta({ description: 'List of email addresses associated with this GPG key' })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the GPG key expires' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The unique identifier of the GPG key' })
      .exactOptional(),
    key_id: z.string().meta({ description: 'The key ID of the GPG key' }).exactOptional(),
    primary_key_id: z
      .string()
      .meta({ description: 'The primary key ID of the GPG key' })
      .exactOptional(),
    public_key: z
      .string()
      .meta({ description: 'The public key content in armored format' })
      .exactOptional(),
    subkeys: z
      .array(z.lazy(() => GPGKeySchema))
      .meta({ description: 'List of subkeys of this GPG key' })
      .exactOptional(),
    verified: z
      .boolean()
      .meta({ description: 'Whether the GPG key has been verified' })
      .exactOptional(),
  })
  .meta({ description: 'GPGKey a user GPG key to sign commit and tag in repository' })

export type GPGKey = z.infer<typeof GPGKeySchema>

export const GeneralAPISettingsSchema = z
  .object({
    default_git_trees_per_page: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'DefaultGitTreesPerPage is the default number of Git tree items per page',
      })
      .exactOptional(),
    default_max_blob_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'DefaultMaxBlobSize is the default maximum blob size for API responses',
      })
      .exactOptional(),
    default_max_response_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'DefaultMaxResponseSize is the default maximum response size' })
      .exactOptional(),
    default_paging_num: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'DefaultPagingNum is the default number of items per page' })
      .exactOptional(),
    max_response_items: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'MaxResponseItems is the maximum number of items returned in API responses',
      })
      .exactOptional(),
  })
  .meta({ description: 'GeneralAPISettings contains global api settings exposed by it' })

export type GeneralAPISettings = z.infer<typeof GeneralAPISettingsSchema>

export const GeneralAttachmentSettingsSchema = z
  .object({
    allowed_types: z
      .string()
      .meta({ description: 'AllowedTypes contains the allowed file types for attachments' })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Enabled indicates if file attachments are enabled' })
      .exactOptional(),
    max_files: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'MaxFiles is the maximum number of files per attachment' })
      .exactOptional(),
    max_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'MaxSize is the maximum size for individual attachments' })
      .exactOptional(),
  })
  .meta({
    description: 'GeneralAttachmentSettings contains global Attachment settings exposed by API',
  })

export type GeneralAttachmentSettings = z.infer<typeof GeneralAttachmentSettingsSchema>

export const GeneralRepoSettingsSchema = z
  .object({
    http_git_disabled: z
      .boolean()
      .meta({ description: 'HTTPGitDisabled indicates if HTTP Git operations are disabled' })
      .exactOptional(),
    lfs_disabled: z
      .boolean()
      .meta({ description: 'LFSDisabled indicates if Git LFS support is disabled' })
      .exactOptional(),
    migrations_disabled: z
      .boolean()
      .meta({ description: 'MigrationsDisabled indicates if repository migrations are disabled' })
      .exactOptional(),
    mirrors_disabled: z
      .boolean()
      .meta({ description: 'MirrorsDisabled indicates if repository mirroring is disabled' })
      .exactOptional(),
    stars_disabled: z
      .boolean()
      .meta({ description: 'StarsDisabled indicates if repository starring is disabled' })
      .exactOptional(),
    time_tracking_disabled: z
      .boolean()
      .meta({ description: 'TimeTrackingDisabled indicates if time tracking is disabled' })
      .exactOptional(),
  })
  .meta({ description: 'GeneralRepoSettings contains global repository settings exposed by API' })

export type GeneralRepoSettings = z.infer<typeof GeneralRepoSettingsSchema>

export const GeneralUISettingsSchema = z
  .object({
    allowed_reactions: z
      .array(z.string())
      .meta({ description: 'AllowedReactions contains the list of allowed emoji reactions' })
      .exactOptional(),
    custom_emojis: z
      .array(z.string())
      .meta({ description: 'CustomEmojis contains the list of custom emojis' })
      .exactOptional(),
    default_theme: z
      .string()
      .meta({ description: 'DefaultTheme is the default UI theme' })
      .exactOptional(),
  })
  .meta({ description: 'GeneralUISettings contains global ui settings exposed by API' })

export type GeneralUISettings = z.infer<typeof GeneralUISettingsSchema>

export const GenerateRepoOptionSchema = z
  .object({
    avatar: z
      .boolean()
      .meta({ description: 'include avatar of the template repo' })
      .exactOptional(),
    default_branch: z
      .string()
      .meta({ description: 'Default branch of the new repository' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description of the repository to create' })
      .exactOptional(),
    git_content: z
      .boolean()
      .meta({ description: 'include git content of default branch in template repo' })
      .exactOptional(),
    git_hooks: z
      .boolean()
      .meta({ description: 'include git hooks in template repo' })
      .exactOptional(),
    labels: z.boolean().meta({ description: 'include labels in template repo' }).exactOptional(),
    name: z.string(),
    owner: z
      .string()
      .meta({
        description:
          "the organization's name or individual user's name who will own the new repository",
      }),
    private: z.boolean().meta({ description: 'Whether the repository is private' }).exactOptional(),
    protected_branch: z
      .boolean()
      .meta({ description: 'include protected branches in template repo' })
      .exactOptional(),
    topics: z.boolean().meta({ description: 'include topics in template repo' }).exactOptional(),
    webhooks: z
      .boolean()
      .meta({ description: 'include webhooks in template repo' })
      .exactOptional(),
  })
  .meta({ description: 'GenerateRepoOption options when creating a repository using a template' })

export type GenerateRepoOption = z.infer<typeof GenerateRepoOptionSchema>

export const GetFilesOptionsSchema = z
  .object({
    files: z
      .array(z.string())
      .meta({ description: 'Files is the list of file paths to retrieve' })
      .exactOptional(),
  })
  .meta({
    description: 'GetFilesOptions options for retrieving metadate and content of multiple files',
  })

export type GetFilesOptions = z.infer<typeof GetFilesOptionsSchema>

export const GitBlobResponseSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of the git blob (may be base64 encoded)' })
      .exactOptional(),
    encoding: z
      .string()
      .meta({ description: 'The encoding used for the content (e.g., "base64")' })
      .exactOptional(),
    lfs_oid: z
      .string()
      .meta({ description: 'The LFS object ID if this blob is stored in LFS' })
      .exactOptional(),
    lfs_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The size of the LFS object if this blob is stored in LFS' })
      .exactOptional(),
    sha: z.string().meta({ description: 'The SHA hash of the git blob' }).exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The size of the git blob in bytes' })
      .exactOptional(),
    url: z.url().meta({ description: 'The URL to access this git blob' }).exactOptional(),
  })
  .meta({ description: 'GitBlobResponse represents a git blob' })

export type GitBlobResponse = z.infer<typeof GitBlobResponseSchema>

export const GitEntrySchema = z
  .object({
    mode: z.string().meta({ description: 'Mode is the file mode (permissions)' }).exactOptional(),
    path: z.string().meta({ description: 'Path is the file or directory path' }).exactOptional(),
    sha: z.string().meta({ description: 'SHA is the Git object SHA' }).exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Size is the file size in bytes' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Type indicates if this is a file, directory, or symlink' })
      .exactOptional(),
    url: z.url().meta({ description: 'URL is the API URL for this tree entry' }).exactOptional(),
  })
  .meta({ description: 'GitEntry represents a git tree' })

export type GitEntry = z.infer<typeof GitEntrySchema>

export const GitHookSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'Content contains the script content of the hook' })
      .exactOptional(),
    is_active: z
      .boolean()
      .meta({ description: 'IsActive indicates if the hook is active' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name is the name of the Git hook' }).exactOptional(),
  })
  .meta({ description: 'GitHook represents a Git repository hook' })

export type GitHook = z.infer<typeof GitHookSchema>

export const GitObjectSchema = z.object({
  sha: z.string().meta({ description: 'The SHA hash of the Git object' }).exactOptional(),
  type: z
    .string()
    .meta({ description: 'The type of the Git object (e.g., commit, tag, tree, blob)' })
    .exactOptional(),
  url: z.url().meta({ description: 'The URL to access this Git object' }).exactOptional(),
})

export type GitObject = z.infer<typeof GitObjectSchema>

export const GitTreeResponseSchema = z
  .object({
    page: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Page is the current page number for pagination' })
      .exactOptional(),
    sha: z.string().meta({ description: 'SHA is the tree object SHA' }).exactOptional(),
    total_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'TotalCount is the total number of entries in the tree' })
      .exactOptional(),
    tree: z
      .array(GitEntrySchema)
      .meta({ description: 'Entries contains the tree entries (files and directories)' })
      .exactOptional(),
    truncated: z
      .boolean()
      .meta({ description: 'Truncated indicates if the response was truncated due to size' })
      .exactOptional(),
    url: z.url().meta({ description: 'URL is the API URL for this tree' }).exactOptional(),
  })
  .meta({ description: 'GitTreeResponse returns a git tree' })

export type GitTreeResponse = z.infer<typeof GitTreeResponseSchema>

export const GitignoreTemplateInfoSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name is the name of the gitignore template' })
      .exactOptional(),
    source: z
      .string()
      .meta({ description: 'Source contains the content of the gitignore template' })
      .exactOptional(),
  })
  .meta({ description: 'GitignoreTemplateInfo name and text of a gitignore template' })

export type GitignoreTemplateInfo = z.infer<typeof GitignoreTemplateInfoSchema>

export const HookSchema = z
  .object({
    active: z
      .boolean()
      .meta({ description: 'Whether the webhook is active and will be triggered' })
      .exactOptional(),
    authorization_header: z
      .string()
      .meta({ description: 'Authorization header to include in webhook requests' })
      .exactOptional(),
    branch_filter: z
      .string()
      .meta({
        description: 'Branch filter pattern to determine which branches trigger the webhook',
      })
      .exactOptional(),
    config: z
      .record(z.string(), z.string())
      .meta({ description: 'Configuration settings for the webhook' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the webhook was created' })
      .exactOptional(),
    events: z
      .array(z.string())
      .meta({ description: 'List of events that trigger this webhook' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The unique identifier of the webhook' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Optional human-readable name for the webhook' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The type of the webhook (e.g., gitea, slack, discord)' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the webhook was last updated' })
      .exactOptional(),
  })
  .meta({ description: 'Hook a hook is a web hook when one repository changed' })

export type Hook = z.infer<typeof HookSchema>

export const HookDeliveryRequestSchema = z
  .object({
    body: z.string().meta({ description: 'The body sent with the delivery' }).exactOptional(),
    headers: z
      .record(z.string(), z.string())
      .meta({ description: 'The headers sent with the delivery' })
      .exactOptional(),
    http_method: z
      .string()
      .meta({ description: 'The HTTP method used for the delivery' })
      .exactOptional(),
    url: z.url().meta({ description: 'The URL the delivery was sent to' }).exactOptional(),
  })
  .meta({
    description: 'HookDeliveryRequest represents the request information of a webhook delivery',
  })

export type HookDeliveryRequest = z.infer<typeof HookDeliveryRequestSchema>

export const HookDeliveryResponseSchema = z
  .object({
    body: z.string().meta({ description: 'The body received in the response' }).exactOptional(),
    headers: z
      .record(z.string(), z.string())
      .meta({ description: 'The headers received in the response' })
      .exactOptional(),
    status: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The HTTP status code of the response' })
      .exactOptional(),
  })
  .meta({
    description: 'HookDeliveryResponse represents the response information of a webhook delivery',
  })

export type HookDeliveryResponse = z.infer<typeof HookDeliveryResponseSchema>

export const HookDeliverySchema = z
  .object({
    delivered_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the delivery was sent' })
      .exactOptional(),
    event_type: z
      .string()
      .meta({ description: 'The event type that triggered this delivery' })
      .exactOptional(),
    is_delivered: z
      .boolean()
      .meta({ description: 'Whether the delivery has been sent' })
      .exactOptional(),
    is_succeeded: z
      .boolean()
      .meta({ description: 'Whether the delivery was successful (2xx response)' })
      .exactOptional(),
    request: HookDeliveryRequestSchema.exactOptional(),
    response: HookDeliveryResponseSchema.exactOptional(),
    uuid: z.string().meta({ description: 'The unique identifier of the delivery' }).exactOptional(),
  })
  .meta({ description: 'HookDelivery represents a single delivery attempt for a webhook' })

export type HookDelivery = z.infer<typeof HookDeliverySchema>

export const LabelSchema = z
  .object({
    color: z
      .string()
      .meta({ examples: ['00aabb'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: "Description provides additional context about the label's purpose" })
      .exactOptional(),
    exclusive: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID is the unique identifier for the label' })
      .exactOptional(),
    is_archived: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    name: z.string().meta({ description: 'Name is the display name of the label' }).exactOptional(),
    url: z
      .url()
      .meta({ description: 'URL is the API endpoint for accessing this label' })
      .exactOptional(),
  })
  .meta({ description: 'Label a label to an issue or a pr' })

export type Label = z.infer<typeof LabelSchema>

export const MilestoneSchema = z
  .object({
    closed_at: z.iso.datetime({ offset: true }).exactOptional(),
    closed_issues: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ClosedIssues is the number of closed issues in this milestone' })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description provides details about the milestone' })
      .exactOptional(),
    due_on: z.iso.datetime({ offset: true }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID is the unique identifier for the milestone' })
      .exactOptional(),
    open_issues: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'OpenIssues is the number of open issues in this milestone' })
      .exactOptional(),
    state: StateTypeSchema.meta({
      description: 'State indicates if the milestone is open or closed',
    }).exactOptional(),
    title: z.string().meta({ description: 'Title is the title of the milestone' }).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ description: 'Milestone is a collection of issues on one repository' })

export type Milestone = z.infer<typeof MilestoneSchema>

export const ProjectSchema = z
  .object({
    card_type: z
      .string()
      .meta({ description: 'Card type: "text_only" or "images_and_text"' })
      .exactOptional(),
    closed_at: z.iso.datetime({ offset: true }).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    creator: UserSchema.exactOptional(),
    creator_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Deprecated: use Creator instead', deprecated: true })
      .exactOptional(),
    description: z.string().exactOptional(),
    html_url: z.url().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    is_closed: z
      .boolean()
      .meta({ description: 'Deprecated: use State instead', deprecated: true })
      .exactOptional(),
    num_closed_issues: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    num_issues: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    num_open_issues: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    owner_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    repo_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    state: StateTypeSchema.exactOptional(),
    template_type: z
      .string()
      .meta({ description: 'Template type: "none", "basic_kanban" or "bug_triage"' })
      .exactOptional(),
    title: z.string().exactOptional(),
    type: z
      .string()
      .meta({ description: 'Project type: "individual", "repository" or "organization"' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'null only for legacy rows that carry no update timestamp' })
      .exactOptional(),
  })
  .meta({
    description:
      'Projects track issues and pull requests, standalone note cards are not supported.',
  })

export type Project = z.infer<typeof ProjectSchema>

export const PullRequestMetaSchema = z
  .object({
    draft: z.boolean().exactOptional(),
    html_url: z.url().exactOptional(),
    merged: z.boolean().exactOptional(),
    merged_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ description: 'PullRequestMeta PR info if an issue is a PR' })

export type PullRequestMeta = z.infer<typeof PullRequestMetaSchema>

export const RepositoryMetaSchema = z
  .object({
    full_name: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    name: z.string().exactOptional(),
    owner: z.string().exactOptional(),
  })
  .meta({ description: 'RepositoryMeta basic repository information' })

export type RepositoryMeta = z.infer<typeof RepositoryMetaSchema>

export const IssueSchema = z
  .object({
    assets: z.array(AttachmentSchema).exactOptional(),
    assignee: UserSchema.exactOptional(),
    assignees: z.array(UserSchema).exactOptional(),
    body: z.string().exactOptional(),
    closed_at: z.iso.datetime({ offset: true }).exactOptional(),
    comments: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    content_version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The version of the issue content for optimistic locking' })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    due_date: z.iso.datetime({ offset: true }).exactOptional(),
    html_url: z.url().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    is_locked: z.boolean().exactOptional(),
    labels: z.array(LabelSchema).exactOptional(),
    milestone: MilestoneSchema.exactOptional(),
    number: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    pin_order: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    projects: z.array(ProjectSchema).exactOptional(),
    pull_request: PullRequestMetaSchema.exactOptional(),
    ref: z.string().exactOptional(),
    repository: RepositoryMetaSchema.exactOptional(),
    state: StateTypeSchema.exactOptional(),
    time_estimate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    title: z.string().exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    url: z.url().exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({ description: 'Issue represents an issue in a repository' })

export type Issue = z.infer<typeof IssueSchema>

export const IssueAssigneesOptionSchema = z
  .object({ assignees: z.array(z.string()).exactOptional() })
  .meta({ description: 'IssueAssigneesOption options for adding/removing issue assignees' })

export type IssueAssigneesOption = z.infer<typeof IssueAssigneesOptionSchema>

export const IssueConfigContactLinkSchema = z.object({
  about: z.string().exactOptional(),
  name: z.string().exactOptional(),
  url: z.url().exactOptional(),
})

export type IssueConfigContactLink = z.infer<typeof IssueConfigContactLinkSchema>

export const IssueConfigSchema = z.object({
  blank_issues_enabled: z.boolean().exactOptional(),
  contact_links: z.array(IssueConfigContactLinkSchema).exactOptional(),
})

export type IssueConfig = z.infer<typeof IssueConfigSchema>

export const IssueConfigValidationSchema = z.object({
  message: z.string().exactOptional(),
  valid: z.boolean().exactOptional(),
})

export type IssueConfigValidation = z.infer<typeof IssueConfigValidationSchema>

export const IssueDeadlineSchema = z
  .object({ due_date: z.iso.datetime({ offset: true }).exactOptional() })
  .meta({ description: 'IssueDeadline represents an issue deadline' })

export type IssueDeadline = z.infer<typeof IssueDeadlineSchema>

export const IssueFormFieldSchema = z
  .object({
    attributes: z.record(z.string(), z.any()).exactOptional(),
    id: z.string().exactOptional(),
    type: z.enum(['markdown', 'textarea', 'input', 'dropdown', 'checkboxes']).exactOptional(),
    validations: z.record(z.string(), z.any()).exactOptional(),
    visible: z.array(z.enum(['form', 'content'])).exactOptional(),
  })
  .meta({ description: 'IssueFormField represents a form field' })

export type IssueFormField = z.infer<typeof IssueFormFieldSchema>

export const IssueLabelsOptionSchema = z
  .object({
    labels: z
      .array(z.any())
      .meta({
        description:
          'Labels can be a list of integers representing label IDs\nor a list of strings representing label names.\nIf a repository label and an organization label share a name,\nthe repository label is used.',
      })
      .exactOptional(),
  })
  .meta({ description: 'IssueLabelsOption a collection of labels' })

export type IssueLabelsOption = z.infer<typeof IssueLabelsOptionSchema>

export const IssueMetaSchema = z
  .object({
    index: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    owner: z.string().meta({ description: "owner of the issue's repo" }).exactOptional(),
    repo: z.string().exactOptional(),
  })
  .meta({ description: 'IssueMeta basic issue information' })

export type IssueMeta = z.infer<typeof IssueMetaSchema>

export const IssueTemplateStringSliceSchema = z.array(z.string())

export type IssueTemplateStringSlice = z.infer<typeof IssueTemplateStringSliceSchema>

export const IssueTemplateSchema = z
  .object({
    about: z.string().exactOptional(),
    assignees: IssueTemplateStringSliceSchema.exactOptional(),
    body: z.array(IssueFormFieldSchema).exactOptional(),
    content: z.string().exactOptional(),
    file_name: z.string().exactOptional(),
    labels: IssueTemplateStringSliceSchema.exactOptional(),
    name: z.string().exactOptional(),
    ref: z.string().exactOptional(),
    title: z.string().exactOptional(),
  })
  .meta({ description: 'IssueTemplate represents an issue template for a repository' })

export type IssueTemplate = z.infer<typeof IssueTemplateSchema>

export const LabelTemplateSchema = z
  .object({
    color: z
      .string()
      .meta({ examples: ['00aabb'] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: "Description provides additional context about the label template's purpose",
      })
      .exactOptional(),
    exclusive: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name is the display name of the label template' })
      .exactOptional(),
  })
  .meta({ description: 'LabelTemplate info of a Label template' })

export type LabelTemplate = z.infer<typeof LabelTemplateSchema>

export const LicenseTemplateInfoSchema = z
  .object({
    body: z
      .string()
      .meta({ description: 'Body contains the full text of the license' })
      .exactOptional(),
    implementation: z
      .string()
      .meta({ description: 'Implementation contains license implementation details' })
      .exactOptional(),
    key: z
      .string()
      .meta({ description: 'Key is the unique identifier for the license template' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name is the display name of the license' })
      .exactOptional(),
    url: z.url().meta({ description: 'URL is the reference URL for the license' }).exactOptional(),
  })
  .meta({ description: 'LicensesInfo contains information about a License' })

export type LicenseTemplateInfo = z.infer<typeof LicenseTemplateInfoSchema>

export const LicensesTemplateListEntrySchema = z
  .object({
    key: z
      .string()
      .meta({ description: 'Key is the unique identifier for the license template' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name is the display name of the license' })
      .exactOptional(),
    url: z.url().meta({ description: 'URL is the reference URL for the license' }).exactOptional(),
  })
  .meta({ description: 'LicensesListEntry is used for the API' })

export type LicensesTemplateListEntry = z.infer<typeof LicensesTemplateListEntrySchema>

export const LockIssueOptionSchema = z
  .object({ lock_reason: z.string().exactOptional() })
  .meta({ description: 'LockIssueOption options to lock an issue' })

export type LockIssueOption = z.infer<typeof LockIssueOptionSchema>

export const MarkdownOptionSchema = z
  .object({
    Context: z
      .string()
      .meta({
        description:
          'URL path for rendering issue, media and file links\nExpected format: /subpath/{user}/{repo}/src/{branch, commit, tag}/{identifier/path}/{file/dir}',
      })
      .exactOptional(),
    Mode: z
      .string()
      .meta({ description: 'Mode to render (markdown, comment, wiki, file)' })
      .exactOptional(),
    Text: z.string().meta({ description: 'Text markdown to render' }).exactOptional(),
    Wiki: z
      .boolean()
      .meta({ description: 'Is it a wiki page? (use mode=wiki instead)' })
      .exactOptional(),
  })
  .meta({ description: 'MarkdownOption markdown options' })

export type MarkdownOption = z.infer<typeof MarkdownOptionSchema>

export const MarkupOptionSchema = z
  .object({
    Context: z
      .string()
      .meta({
        description:
          'URL path for rendering issue, media and file links\nExpected format: /subpath/{user}/{repo}/src/{branch, commit, tag}/{identifier/path}/{file/dir}',
      })
      .exactOptional(),
    FilePath: z
      .string()
      .meta({ description: 'File path for detecting extension in file mode' })
      .exactOptional(),
    Mode: z
      .string()
      .meta({ description: 'Mode to render (markdown, comment, wiki, file)' })
      .exactOptional(),
    Text: z.string().meta({ description: 'Text markup to render' }).exactOptional(),
    Wiki: z
      .boolean()
      .meta({ description: 'Is it a wiki page? (use mode=wiki instead)' })
      .exactOptional(),
  })
  .meta({ description: 'MarkupOption markup options' })

export type MarkupOption = z.infer<typeof MarkupOptionSchema>

export const MergePullRequestOptionSchema = z
  .object({
    delete_branch_after_merge: z.boolean().exactOptional(),
    do: z.enum([
      'merge',
      'rebase',
      'rebase-merge',
      'squash',
      'fast-forward-only',
      'manually-merged',
    ]),
    force_merge: z.boolean().exactOptional(),
    head_commit_id: z.string().exactOptional(),
    merge_commit_id: z.string().exactOptional(),
    merge_message_field: z.string().exactOptional(),
    merge_title_field: z.string().exactOptional(),
    merge_when_checks_succeed: z
      .boolean()
      .meta({
        description:
          'Merge once branch protection requirements like required status checks and approvals are met. Other checks are not awaited.',
      })
      .exactOptional(),
  })
  .meta({ description: 'MergePullRequestForm form for merging Pull Request' })

export type MergePullRequestOption = z.infer<typeof MergePullRequestOptionSchema>

export const MergeQueueEntrySchema = z
  .object({
    base_branch: z
      .string()
      .meta({ description: 'Branch the pull request merges into' })
      .exactOptional(),
    enqueued_at: z.iso.datetime({ offset: true }).exactOptional(),
    enqueuer: UserSchema.exactOptional(),
    head_sha: z
      .string()
      .meta({ description: 'Head commit of the pull request when it was added' })
      .exactOptional(),
    jump: z
      .boolean()
      .meta({ description: 'Whether the pull request jumped to the front of the queue' })
      .exactOptional(),
    merge_group_head_ref: z
      .string()
      .meta({ description: 'Ref of the queue commit, empty until it is built' })
      .exactOptional(),
    merge_group_head_sha: z
      .string()
      .meta({ description: 'Queue commit testing the pull request, empty until it is built' })
      .exactOptional(),
    position: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Position in the queue, starting at 1' })
      .exactOptional(),
    pull_request_index: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Index of the pull request' })
      .exactOptional(),
    state: z
      .enum(['queued', 'awaiting_checks', 'mergeable', 'unmergeable'])
      .meta({ description: 'queued, awaiting_checks, mergeable or unmergeable' })
      .exactOptional(),
  })
  .meta({ description: 'MergeQueueEntry is a pull request waiting in a merge queue' })

export type MergeQueueEntry = z.infer<typeof MergeQueueEntrySchema>

export const MergeUpstreamRequestSchema = z.object({
  branch: z.string().exactOptional(),
  ff_only: z.boolean().exactOptional(),
})

export type MergeUpstreamRequest = z.infer<typeof MergeUpstreamRequestSchema>

export const MergeUpstreamResponseSchema = z.object({ merge_type: z.string().exactOptional() })

export type MergeUpstreamResponse = z.infer<typeof MergeUpstreamResponseSchema>

export const MigrateRepoOptionsSchema = z
  .object({
    auth_password: z.string().exactOptional(),
    auth_token: z.string().exactOptional(),
    auth_username: z.string().exactOptional(),
    aws_access_key_id: z.string().exactOptional(),
    aws_secret_access_key: z.string().exactOptional(),
    clone_addr: z.string(),
    description: z.string().exactOptional(),
    issues: z.boolean().exactOptional(),
    labels: z.boolean().exactOptional(),
    lfs: z.boolean().exactOptional(),
    lfs_endpoint: z.string().exactOptional(),
    milestones: z.boolean().exactOptional(),
    mirror: z.boolean().exactOptional(),
    mirror_interval: z.string().exactOptional(),
    private: z.boolean().exactOptional(),
    pull_requests: z.boolean().exactOptional(),
    releases: z.boolean().exactOptional(),
    repo_name: z.string(),
    repo_owner: z
      .string()
      .meta({
        description:
          "the organization's name or individual user's name who will own the migrated repository",
      })
      .exactOptional(),
    service: z
      .enum([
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
      ])
      .exactOptional(),
    uid: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'deprecated (only for backwards compatibility, use repo_owner instead)',
        deprecated: true,
      })
      .exactOptional(),
    wiki: z.boolean().exactOptional(),
  })
  .meta({
    description:
      "MigrateRepoOptions options for migrating repository's\nthis is used to interact with api v1",
  })

export type MigrateRepoOptions = z.infer<typeof MigrateRepoOptionsSchema>

export const MoveProjectColumnsOptionSchema = z
  .object({
    column_ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({ description: 'Every column ID of the project, in the desired left-to-right order' }),
  })
  .meta({
    description: "MoveProjectColumnsOption represents options for reordering a project's columns",
  })

export type MoveProjectColumnsOption = z.infer<typeof MoveProjectColumnsOptionSchema>

export const MoveProjectIssueOptionSchema = z
  .object({
    column_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Target column to move the issue into' }),
    sorting: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Position within the column, ascending. Omit to append. Negative values sort above\nthe rest, equal values are ordered newest first.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'MoveProjectIssueOption represents options for moving an issue between columns',
  })

export type MoveProjectIssueOption = z.infer<typeof MoveProjectIssueOptionSchema>

export const NewIssuePinsAllowedSchema = z
  .object({ issues: z.boolean().exactOptional(), pull_requests: z.boolean().exactOptional() })
  .meta({
    description:
      'NewIssuePinsAllowed represents an API response that says if new Issue Pins are allowed',
  })

export type NewIssuePinsAllowed = z.infer<typeof NewIssuePinsAllowedSchema>

export const NoteSchema = z
  .object({
    commit: CommitSchema.exactOptional(),
    message: z
      .string()
      .meta({ description: 'The content message of the git note' })
      .exactOptional(),
  })
  .meta({ description: 'Note contains information related to a git note' })

export type Note = z.infer<typeof NoteSchema>

export const NotificationCountSchema = z
  .object({
    new: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'New is the number of unread notifications' })
      .exactOptional(),
  })
  .meta({ description: 'NotificationCount number of unread notifications' })

export type NotificationCount = z.infer<typeof NotificationCountSchema>

export const NotificationSubjectSchema = z
  .object({
    html_url: z
      .url()
      .meta({ description: 'HTMLURL is the web URL for the notification subject' })
      .exactOptional(),
    latest_comment_html_url: z
      .url()
      .meta({ description: 'LatestCommentHTMLURL is the web URL for the latest comment' })
      .exactOptional(),
    latest_comment_url: z
      .url()
      .meta({ description: 'LatestCommentURL is the API URL for the latest comment' })
      .exactOptional(),
    state: z
      .enum(['open', 'closed', 'merged'])
      .meta({ description: 'State indicates the current state of the notification subject' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Title is the title of the notification subject' })
      .exactOptional(),
    type: z
      .enum(['Issue', 'Pull', 'Commit', 'Repository'])
      .meta({ description: 'Type indicates the type of the notification subject' })
      .exactOptional(),
    url: z
      .url()
      .meta({ description: 'URL is the API URL for the notification subject' })
      .exactOptional(),
  })
  .meta({
    description: 'NotificationSubject contains the notification subject (Issue/Pull/Commit)',
  })

export type NotificationSubject = z.infer<typeof NotificationSubjectSchema>

export const NotificationThreadSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID is the unique identifier for the notification thread' })
      .exactOptional(),
    pinned: z
      .boolean()
      .meta({ description: 'Pinned indicates if the notification is pinned' })
      .exactOptional(),
    repository: RepositorySchema.exactOptional(),
    subject: NotificationSubjectSchema.exactOptional(),
    unread: z
      .boolean()
      .meta({ description: 'Unread indicates if the notification has been read' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'UpdatedAt is the time when the notification was last updated' })
      .exactOptional(),
    url: z
      .url()
      .meta({ description: 'URL is the API URL for this notification thread' })
      .exactOptional(),
  })
  .meta({ description: 'NotificationThread expose Notification on API' })

export type NotificationThread = z.infer<typeof NotificationThreadSchema>

export const OAuth2ApplicationSchema = z.object({
  client_id: z
    .string()
    .meta({ description: 'The client ID of the OAuth2 application' })
    .exactOptional(),
  client_secret: z
    .string()
    .meta({ description: 'The client secret of the OAuth2 application' })
    .exactOptional(),
  confidential_client: z
    .boolean()
    .meta({ description: 'Whether the client is confidential' })
    .exactOptional(),
  created: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp when the application was created' })
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The unique identifier of the OAuth2 application' })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the OAuth2 application' }).exactOptional(),
  redirect_uris: z
    .array(z.string())
    .meta({ description: 'The list of allowed redirect URIs' })
    .exactOptional(),
  skip_secondary_authorization: z
    .boolean()
    .meta({ description: 'Whether to skip secondary authorization' })
    .exactOptional(),
})

export type OAuth2Application = z.infer<typeof OAuth2ApplicationSchema>

export const OrganizationPermissionsSchema = z
  .object({
    can_create_repository: z
      .boolean()
      .meta({ description: 'Whether the user can create repositories in the organization' })
      .exactOptional(),
    can_read: z
      .boolean()
      .meta({ description: 'Whether the user can read the organization' })
      .exactOptional(),
    can_write: z
      .boolean()
      .meta({ description: 'Whether the user can write to the organization' })
      .exactOptional(),
    is_admin: z
      .boolean()
      .meta({ description: 'Whether the user is an admin of the organization' })
      .exactOptional(),
    is_owner: z
      .boolean()
      .meta({ description: 'Whether the user is an owner of the organization' })
      .exactOptional(),
  })
  .meta({
    description: 'OrganizationPermissions list different users permissions on an organization',
  })

export type OrganizationPermissions = z.infer<typeof OrganizationPermissionsSchema>

export const PRBranchInfoSchema = z
  .object({
    label: z.string().meta({ description: 'The display name of the branch' }).exactOptional(),
    ref: z.string().meta({ description: 'The git reference of the branch' }).exactOptional(),
    repo: RepositorySchema.exactOptional(),
    repo_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The unique identifier of the repository' })
      .exactOptional(),
    sha: z.string().meta({ description: 'The commit SHA of the branch head' }).exactOptional(),
  })
  .meta({ description: 'PRBranchInfo information about a branch' })

export type PRBranchInfo = z.infer<typeof PRBranchInfoSchema>

export const PackageSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the package was created' })
      .exactOptional(),
    creator: UserSchema.exactOptional(),
    html_url: z.url().meta({ description: 'The HTML URL to view the package' }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The unique identifier of the package' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the package' }).exactOptional(),
    owner: UserSchema.exactOptional(),
    repository: RepositorySchema.exactOptional(),
    type: z
      .string()
      .meta({ description: 'The type of the package (e.g., npm, maven, docker)' })
      .exactOptional(),
    version: z.string().meta({ description: 'The version of the package' }).exactOptional(),
  })
  .meta({ description: 'Package represents a package' })

export type Package = z.infer<typeof PackageSchema>

export const PackageFileSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The unique identifier of the package file' })
      .exactOptional(),
    md5: z.string().meta({ description: 'The MD5 hash of the package file' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the package file' }).exactOptional(),
    properties: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The type specific properties locating the package file, e.g. the distribution and component of a Debian package',
      })
      .exactOptional(),
    sha1: z.string().meta({ description: 'The SHA1 hash of the package file' }).exactOptional(),
    sha256: z.string().meta({ description: 'The SHA256 hash of the package file' }).exactOptional(),
    sha512: z.string().meta({ description: 'The SHA512 hash of the package file' }).exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The size of the package file in bytes' })
      .exactOptional(),
  })
  .meta({ description: 'PackageFile represents a package file' })

export type PackageFile = z.infer<typeof PackageFileSchema>

export const ProjectColumnSchema = z
  .object({
    color: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    creator: UserSchema.exactOptional(),
    default: z.boolean().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    project_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    sorting: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    title: z.string().exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'null only for legacy rows that carry no update timestamp' })
      .exactOptional(),
  })
  .meta({ description: 'ProjectColumn represents a project column (board)' })

export type ProjectColumn = z.infer<typeof ProjectColumnSchema>

export const ProjectWorkflowSchema = z
  .object({
    actions: ProjectWorkflowActionsSchema.exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    enabled: z.boolean().exactOptional(),
    event: z
      .string()
      .meta({
        description:
          'one of item_added_to_project, item_removed_from_project, item_reopened, item_closed, item_column_changed,\ncode_changes_requested, code_review_approved, pull_request_merged',
      })
      .exactOptional(),
    filters: ProjectWorkflowFiltersSchema.exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ description: 'ProjectWorkflow represents a project workflow' })

export type ProjectWorkflow = z.infer<typeof ProjectWorkflowSchema>

export const PublicKeySchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Created is the time when the key was added' })
      .exactOptional(),
    fingerprint: z
      .string()
      .meta({ description: "Fingerprint is the key's fingerprint" })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID is the unique identifier for the public key' })
      .exactOptional(),
    key: z
      .string()
      .meta({ description: 'Key contains the actual SSH public key content' })
      .exactOptional(),
    key_type: z
      .string()
      .meta({ description: 'KeyType indicates the type of the SSH key' })
      .exactOptional(),
    last_used_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Updated is the time when the key was last used' })
      .exactOptional(),
    read_only: z
      .boolean()
      .meta({ description: 'ReadOnly indicates if the key has read-only access' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Title is the human-readable name for the key' })
      .exactOptional(),
    url: z.url().meta({ description: 'URL is the API URL for this key' }).exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({ description: 'PublicKey publickey is a user key to push code to repository' })

export type PublicKey = z.infer<typeof PublicKeySchema>

export const PullRequestAutoMergeSchema = z
  .object({
    commit_message: z
      .string()
      .meta({ description: 'The message of the resulting merge commit' })
      .exactOptional(),
    commit_title: z
      .string()
      .meta({ description: 'The title of the resulting merge commit' })
      .exactOptional(),
    enabled_by: UserSchema.exactOptional(),
    merge_method: z
      .string()
      .meta({
        description:
          'The merge method that will be used, eg: "merge", "rebase", "rebase-merge", "squash", "fast-forward-only"',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'PullRequestAutoMerge represents a pull request scheduled to auto merge when all checks succeed',
  })

export type PullRequestAutoMerge = z.infer<typeof PullRequestAutoMergeSchema>

export const PullRequestSchema = z
  .object({
    additions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of lines added in the pull request' })
      .exactOptional(),
    allow_maintainer_edit: z
      .boolean()
      .meta({ description: 'Whether maintainers can edit the pull request' })
      .exactOptional(),
    assignee: UserSchema.exactOptional(),
    assignees: z
      .array(UserSchema)
      .meta({ description: 'The list of users assigned to the pull request' })
      .exactOptional(),
    auto_merge: PullRequestAutoMergeSchema.exactOptional(),
    base: PRBranchInfoSchema.exactOptional(),
    body: z
      .string()
      .meta({ description: 'The description body of the pull request' })
      .exactOptional(),
    changed_files: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of files changed in the pull request' })
      .exactOptional(),
    closed_at: z.iso.datetime({ offset: true }).exactOptional(),
    comments: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of comments on the pull request' })
      .exactOptional(),
    content_version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The version of the pull request content for optimistic locking' })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    deletions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of lines deleted in the pull request' })
      .exactOptional(),
    diff_url: z.url().meta({ description: 'The URL to download the diff patch' }).exactOptional(),
    draft: z.boolean().meta({ description: 'Whether the pull request is a draft' }).exactOptional(),
    due_date: z.iso.datetime({ offset: true }).exactOptional(),
    head: PRBranchInfoSchema.exactOptional(),
    html_url: z
      .url()
      .meta({ description: 'The HTML URL to view the pull request' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The unique identifier of the pull request' })
      .exactOptional(),
    is_locked: z
      .boolean()
      .meta({ description: 'Whether the pull request conversation is locked' })
      .exactOptional(),
    labels: z
      .array(LabelSchema)
      .meta({ description: 'The labels attached to the pull request' })
      .exactOptional(),
    merge_base: z.string().meta({ description: 'The merge base commit SHA' }).exactOptional(),
    merge_commit_sha: z
      .string()
      .meta({ description: 'The SHA of the merge commit' })
      .exactOptional(),
    mergeable: z
      .boolean()
      .meta({ description: 'Whether the pull request can be merged' })
      .exactOptional(),
    merged: z
      .boolean()
      .meta({ description: 'Whether the pull request has been merged' })
      .exactOptional(),
    merged_at: z.iso.datetime({ offset: true }).exactOptional(),
    merged_by: UserSchema.exactOptional(),
    milestone: MilestoneSchema.exactOptional(),
    number: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The pull request number' })
      .exactOptional(),
    patch_url: z.url().meta({ description: 'The URL to download the patch file' }).exactOptional(),
    pin_order: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The pin order for the pull request' })
      .exactOptional(),
    requested_reviewers: z
      .array(UserSchema)
      .meta({ description: 'The users requested to review the pull request' })
      .exactOptional(),
    requested_reviewers_teams: z
      .array(TeamSchema)
      .meta({ description: 'The teams requested to review the pull request' })
      .exactOptional(),
    review_comments: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'number of review comments made on the diff of a PR review (not including comments on commits or issues in a PR)',
      })
      .exactOptional(),
    state: StateTypeSchema.meta({
      description: 'The current state of the pull request',
    }).exactOptional(),
    title: z.string().meta({ description: 'The title of the pull request' }).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    url: z.url().meta({ description: 'The API URL of the pull request' }).exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({ description: 'PullRequest represents a pull request' })

export type PullRequest = z.infer<typeof PullRequestSchema>

export const PullReviewSchema = z
  .object({
    body: z.string().exactOptional(),
    comments_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    commit_id: z.string().exactOptional(),
    dismissed: z.boolean().exactOptional(),
    html_url: z
      .url()
      .meta({ description: 'HTMLURL is the web URL for viewing the review' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    official: z.boolean().exactOptional(),
    pull_request_url: z
      .url()
      .meta({ description: 'HTMLPullURL is the web URL for the pull request' })
      .exactOptional(),
    stale: z.boolean().exactOptional(),
    state: ReviewStateTypeSchema.exactOptional(),
    submitted_at: z.iso.datetime({ offset: true }).exactOptional(),
    team: TeamSchema.exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({ description: 'PullReview represents a pull request review' })

export type PullReview = z.infer<typeof PullReviewSchema>

export const PullReviewCommentSchema = z
  .object({
    body: z.string().exactOptional(),
    commit_id: z.string().exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    diff_hunk: z.string().exactOptional(),
    html_url: z.url().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    original_commit_id: z.string().exactOptional(),
    original_position: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .exactOptional(),
    path: z.string().exactOptional(),
    position: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .exactOptional(),
    pull_request_review_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    pull_request_url: z.url().exactOptional(),
    resolver: UserSchema.exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({ description: 'PullReviewComment represents a comment on a pull request review' })

export type PullReviewComment = z.infer<typeof PullReviewCommentSchema>

export const PullReviewRequestOptionsSchema = z
  .object({
    reviewers: z.array(z.string()).exactOptional(),
    team_reviewers: z.array(z.string()).exactOptional(),
  })
  .meta({
    description:
      'PullReviewRequestOptions are options to add or remove pull request review requests',
  })

export type PullReviewRequestOptions = z.infer<typeof PullReviewRequestOptionsSchema>

export const PushMirrorSchema = z
  .object({
    created: z.iso.datetime({ offset: true }).exactOptional(),
    interval: z
      .string()
      .meta({ description: 'The sync interval for automatic updates' })
      .exactOptional(),
    last_error: z
      .string()
      .meta({ description: 'The last error message encountered during sync' })
      .exactOptional(),
    last_update: z.iso.datetime({ offset: true }).exactOptional(),
    remote_address: z
      .string()
      .meta({ description: 'The remote repository URL being mirrored to' })
      .exactOptional(),
    remote_name: z
      .string()
      .meta({ description: 'The name of the remote in the git configuration' })
      .exactOptional(),
    repo_name: z
      .string()
      .meta({ description: 'The name of the source repository' })
      .exactOptional(),
    sync_on_commit: z
      .boolean()
      .meta({ description: 'Whether to sync on every commit' })
      .exactOptional(),
  })
  .meta({ description: 'PushMirror represents information of a push mirror' })

export type PushMirror = z.infer<typeof PushMirrorSchema>

export const ReactionSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The reaction content (e.g., emoji or reaction type)' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the reaction was created' })
      .exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({ description: 'Reaction contain one reaction' })

export type Reaction = z.infer<typeof ReactionSchema>

export const ReferenceSchema = z.object({
  object: GitObjectSchema.exactOptional(),
  ref: z
    .string()
    .meta({ description: 'The name of the Git reference (e.g., refs/heads/main)' })
    .exactOptional(),
  url: z.url().meta({ description: 'The URL to access this Git reference' }).exactOptional(),
})

export type Reference = z.infer<typeof ReferenceSchema>

export const ReleaseSchema = z
  .object({
    assets: z
      .array(AttachmentSchema)
      .meta({ description: 'The files attached to the release' })
      .exactOptional(),
    author: UserSchema.exactOptional(),
    body: z.string().meta({ description: 'The release notes or description' }).exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    draft: z.boolean().meta({ description: 'Whether the release is a draft' }).exactOptional(),
    html_url: z.url().meta({ description: 'The HTML URL to view the release' }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The unique identifier of the release' })
      .exactOptional(),
    name: z.string().meta({ description: 'The display title of the release' }).exactOptional(),
    prerelease: z
      .boolean()
      .meta({ description: 'Whether the release is a prerelease' })
      .exactOptional(),
    published_at: z.iso.datetime({ offset: true }).exactOptional(),
    tag_name: z
      .string()
      .meta({ description: 'The name of the git tag associated with the release' })
      .exactOptional(),
    tarball_url: z
      .url()
      .meta({ description: 'The URL to download the tarball archive' })
      .exactOptional(),
    target_commitish: z
      .string()
      .meta({ description: 'The target commitish for the release' })
      .exactOptional(),
    upload_url: z
      .url()
      .meta({ description: 'The URL template for uploading release assets' })
      .exactOptional(),
    url: z.url().meta({ description: 'The API URL of the release' }).exactOptional(),
    zipball_url: z
      .url()
      .meta({ description: 'The URL to download the zip archive' })
      .exactOptional(),
  })
  .meta({ description: 'Release represents a repository release' })

export type Release = z.infer<typeof ReleaseSchema>

export const RenameBranchRepoOptionSchema = z
  .object({ name: z.string().meta({ description: 'New branch name' }) })
  .meta({ description: 'RenameBranchRepoOption options when renaming a branch in a repository' })

export type RenameBranchRepoOption = z.infer<typeof RenameBranchRepoOptionSchema>

export const RenameOrgOptionSchema = z
  .object({
    new_name: z
      .string()
      .meta({
        description: 'New username for this org. This name cannot be in use yet by any other user.',
      }),
  })
  .meta({ description: 'RenameOrgOption options when renaming an organization' })

export type RenameOrgOption = z.infer<typeof RenameOrgOptionSchema>

export const RenameUserOptionSchema = z
  .object({
    new_username: z
      .string()
      .meta({
        description:
          'New username for this user. This name cannot be in use yet by any other user.',
      }),
  })
  .meta({ description: 'RenameUserOption options when renaming a user' })

export type RenameUserOption = z.infer<typeof RenameUserOptionSchema>

export const RepoCollaboratorPermissionSchema = z
  .object({
    permission: AccessLevelNameSchema.meta({
      description: 'Permission level of the collaborator',
    }).exactOptional(),
    role_name: z
      .string()
      .meta({ description: 'RoleName is the name of the permission role' })
      .exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({
    description: 'RepoCollaboratorPermission to get repository permission for a collaborator',
  })

export type RepoCollaboratorPermission = z.infer<typeof RepoCollaboratorPermissionSchema>

export const RepoTopicOptionsSchema = z
  .object({
    topics: z.array(z.string()).meta({ description: 'list of topic names' }).exactOptional(),
  })
  .meta({ description: 'RepoTopicOptions a collection of repo topic names' })

export type RepoTopicOptions = z.infer<typeof RepoTopicOptionsSchema>

export const RunDetailsSchema = z
  .object({
    html_url: z.url().exactOptional(),
    run_url: z.url().exactOptional(),
    workflow_run_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ description: 'RunDetails returns workflow_dispatch runid and url' })

export type RunDetails = z.infer<typeof RunDetailsSchema>

export const SearchResultsSchema = z
  .object({
    data: z
      .array(RepositorySchema)
      .meta({ description: 'Data contains the repository search results' })
      .exactOptional(),
    ok: z
      .boolean()
      .meta({ description: 'OK indicates if the search was successful' })
      .exactOptional(),
  })
  .meta({ description: 'SearchResults results of a successful search' })

export type SearchResults = z.infer<typeof SearchResultsSchema>

export const SecretSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    description: z.string().meta({ description: "the secret's description" }).exactOptional(),
    name: z.string().meta({ description: "the secret's name" }).exactOptional(),
  })
  .meta({ description: 'Secret represents a secret' })

export type Secret = z.infer<typeof SecretSchema>

export const ServerVersionSchema = z
  .object({
    version: z
      .string()
      .meta({ description: 'Version is the server version string' })
      .exactOptional(),
  })
  .meta({ description: 'ServerVersion wraps the version of the server' })

export type ServerVersion = z.infer<typeof ServerVersionSchema>

export const StopWatchSchema = z
  .object({
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Created is the time when the stopwatch was started' })
      .exactOptional(),
    duration: z
      .string()
      .meta({ description: 'Duration is a human-readable duration string' })
      .exactOptional(),
    issue_index: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'IssueIndex is the index number of the associated issue' })
      .exactOptional(),
    issue_title: z
      .string()
      .meta({ description: 'IssueTitle is the title of the associated issue' })
      .exactOptional(),
    repo_name: z
      .string()
      .meta({ description: 'RepoName is the name of the repository' })
      .exactOptional(),
    repo_owner_name: z
      .string()
      .meta({ description: 'RepoOwnerName is the name of the repository owner' })
      .exactOptional(),
    seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Seconds is the total elapsed time in seconds' })
      .exactOptional(),
  })
  .meta({ description: 'StopWatch represent a running stopwatch' })

export type StopWatch = z.infer<typeof StopWatchSchema>

export const SubmitPullReviewOptionsSchema = z
  .object({ body: z.string().exactOptional(), event: ReviewStateTypeSchema.exactOptional() })
  .meta({
    description: 'SubmitPullReviewOptions are options to submit a pending pull request review',
  })

export type SubmitPullReviewOptions = z.infer<typeof SubmitPullReviewOptionsSchema>

export const TagSchema = z
  .object({
    commit: CommitMetaSchema.exactOptional(),
    id: z.string().meta({ description: 'The ID (SHA) of the tag' }).exactOptional(),
    message: z
      .string()
      .meta({ description: 'The message associated with the tag' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the tag' }).exactOptional(),
    tarball_url: z
      .url()
      .meta({ description: 'The URL to download the tarball archive' })
      .exactOptional(),
    zipball_url: z
      .url()
      .meta({ description: 'The URL to download the zipball archive' })
      .exactOptional(),
  })
  .meta({ description: 'Tag represents a repository tag' })

export type Tag = z.infer<typeof TagSchema>

export const TagProtectionSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the tag protection was created' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The unique identifier of the tag protection' })
      .exactOptional(),
    name_pattern: z
      .string()
      .meta({ description: 'The pattern to match tag names for protection' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the tag protection was last updated' })
      .exactOptional(),
    whitelist_teams: z
      .array(z.string())
      .meta({ description: 'List of team names allowed to create/delete protected tags' })
      .exactOptional(),
    whitelist_usernames: z
      .array(z.string())
      .meta({ description: 'List of usernames allowed to create/delete protected tags' })
      .exactOptional(),
  })
  .meta({ description: 'TagProtection represents a tag protection' })

export type TagProtection = z.infer<typeof TagProtectionSchema>

export const TimeStampSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({ description: 'TimeStamp defines a timestamp' })

export type TimeStamp = z.infer<typeof TimeStampSchema>

export const TrackedTimeSchema = z
  .object({
    created: z.iso.datetime({ offset: true }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID is the unique identifier for the tracked time entry' })
      .exactOptional(),
    issue: IssueSchema.exactOptional(),
    issue_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'deprecated (only for backwards compatibility)', deprecated: true })
      .exactOptional(),
    time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Time in seconds' })
      .exactOptional(),
    user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'deprecated (only for backwards compatibility)', deprecated: true })
      .exactOptional(),
    user_name: z.string().meta({ description: 'username of the user' }).exactOptional(),
  })
  .meta({ description: 'TrackedTime worked time for an issue / pr' })

export type TrackedTime = z.infer<typeof TrackedTimeSchema>

export const TimelineCommentSchema = z
  .object({
    assignee: UserSchema.exactOptional(),
    assignee_team: TeamSchema.exactOptional(),
    body: z
      .string()
      .meta({ description: 'Body contains the timeline event content' })
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    dependent_issue: IssueSchema.exactOptional(),
    html_url: z
      .url()
      .meta({ description: 'HTMLURL is the web URL for viewing the comment' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID is the unique identifier for the timeline comment' })
      .exactOptional(),
    issue_url: z
      .url()
      .meta({ description: 'IssueURL is the API URL for the issue' })
      .exactOptional(),
    label: LabelSchema.exactOptional(),
    milestone: MilestoneSchema.exactOptional(),
    new_ref: z.string().exactOptional(),
    new_title: z.string().exactOptional(),
    old_milestone: MilestoneSchema.exactOptional(),
    old_project_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    old_ref: z.string().exactOptional(),
    old_title: z.string().exactOptional(),
    project_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    pull_request_url: z
      .url()
      .meta({ description: 'PRURL is the API URL for the pull request (if applicable)' })
      .exactOptional(),
    ref_action: z.string().exactOptional(),
    ref_comment: CommentSchema.exactOptional(),
    ref_commit_sha: z
      .string()
      .meta({ description: 'commit SHA where issue/PR was referenced' })
      .exactOptional(),
    ref_issue: IssueSchema.exactOptional(),
    removed_assignee: z
      .boolean()
      .meta({ description: 'whether the assignees were removed or added' })
      .exactOptional(),
    resolve_doer: UserSchema.exactOptional(),
    review_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    tracked_time: TrackedTimeSchema.exactOptional(),
    type: z
      .string()
      .meta({ description: 'Type indicates the type of timeline event' })
      .exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({
    description:
      'TimelineComment represents a timeline comment (comment of any type) on a commit or issue',
  })

export type TimelineComment = z.infer<typeof TimelineCommentSchema>

export const TopicResponseSchema = z
  .object({
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the topic was created' })
      .exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The unique identifier of the topic' })
      .exactOptional(),
    repo_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of repositories using this topic' })
      .exactOptional(),
    topic_name: z.string().meta({ description: 'The name of the topic' }).exactOptional(),
    updated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the topic was last updated' })
      .exactOptional(),
  })
  .meta({ description: 'TopicResponse for returning topics' })

export type TopicResponse = z.infer<typeof TopicResponseSchema>

export const TopicListResponseSchema = z
  .object({ topics: z.array(TopicResponseSchema).exactOptional() })
  .meta({ description: 'TopicListResponse returns a list of TopicResponse' })

export type TopicListResponse = z.infer<typeof TopicListResponseSchema>

export const TopicNameSchema = z
  .object({
    topics: z.array(z.string()).meta({ description: 'List of topic names' }).exactOptional(),
  })
  .meta({ description: 'TopicName a list of repo topic names' })

export type TopicName = z.infer<typeof TopicNameSchema>

export const TransferRepoOptionSchema = z
  .object({
    new_owner: z.string(),
    team_ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description:
          'ID of the team or teams to add to the repository. Teams can only be added to organization-owned repositories.',
      })
      .exactOptional(),
  })
  .meta({ description: "TransferRepoOption options when transfer a repository's ownership" })

export type TransferRepoOption = z.infer<typeof TransferRepoOptionSchema>

export const UpdateBranchProtectionPrioriesSchema = z
  .object({
    ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'UpdateBranchProtectionPriories a list to update the branch protection rule priorities',
  })

export type UpdateBranchProtectionPriories = z.infer<typeof UpdateBranchProtectionPrioriesSchema>

export const UpdateBranchRepoOptionSchema = z
  .object({
    force: z
      .boolean()
      .meta({ description: 'Force update even if the change is not a fast-forward' })
      .exactOptional(),
    new_commit_id: z
      .string()
      .meta({ description: 'New commit SHA (or any ref) the branch should point to' }),
    old_commit_id: z
      .string()
      .meta({
        description:
          'Expected old commit SHA of the branch; if provided it must match the current tip',
      })
      .exactOptional(),
  })
  .meta({
    description: 'UpdateBranchRepoOption options when updating a branch reference in a repository',
  })

export type UpdateBranchRepoOption = z.infer<typeof UpdateBranchRepoOptionSchema>

export const UpdateFileOptionsSchema = z
  .object({
    author: IdentitySchema.exactOptional(),
    branch: z
      .string()
      .meta({
        description:
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
      })
      .exactOptional(),
    committer: IdentitySchema.exactOptional(),
    content: z.string().meta({ description: 'content must be base64 encoded' }),
    dates: CommitDateOptionsSchema.exactOptional(),
    force_push: z
      .boolean()
      .meta({
        description: 'force_push (optional) will do a force-push if the new branch already exists',
      })
      .exactOptional(),
    from_path: z
      .string()
      .meta({
        description:
          'from_path (optional) is the path of the original file which will be moved/renamed to the path in the URL',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
      })
      .exactOptional(),
    new_branch: z
      .string()
      .meta({
        description:
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
      })
      .exactOptional(),
    sha: z
      .string()
      .meta({
        description:
          'the blob ID (SHA) for the file that already exists to update, or leave it empty to create a new file',
      })
      .exactOptional(),
    signoff: z
      .boolean()
      .meta({
        description:
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'UpdateFileOptions options for updating or creating a file\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
  })

export type UpdateFileOptions = z.infer<typeof UpdateFileOptionsSchema>

export const UpdatePullReviewOptionsSchema = z
  .object({ body: z.string() })
  .meta({
    description:
      'UpdatePullReviewOptions are options to update the body of a submitted pull request review',
  })

export type UpdatePullReviewOptions = z.infer<typeof UpdatePullReviewOptionsSchema>

export const UpdateRepoAvatarOptionSchema = z
  .object({
    image: z.string().meta({ description: 'image must be base64 encoded' }).exactOptional(),
  })
  .meta({ description: 'UpdateRepoAvatarUserOption options when updating the repo avatar' })

export type UpdateRepoAvatarOption = z.infer<typeof UpdateRepoAvatarOptionSchema>

export const UpdateUserAvatarOptionSchema = z
  .object({
    image: z.string().meta({ description: 'image must be base64 encoded' }).exactOptional(),
  })
  .meta({ description: 'UpdateUserAvatarUserOption options when updating the user avatar' })

export type UpdateUserAvatarOption = z.infer<typeof UpdateUserAvatarOptionSchema>

export const UpdateVariableOptionSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Description of the variable to update' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "New name for the variable. If the field is empty, the variable name won't be updated.",
      })
      .exactOptional(),
    value: z.string().meta({ description: 'Value of the variable to update' }),
  })
  .meta({ description: 'UpdateVariableOption the option when updating variable' })

export type UpdateVariableOption = z.infer<typeof UpdateVariableOptionSchema>

export const UserBadgeOptionSchema = z
  .object({
    badge_slugs: z
      .array(z.string())
      .meta({ examples: [['badge1', 'badge2']] })
      .exactOptional(),
  })
  .meta({ description: 'UserBadgeOption options for link between users and badges' })

export type UserBadgeOption = z.infer<typeof UserBadgeOptionSchema>

export const UserHeatmapDataSchema = z
  .object({
    contributions: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    timestamp: TimeStampSchema.exactOptional(),
  })
  .meta({ description: 'UserHeatmapData represents the data needed to create a heatmap' })

export type UserHeatmapData = z.infer<typeof UserHeatmapDataSchema>

export const UserSettingsSchema = z
  .object({
    description: z.string().exactOptional(),
    diff_view_style: z.string().exactOptional(),
    full_name: z.string().exactOptional(),
    hide_activity: z.boolean().exactOptional(),
    hide_email: z.boolean().meta({ description: 'Privacy' }).exactOptional(),
    language: z.string().exactOptional(),
    location: z.string().exactOptional(),
    theme: z.string().exactOptional(),
    website: z.string().exactOptional(),
  })
  .meta({ description: 'UserSettings represents user settings' })

export type UserSettings = z.infer<typeof UserSettingsSchema>

export const UserSettingsOptionsSchema = z
  .object({
    description: z.string().exactOptional(),
    diff_view_style: z.string().exactOptional(),
    full_name: z.string().exactOptional(),
    hide_activity: z.boolean().exactOptional(),
    hide_email: z.boolean().meta({ description: 'Privacy' }).exactOptional(),
    language: z.string().exactOptional(),
    location: z.string().exactOptional(),
    theme: z.string().exactOptional(),
    website: z.string().exactOptional(),
  })
  .meta({ description: 'UserSettingsOptions represents options to change user settings' })

export type UserSettingsOptions = z.infer<typeof UserSettingsOptionsSchema>

export const WatchInfoSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp when the watch status was created' })
      .exactOptional(),
    ignored: z
      .boolean()
      .meta({ description: 'Whether notifications for the repository are ignored' })
      .exactOptional(),
    reason: z
      .any()
      .meta({ description: 'The reason for the current watch status' })
      .exactOptional(),
    repository_url: z
      .url()
      .meta({ description: 'The URL of the repository being watched' })
      .exactOptional(),
    subscribed: z
      .boolean()
      .meta({ description: 'Whether the repository is being watched for notifications' })
      .exactOptional(),
    url: z.url().meta({ description: 'The URL for managing the watch status' }).exactOptional(),
  })
  .meta({ description: 'WatchInfo represents an API watch status of one repository' })

export type WatchInfo = z.infer<typeof WatchInfoSchema>

export const WikiCommitSchema = z
  .object({
    author: CommitUserSchema.exactOptional(),
    commiter: CommitUserSchema.exactOptional(),
    message: z.string().meta({ description: 'The commit message' }).exactOptional(),
    sha: z.string().meta({ description: 'The commit SHA hash' }).exactOptional(),
  })
  .meta({ description: 'WikiCommit page commit/revision' })

export type WikiCommit = z.infer<typeof WikiCommitSchema>

export const WikiCommitListSchema = z
  .object({
    commits: z
      .array(WikiCommitSchema)
      .meta({ description: 'The list of wiki commits' })
      .exactOptional(),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The total count of commits' })
      .exactOptional(),
  })
  .meta({ description: 'WikiCommitList commit/revision list' })

export type WikiCommitList = z.infer<typeof WikiCommitListSchema>

export const WikiPageSchema = z
  .object({
    commit_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of commits that modified this page' })
      .exactOptional(),
    content_base64: z
      .string()
      .meta({ description: 'Page content, base64 encoded' })
      .exactOptional(),
    footer: z
      .string()
      .meta({ description: 'The footer content for the wiki page' })
      .exactOptional(),
    html_url: z.url().meta({ description: 'The HTML URL to view the wiki page' }).exactOptional(),
    last_commit: WikiCommitSchema.exactOptional(),
    sidebar: z
      .string()
      .meta({ description: 'The sidebar content for the wiki page' })
      .exactOptional(),
    sub_url: z.url().meta({ description: 'The sub URL path for the wiki page' }).exactOptional(),
    title: z.string().meta({ description: 'The title of the wiki page' }).exactOptional(),
  })
  .meta({ description: 'WikiPage a wiki page' })

export type WikiPage = z.infer<typeof WikiPageSchema>

export const WikiPageMetaDataSchema = z
  .object({
    html_url: z.url().meta({ description: 'The HTML URL to view the wiki page' }).exactOptional(),
    last_commit: WikiCommitSchema.exactOptional(),
    sub_url: z.url().meta({ description: 'The sub URL path for the wiki page' }).exactOptional(),
    title: z.string().meta({ description: 'The title of the wiki page' }).exactOptional(),
  })
  .meta({ description: 'WikiPageMetaData wiki page meta information' })

export type WikiPageMetaData = z.infer<typeof WikiPageMetaDataSchema>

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
  content: { 'application/json': { schema: z.array(AccessTokenSchema) } },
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
  content: { 'application/json': { schema: z.array(ActivitySchema) } },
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
  content: { 'application/json': { schema: z.array(AttachmentSchema) } },
  description: 'AttachmentList',
}
export const BadgeListResponse = {
  content: { 'application/json': { schema: z.array(BadgeSchema) } },
  description: 'BadgeList',
}
export const BranchResponse = {
  content: { 'application/json': { schema: BranchSchema } },
  description: 'Branch',
}
export const BranchListResponse = {
  content: { 'application/json': { schema: z.array(BranchSchema) } },
  description: 'BranchList',
}
export const BranchProtectionResponse = {
  content: { 'application/json': { schema: BranchProtectionSchema } },
  description: 'BranchProtection',
}
export const BranchProtectionListResponse = {
  content: { 'application/json': { schema: z.array(BranchProtectionSchema) } },
  description: 'BranchProtectionList',
}
export const ChangedFileListResponse = {
  content: { 'application/json': { schema: z.array(ChangedFileSchema) } },
  description: 'ChangedFileList',
  headers: {
    'X-HasMore': { description: 'True if there is another page', schema: z.boolean() },
    'X-Page': {
      description: 'The current page',
      schema: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    },
    'X-PageCount': {
      description: 'Total number of pages',
      schema: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    },
    'X-PerPage': {
      description: 'Files per page',
      schema: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    },
    'X-Total-Count': {
      description: 'Total file count',
      schema: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    },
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
  content: { 'application/json': { schema: z.array(CommentSchema) } },
  description: 'CommentList',
}
export const CommitResponse = {
  content: { 'application/json': { schema: CommitSchema } },
  description: 'Commit',
}
export const CommitListResponse = {
  content: { 'application/json': { schema: z.array(CommitSchema) } },
  description: 'CommitList',
  headers: {
    'X-HasMore': { description: 'True if there is another page', schema: z.boolean() },
    'X-Page': {
      description: 'The current page',
      schema: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    },
    'X-PageCount': {
      description: 'Total number of pages',
      schema: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    },
    'X-PerPage': {
      description: 'Commits per page',
      schema: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    },
    'X-Total-Count': {
      description: 'Total commit count',
      schema: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    },
  },
}
export const CommitStatusResponse = {
  content: { 'application/json': { schema: CommitStatusSchema } },
  description: 'CommitStatus',
}
export const CommitStatusListResponse = {
  content: { 'application/json': { schema: z.array(CommitStatusSchema) } },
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
  content: { 'application/json': { schema: z.array(ContentsResponseSchema) } },
  description: 'ContentsListResponse',
}
export const ContentsResponseResponse = {
  content: { 'application/json': { schema: ContentsResponseSchema } },
  description: 'ContentsResponse',
}
export const CronListResponse = {
  content: { 'application/json': { schema: z.array(CronSchema) } },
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
  content: { 'application/json': { schema: z.array(DeployKeySchema) } },
  description: 'DeployKeyList',
}
export const EmailListResponse = {
  content: { 'application/json': { schema: z.array(EmailSchema) } },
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
  content: { 'application/json': { schema: z.array(GPGKeySchema) } },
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
  content: { 'application/json': { schema: z.array(GitHookSchema) } },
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
  content: { 'application/json': { schema: z.array(z.string()) } },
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
  content: { 'application/json': { schema: z.array(HookDeliverySchema) } },
  description: 'HookDeliveryList',
}
export const HookListResponse = {
  content: { 'application/json': { schema: z.array(HookSchema) } },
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
  content: { 'application/json': { schema: z.array(IssueSchema) } },
  description: 'IssueList',
}
export const IssueTemplatesResponse = {
  content: { 'application/json': { schema: z.array(IssueTemplateSchema) } },
  description: 'IssueTemplates',
}
export const LabelResponse = {
  content: { 'application/json': { schema: LabelSchema } },
  description: 'Label',
}
export const LabelListResponse = {
  content: { 'application/json': { schema: z.array(LabelSchema) } },
  description: 'LabelList',
}
export const LabelTemplateInfoResponse = {
  content: { 'application/json': { schema: z.array(LabelTemplateSchema) } },
  description: 'LabelTemplateInfo',
}
export const LabelTemplateListResponse = {
  content: { 'application/json': { schema: z.array(z.string()) } },
  description: 'LabelTemplateList',
}
export const LanguageStatisticsResponse = {
  content: {
    'application/json': {
      schema: z.record(
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      ),
    },
  },
  description: 'LanguageStatistics',
}
export const LicenseTemplateInfoResponse = {
  content: { 'application/json': { schema: LicenseTemplateInfoSchema } },
  description: 'LicenseTemplateInfo',
}
export const LicenseTemplateListResponse = {
  content: { 'application/json': { schema: z.array(LicensesTemplateListEntrySchema) } },
  description: 'LicenseTemplateList',
}
export const LicensesListResponse = {
  content: { 'application/json': { schema: z.array(z.string()) } },
  description: 'LicensesList',
}
export const MarkdownRenderResponse = {
  content: { 'application/json': { schema: z.string() } },
  description: 'MarkdownRender is a rendered markdown document',
}
export const MarkupRenderResponse = {
  content: { 'application/json': { schema: z.string() } },
  description: 'MarkupRender is a rendered markup document',
}
export const MergeQueueEntryResponse = {
  content: { 'application/json': { schema: MergeQueueEntrySchema } },
  description: 'MergeQueueEntry',
}
export const MergeQueueEntryListResponse = {
  content: { 'application/json': { schema: z.array(MergeQueueEntrySchema) } },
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
  content: { 'application/json': { schema: z.array(MilestoneSchema) } },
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
  content: { 'application/json': { schema: z.array(NotificationThreadSchema) } },
  description: 'NotificationThreadList',
}
export const OAuth2ApplicationResponse = {
  content: { 'application/json': { schema: OAuth2ApplicationSchema } },
  description: 'OAuth2Application',
}
export const OAuth2ApplicationListResponse = {
  content: { 'application/json': { schema: z.array(OAuth2ApplicationSchema) } },
  description: 'OAuth2ApplicationList represents a list of OAuth2 applications.',
}
export const OrganizationResponse = {
  content: { 'application/json': { schema: OrganizationSchema } },
  description: 'Organization',
}
export const OrganizationListResponse = {
  content: { 'application/json': { schema: z.array(OrganizationSchema) } },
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
  content: { 'application/json': { schema: z.array(PackageFileSchema) } },
  description: 'PackageFileList',
}
export const PackageListResponse = {
  content: { 'application/json': { schema: z.array(PackageSchema) } },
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
  content: { 'application/json': { schema: z.array(ProjectColumnSchema) } },
  description: 'ProjectColumnList',
}
export const ProjectListResponse = {
  content: { 'application/json': { schema: z.array(ProjectSchema) } },
  description: 'ProjectList',
}
export const ProjectWorkflowResponse = {
  content: { 'application/json': { schema: ProjectWorkflowSchema } },
  description: 'ProjectWorkflow',
}
export const ProjectWorkflowListResponse = {
  content: { 'application/json': { schema: z.array(ProjectWorkflowSchema) } },
  description: 'ProjectWorkflowList',
}
export const PublicKeyResponse = {
  content: { 'application/json': { schema: PublicKeySchema } },
  description: 'PublicKey',
}
export const PublicKeyListResponse = {
  content: { 'application/json': { schema: z.array(PublicKeySchema) } },
  description: 'PublicKeyList',
}
export const PullRequestResponse = {
  content: { 'application/json': { schema: PullRequestSchema } },
  description: 'PullRequest',
}
export const PullRequestListResponse = {
  content: { 'application/json': { schema: z.array(PullRequestSchema) } },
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
  content: { 'application/json': { schema: z.array(PullReviewCommentSchema) } },
  description: 'PullCommentList',
}
export const PullReviewListResponse = {
  content: { 'application/json': { schema: z.array(PullReviewSchema) } },
  description: 'PullReviewList',
}
export const PushMirrorResponse = {
  content: { 'application/json': { schema: PushMirrorSchema } },
  description: 'PushMirror',
}
export const PushMirrorListResponse = {
  content: { 'application/json': { schema: z.array(PushMirrorSchema) } },
  description: 'PushMirrorList',
}
export const ReactionResponse = {
  content: { 'application/json': { schema: ReactionSchema } },
  description: 'Reaction',
}
export const ReactionListResponse = {
  content: { 'application/json': { schema: z.array(ReactionSchema) } },
  description: 'ReactionList',
}
export const ReferenceListResponse = {
  content: { 'application/json': { schema: z.array(ReferenceSchema) } },
  description: 'ReferenceList',
}
export const RegistrationTokenResponse = {
  description: 'RegistrationToken is response related to registration token',
  headers: { token: { schema: z.string() } },
}
export const ReleaseResponse = {
  content: { 'application/json': { schema: ReleaseSchema } },
  description: 'Release',
}
export const ReleaseListResponse = {
  content: { 'application/json': { schema: z.array(ReleaseSchema) } },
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
  content: { 'application/json': { schema: z.array(RepositorySchema) } },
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
  content: { 'application/json': { schema: z.array(SecretSchema) } },
  description: 'SecretList',
}
export const ServerVersionResponse = {
  content: { 'application/json': { schema: ServerVersionSchema } },
  description: 'ServerVersion',
}
export const StopWatchListResponse = {
  content: { 'application/json': { schema: z.array(StopWatchSchema) } },
  description: 'StopWatchList',
}
export const TagResponse = {
  content: { 'application/json': { schema: TagSchema } },
  description: 'Tag',
}
export const TagListResponse = {
  content: { 'application/json': { schema: z.array(TagSchema) } },
  description: 'TagList',
}
export const TagProtectionResponse = {
  content: { 'application/json': { schema: TagProtectionSchema } },
  description: 'TagProtection',
}
export const TagProtectionListResponse = {
  content: { 'application/json': { schema: z.array(TagProtectionSchema) } },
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
  content: { 'application/json': { schema: z.array(TeamSchema) } },
  description: 'TeamList',
}
export const TimelineListResponse = {
  content: { 'application/json': { schema: z.array(TimelineCommentSchema) } },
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
  content: { 'application/json': { schema: z.array(TrackedTimeSchema) } },
  description: 'TrackedTimeList',
}
export const UserResponse = {
  content: { 'application/json': { schema: UserSchema } },
  description: 'User',
}
export const UserHeatmapDataResponse = {
  content: { 'application/json': { schema: z.array(UserHeatmapDataSchema) } },
  description: 'UserHeatmapData',
}
export const UserListResponse = {
  content: { 'application/json': { schema: z.array(UserSchema) } },
  description: 'UserList',
}
export const UserSettingsResponse = {
  content: { 'application/json': { schema: UserSettingsSchema } },
  description: 'UserSettings',
}
export const VariableListResponse = {
  content: { 'application/json': { schema: z.array(ActionVariableSchema) } },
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
  content: { 'application/json': { schema: z.array(WikiPageMetaDataSchema) } },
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
  content: { 'application/json': { schema: z.string() } },
  description: 'APIString is a string response',
}

export const getAdminActionsJobsHandler = defineHandler({
  query: z.object({
    status: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    order: z.string().exactOptional(),
  }),
  response: ActionWorkflowJobsResponseSchema,
})

export const getAdminActionsRunnersHandler = defineHandler({
  query: z.object({ disabled: z.stringbool().exactOptional() }),
  response: ActionRunnersResponseSchema,
})

export const postAdminActionsRunnersRegistrationTokenHandler = defineHandler({})

export const getAdminActionsRunnersRunnerIdHandler = defineHandler({
  param: z.object({ runner_id: z.string() }),
  response: ActionRunnerSchema,
})

export const deleteAdminActionsRunnersRunnerIdHandler = defineHandler({
  param: z.object({ runner_id: z.string() }),
})

export const patchAdminActionsRunnersRunnerIdHandler = defineHandler({
  param: z.object({ runner_id: z.string() }),
  json: EditActionRunnerOptionSchema,
  response: ActionRunnerSchema,
})

export const getAdminActionsRunsHandler = defineHandler({
  query: z.object({
    event: z.string().exactOptional(),
    branch: z.string().exactOptional(),
    status: z.string().exactOptional(),
    actor: z.string().exactOptional(),
    head_sha: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ActionWorkflowRunsResponseSchema,
})

export const getAdminActionsVariablesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ActionVariableSchema),
})

export const getAdminActionsVariablesVariablenameHandler = defineHandler({
  param: z.object({ variablename: z.string() }),
  response: ActionVariableSchema,
})

export const putAdminActionsVariablesVariablenameHandler = defineHandler({
  param: z.object({ variablename: z.string() }),
  json: UpdateVariableOptionSchema,
})

export const postAdminActionsVariablesVariablenameHandler = defineHandler({
  param: z.object({ variablename: z.string() }),
  json: CreateVariableOptionSchema,
})

export const deleteAdminActionsVariablesVariablenameHandler = defineHandler({
  param: z.object({ variablename: z.string() }),
})

export const getAdminCronHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(CronSchema),
})

export const postAdminCronTaskHandler = defineHandler({ param: z.object({ task: z.string() }) })

export const getAdminEmailsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(EmailSchema),
})

export const getAdminEmailsSearchHandler = defineHandler({
  query: z.object({
    q: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(EmailSchema),
})

export const getAdminHooksHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    type: z.enum(['system', 'default', 'all']).default('system').exactOptional(),
  }),
  response: z.array(HookSchema),
})

export const postAdminHooksHandler = defineHandler({
  json: CreateHookOptionSchema,
  response: HookSchema,
})

export const getAdminHooksIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: HookSchema,
})

export const deleteAdminHooksIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
})

export const patchAdminHooksIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: EditHookOptionSchema,
  response: HookSchema,
})

export const getAdminOrgsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(OrganizationSchema),
})

export const getAdminPackagesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    type: z
      .enum([
        'alpine',
        'arch',
        'cargo',
        'chef',
        'composer',
        'conan',
        'conda',
        'container',
        'cran',
        'debian',
        'generic',
        'go',
        'helm',
        'maven',
        'npm',
        'nuget',
        'pub',
        'pypi',
        'rpm',
        'rubygems',
        'swift',
        'terraform',
        'terraform-module',
        'vagrant',
      ])
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: z.array(PackageSchema),
})

export const getAdminUsersHandler = defineHandler({
  query: z.object({
    source_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    login_name: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    order: z.string().exactOptional(),
    q: z.string().exactOptional(),
    visibility: z.string().exactOptional(),
    is_active: z.stringbool().exactOptional(),
    is_admin: z.stringbool().exactOptional(),
    is_restricted: z.stringbool().exactOptional(),
    is_2fa_enabled: z.stringbool().exactOptional(),
    is_prohibit_login: z.stringbool().exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const postAdminUsersHandler = defineHandler({
  json: CreateUserOptionSchema,
  response: UserSchema,
})

export const deleteAdminUsersUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  query: z.object({ purge: z.stringbool().exactOptional() }),
})

export const patchAdminUsersUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  json: EditUserOptionSchema,
  response: UserSchema,
})

export const getAdminUsersUsernameBadgesHandler = defineHandler({
  param: z.object({ username: z.string() }),
  response: z.array(BadgeSchema),
})

export const postAdminUsersUsernameBadgesHandler = defineHandler({
  param: z.object({ username: z.string() }),
  json: UserBadgeOptionSchema,
})

export const deleteAdminUsersUsernameBadgesHandler = defineHandler({
  param: z.object({ username: z.string() }),
  json: UserBadgeOptionSchema,
})

export const postAdminUsersUsernameKeysHandler = defineHandler({
  param: z.object({ username: z.string() }),
  json: CreateKeyOptionSchema,
  response: PublicKeySchema,
})

export const deleteAdminUsersUsernameKeysIdHandler = defineHandler({
  param: z.object({ username: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
})

export const postAdminUsersUsernameOrgsHandler = defineHandler({
  param: z.object({ username: z.string() }),
  json: CreateOrgOptionSchema,
  response: OrganizationSchema,
})

export const postAdminUsersUsernameRenameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  json: RenameUserOptionSchema,
})

export const postAdminUsersUsernameReposHandler = defineHandler({
  param: z.object({ username: z.string() }),
  json: CreateRepoOptionSchema,
  response: RepositorySchema,
})

export const getGitignoreTemplatesHandler = defineHandler({ response: z.array(z.string()) })

export const getGitignoreTemplatesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: GitignoreTemplateInfoSchema,
})

export const getLabelTemplatesHandler = defineHandler({ response: z.array(z.string()) })

export const getLabelTemplatesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.array(LabelTemplateSchema),
})

export const getLicensesHandler = defineHandler({
  response: z.array(LicensesTemplateListEntrySchema),
})

export const getLicensesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: LicenseTemplateInfoSchema,
})

export const postMarkdownHandler = defineHandler({
  json: MarkdownOptionSchema,
  response: z.string(),
})

export const postMarkdownRawHandler = defineHandler({ response: z.string() })

export const postMarkupHandler = defineHandler({ json: MarkupOptionSchema, response: z.string() })

export const getNotificationsHandler = defineHandler({
  query: z.object({
    all: z.stringbool().exactOptional(),
    'status-types': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'subject-type': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['issue', 'pull', 'commit', 'repository'])),
      )
      .exactOptional(),
    since: z.iso.datetime({ offset: true }).exactOptional(),
    before: z.iso.datetime({ offset: true }).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(NotificationThreadSchema),
})

export const putNotificationsHandler = defineHandler({
  query: z.object({
    last_read_at: z.iso.datetime({ offset: true }).exactOptional(),
    all: z.string().exactOptional(),
    'status-types': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'to-status': z.string().exactOptional(),
  }),
  response: z.array(NotificationThreadSchema),
})

export const getNotificationsNewHandler = defineHandler({ response: NotificationCountSchema })

export const getNotificationsThreadsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: NotificationThreadSchema,
})

export const patchNotificationsThreadsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ 'to-status': z.string().default('read').exactOptional() }),
  response: NotificationThreadSchema,
})

export const postOrgOrgReposHandler = defineHandler({
  param: z.object({ org: z.string() }),
  json: CreateRepoOptionSchema,
  response: RepositorySchema,
})

export const getOrgsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(OrganizationSchema),
})

export const postOrgsHandler = defineHandler({
  json: CreateOrgOptionSchema,
  response: OrganizationSchema,
})

export const getOrgsOrgHandler = defineHandler({
  param: z.object({ org: z.string() }),
  response: OrganizationSchema,
})

export const deleteOrgsOrgHandler = defineHandler({ param: z.object({ org: z.string() }) })

export const patchOrgsOrgHandler = defineHandler({
  param: z.object({ org: z.string() }),
  json: EditOrgOptionSchema,
  response: OrganizationSchema,
})

export const getOrgsOrgActionsJobsHandler = defineHandler({
  param: z.object({ org: z.string() }),
  query: z.object({
    status: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ActionWorkflowJobsResponseSchema,
})

export const getOrgsOrgActionsRunnersHandler = defineHandler({
  param: z.object({ org: z.string() }),
  query: z.object({ disabled: z.stringbool().exactOptional() }),
  response: ActionRunnersResponseSchema,
})

export const postOrgsOrgActionsRunnersRegistrationTokenHandler = defineHandler({
  param: z.object({ org: z.string() }),
})

export const getOrgsOrgActionsRunnersRunnerIdHandler = defineHandler({
  param: z.object({ org: z.string(), runner_id: z.string() }),
  response: ActionRunnerSchema,
})

export const deleteOrgsOrgActionsRunnersRunnerIdHandler = defineHandler({
  param: z.object({ org: z.string(), runner_id: z.string() }),
})

export const patchOrgsOrgActionsRunnersRunnerIdHandler = defineHandler({
  param: z.object({ org: z.string(), runner_id: z.string() }),
  json: EditActionRunnerOptionSchema,
  response: ActionRunnerSchema,
})

export const getOrgsOrgActionsRunsHandler = defineHandler({
  param: z.object({ org: z.string() }),
  query: z.object({
    event: z.string().exactOptional(),
    branch: z.string().exactOptional(),
    status: z.string().exactOptional(),
    actor: z.string().exactOptional(),
    head_sha: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ActionWorkflowRunsResponseSchema,
})

export const getOrgsOrgActionsSecretsHandler = defineHandler({
  param: z.object({ org: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(SecretSchema),
})

export const putOrgsOrgActionsSecretsSecretnameHandler = defineHandler({
  param: z.object({ org: z.string(), secretname: z.string() }),
  json: CreateOrUpdateSecretOptionSchema,
})

export const deleteOrgsOrgActionsSecretsSecretnameHandler = defineHandler({
  param: z.object({ org: z.string(), secretname: z.string() }),
})

export const getOrgsOrgActionsVariablesHandler = defineHandler({
  param: z.object({ org: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ActionVariableSchema),
})

export const getOrgsOrgActionsVariablesVariablenameHandler = defineHandler({
  param: z.object({ org: z.string(), variablename: z.string() }),
  response: ActionVariableSchema,
})

export const putOrgsOrgActionsVariablesVariablenameHandler = defineHandler({
  param: z.object({ org: z.string(), variablename: z.string() }),
  json: UpdateVariableOptionSchema,
})

export const postOrgsOrgActionsVariablesVariablenameHandler = defineHandler({
  param: z.object({ org: z.string(), variablename: z.string() }),
  json: CreateVariableOptionSchema,
})

export const deleteOrgsOrgActionsVariablesVariablenameHandler = defineHandler({
  param: z.object({ org: z.string(), variablename: z.string() }),
  response: ActionVariableSchema,
})

export const getOrgsOrgActivitiesFeedsHandler = defineHandler({
  param: z.object({ org: z.string() }),
  query: z.object({
    date: z.iso.date().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ActivitySchema),
})

export const postOrgsOrgAvatarHandler = defineHandler({
  param: z.object({ org: z.string() }),
  json: UpdateUserAvatarOptionSchema,
})

export const deleteOrgsOrgAvatarHandler = defineHandler({ param: z.object({ org: z.string() }) })

export const getOrgsOrgBlocksHandler = defineHandler({
  param: z.object({ org: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const getOrgsOrgBlocksUsernameHandler = defineHandler({
  param: z.object({ org: z.string(), username: z.string() }),
})

export const putOrgsOrgBlocksUsernameHandler = defineHandler({
  param: z.object({ org: z.string(), username: z.string() }),
  query: z.object({ note: z.string().exactOptional() }),
})

export const deleteOrgsOrgBlocksUsernameHandler = defineHandler({
  param: z.object({ org: z.string(), username: z.string() }),
})

export const getOrgsOrgHooksHandler = defineHandler({
  param: z.object({ org: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(HookSchema),
})

export const postOrgsOrgHooksHandler = defineHandler({
  param: z.object({ org: z.string() }),
  json: CreateHookOptionSchema,
  response: HookSchema,
})

export const getOrgsOrgHooksIdHandler = defineHandler({
  param: z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  response: HookSchema,
})

export const deleteOrgsOrgHooksIdHandler = defineHandler({
  param: z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
})

export const patchOrgsOrgHooksIdHandler = defineHandler({
  param: z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  json: EditHookOptionSchema,
  response: HookSchema,
})

export const getOrgsOrgLabelsHandler = defineHandler({
  param: z.object({ org: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(LabelSchema),
})

export const postOrgsOrgLabelsHandler = defineHandler({
  param: z.object({ org: z.string() }),
  json: CreateLabelOptionSchema,
  response: LabelSchema,
})

export const getOrgsOrgLabelsIdHandler = defineHandler({
  param: z.object({ org: z.string(), id: z.string() }),
  response: LabelSchema,
})

export const deleteOrgsOrgLabelsIdHandler = defineHandler({
  param: z.object({ org: z.string(), id: z.string() }),
})

export const patchOrgsOrgLabelsIdHandler = defineHandler({
  param: z.object({ org: z.string(), id: z.string() }),
  json: EditLabelOptionSchema,
  response: LabelSchema,
})

export const getOrgsOrgMembersHandler = defineHandler({
  param: z.object({ org: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const getOrgsOrgMembersUsernameHandler = defineHandler({
  param: z.object({ org: z.string(), username: z.string() }),
})

export const deleteOrgsOrgMembersUsernameHandler = defineHandler({
  param: z.object({ org: z.string(), username: z.string() }),
})

export const getOrgsOrgProjectsHandler = defineHandler({
  param: z.object({ org: z.string() }),
  query: z.object({
    state: z.enum(['open', 'closed', 'all']).default('open').exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ProjectSchema),
})

export const postOrgsOrgProjectsHandler = defineHandler({
  param: z.object({ org: z.string() }),
  json: CreateProjectOptionSchema,
  response: ProjectSchema,
})

export const getOrgsOrgProjectsIdHandler = defineHandler({
  param: z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  response: ProjectSchema,
})

export const deleteOrgsOrgProjectsIdHandler = defineHandler({
  param: z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
})

export const patchOrgsOrgProjectsIdHandler = defineHandler({
  param: z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  json: EditProjectOptionSchema,
  response: ProjectSchema,
})

export const getOrgsOrgProjectsIdColumnsHandler = defineHandler({
  param: z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ProjectColumnSchema),
})

export const postOrgsOrgProjectsIdColumnsHandler = defineHandler({
  param: z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  json: CreateProjectColumnOptionSchema,
  response: ProjectColumnSchema,
})

export const postOrgsOrgProjectsIdColumnsMoveHandler = defineHandler({
  param: z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  json: MoveProjectColumnsOptionSchema,
})

export const getOrgsOrgProjectsIdColumnsColumnIdHandler = defineHandler({
  param: z.object({
    org: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    column_id: z.coerce.bigint().pipe(z.int64()),
  }),
  response: ProjectColumnSchema,
})

export const deleteOrgsOrgProjectsIdColumnsColumnIdHandler = defineHandler({
  param: z.object({
    org: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    column_id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const patchOrgsOrgProjectsIdColumnsColumnIdHandler = defineHandler({
  param: z.object({
    org: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    column_id: z.coerce.bigint().pipe(z.int64()),
  }),
  json: EditProjectColumnOptionSchema,
  response: ProjectColumnSchema,
})

export const postOrgsOrgProjectsIdColumnsColumnIdDefaultHandler = defineHandler({
  param: z.object({
    org: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    column_id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const getOrgsOrgProjectsIdColumnsColumnIdIssuesHandler = defineHandler({
  param: z.object({
    org: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    column_id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(IssueSchema),
})

export const postOrgsOrgProjectsIdColumnsColumnIdIssuesIssueIdHandler = defineHandler({
  param: z.object({
    org: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    column_id: z.coerce.bigint().pipe(z.int64()),
    issue_id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const deleteOrgsOrgProjectsIdColumnsColumnIdIssuesIssueIdHandler = defineHandler({
  param: z.object({
    org: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    column_id: z.coerce.bigint().pipe(z.int64()),
    issue_id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const postOrgsOrgProjectsIdIssuesIssueIdMoveHandler = defineHandler({
  param: z.object({
    org: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    issue_id: z.coerce.bigint().pipe(z.int64()),
  }),
  json: MoveProjectIssueOptionSchema,
})

export const getOrgsOrgProjectsIdWorkflowsHandler = defineHandler({
  param: z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ProjectWorkflowSchema),
})

export const postOrgsOrgProjectsIdWorkflowsHandler = defineHandler({
  param: z.object({ org: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  json: CreateProjectWorkflowOptionSchema,
  response: ProjectWorkflowSchema,
})

export const getOrgsOrgProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({
    org: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    workflow_id: z.coerce.bigint().pipe(z.int64()),
  }),
  response: ProjectWorkflowSchema,
})

export const deleteOrgsOrgProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({
    org: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    workflow_id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const patchOrgsOrgProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({
    org: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    workflow_id: z.coerce.bigint().pipe(z.int64()),
  }),
  json: EditProjectWorkflowOptionSchema,
  response: ProjectWorkflowSchema,
})

export const getOrgsOrgPublicMembersHandler = defineHandler({
  param: z.object({ org: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const getOrgsOrgPublicMembersUsernameHandler = defineHandler({
  param: z.object({ org: z.string(), username: z.string() }),
})

export const putOrgsOrgPublicMembersUsernameHandler = defineHandler({
  param: z.object({ org: z.string(), username: z.string() }),
})

export const deleteOrgsOrgPublicMembersUsernameHandler = defineHandler({
  param: z.object({ org: z.string(), username: z.string() }),
})

export const postOrgsOrgRenameHandler = defineHandler({
  param: z.object({ org: z.string() }),
  json: RenameOrgOptionSchema,
})

export const getOrgsOrgReposHandler = defineHandler({
  param: z.object({ org: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(RepositorySchema),
})

export const postOrgsOrgReposHandler = defineHandler({
  param: z.object({ org: z.string() }),
  json: CreateRepoOptionSchema,
  response: RepositorySchema,
})

export const deleteOrgsOrgReposHandler = defineHandler({ param: z.object({ org: z.string() }) })

export const getOrgsOrgTeamsHandler = defineHandler({
  param: z.object({ org: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(TeamSchema),
})

export const postOrgsOrgTeamsHandler = defineHandler({
  param: z.object({ org: z.string() }),
  json: CreateTeamOptionSchema,
  response: TeamSchema,
})

export const getOrgsOrgTeamsSearchHandler = defineHandler({
  param: z.object({ org: z.string() }),
  query: z.object({
    q: z.string().exactOptional(),
    include_desc: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    data: z.array(TeamSchema).exactOptional(),
    ok: z.boolean().exactOptional(),
  }),
})

export const getPackagesOwnerHandler = defineHandler({
  param: z.object({ owner: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    type: z
      .enum([
        'alpine',
        'arch',
        'cargo',
        'chef',
        'composer',
        'conan',
        'conda',
        'container',
        'cran',
        'debian',
        'generic',
        'go',
        'helm',
        'maven',
        'npm',
        'nuget',
        'pub',
        'pypi',
        'rpm',
        'rubygems',
        'swift',
        'terraform',
        'terraform-module',
        'vagrant',
      ])
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: z.array(PackageSchema),
})

export const getPackagesOwnerTypeNameHandler = defineHandler({
  param: z.object({ owner: z.string(), type: z.string(), name: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(PackageSchema),
})

export const deletePackagesOwnerTypeNameHandler = defineHandler({
  param: z.object({ owner: z.string(), type: z.string(), name: z.string() }),
})

export const getPackagesOwnerTypeNameLatestHandler = defineHandler({
  param: z.object({ owner: z.string(), type: z.string(), name: z.string() }),
  response: PackageSchema,
})

export const postPackagesOwnerTypeNameLinkRepoNameHandler = defineHandler({
  param: z.object({ owner: z.string(), type: z.string(), name: z.string(), repo_name: z.string() }),
})

export const postPackagesOwnerTypeNameUnlinkHandler = defineHandler({
  param: z.object({ owner: z.string(), type: z.string(), name: z.string() }),
})

export const getPackagesOwnerTypeNameVersionHandler = defineHandler({
  param: z.object({ owner: z.string(), type: z.string(), name: z.string(), version: z.string() }),
  response: PackageSchema,
})

export const deletePackagesOwnerTypeNameVersionHandler = defineHandler({
  param: z.object({ owner: z.string(), type: z.string(), name: z.string(), version: z.string() }),
})

export const getPackagesOwnerTypeNameVersionFilesHandler = defineHandler({
  param: z.object({ owner: z.string(), type: z.string(), name: z.string(), version: z.string() }),
  response: z.array(PackageFileSchema),
})

export const getReposIssuesSearchHandler = defineHandler({
  query: z.object({
    state: z.enum(['open', 'closed', 'all']).default('open').exactOptional(),
    labels: z.string().exactOptional(),
    milestones: z.string().exactOptional(),
    q: z.string().exactOptional(),
    type: z.enum(['issues', 'pulls']).exactOptional(),
    since: z.iso.datetime({ offset: true }).exactOptional(),
    before: z.iso.datetime({ offset: true }).exactOptional(),
    assigned: z.stringbool().default(false).exactOptional(),
    created: z.stringbool().default(false).exactOptional(),
    mentioned: z.stringbool().default(false).exactOptional(),
    review_requested: z.stringbool().default(false).exactOptional(),
    reviewed: z.stringbool().default(false).exactOptional(),
    owner: z.string().exactOptional(),
    created_by: z.string().exactOptional(),
    team: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  response: z.array(IssueSchema),
})

export const postReposMigrateHandler = defineHandler({
  json: MigrateRepoOptionsSchema,
  response: RepositorySchema,
})

export const getReposSearchHandler = defineHandler({
  query: z.object({
    q: z.string().exactOptional(),
    topic: z.stringbool().exactOptional(),
    includeDesc: z.stringbool().exactOptional(),
    uid: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    priority_owner_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    team_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    starredBy: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    private: z.stringbool().exactOptional(),
    is_private: z.stringbool().exactOptional(),
    template: z.stringbool().exactOptional(),
    archived: z.stringbool().exactOptional(),
    mode: z.string().exactOptional(),
    exclusive: z.stringbool().exactOptional(),
    sort: z.string().exactOptional(),
    order: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: SearchResultsSchema,
})

export const getReposOwnerRepoHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  response: RepositorySchema,
})

export const deleteReposOwnerRepoHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
})

export const patchReposOwnerRepoHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  json: EditRepoOptionSchema,
  response: RepositorySchema,
})

export const getReposOwnerRepoActionsArtifactsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({ name: z.string().exactOptional() }),
  response: ActionArtifactsResponseSchema,
})

export const getReposOwnerRepoActionsArtifactsArtifactIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), artifact_id: z.string() }),
  response: ActionArtifactSchema,
})

export const deleteReposOwnerRepoActionsArtifactsArtifactIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), artifact_id: z.string() }),
})

export const getReposOwnerRepoActionsArtifactsArtifactIdZipHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), artifact_id: z.string() }),
})

export const getReposOwnerRepoActionsJobsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    status: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    order: z.string().exactOptional(),
  }),
  response: ActionWorkflowJobsResponseSchema,
})

export const getReposOwnerRepoActionsJobsJobIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), job_id: z.string() }),
  response: ActionWorkflowJobSchema,
})

export const getReposOwnerRepoActionsJobsJobIdLogsHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    job_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getReposOwnerRepoActionsRunnersHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({ disabled: z.stringbool().exactOptional() }),
  response: ActionRunnersResponseSchema,
})

export const postReposOwnerRepoActionsRunnersRegistrationTokenHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
})

export const getReposOwnerRepoActionsRunnersRunnerIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), runner_id: z.string() }),
  response: ActionRunnerSchema,
})

export const deleteReposOwnerRepoActionsRunnersRunnerIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), runner_id: z.string() }),
})

export const patchReposOwnerRepoActionsRunnersRunnerIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), runner_id: z.string() }),
  json: EditActionRunnerOptionSchema,
  response: ActionRunnerSchema,
})

export const getReposOwnerRepoActionsRunsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    event: z.string().exactOptional(),
    branch: z.string().exactOptional(),
    status: z.string().exactOptional(),
    actor: z.string().exactOptional(),
    head_sha: z.string().exactOptional(),
    exclude_pull_requests: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ActionWorkflowRunsResponseSchema,
})

export const getReposOwnerRepoActionsRunsRunHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    run: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ActionWorkflowRunSchema,
})

export const deleteReposOwnerRepoActionsRunsRunHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    run: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postReposOwnerRepoActionsRunsRunApproveHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    run: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ActionWorkflowRunSchema,
})

export const getReposOwnerRepoActionsRunsRunArtifactsHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    run: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ name: z.string().exactOptional() }),
  response: ActionArtifactsResponseSchema,
})

export const getReposOwnerRepoActionsRunsRunAttemptsAttemptHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    run: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    attempt: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ActionWorkflowRunSchema,
})

export const getReposOwnerRepoActionsRunsRunAttemptsAttemptJobsHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    run: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    attempt: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    status: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ActionWorkflowJobsResponseSchema,
})

export const postReposOwnerRepoActionsRunsRunCancelHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    run: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ActionWorkflowRunSchema,
})

export const postReposOwnerRepoActionsRunsRunForceCancelHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    run: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ActionWorkflowRunSchema,
})

export const getReposOwnerRepoActionsRunsRunJobsHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    run: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    status: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    order: z.string().exactOptional(),
  }),
  response: ActionWorkflowJobsResponseSchema,
})

export const postReposOwnerRepoActionsRunsRunJobsJobIdRerunHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    run: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    job_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ActionWorkflowJobSchema,
})

export const getReposOwnerRepoActionsRunsRunLogsHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    run: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postReposOwnerRepoActionsRunsRunRerunHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    run: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ActionWorkflowRunSchema,
})

export const postReposOwnerRepoActionsRunsRunRerunFailedJobsHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    run: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getReposOwnerRepoActionsSecretsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(SecretSchema),
})

export const putReposOwnerRepoActionsSecretsSecretnameHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), secretname: z.string() }),
  json: CreateOrUpdateSecretOptionSchema,
})

export const deleteReposOwnerRepoActionsSecretsSecretnameHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), secretname: z.string() }),
})

export const getReposOwnerRepoActionsTasksHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ActionTaskResponseSchema,
})

export const getReposOwnerRepoActionsVariablesHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ActionVariableSchema),
})

export const getReposOwnerRepoActionsVariablesVariablenameHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), variablename: z.string() }),
  response: ActionVariableSchema,
})

export const putReposOwnerRepoActionsVariablesVariablenameHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), variablename: z.string() }),
  json: UpdateVariableOptionSchema,
})

export const postReposOwnerRepoActionsVariablesVariablenameHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), variablename: z.string() }),
  json: CreateVariableOptionSchema,
})

export const deleteReposOwnerRepoActionsVariablesVariablenameHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), variablename: z.string() }),
  response: ActionVariableSchema,
})

export const getReposOwnerRepoActionsWorkflowsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  response: ActionWorkflowResponseSchema,
})

export const getReposOwnerRepoActionsWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), workflow_id: z.string() }),
  response: ActionWorkflowSchema,
})

export const putReposOwnerRepoActionsWorkflowsWorkflowIdDisableHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), workflow_id: z.string() }),
})

export const postReposOwnerRepoActionsWorkflowsWorkflowIdDispatchesHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), workflow_id: z.string() }),
  query: z.object({
    return_run_details: z.stringbool().exactOptional(),
    scoped_workflow_source_repo_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  json: CreateActionWorkflowDispatchSchema,
  response: RunDetailsSchema,
})

export const putReposOwnerRepoActionsWorkflowsWorkflowIdEnableHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), workflow_id: z.string() }),
})

export const getReposOwnerRepoActionsWorkflowsWorkflowIdRunsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), workflow_id: z.string() }),
  query: z.object({
    event: z.string().exactOptional(),
    branch: z.string().exactOptional(),
    status: z.string().exactOptional(),
    actor: z.string().exactOptional(),
    head_sha: z.string().exactOptional(),
    exclude_pull_requests: z.stringbool().exactOptional(),
    scoped_workflow_source_repo_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ActionWorkflowRunsResponseSchema,
})

export const getReposOwnerRepoActivitiesFeedsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    date: z.iso.date().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ActivitySchema),
})

export const getReposOwnerRepoArchiveArchiveHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), archive: z.string() }),
  query: z.object({
    path: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const getReposOwnerRepoAssigneesHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  response: z.array(UserSchema),
})

export const getReposOwnerRepoAssigneesAssigneeHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), assignee: z.string() }),
})

export const postReposOwnerRepoAvatarHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  json: UpdateRepoAvatarOptionSchema,
})

export const deleteReposOwnerRepoAvatarHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
})

export const getReposOwnerRepoBranchProtectionsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  response: z.array(BranchProtectionSchema),
})

export const postReposOwnerRepoBranchProtectionsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  json: CreateBranchProtectionOptionSchema,
  response: BranchProtectionSchema,
})

export const postReposOwnerRepoBranchProtectionsPriorityHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  json: UpdateBranchProtectionPrioriesSchema,
})

export const getReposOwnerRepoBranchProtectionsNameHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), name: z.string() }),
  response: BranchProtectionSchema,
})

export const deleteReposOwnerRepoBranchProtectionsNameHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), name: z.string() }),
})

export const patchReposOwnerRepoBranchProtectionsNameHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), name: z.string() }),
  json: EditBranchProtectionOptionSchema,
  response: BranchProtectionSchema,
})

export const getReposOwnerRepoBranchesHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: z.array(BranchSchema),
})

export const postReposOwnerRepoBranchesHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  json: CreateBranchRepoOptionSchema,
  response: BranchSchema,
})

export const getReposOwnerRepoBranchesBranchHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), branch: z.string() }),
  response: BranchSchema,
})

export const putReposOwnerRepoBranchesBranchHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), branch: z.string() }),
  json: UpdateBranchRepoOptionSchema,
})

export const deleteReposOwnerRepoBranchesBranchHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), branch: z.string() }),
})

export const patchReposOwnerRepoBranchesBranchHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), branch: z.string() }),
  json: RenameBranchRepoOptionSchema,
})

export const getReposOwnerRepoCodeSearchHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    q: z.string(),
    ref: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CodeSearchResultsSchema,
})

export const getReposOwnerRepoCollaboratorsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const getReposOwnerRepoCollaboratorsCollaboratorHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), collaborator: z.string() }),
})

export const putReposOwnerRepoCollaboratorsCollaboratorHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), collaborator: z.string() }),
  json: AddCollaboratorOptionSchema,
})

export const deleteReposOwnerRepoCollaboratorsCollaboratorHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), collaborator: z.string() }),
})

export const getReposOwnerRepoCollaboratorsCollaboratorPermissionHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), collaborator: z.string() }),
  response: RepoCollaboratorPermissionSchema,
})

export const getReposOwnerRepoCommitsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    sha: z.string().exactOptional(),
    path: z.string().exactOptional(),
    since: z.iso.datetime({ offset: true }).exactOptional(),
    until: z.iso.datetime({ offset: true }).exactOptional(),
    stat: z.stringbool().exactOptional(),
    verification: z.stringbool().exactOptional(),
    files: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    not: z.string().exactOptional(),
  }),
  response: z.array(CommitSchema),
})

export const getReposOwnerRepoCommitsRefStatusHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), ref: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CombinedStatusSchema,
})

export const getReposOwnerRepoCommitsRefStatusesHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), ref: z.string() }),
  query: z.object({
    sort: z
      .enum(['oldest', 'recentupdate', 'leastupdate', 'leastindex', 'highestindex'])
      .exactOptional(),
    state: z.enum(['pending', 'success', 'error', 'failure', 'warning']).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(CommitStatusSchema),
})

export const getReposOwnerRepoCommitsShaPullHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), sha: z.string() }),
  response: PullRequestSchema,
})

export const getReposOwnerRepoCompareBaseheadHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), basehead: z.string() }),
  query: z.object({
    output: z.enum(['diff', 'patch']).exactOptional(),
    verification: z.stringbool().exactOptional(),
    files: z.stringbool().exactOptional(),
  }),
  response: CompareSchema,
})

export const getReposOwnerRepoContentsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({ ref: z.string().exactOptional() }),
  response: z.array(ContentsResponseSchema),
})

export const postReposOwnerRepoContentsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  json: ChangeFilesOptionsSchema,
  response: FilesResponseSchema,
})

export const getReposOwnerRepoContentsExtFilepathHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), filepath: z.string() }),
  query: z.object({ ref: z.string().exactOptional(), includes: z.string().exactOptional() }),
  response: ContentsExtResponseSchema,
})

export const getReposOwnerRepoContentsFilepathHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), filepath: z.string() }),
  query: z.object({ ref: z.string().exactOptional() }),
  response: ContentsResponseSchema,
})

export const putReposOwnerRepoContentsFilepathHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), filepath: z.string() }),
  json: UpdateFileOptionsSchema,
  response: FileResponseSchema,
})

export const postReposOwnerRepoContentsFilepathHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), filepath: z.string() }),
  json: CreateFileOptionsSchema,
  response: FileResponseSchema,
})

export const deleteReposOwnerRepoContentsFilepathHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), filepath: z.string() }),
  json: DeleteFileOptionsSchema,
  response: FileDeleteResponseSchema,
})

export const postReposOwnerRepoDiffpatchHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  json: ApplyDiffPatchFileOptionsSchema,
  response: FileResponseSchema,
})

export const getReposOwnerRepoEditorconfigFilepathHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), filepath: z.string() }),
  query: z.object({ ref: z.string().exactOptional() }),
})

export const getReposOwnerRepoFileContentsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({ ref: z.string().exactOptional(), body: z.string() }),
  response: z.array(ContentsResponseSchema),
})

export const postReposOwnerRepoFileContentsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({ ref: z.string().exactOptional() }),
  json: GetFilesOptionsSchema,
  response: z.array(ContentsResponseSchema),
})

export const getReposOwnerRepoForksHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(RepositorySchema),
})

export const postReposOwnerRepoForksHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  json: CreateForkOptionSchema,
  response: RepositorySchema,
})

export const getReposOwnerRepoGitBlobsShaHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), sha: z.string() }),
  response: GitBlobResponseSchema,
})

export const getReposOwnerRepoGitCommitsShaHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), sha: z.string() }),
  query: z.object({
    stat: z.stringbool().exactOptional(),
    verification: z.stringbool().exactOptional(),
    files: z.stringbool().exactOptional(),
  }),
  response: CommitSchema,
})

export const getReposOwnerRepoGitCommitsShaDiffTypeHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    sha: z.string(),
    diffType: z.enum(['diff', 'patch']),
  }),
  response: z.string(),
})

export const getReposOwnerRepoGitNotesShaHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), sha: z.string() }),
  query: z.object({
    verification: z.stringbool().exactOptional(),
    files: z.stringbool().exactOptional(),
  }),
  response: NoteSchema,
})

export const getReposOwnerRepoGitRefsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  response: z.array(ReferenceSchema),
})

export const getReposOwnerRepoGitRefsRefHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), ref: z.string() }),
  response: z.array(ReferenceSchema),
})

export const getReposOwnerRepoGitTagsShaHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), sha: z.string() }),
  response: AnnotatedTagSchema,
})

export const getReposOwnerRepoGitTreesShaHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), sha: z.string() }),
  query: z.object({
    recursive: z.stringbool().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: GitTreeResponseSchema,
})

export const getReposOwnerRepoHooksHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(HookSchema),
})

export const postReposOwnerRepoHooksHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  json: CreateHookOptionSchema,
  response: HookSchema,
})

export const getReposOwnerRepoHooksGitHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  response: z.array(GitHookSchema),
})

export const getReposOwnerRepoHooksGitIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.string() }),
  response: GitHookSchema,
})

export const deleteReposOwnerRepoHooksGitIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.string() }),
})

export const patchReposOwnerRepoHooksGitIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.string() }),
  json: EditGitHookOptionSchema,
  response: GitHookSchema,
})

export const getReposOwnerRepoHooksIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  response: HookSchema,
})

export const deleteReposOwnerRepoHooksIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
})

export const patchReposOwnerRepoHooksIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  json: EditHookOptionSchema,
  response: HookSchema,
})

export const getReposOwnerRepoHooksIdDeliveriesHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(HookDeliverySchema),
})

export const getReposOwnerRepoHooksIdDeliveriesUuidHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    uuid: z.string(),
  }),
  response: HookDeliverySchema,
})

export const postReposOwnerRepoHooksIdTestsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ ref: z.string().exactOptional() }),
})

export const getReposOwnerRepoIssueConfigHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  response: IssueConfigSchema,
})

export const getReposOwnerRepoIssueConfigValidateHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  response: IssueConfigValidationSchema,
})

export const getReposOwnerRepoIssueTemplatesHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  response: z.array(IssueTemplateSchema),
})

export const getReposOwnerRepoIssuesHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    state: z.enum(['closed', 'open', 'all']).exactOptional(),
    labels: z.string().exactOptional(),
    q: z.string().exactOptional(),
    type: z.enum(['issues', 'pulls']).exactOptional(),
    milestones: z.string().exactOptional(),
    since: z.iso.datetime({ offset: true }).exactOptional(),
    before: z.iso.datetime({ offset: true }).exactOptional(),
    created_by: z.string().exactOptional(),
    assigned_by: z.string().exactOptional(),
    mentioned_by: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(IssueSchema),
})

export const postReposOwnerRepoIssuesHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  json: CreateIssueOptionSchema,
  response: IssueSchema,
})

export const getReposOwnerRepoIssuesCommentsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    since: z.iso.datetime({ offset: true }).exactOptional(),
    before: z.iso.datetime({ offset: true }).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(CommentSchema),
})

export const getReposOwnerRepoIssuesCommentsIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  response: CommentSchema,
})

export const deleteReposOwnerRepoIssuesCommentsIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
})

export const patchReposOwnerRepoIssuesCommentsIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  json: EditIssueCommentOptionSchema,
  response: CommentSchema,
})

export const getReposOwnerRepoIssuesCommentsIdAssetsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  response: z.array(AttachmentSchema),
})

export const postReposOwnerRepoIssuesCommentsIdAssetsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ name: z.string().exactOptional() }),
  form: z.object({ attachment: z.file().meta({ description: 'attachment to upload' }) }),
  response: AttachmentSchema,
})

export const getReposOwnerRepoIssuesCommentsIdAssetsAttachmentIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    attachment_id: z.coerce.bigint().pipe(z.int64()),
  }),
  response: AttachmentSchema,
})

export const deleteReposOwnerRepoIssuesCommentsIdAssetsAttachmentIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    attachment_id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const patchReposOwnerRepoIssuesCommentsIdAssetsAttachmentIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    attachment_id: z.coerce.bigint().pipe(z.int64()),
  }),
  json: EditAttachmentOptionsSchema,
  response: AttachmentSchema,
})

export const getReposOwnerRepoIssuesCommentsIdReactionsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  response: z.array(ReactionSchema),
})

export const postReposOwnerRepoIssuesCommentsIdReactionsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  json: EditReactionOptionSchema,
  response: ReactionSchema,
})

export const deleteReposOwnerRepoIssuesCommentsIdReactionsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  json: EditReactionOptionSchema,
})

export const getReposOwnerRepoIssuesPinnedHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  response: z.array(IssueSchema),
})

export const getReposOwnerRepoIssuesIndexHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  response: IssueSchema,
})

export const deleteReposOwnerRepoIssuesIndexHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const patchReposOwnerRepoIssuesIndexHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  json: EditIssueOptionSchema,
  response: IssueSchema,
})

export const getReposOwnerRepoIssuesIndexAssetsHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  response: z.array(AttachmentSchema),
})

export const postReposOwnerRepoIssuesIndexAssetsHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ name: z.string().exactOptional() }),
  form: z.object({ attachment: z.file().meta({ description: 'attachment to upload' }) }),
  response: AttachmentSchema,
})

export const getReposOwnerRepoIssuesIndexAssetsAttachmentIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
    attachment_id: z.coerce.bigint().pipe(z.int64()),
  }),
  response: AttachmentSchema,
})

export const deleteReposOwnerRepoIssuesIndexAssetsAttachmentIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
    attachment_id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const patchReposOwnerRepoIssuesIndexAssetsAttachmentIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
    attachment_id: z.coerce.bigint().pipe(z.int64()),
  }),
  json: EditAttachmentOptionsSchema,
  response: AttachmentSchema,
})

export const postReposOwnerRepoIssuesIndexAssigneesHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  json: IssueAssigneesOptionSchema,
  response: IssueSchema,
})

export const deleteReposOwnerRepoIssuesIndexAssigneesHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  json: IssueAssigneesOptionSchema,
  response: IssueSchema,
})

export const getReposOwnerRepoIssuesIndexAssigneesAssigneeHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
    assignee: z.string(),
  }),
})

export const getReposOwnerRepoIssuesIndexBlocksHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), index: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(IssueSchema),
})

export const postReposOwnerRepoIssuesIndexBlocksHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), index: z.string() }),
  json: IssueMetaSchema,
  response: IssueSchema,
})

export const deleteReposOwnerRepoIssuesIndexBlocksHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), index: z.string() }),
  json: IssueMetaSchema,
  response: IssueSchema,
})

export const getReposOwnerRepoIssuesIndexCommentsHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({
    since: z.iso.datetime({ offset: true }).exactOptional(),
    before: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z.array(CommentSchema),
})

export const postReposOwnerRepoIssuesIndexCommentsHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  json: CreateIssueCommentOptionSchema,
  response: CommentSchema,
})

export const deleteReposOwnerRepoIssuesIndexCommentsIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const patchReposOwnerRepoIssuesIndexCommentsIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  json: EditIssueCommentOptionSchema,
  response: CommentSchema,
})

export const postReposOwnerRepoIssuesIndexDeadlineHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  json: EditDeadlineOptionSchema,
  response: IssueDeadlineSchema,
})

export const getReposOwnerRepoIssuesIndexDependenciesHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), index: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(IssueSchema),
})

export const postReposOwnerRepoIssuesIndexDependenciesHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), index: z.string() }),
  json: IssueMetaSchema,
  response: IssueSchema,
})

export const deleteReposOwnerRepoIssuesIndexDependenciesHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), index: z.string() }),
  json: IssueMetaSchema,
  response: IssueSchema,
})

export const getReposOwnerRepoIssuesIndexLabelsHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  response: z.array(LabelSchema),
})

export const putReposOwnerRepoIssuesIndexLabelsHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  json: IssueLabelsOptionSchema,
  response: z.array(LabelSchema),
})

export const postReposOwnerRepoIssuesIndexLabelsHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  json: IssueLabelsOptionSchema,
  response: z.array(LabelSchema),
})

export const deleteReposOwnerRepoIssuesIndexLabelsHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const deleteReposOwnerRepoIssuesIndexLabelsIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const putReposOwnerRepoIssuesIndexLockHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  json: LockIssueOptionSchema,
})

export const deleteReposOwnerRepoIssuesIndexLockHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const postReposOwnerRepoIssuesIndexPinHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const deleteReposOwnerRepoIssuesIndexPinHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const patchReposOwnerRepoIssuesIndexPinPositionHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
    position: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const getReposOwnerRepoIssuesIndexReactionsHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ReactionSchema),
})

export const postReposOwnerRepoIssuesIndexReactionsHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  json: EditReactionOptionSchema,
  response: ReactionSchema,
})

export const deleteReposOwnerRepoIssuesIndexReactionsHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  json: EditReactionOptionSchema,
})

export const deleteReposOwnerRepoIssuesIndexStopwatchDeleteHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const postReposOwnerRepoIssuesIndexStopwatchStartHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const postReposOwnerRepoIssuesIndexStopwatchStopHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const getReposOwnerRepoIssuesIndexSubscriptionsHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const getReposOwnerRepoIssuesIndexSubscriptionsCheckHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  response: WatchInfoSchema,
})

export const putReposOwnerRepoIssuesIndexSubscriptionsUserHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
    user: z.string(),
  }),
})

export const deleteReposOwnerRepoIssuesIndexSubscriptionsUserHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
    user: z.string(),
  }),
})

export const getReposOwnerRepoIssuesIndexTimelineHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({
    since: z.iso.datetime({ offset: true }).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    before: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z.array(TimelineCommentSchema),
})

export const getReposOwnerRepoIssuesIndexTimesHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({
    user: z.string().exactOptional(),
    since: z.iso.datetime({ offset: true }).exactOptional(),
    before: z.iso.datetime({ offset: true }).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(TrackedTimeSchema),
})

export const postReposOwnerRepoIssuesIndexTimesHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  json: AddTimeOptionSchema,
  response: TrackedTimeSchema,
})

export const deleteReposOwnerRepoIssuesIndexTimesHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const deleteReposOwnerRepoIssuesIndexTimesIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const getReposOwnerRepoKeysHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    key_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    fingerprint: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(DeployKeySchema),
})

export const postReposOwnerRepoKeysHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  json: CreateKeyOptionSchema,
  response: DeployKeySchema,
})

export const postReposOwnerRepoKeysTokensHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  json: CreateDeployKeyTokenOptionSchema,
  response: DeployKeySchema,
})

export const getReposOwnerRepoKeysIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  response: DeployKeySchema,
})

export const deleteReposOwnerRepoKeysIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
})

export const getReposOwnerRepoLabelsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(LabelSchema),
})

export const postReposOwnerRepoLabelsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  json: CreateLabelOptionSchema,
  response: LabelSchema,
})

export const getReposOwnerRepoLabelsIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.string() }),
  response: LabelSchema,
})

export const deleteReposOwnerRepoLabelsIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.string() }),
})

export const patchReposOwnerRepoLabelsIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.string() }),
  json: EditLabelOptionSchema,
  response: LabelSchema,
})

export const getReposOwnerRepoLanguagesHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  response: z.record(
    z.string(),
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  ),
})

export const getReposOwnerRepoLicensesHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  response: z.array(z.string()),
})

export const getReposOwnerRepoMediaFilepathHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), filepath: z.string() }),
  query: z.object({ ref: z.string().exactOptional() }),
})

export const getReposOwnerRepoMergeQueueBranchHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), branch: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(MergeQueueEntrySchema),
})

export const deleteReposOwnerRepoMergeQueueBranchHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), branch: z.string() }),
})

export const postReposOwnerRepoMergeUpstreamHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  json: MergeUpstreamRequestSchema,
  response: MergeUpstreamResponseSchema,
})

export const getReposOwnerRepoMilestonesHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    state: z.string().exactOptional(),
    name: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(MilestoneSchema),
})

export const postReposOwnerRepoMilestonesHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  json: CreateMilestoneOptionSchema,
  response: MilestoneSchema,
})

export const getReposOwnerRepoMilestonesIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.string() }),
  response: MilestoneSchema,
})

export const deleteReposOwnerRepoMilestonesIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.string() }),
})

export const patchReposOwnerRepoMilestonesIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.string() }),
  json: EditMilestoneOptionSchema,
  response: MilestoneSchema,
})

export const postReposOwnerRepoMirrorSyncHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
})

export const getReposOwnerRepoNewPinAllowedHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  response: NewIssuePinsAllowedSchema,
})

export const getReposOwnerRepoNotificationsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    all: z.stringbool().exactOptional(),
    'status-types': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'subject-type': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['issue', 'pull', 'commit', 'repository'])),
      )
      .exactOptional(),
    since: z.iso.datetime({ offset: true }).exactOptional(),
    before: z.iso.datetime({ offset: true }).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(NotificationThreadSchema),
})

export const putReposOwnerRepoNotificationsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    all: z.string().exactOptional(),
    'status-types': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'to-status': z.string().exactOptional(),
    last_read_at: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z.array(NotificationThreadSchema),
})

export const getReposOwnerRepoProjectsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    state: z.enum(['open', 'closed', 'all']).default('open').exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ProjectSchema),
})

export const postReposOwnerRepoProjectsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  json: CreateProjectOptionSchema,
  response: ProjectSchema,
})

export const getReposOwnerRepoProjectsIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  response: ProjectSchema,
})

export const deleteReposOwnerRepoProjectsIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
})

export const patchReposOwnerRepoProjectsIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  json: EditProjectOptionSchema,
  response: ProjectSchema,
})

export const getReposOwnerRepoProjectsIdColumnsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ProjectColumnSchema),
})

export const postReposOwnerRepoProjectsIdColumnsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  json: CreateProjectColumnOptionSchema,
  response: ProjectColumnSchema,
})

export const postReposOwnerRepoProjectsIdColumnsMoveHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  json: MoveProjectColumnsOptionSchema,
})

export const getReposOwnerRepoProjectsIdColumnsColumnIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    column_id: z.coerce.bigint().pipe(z.int64()),
  }),
  response: ProjectColumnSchema,
})

export const deleteReposOwnerRepoProjectsIdColumnsColumnIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    column_id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const patchReposOwnerRepoProjectsIdColumnsColumnIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    column_id: z.coerce.bigint().pipe(z.int64()),
  }),
  json: EditProjectColumnOptionSchema,
  response: ProjectColumnSchema,
})

export const postReposOwnerRepoProjectsIdColumnsColumnIdDefaultHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    column_id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const getReposOwnerRepoProjectsIdColumnsColumnIdIssuesHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    column_id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(IssueSchema),
})

export const postReposOwnerRepoProjectsIdColumnsColumnIdIssuesIssueIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    column_id: z.coerce.bigint().pipe(z.int64()),
    issue_id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const deleteReposOwnerRepoProjectsIdColumnsColumnIdIssuesIssueIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    column_id: z.coerce.bigint().pipe(z.int64()),
    issue_id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const postReposOwnerRepoProjectsIdIssuesIssueIdMoveHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    issue_id: z.coerce.bigint().pipe(z.int64()),
  }),
  json: MoveProjectIssueOptionSchema,
})

export const getReposOwnerRepoProjectsIdWorkflowsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ProjectWorkflowSchema),
})

export const postReposOwnerRepoProjectsIdWorkflowsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  json: CreateProjectWorkflowOptionSchema,
  response: ProjectWorkflowSchema,
})

export const getReposOwnerRepoProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    workflow_id: z.coerce.bigint().pipe(z.int64()),
  }),
  response: ProjectWorkflowSchema,
})

export const deleteReposOwnerRepoProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    workflow_id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const patchReposOwnerRepoProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    workflow_id: z.coerce.bigint().pipe(z.int64()),
  }),
  json: EditProjectWorkflowOptionSchema,
  response: ProjectWorkflowSchema,
})

export const getReposOwnerRepoPullsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    base_branch: z.string().exactOptional(),
    state: z.enum(['open', 'closed', 'all']).default('open').exactOptional(),
    sort: z
      .enum([
        'oldest',
        'recentupdate',
        'recentclose',
        'leastupdate',
        'mostcomment',
        'leastcomment',
        'priority',
      ])
      .exactOptional(),
    milestone: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    labels: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.coerce.bigint().pipe(z.int64())),
      )
      .exactOptional(),
    poster: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  response: z.array(PullRequestSchema),
})

export const postReposOwnerRepoPullsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  json: CreatePullRequestOptionSchema,
  response: PullRequestSchema,
})

export const postReposOwnerRepoPullsCommentsIdResolveHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
})

export const postReposOwnerRepoPullsCommentsIdUnresolveHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
})

export const getReposOwnerRepoPullsPinnedHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  response: z.array(PullRequestSchema),
})

export const getReposOwnerRepoPullsBaseHeadHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), base: z.string(), head: z.string() }),
  response: PullRequestSchema,
})

export const getReposOwnerRepoPullsIndexHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  response: PullRequestSchema,
})

export const patchReposOwnerRepoPullsIndexHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  json: EditPullRequestOptionSchema,
  response: PullRequestSchema,
})

export const getReposOwnerRepoPullsIndexDiffTypeHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
    diffType: z.enum(['diff', 'patch']),
  }),
  query: z.object({ binary: z.stringbool().exactOptional() }),
  response: z.string(),
})

export const postReposOwnerRepoPullsIndexCommentsIdRepliesHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  json: CreatePullReviewCommentReplyOptionsSchema,
  response: PullReviewCommentSchema,
})

export const getReposOwnerRepoPullsIndexCommitsHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    verification: z.stringbool().exactOptional(),
    files: z.stringbool().exactOptional(),
  }),
  response: z.array(CommitSchema),
})

export const getReposOwnerRepoPullsIndexFilesHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({
    'skip-to': z.string().exactOptional(),
    whitespace: z.enum(['ignore-all', 'ignore-change', 'ignore-eol', 'show-all']).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ChangedFileSchema),
})

export const getReposOwnerRepoPullsIndexMergeHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const postReposOwnerRepoPullsIndexMergeHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  json: MergePullRequestOptionSchema,
})

export const deleteReposOwnerRepoPullsIndexMergeHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const getReposOwnerRepoPullsIndexMergeQueueHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  response: MergeQueueEntrySchema,
})

export const postReposOwnerRepoPullsIndexMergeQueueHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  json: AddToMergeQueueOptionSchema,
  response: MergeQueueEntrySchema,
})

export const deleteReposOwnerRepoPullsIndexMergeQueueHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const postReposOwnerRepoPullsIndexRequestedReviewersHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  json: PullReviewRequestOptionsSchema,
  response: z.array(PullReviewSchema),
})

export const deleteReposOwnerRepoPullsIndexRequestedReviewersHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  json: PullReviewRequestOptionsSchema,
})

export const getReposOwnerRepoPullsIndexReviewsHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(PullReviewSchema),
})

export const postReposOwnerRepoPullsIndexReviewsHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  json: CreatePullReviewOptionsSchema,
  response: PullReviewSchema,
})

export const getReposOwnerRepoPullsIndexReviewsIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  response: PullReviewSchema,
})

export const putReposOwnerRepoPullsIndexReviewsIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  json: UpdatePullReviewOptionsSchema,
  response: PullReviewSchema,
})

export const postReposOwnerRepoPullsIndexReviewsIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  json: SubmitPullReviewOptionsSchema,
  response: PullReviewSchema,
})

export const deleteReposOwnerRepoPullsIndexReviewsIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const getReposOwnerRepoPullsIndexReviewsIdCommentsHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  response: z.array(PullReviewCommentSchema),
})

export const postReposOwnerRepoPullsIndexReviewsIdDismissalsHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  json: DismissPullReviewOptionsSchema,
  response: PullReviewSchema,
})

export const postReposOwnerRepoPullsIndexReviewsIdUndismissalsHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
    id: z.coerce.bigint().pipe(z.int64()),
  }),
  response: PullReviewSchema,
})

export const postReposOwnerRepoPullsIndexUpdateHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    index: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({ style: z.enum(['merge', 'rebase']).exactOptional() }),
})

export const getReposOwnerRepoPushMirrorsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(PushMirrorSchema),
})

export const postReposOwnerRepoPushMirrorsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  json: CreatePushMirrorOptionSchema,
  response: PushMirrorSchema,
})

export const postReposOwnerRepoPushMirrorsSyncHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
})

export const getReposOwnerRepoPushMirrorsNameHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), name: z.string() }),
  response: PushMirrorSchema,
})

export const deleteReposOwnerRepoPushMirrorsNameHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), name: z.string() }),
})

export const getReposOwnerRepoRawFilepathHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), filepath: z.string() }),
  query: z.object({ ref: z.string().exactOptional() }),
})

export const getReposOwnerRepoReleasesHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    draft: z.stringbool().exactOptional(),
    'pre-release': z.stringbool().exactOptional(),
    tag_filter: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ReleaseSchema),
})

export const postReposOwnerRepoReleasesHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  json: CreateReleaseOptionSchema,
  response: ReleaseSchema,
})

export const getReposOwnerRepoReleasesLatestHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  response: ReleaseSchema,
})

export const getReposOwnerRepoReleasesTagsTagHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), tag: z.string() }),
  response: ReleaseSchema,
})

export const deleteReposOwnerRepoReleasesTagsTagHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), tag: z.string() }),
})

export const getReposOwnerRepoReleasesIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  response: ReleaseSchema,
})

export const deleteReposOwnerRepoReleasesIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
})

export const patchReposOwnerRepoReleasesIdHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  json: EditReleaseOptionSchema,
  response: ReleaseSchema,
})

export const getReposOwnerRepoReleasesIdAssetsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  response: z.array(AttachmentSchema),
})

export const postReposOwnerRepoReleasesIdAssetsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({ name: z.string().exactOptional() }),
  form: z.object({
    attachment: z.file().meta({ description: 'attachment to upload' }).exactOptional(),
  }),
  response: AttachmentSchema,
})

export const getReposOwnerRepoReleasesIdAssetsAttachmentIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    attachment_id: z.coerce.bigint().pipe(z.int64()),
  }),
  response: AttachmentSchema,
})

export const deleteReposOwnerRepoReleasesIdAssetsAttachmentIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    attachment_id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const patchReposOwnerRepoReleasesIdAssetsAttachmentIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    id: z.coerce.bigint().pipe(z.int64()),
    attachment_id: z.coerce.bigint().pipe(z.int64()),
  }),
  json: EditAttachmentOptionsSchema,
  response: AttachmentSchema,
})

export const getReposOwnerRepoReviewersHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  response: z.array(UserSchema),
})

export const getReposOwnerRepoSigningKeyGpgHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
})

export const getReposOwnerRepoSigningKeyPubHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
})

export const getReposOwnerRepoStargazersHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const getReposOwnerRepoStatusesShaHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), sha: z.string() }),
  query: z.object({
    sort: z
      .enum(['oldest', 'recentupdate', 'leastupdate', 'leastindex', 'highestindex'])
      .exactOptional(),
    state: z.enum(['pending', 'success', 'error', 'failure', 'warning']).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(CommitStatusSchema),
})

export const postReposOwnerRepoStatusesShaHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), sha: z.string() }),
  json: CreateStatusOptionSchema,
  response: CommitStatusSchema,
})

export const getReposOwnerRepoSubscribersHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const getReposOwnerRepoSubscriptionHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  response: WatchInfoSchema,
})

export const putReposOwnerRepoSubscriptionHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  response: WatchInfoSchema,
})

export const deleteReposOwnerRepoSubscriptionHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
})

export const getReposOwnerRepoTagProtectionsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  response: z.array(TagProtectionSchema),
})

export const postReposOwnerRepoTagProtectionsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  json: CreateTagProtectionOptionSchema,
  response: TagProtectionSchema,
})

export const getReposOwnerRepoTagProtectionsIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: TagProtectionSchema,
})

export const deleteReposOwnerRepoTagProtectionsIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchReposOwnerRepoTagProtectionsIdHandler = defineHandler({
  param: z.object({
    owner: z.string(),
    repo: z.string(),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: EditTagProtectionOptionSchema,
  response: TagProtectionSchema,
})

export const getReposOwnerRepoTagsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(TagSchema),
})

export const postReposOwnerRepoTagsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  json: CreateTagOptionSchema,
  response: TagSchema,
})

export const getReposOwnerRepoTagsTagHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), tag: z.string() }),
  response: TagSchema,
})

export const deleteReposOwnerRepoTagsTagHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), tag: z.string() }),
})

export const getReposOwnerRepoTeamsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  response: z.array(TeamSchema),
})

export const getReposOwnerRepoTeamsTeamHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), team: z.string() }),
  response: TeamSchema,
})

export const putReposOwnerRepoTeamsTeamHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), team: z.string() }),
})

export const deleteReposOwnerRepoTeamsTeamHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), team: z.string() }),
})

export const getReposOwnerRepoTimesHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    user: z.string().exactOptional(),
    since: z.iso.datetime({ offset: true }).exactOptional(),
    before: z.iso.datetime({ offset: true }).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(TrackedTimeSchema),
})

export const getReposOwnerRepoTimesUserHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), user: z.string() }),
  response: z.array(TrackedTimeSchema),
})

export const getReposOwnerRepoTopicsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: TopicNameSchema,
})

export const putReposOwnerRepoTopicsHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  json: RepoTopicOptionsSchema,
})

export const putReposOwnerRepoTopicsTopicHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), topic: z.string() }),
})

export const deleteReposOwnerRepoTopicsTopicHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), topic: z.string() }),
})

export const postReposOwnerRepoTransferHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  json: TransferRepoOptionSchema,
  response: RepositorySchema,
})

export const postReposOwnerRepoTransferAcceptHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  response: RepositorySchema,
})

export const postReposOwnerRepoTransferRejectHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  response: RepositorySchema,
})

export const postReposOwnerRepoWikiNewHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  json: CreateWikiPageOptionsSchema,
  response: WikiPageSchema,
})

export const getReposOwnerRepoWikiPagePageNameHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), pageName: z.string() }),
  response: WikiPageSchema,
})

export const deleteReposOwnerRepoWikiPagePageNameHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), pageName: z.string() }),
})

export const patchReposOwnerRepoWikiPagePageNameHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), pageName: z.string() }),
  json: CreateWikiPageOptionsSchema,
  response: WikiPageSchema,
})

export const getReposOwnerRepoWikiPagesHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(WikiPageMetaDataSchema),
})

export const getReposOwnerRepoWikiRevisionsPageNameHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string(), pageName: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: WikiCommitListSchema,
})

export const postReposTemplateOwnerTemplateRepoGenerateHandler = defineHandler({
  param: z.object({ template_owner: z.string(), template_repo: z.string() }),
  json: GenerateRepoOptionSchema,
  response: RepositorySchema,
})

export const getRepositoriesIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: RepositorySchema,
})

export const getSearchCodeHandler = defineHandler({
  query: z.object({
    q: z.string(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: CodeSearchResultsSchema,
})

export const getSettingsApiHandler = defineHandler({ response: GeneralAPISettingsSchema })

export const getSettingsAttachmentHandler = defineHandler({
  response: GeneralAttachmentSettingsSchema,
})

export const getSettingsRepositoryHandler = defineHandler({ response: GeneralRepoSettingsSchema })

export const getSettingsUiHandler = defineHandler({ response: GeneralUISettingsSchema })

export const getSigningKeyGpgHandler = defineHandler({})

export const getSigningKeyPubHandler = defineHandler({})

export const getTeamsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: TeamSchema,
})

export const deleteTeamsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
})

export const patchTeamsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: EditTeamOptionSchema,
  response: TeamSchema,
})

export const getTeamsIdActivitiesFeedsHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    date: z.iso.date().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ActivitySchema),
})

export const getTeamsIdMembersHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const getTeamsIdMembersUsernameHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), username: z.string() }),
  response: UserSchema,
})

export const putTeamsIdMembersUsernameHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), username: z.string() }),
})

export const deleteTeamsIdMembersUsernameHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), username: z.string() }),
})

export const getTeamsIdReposHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(RepositorySchema),
})

export const getTeamsIdReposOrgRepoHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), org: z.string(), repo: z.string() }),
  response: RepositorySchema,
})

export const putTeamsIdReposOrgRepoHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), org: z.string(), repo: z.string() }),
})

export const deleteTeamsIdReposOrgRepoHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()), org: z.string(), repo: z.string() }),
})

export const getTokenHandler = defineHandler({ response: CurrentAccessTokenSchema })

export const deleteTokenHandler = defineHandler({})

export const getTopicsSearchHandler = defineHandler({
  query: z.object({
    q: z.string(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: TopicListResponseSchema,
})

export const getUserHandler = defineHandler({ response: UserSchema })

export const getUserActionsJobsHandler = defineHandler({
  query: z.object({
    status: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    order: z.string().exactOptional(),
  }),
  response: ActionWorkflowJobsResponseSchema,
})

export const getUserActionsRunnersHandler = defineHandler({
  query: z.object({ disabled: z.stringbool().exactOptional() }),
  response: ActionRunnersResponseSchema,
})

export const postUserActionsRunnersRegistrationTokenHandler = defineHandler({})

export const getUserActionsRunnersRunnerIdHandler = defineHandler({
  param: z.object({ runner_id: z.string() }),
  response: ActionRunnerSchema,
})

export const deleteUserActionsRunnersRunnerIdHandler = defineHandler({
  param: z.object({ runner_id: z.string() }),
})

export const patchUserActionsRunnersRunnerIdHandler = defineHandler({
  param: z.object({ runner_id: z.string() }),
  json: EditActionRunnerOptionSchema,
  response: ActionRunnerSchema,
})

export const getUserActionsRunsHandler = defineHandler({
  query: z.object({
    event: z.string().exactOptional(),
    branch: z.string().exactOptional(),
    status: z.string().exactOptional(),
    actor: z.string().exactOptional(),
    head_sha: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ActionWorkflowRunsResponseSchema,
})

export const putUserActionsSecretsSecretnameHandler = defineHandler({
  param: z.object({ secretname: z.string() }),
  json: CreateOrUpdateSecretOptionSchema,
})

export const deleteUserActionsSecretsSecretnameHandler = defineHandler({
  param: z.object({ secretname: z.string() }),
})

export const getUserActionsVariablesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ActionVariableSchema),
})

export const getUserActionsVariablesVariablenameHandler = defineHandler({
  param: z.object({ variablename: z.string() }),
  response: ActionVariableSchema,
})

export const putUserActionsVariablesVariablenameHandler = defineHandler({
  param: z.object({ variablename: z.string() }),
  json: UpdateVariableOptionSchema,
})

export const postUserActionsVariablesVariablenameHandler = defineHandler({
  param: z.object({ variablename: z.string() }),
  json: CreateVariableOptionSchema,
})

export const deleteUserActionsVariablesVariablenameHandler = defineHandler({
  param: z.object({ variablename: z.string() }),
})

export const getUserApplicationsOauth2Handler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(OAuth2ApplicationSchema),
})

export const postUserApplicationsOauth2Handler = defineHandler({
  json: CreateOAuth2ApplicationOptionsSchema,
  response: OAuth2ApplicationSchema,
})

export const getUserApplicationsOauth2IdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: OAuth2ApplicationSchema,
})

export const deleteUserApplicationsOauth2IdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
})

export const patchUserApplicationsOauth2IdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: CreateOAuth2ApplicationOptionsSchema,
  response: OAuth2ApplicationSchema,
})

export const postUserAvatarHandler = defineHandler({ json: UpdateUserAvatarOptionSchema })

export const deleteUserAvatarHandler = defineHandler({})

export const getUserBlocksHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const getUserBlocksUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
})

export const putUserBlocksUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  query: z.object({ note: z.string().exactOptional() }),
})

export const deleteUserBlocksUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
})

export const getUserEmailsHandler = defineHandler({ response: z.array(EmailSchema) })

export const postUserEmailsHandler = defineHandler({
  json: CreateEmailOptionSchema,
  response: z.array(EmailSchema),
})

export const deleteUserEmailsHandler = defineHandler({ json: DeleteEmailOptionSchema })

export const getUserFollowersHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const getUserFollowingHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const getUserFollowingUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
})

export const putUserFollowingUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
})

export const deleteUserFollowingUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
})

export const getUserGpgKeyTokenHandler = defineHandler({ response: z.string() })

export const postUserGpgKeyVerifyHandler = defineHandler({ response: GPGKeySchema })

export const getUserGpgKeysHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(GPGKeySchema),
})

export const postUserGpgKeysHandler = defineHandler({
  json: CreateGPGKeyOptionSchema,
  response: GPGKeySchema,
})

export const getUserGpgKeysIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: GPGKeySchema,
})

export const deleteUserGpgKeysIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
})

export const getUserHooksHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(HookSchema),
})

export const postUserHooksHandler = defineHandler({
  json: CreateHookOptionSchema,
  response: HookSchema,
})

export const getUserHooksIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: HookSchema,
})

export const deleteUserHooksIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
})

export const patchUserHooksIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: EditHookOptionSchema,
  response: HookSchema,
})

export const getUserKeysHandler = defineHandler({
  query: z.object({
    fingerprint: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(PublicKeySchema),
})

export const postUserKeysHandler = defineHandler({
  json: CreateKeyOptionSchema,
  response: PublicKeySchema,
})

export const getUserKeysIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: PublicKeySchema,
})

export const deleteUserKeysIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
})

export const getUserOrgsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(OrganizationSchema),
})

export const getUserProjectsHandler = defineHandler({
  query: z.object({
    state: z.enum(['open', 'closed', 'all']).default('open').exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ProjectSchema),
})

export const postUserProjectsHandler = defineHandler({
  json: CreateProjectOptionSchema,
  response: ProjectSchema,
})

export const getUserProjectsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  response: ProjectSchema,
})

export const deleteUserProjectsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
})

export const patchUserProjectsIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: EditProjectOptionSchema,
  response: ProjectSchema,
})

export const getUserProjectsIdColumnsHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ProjectColumnSchema),
})

export const postUserProjectsIdColumnsHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: CreateProjectColumnOptionSchema,
  response: ProjectColumnSchema,
})

export const postUserProjectsIdColumnsMoveHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: MoveProjectColumnsOptionSchema,
})

export const getUserProjectsIdColumnsColumnIdHandler = defineHandler({
  param: z.object({
    id: z.coerce.bigint().pipe(z.int64()),
    column_id: z.coerce.bigint().pipe(z.int64()),
  }),
  response: ProjectColumnSchema,
})

export const deleteUserProjectsIdColumnsColumnIdHandler = defineHandler({
  param: z.object({
    id: z.coerce.bigint().pipe(z.int64()),
    column_id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const patchUserProjectsIdColumnsColumnIdHandler = defineHandler({
  param: z.object({
    id: z.coerce.bigint().pipe(z.int64()),
    column_id: z.coerce.bigint().pipe(z.int64()),
  }),
  json: EditProjectColumnOptionSchema,
  response: ProjectColumnSchema,
})

export const postUserProjectsIdColumnsColumnIdDefaultHandler = defineHandler({
  param: z.object({
    id: z.coerce.bigint().pipe(z.int64()),
    column_id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const getUserProjectsIdColumnsColumnIdIssuesHandler = defineHandler({
  param: z.object({
    id: z.coerce.bigint().pipe(z.int64()),
    column_id: z.coerce.bigint().pipe(z.int64()),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(IssueSchema),
})

export const postUserProjectsIdColumnsColumnIdIssuesIssueIdHandler = defineHandler({
  param: z.object({
    id: z.coerce.bigint().pipe(z.int64()),
    column_id: z.coerce.bigint().pipe(z.int64()),
    issue_id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const deleteUserProjectsIdColumnsColumnIdIssuesIssueIdHandler = defineHandler({
  param: z.object({
    id: z.coerce.bigint().pipe(z.int64()),
    column_id: z.coerce.bigint().pipe(z.int64()),
    issue_id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const postUserProjectsIdIssuesIssueIdMoveHandler = defineHandler({
  param: z.object({
    id: z.coerce.bigint().pipe(z.int64()),
    issue_id: z.coerce.bigint().pipe(z.int64()),
  }),
  json: MoveProjectIssueOptionSchema,
})

export const getUserProjectsIdWorkflowsHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ProjectWorkflowSchema),
})

export const postUserProjectsIdWorkflowsHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64()) }),
  json: CreateProjectWorkflowOptionSchema,
  response: ProjectWorkflowSchema,
})

export const getUserProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({
    id: z.coerce.bigint().pipe(z.int64()),
    workflow_id: z.coerce.bigint().pipe(z.int64()),
  }),
  response: ProjectWorkflowSchema,
})

export const deleteUserProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({
    id: z.coerce.bigint().pipe(z.int64()),
    workflow_id: z.coerce.bigint().pipe(z.int64()),
  }),
})

export const patchUserProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({
    id: z.coerce.bigint().pipe(z.int64()),
    workflow_id: z.coerce.bigint().pipe(z.int64()),
  }),
  json: EditProjectWorkflowOptionSchema,
  response: ProjectWorkflowSchema,
})

export const getUserReposHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(RepositorySchema),
})

export const postUserReposHandler = defineHandler({
  json: CreateRepoOptionSchema,
  response: RepositorySchema,
})

export const getUserSettingsHandler = defineHandler({ response: UserSettingsSchema })

export const patchUserSettingsHandler = defineHandler({
  json: UserSettingsOptionsSchema,
  response: UserSettingsSchema,
})

export const getUserStarredHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(RepositorySchema),
})

export const getUserStarredOwnerRepoHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
})

export const putUserStarredOwnerRepoHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
})

export const deleteUserStarredOwnerRepoHandler = defineHandler({
  param: z.object({ owner: z.string(), repo: z.string() }),
})

export const getUserStopwatchesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(StopWatchSchema),
})

export const getUserSubscriptionsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(RepositorySchema),
})

export const getUserTeamsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(TeamSchema),
})

export const getUserTimesHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    since: z.iso.datetime({ offset: true }).exactOptional(),
    before: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: z.array(TrackedTimeSchema),
})

export const getUsersSearchHandler = defineHandler({
  query: z.object({
    q: z.string().exactOptional(),
    uid: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    data: z.array(UserSchema).exactOptional(),
    ok: z.boolean().exactOptional(),
  }),
})

export const getUsersUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  response: UserSchema,
})

export const getUsersUsernameActivitiesFeedsHandler = defineHandler({
  param: z.object({ username: z.string() }),
  query: z.object({
    'only-performed-by': z.stringbool().exactOptional(),
    date: z.iso.date().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ActivitySchema),
})

export const getUsersUsernameFollowersHandler = defineHandler({
  param: z.object({ username: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const getUsersUsernameFollowingHandler = defineHandler({
  param: z.object({ username: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const getUsersUsernameFollowingTargetHandler = defineHandler({
  param: z.object({ username: z.string(), target: z.string() }),
})

export const getUsersUsernameGpgKeysHandler = defineHandler({
  param: z.object({ username: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(GPGKeySchema),
})

export const getUsersUsernameHeatmapHandler = defineHandler({
  param: z.object({ username: z.string() }),
  response: z.array(UserHeatmapDataSchema),
})

export const getUsersUsernameKeysHandler = defineHandler({
  param: z.object({ username: z.string() }),
  query: z.object({
    fingerprint: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(PublicKeySchema),
})

export const getUsersUsernameOrgsHandler = defineHandler({
  param: z.object({ username: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(OrganizationSchema),
})

export const getUsersUsernameOrgsOrgPermissionsHandler = defineHandler({
  param: z.object({ username: z.string(), org: z.string() }),
  response: OrganizationPermissionsSchema,
})

export const getUsersUsernameProjectsHandler = defineHandler({
  param: z.object({ username: z.string() }),
  query: z.object({
    state: z.enum(['open', 'closed', 'all']).default('open').exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(ProjectSchema),
})

export const getUsersUsernameReposHandler = defineHandler({
  param: z.object({ username: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(RepositorySchema),
})

export const getUsersUsernameStarredHandler = defineHandler({
  param: z.object({ username: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(RepositorySchema),
})

export const getUsersUsernameSubscriptionsHandler = defineHandler({
  param: z.object({ username: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(RepositorySchema),
})

export const getUsersUsernameTokensHandler = defineHandler({
  param: z.object({ username: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(AccessTokenSchema),
})

export const postUsersUsernameTokensHandler = defineHandler({
  param: z.object({ username: z.string() }),
  json: CreateAccessTokenOptionSchema,
  response: AccessTokenSchema,
})

export const deleteUsersUsernameTokensTokenHandler = defineHandler({
  param: z.object({ username: z.string(), token: z.string() }),
})

export const getVersionHandler = defineHandler({ response: ServerVersionSchema })
