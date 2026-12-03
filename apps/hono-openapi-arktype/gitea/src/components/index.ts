import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const APIErrorSchema = type({
  'message?': type('string').describe('Message contains the error description'),
  'url?': type('string.url').describe('URL contains the documentation URL for this error'),
})
  .describe('APIError is an api error with a message')
  .configure({ ref: 'APIError' })

export type APIError = typeof APIErrorSchema.infer

export const AccessLevelNameSchema = type(
  "'none' | 'read' | 'write' | 'admin' | 'owner'",
).configure({ ref: 'AccessLevelName' })

export type AccessLevelName = typeof AccessLevelNameSchema.infer

export const AccessTokenSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the token was created'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier of the access token'),
  'last_used_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the token was last used'),
  'name?': type('string').describe('The name of the access token'),
  'scopes?': type('string[]').describe('The scopes granted to this access token'),
  'sha1?': type('string').describe('The SHA1 hash of the access token'),
  'token_last_eight?': type('string').describe('The last eight characters of the token'),
}).configure({ ref: 'AccessToken' })

export type AccessToken = typeof AccessTokenSchema.infer

export const UserTypeStringSchema = type("'User' | 'Organization' | 'Bot'").configure({
  ref: 'UserTypeString',
})

export type UserTypeString = typeof UserTypeStringSchema.infer

export const VisibilityStringSchema = type("'public' | 'limited' | 'private'").configure({
  ref: 'VisibilityString',
})

export type VisibilityString = typeof VisibilityStringSchema.infer

export const UserSchema = type({
  'active?': type('boolean').describe('Is user active'),
  'avatar_url?': type('string.url').describe("URL to the user's avatar"),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': type('string').describe("the user's description"),
  'email?': 'string.email',
  'followers_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('user counts'),
  'following_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'full_name?': type('string').describe("the user's full name"),
  'html_url?': type('string.url').describe("URL to the user's gitea page"),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("the user's id"),
  'is_admin?': type('boolean').describe('Is the user an administrator'),
  'language?': type('string').describe('User locale'),
  'last_login?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'location?': type('string').describe("the user's location"),
  'login?': type('string').describe('login of the user, same as `username`'),
  'login_name?': type('string').describe(
    'identifier of the user, provided by the external authenticator (if configured)',
  ),
  'prohibit_login?': type('boolean').describe('Is user login prohibited'),
  'restricted?': type('boolean').describe('Is user restricted'),
  'source_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The ID of the user's Authentication Source"),
  'starred_repos_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'type?': UserTypeStringSchema.describe('the user type'),
  'visibility?': VisibilityStringSchema.describe(
    'User visibility level option: public, limited, private',
  ),
  'website?': type('string').describe("the user's website"),
})
  .describe('User represents a user')
  .configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const ExternalTrackerSchema = type({
  'external_tracker_format?': type('string').describe(
    'External Issue Tracker URL Format. Use the placeholders {user}, {repo} and {index} for the username, repository name and issue index.',
  ),
  'external_tracker_regexp_pattern?': type('string').describe(
    'External Issue Tracker issue regular expression',
  ),
  'external_tracker_style?': type('string').describe(
    'External Issue Tracker Number Format, either `numeric`, `alphanumeric`, or `regexp`',
  ),
  'external_tracker_url?': type('string.url').describe('URL of external issue tracker.'),
})
  .describe('ExternalTracker represents settings for external tracker')
  .configure({ ref: 'ExternalTracker' })

export type ExternalTracker = typeof ExternalTrackerSchema.infer

export const ExternalWikiSchema = type({
  'external_wiki_url?': type('string.url').describe('URL of external wiki.'),
})
  .describe('ExternalWiki represents setting for external wiki')
  .configure({ ref: 'ExternalWiki' })

export type ExternalWiki = typeof ExternalWikiSchema.infer

export const InternalTrackerSchema = type({
  'allow_only_contributors_to_track_time?': type('boolean').describe(
    'Let only contributors track time (Built-in issue tracker)',
  ),
  'creation_restriction?': type('string').describe(
    'who is allowed to create issues: "reader" (default, any user with read access), "member" (must be a collaborator with read access) or "writer" (must be a collaborator with write access).',
  ),
  'enable_issue_dependencies?': type('boolean').describe(
    'Enable dependencies for issues and pull requests (Built-in issue tracker)',
  ),
  'enable_time_tracker?': type('boolean').describe('Enable time tracking (Built-in issue tracker)'),
})
  .describe('InternalTracker represents settings for internal tracker')
  .configure({ ref: 'InternalTracker' })

export type InternalTracker = typeof InternalTrackerSchema.infer

export const ObjectFormatNameSchema = type("'sha1' | 'sha256'").configure({
  ref: 'ObjectFormatName',
})

export type ObjectFormatName = typeof ObjectFormatNameSchema.infer

export const PermissionSchema = type({
  'admin?': 'boolean',
  'pull?': 'boolean',
  'push?': 'boolean',
})
  .describe('Permission represents a set of permissions')
  .configure({ ref: 'Permission' })

export type Permission = typeof PermissionSchema.infer

export const OrganizationSchema = type({
  'avatar_url?': type('string.url').describe("The URL of the organization's avatar"),
  'description?': type('string').describe('The description of the organization'),
  'email?': type('string').describe('The email address of the organization'),
  'full_name?': type('string').describe('The full display name of the organization'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier of the organization'),
  'location?': type('string').describe('The location of the organization'),
  'name?': type('string').describe('The name of the organization'),
  'repo_admin_change_team_access?': type('boolean').describe(
    'Whether repository administrators can change team access',
  ),
  'username?': type('string').describe('username of the organization\ndeprecated'),
  'visibility?': VisibilityStringSchema.describe(
    'The visibility level of the organization (public, limited, private)',
  ),
  'website?': type('string').describe('The website URL of the organization'),
})
  .describe('Organization represents an organization')
  .configure({ ref: 'Organization' })

export type Organization = typeof OrganizationSchema.infer

export const TeamVisibilitySchema = type("'public' | 'limited' | 'private'").configure({
  ref: 'TeamVisibility',
})

export type TeamVisibility = typeof TeamVisibilitySchema.infer

export const TeamSchema = type({
  'can_create_org_repo?': type('boolean').describe(
    'Whether the team can create repositories in the organization',
  ),
  'description?': type('string').describe('The description of the team'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier of the team'),
  'includes_all_repositories?': type('boolean').describe(
    'Whether the team has access to all repositories in the organization',
  ),
  'name?': type('string').describe('The name of the team'),
  'organization?': OrganizationSchema,
  'permission?': AccessLevelNameSchema,
  'units?': type('string[]').describe(
    'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
  ),
  'units_map?': type({ '[string]': 'string' }),
  'visibility?': TeamVisibilitySchema.describe(
    'Team visibility within the organization. "private" teams are only\nlistable by members and org owners; "limited" teams are listable by\nany organization member; "public" teams are listable by any signed-in\nuser.',
  ),
})
  .describe('Team represents a team in an organization')
  .configure({ ref: 'Team' })

export type Team = typeof TeamSchema.infer

export const RepoTransferSchema = type({
  'doer?': UserSchema,
  'recipient?': UserSchema,
  'teams?': type(TeamSchema).array(),
})
  .describe('RepoTransfer represents a pending repo transfer')
  .configure({ ref: 'RepoTransfer' })

export type RepoTransfer = typeof RepoTransferSchema.infer

export const RepositorySchema = scope({
  ExternalTrackerSchema: ExternalTrackerSchema,
  ExternalWikiSchema: ExternalWikiSchema,
  InternalTrackerSchema: InternalTrackerSchema,
  ObjectFormatNameSchema: ObjectFormatNameSchema,
  UserSchema: UserSchema,
  PermissionSchema: PermissionSchema,
  RepoTransferSchema: RepoTransferSchema,
  RepositorySchema: [
    {
      'allow_fast_forward_only_merge?': 'boolean',
      'allow_manual_merge?': 'boolean',
      'allow_merge_commits?': 'boolean',
      'allow_merge_update?': 'boolean',
      'allow_rebase?': 'boolean',
      'allow_rebase_explicit?': 'boolean',
      'allow_rebase_update?': 'boolean',
      'allow_squash_merge?': 'boolean',
      'archived?': 'boolean',
      'archived_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'autodetect_manual_merge?': 'boolean',
      'avatar_url?': 'string.url',
      'branch_count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'clone_url?': 'string.url',
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'default_allow_maintainer_edit?': 'boolean',
      'default_branch?': 'string',
      'default_delete_branch_after_merge?': 'boolean',
      'default_merge_style?': 'string',
      'default_target_branch?': 'string',
      'default_update_style?': 'string',
      'description?': 'string',
      'empty?': 'boolean',
      'external_tracker?': 'ExternalTrackerSchema',
      'external_wiki?': 'ExternalWikiSchema',
      'fork?': 'boolean',
      'forks_count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'full_name?': 'string',
      'has_actions?': 'boolean',
      'has_code?': 'boolean',
      'has_issues?': 'boolean',
      'has_packages?': 'boolean',
      'has_projects?': 'boolean',
      'has_pull_requests?': 'boolean',
      'has_releases?': 'boolean',
      'has_wiki?': 'boolean',
      'html_url?': 'string.url',
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'ignore_whitespace_conflicts?': 'boolean',
      'internal?': 'boolean',
      'internal_tracker?': 'InternalTrackerSchema',
      'issues_creation_restriction?': [
        'string',
        '@',
        'who is allowed to create issues: "reader", "member" or "writer"',
      ],
      'language?': 'string',
      'languages_url?': 'string.url',
      'licenses?': 'string[]',
      'link?': 'string',
      'mirror?': 'boolean',
      'mirror_interval?': 'string',
      'mirror_last_sync_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'mirror_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'name?': 'string',
      'object_format_name?': [
        'ObjectFormatNameSchema',
        '@',
        'ObjectFormatName of the underlying git repository',
      ],
      'open_issues_count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'open_pr_counter?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'original_url?': 'string.url',
      'owner?': 'UserSchema',
      'parent?': 'RepositorySchema',
      'permissions?': 'PermissionSchema',
      'private?': 'boolean',
      'projects_mode?': 'string',
      'pull_requests_creation_restriction?': [
        'string',
        '@',
        'who is allowed to create pull requests: "reader", "member" or "writer"',
      ],
      'release_counter?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'repo_transfer?': 'RepoTransferSchema',
      'size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'squash_merge_commit_message?': 'string',
      'ssh_url?': 'string.url',
      'stars_count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'template?': 'boolean',
      'topics?': 'string[]',
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'url?': 'string.url',
      'watchers_count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'website?': 'string',
    },
    '@',
    'Repository represents a repository',
  ],
})
  .export()
  .RepositorySchema.configure({ ref: 'Repository' })

export type Repository = typeof RepositorySchema.infer

export const PullRequestMinimalHeadRepoSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'url?': 'string.url',
}).configure({ ref: 'PullRequestMinimalHeadRepo' })

export type PullRequestMinimalHeadRepo = typeof PullRequestMinimalHeadRepoSchema.infer

export const PullRequestMinimalHeadSchema = type({
  'ref?': 'string',
  'repo?': PullRequestMinimalHeadRepoSchema,
  'sha?': 'string',
}).configure({ ref: 'PullRequestMinimalHead' })

export type PullRequestMinimalHead = typeof PullRequestMinimalHeadSchema.infer

export const PullRequestMinimalSchema = type({
  'base?': PullRequestMinimalHeadSchema,
  'head?': PullRequestMinimalHeadSchema,
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'number?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'url?': 'string.url',
})
  .describe(
    'PullRequestMinimal is the minimal information about a pull request, as\nreturned in the `pull_requests` field of a workflow run.',
  )
  .configure({ ref: 'PullRequestMinimal' })

export type PullRequestMinimal = typeof PullRequestMinimalSchema.infer

export const ActionWorkflowRunSchema = type({
  'actor?': UserSchema,
  'artifacts_url?': 'string.url',
  'cancel_url?': 'string.url',
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'conclusion?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'display_title?': 'string',
  'event?': 'string',
  'head_branch?': 'string',
  'head_repository?': RepositorySchema,
  'head_sha?': 'string',
  'html_url?': 'string.url',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'jobs_url?': 'string.url',
  'logs_url?': 'string.url',
  'path?': 'string',
  'previous_attempt_url?': type('string.url').describe(
    'PreviousAttemptURL is the API URL of the previous attempt of this run, e.g. ".../actions/runs/{run_id}/attempts/{attempt-1}".\nIt is set only when the current attempt is > 1 (i.e. a rerun). For the first attempt, or for legacy runs that pre-date ActionRunAttempt, it is null.',
  ),
  'pull_requests?': type(PullRequestMinimalSchema).array(),
  'repository?': RepositorySchema,
  'repository_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'rerun_url?': 'string.url',
  'run_attempt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'RunAttempt is 1-based for runs created after ActionRunAttempt was introduced.\nA value of 0 is a legacy-only sentinel for runs created before attempts existed\nand indicates no corresponding /attempts/{n} resource is available.',
    ),
  'run_number?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'status?': 'string',
  'trigger_actor?': UserSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
})
  .describe('ActionWorkflowRun represents a WorkflowRun')
  .configure({ ref: 'ActionWorkflowRun' })

export type ActionWorkflowRun = typeof ActionWorkflowRunSchema.infer

export const ActionArtifactSchema = type({
  'archive_download_url?': 'string.url',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expired?': 'boolean',
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'size_in_bytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
  'workflow_run?': ActionWorkflowRunSchema,
})
  .describe('ActionArtifact represents a ActionArtifact')
  .configure({ ref: 'ActionArtifact' })

export type ActionArtifact = typeof ActionArtifactSchema.infer

export const ActionArtifactsResponseSchema = type({
  'artifacts?': type(ActionArtifactSchema).array(),
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})
  .describe('ActionArtifactsResponse returns ActionArtifacts')
  .configure({ ref: 'ActionArtifactsResponse' })

export type ActionArtifactsResponse = typeof ActionArtifactsResponseSchema.infer

export const ActionRunnerLabelSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'type?': 'string',
})
  .describe('ActionRunnerLabel represents a Runner Label')
  .configure({ ref: 'ActionRunnerLabel' })

export type ActionRunnerLabel = typeof ActionRunnerLabelSchema.infer

export const ActionRunnerSchema = type({
  'busy?': 'boolean',
  'disabled?': 'boolean',
  'ephemeral?': 'boolean',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'labels?': type(ActionRunnerLabelSchema).array(),
  'name?': 'string',
  'status?': 'string',
})
  .describe('ActionRunner represents a Runner')
  .configure({ ref: 'ActionRunner' })

export type ActionRunner = typeof ActionRunnerSchema.infer

export const ActionRunnersResponseSchema = type({
  'runners?': type(ActionRunnerSchema).array(),
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})
  .describe('ActionRunnersResponse returns Runners')
  .configure({ ref: 'ActionRunnersResponse' })

export type ActionRunnersResponse = typeof ActionRunnersResponseSchema.infer

export const ActionTaskSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'display_title?': type('string').describe(
    'DisplayTitle is the display title for the workflow run',
  ),
  'event?': type('string').describe('Event is the type of event that triggered the workflow'),
  'head_branch?': type('string').describe('HeadBranch is the branch that triggered the workflow'),
  'head_sha?': type('string').describe('HeadSHA is the commit SHA that triggered the workflow'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID is the unique identifier for the action task'),
  'name?': type('string').describe('Name is the name of the workflow'),
  'run_number?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('RunNumber is the sequential number of the workflow run'),
  'run_started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'status?': type('string').describe('Status indicates the current status of the workflow run'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': type('string.url').describe('URL is the API URL for this workflow run'),
  'workflow_id?': type('string').describe('WorkflowID is the identifier of the workflow'),
})
  .describe('ActionTask represents a ActionTask')
  .configure({ ref: 'ActionTask' })

export type ActionTask = typeof ActionTaskSchema.infer

export const ActionTaskResponseSchema = type({
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('TotalCount is the total number of workflow runs'),
  'workflow_runs?': type(ActionTaskSchema)
    .array()
    .describe('Entries contains the list of workflow runs'),
})
  .describe('ActionTaskResponse returns a ActionTask')
  .configure({ ref: 'ActionTaskResponse' })

export type ActionTaskResponse = typeof ActionTaskResponseSchema.infer

export const ActionVariableSchema = type({
  'data?': type('string').describe('the value of the variable'),
  'description?': type('string').describe('the description of the variable'),
  'name?': type('string').describe('the name of the variable'),
  'owner_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('the owner to which the variable belongs'),
  'repo_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('the repository to which the variable belongs'),
})
  .describe('ActionVariable return value of the query API')
  .configure({ ref: 'ActionVariable' })

export type ActionVariable = typeof ActionVariableSchema.infer

export const ActionWorkflowSchema = type({
  'badge_url?': type('string.url').describe('BadgeURL is the URL for the workflow badge'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'html_url?': type('string.url').describe('HTMLURL is the web URL for viewing the workflow'),
  'id?': type('string').describe('ID is the unique identifier for the workflow'),
  'name?': type('string').describe('Name is the name of the workflow'),
  'path?': type('string').describe('Path is the file path of the workflow'),
  'state?': type('string').describe('State indicates if the workflow is active or disabled'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': type('string.url').describe('URL is the API URL for this workflow'),
})
  .describe('ActionWorkflow represents a ActionWorkflow')
  .configure({ ref: 'ActionWorkflow' })

export type ActionWorkflow = typeof ActionWorkflowSchema.infer

export const ActionWorkflowStepSchema = type({
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'conclusion?': 'string',
  'name?': 'string',
  'number?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'status?': 'string',
})
  .describe('ActionWorkflowStep represents a step of a WorkflowJob')
  .configure({ ref: 'ActionWorkflowStep' })

export type ActionWorkflowStep = typeof ActionWorkflowStepSchema.infer

export const ActionWorkflowJobSchema = type({
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'conclusion?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'head_branch?': 'string',
  'head_sha?': 'string',
  'html_url?': 'string.url',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'labels?': 'string[]',
  'name?': 'string',
  'run_attempt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'run_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'run_url?': 'string.url',
  'runner_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'runner_name?': 'string',
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'status?': 'string',
  'steps?': type(ActionWorkflowStepSchema).array(),
  'url?': 'string.url',
})
  .describe('ActionWorkflowJob represents a WorkflowJob')
  .configure({ ref: 'ActionWorkflowJob' })

export type ActionWorkflowJob = typeof ActionWorkflowJobSchema.infer

export const ActionWorkflowJobsResponseSchema = type({
  'jobs?': type(ActionWorkflowJobSchema).array(),
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})
  .describe('ActionWorkflowJobsResponse returns ActionWorkflowJobs')
  .configure({ ref: 'ActionWorkflowJobsResponse' })

export type ActionWorkflowJobsResponse = typeof ActionWorkflowJobsResponseSchema.infer

export const ActionWorkflowResponseSchema = type({
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'workflows?': type(ActionWorkflowSchema).array(),
})
  .describe('ActionWorkflowResponse returns a ActionWorkflow')
  .configure({ ref: 'ActionWorkflowResponse' })

export type ActionWorkflowResponse = typeof ActionWorkflowResponseSchema.infer

export const ActionWorkflowRunsResponseSchema = type({
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'workflow_runs?': type(ActionWorkflowRunSchema).array(),
})
  .describe('ActionWorkflowRunsResponse returns ActionWorkflowRuns')
  .configure({ ref: 'ActionWorkflowRunsResponse' })

export type ActionWorkflowRunsResponse = typeof ActionWorkflowRunsResponseSchema.infer

export const AttachmentSchema = type({
  'browser_download_url?': type('string.url').describe(
    'DownloadURL is the URL to download the attachment',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Created is the time when the attachment was uploaded'),
  'digest?': type('string').describe(
    'Digest is the SHA-256 of the content as "sha256:{hex}", omitted when not recorded at upload',
  ),
  'download_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('DownloadCount is the number of times the attachment has been downloaded'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID is the unique identifier for the attachment'),
  'name?': type('string').describe('Name is the filename of the attachment'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Size is the file size in bytes'),
  'uuid?': type('string').describe('UUID is the unique identifier for the attachment file'),
})
  .describe('Attachment a generic attachment')
  .configure({ ref: 'Attachment' })

export type Attachment = typeof AttachmentSchema.infer

export const CommentSchema = type({
  'assets?': type(AttachmentSchema)
    .array()
    .describe('Attachments contains files attached to the comment'),
  'body?': type('string').describe('Body contains the comment text content'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'html_url?': type('string.url').describe('HTMLURL is the web URL for viewing the comment'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID is the unique identifier for the comment'),
  'issue_url?': type('string.url').describe('IssueURL is the API URL for the issue'),
  'pull_request_url?': type('string.url').describe(
    'PRURL is the API URL for the pull request (if applicable)',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user?': UserSchema,
})
  .describe('Comment represents a comment on a commit or issue')
  .configure({ ref: 'Comment' })

export type Comment = typeof CommentSchema.infer

export const ActivitySchema = type({
  'act_user?': UserSchema,
  'act_user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the user who performed the action'),
  'comment?': CommentSchema,
  'comment_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the comment associated with the activity (if applicable)'),
  'content?': type('string').describe('Additional content or details about the activity'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the activity occurred'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier of the activity'),
  'is_private?': type('boolean').describe('Whether this activity is from a private repository'),
  'op_type?': type
    .enumerated(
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
    )
    .describe('the type of action'),
  'ref_name?': type('string').describe(
    'The name of the git reference (branch/tag) associated with the activity',
  ),
  'repo?': RepositorySchema,
  'repo_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the repository associated with the activity'),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the user who receives/sees this activity'),
}).configure({ ref: 'Activity' })

export type Activity = typeof ActivitySchema.infer

export const RepoWritePermissionSchema = type("'read' | 'write' | 'admin'").configure({
  ref: 'RepoWritePermission',
})

export type RepoWritePermission = typeof RepoWritePermissionSchema.infer

export const AddCollaboratorOptionSchema = type({
  'permission?': RepoWritePermissionSchema.describe('Permission level to grant the collaborator'),
})
  .describe('AddCollaboratorOption options when adding a user as a collaborator of a repository')
  .configure({ ref: 'AddCollaboratorOption' })

export type AddCollaboratorOption = typeof AddCollaboratorOptionSchema.infer

export const AddTimeOptionSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  time: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('time in seconds'),
  'user_name?': type('string').describe(
    'username of the user who spent the time working on the issue (optional)',
  ),
})
  .describe('AddTimeOption options for adding time to an issue')
  .configure({ ref: 'AddTimeOption' })

export type AddTimeOption = typeof AddTimeOptionSchema.infer

export const AddToMergeQueueOptionSchema = type({
  'head_commit_id?': type('string').describe(
    'Only add the pull request if its head is still this commit',
  ),
  'jump?': type('boolean').describe(
    'Put the pull request at the front of the queue, even if already queued, requires repository admin',
  ),
})
  .describe('AddToMergeQueueOption options for adding a pull request to the merge queue')
  .configure({ ref: 'AddToMergeQueueOption' })

export type AddToMergeQueueOption = typeof AddToMergeQueueOptionSchema.infer

export const AnnotatedTagObjectSchema = type({
  'sha?': type('string').describe('The SHA hash of the tagged object'),
  'type?': type('string').describe('The type of the tagged object (e.g., commit, tree)'),
  'url?': type('string.url').describe('The URL to access the tagged object'),
})
  .describe('AnnotatedTagObject contains meta information of the tag object')
  .configure({ ref: 'AnnotatedTagObject' })

export type AnnotatedTagObject = typeof AnnotatedTagObjectSchema.infer

export const CommitUserSchema = type({
  'date?': type('string').describe('Date is the commit date in string format'),
  'email?': type('string.email').describe("Email is the person's email address"),
  'name?': type('string').describe("Name is the person's name"),
}).configure({ ref: 'CommitUser' })

export type CommitUser = typeof CommitUserSchema.infer

export const PayloadUserSchema = type({
  'email?': 'string.email',
  'name?': type('string').describe('Full name of the commit author'),
  'username?': type('string').describe('username of the user'),
})
  .describe('PayloadUser represents the author or committer of a commit')
  .configure({ ref: 'PayloadUser' })

export type PayloadUser = typeof PayloadUserSchema.infer

export const PayloadCommitVerificationSchema = type({
  'payload?': type('string').describe('The signed payload content'),
  'reason?': type('string').describe('The reason for the verification status'),
  'signature?': type('string').describe('The GPG signature of the commit'),
  'signer?': PayloadUserSchema,
  'verified?': type('boolean').describe('Whether the commit signature is verified'),
})
  .describe('PayloadCommitVerification represents the GPG verification of a commit')
  .configure({ ref: 'PayloadCommitVerification' })

export type PayloadCommitVerification = typeof PayloadCommitVerificationSchema.infer

export const AnnotatedTagSchema = type({
  'message?': type('string').describe('The message associated with the annotated tag'),
  'object?': AnnotatedTagObjectSchema,
  'sha?': type('string').describe('The SHA hash of the annotated tag'),
  'tag?': type('string').describe('The name of the annotated tag'),
  'tagger?': CommitUserSchema,
  'url?': type('string.url').describe('The URL to access the annotated tag'),
  'verification?': PayloadCommitVerificationSchema,
})
  .describe('AnnotatedTag represents an annotated tag')
  .configure({ ref: 'AnnotatedTag' })

export type AnnotatedTag = typeof AnnotatedTagSchema.infer

export const IdentitySchema = type({
  'email?': type('string.email').describe("Email is the person's email address"),
  'name?': type('string').describe("Name is the person's name"),
})
  .describe("Identity for a person's identity like an author or committer")
  .configure({ ref: 'Identity' })

export type Identity = typeof IdentitySchema.infer

export const CommitDateOptionsSchema = type({
  'author?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Author is the author date for the commit'),
  'committer?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Committer is the committer date for the commit'),
})
  .describe('CommitDateOptions store dates for GIT_AUTHOR_DATE and GIT_COMMITTER_DATE')
  .configure({ ref: 'CommitDateOptions' })

export type CommitDateOptions = typeof CommitDateOptionsSchema.infer

export const ApplyDiffPatchFileOptionsSchema = type({
  'author?': IdentitySchema,
  'branch?': type('string').describe(
    'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
  ),
  'committer?': IdentitySchema,
  content: 'string',
  'dates?': CommitDateOptionsSchema,
  'force_push?': type('boolean').describe(
    'force_push (optional) will do a force-push if the new branch already exists',
  ),
  'message?': type('string').describe(
    'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
  ),
  'new_branch?': type('string').describe(
    'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
  ),
  'signoff?': type('boolean').describe(
    'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
  ),
})
  .describe(
    'ApplyDiffPatchFileOptions options for applying a diff patch\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
  )
  .configure({ ref: 'ApplyDiffPatchFileOptions' })

export type ApplyDiffPatchFileOptions = typeof ApplyDiffPatchFileOptionsSchema.infer

export const BadgeSchema = type({
  'description?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'image_url?': 'string.url',
  'slug?': 'string',
})
  .describe('Badge represents a user badge')
  .configure({ ref: 'Badge' })

export type Badge = typeof BadgeSchema.infer

export const PayloadCommitSchema = type({
  'added?': type('string[]').describe('List of files added in this commit'),
  'author?': PayloadUserSchema,
  'committer?': PayloadUserSchema,
  'id?': type('string').describe('sha1 hash of the commit'),
  'message?': type('string').describe('The commit message'),
  'modified?': type('string[]').describe('List of files modified in this commit'),
  'removed?': type('string[]').describe('List of files removed in this commit'),
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the commit was made'),
  'tree_id?': 'string',
  'url?': type('string.url').describe('The URL to view this commit'),
  'verification?': PayloadCommitVerificationSchema,
})
  .describe('PayloadCommit represents a commit')
  .configure({ ref: 'PayloadCommit' })

export type PayloadCommit = typeof PayloadCommitSchema.infer

export const BranchSchema = type({
  'commit?': PayloadCommitSchema,
  'effective_branch_protection_name?': type('string').describe(
    'EffectiveBranchProtectionName is the name of the effective branch protection rule',
  ),
  'enable_status_check?': type('boolean').describe(
    'EnableStatusCheck indicates if status checks are enabled',
  ),
  'name?': type('string').describe('Name is the branch name'),
  'protected?': type('boolean').describe('Protected indicates if the branch is protected'),
  'required_approvals?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('RequiredApprovals is the number of required approvals for pull requests'),
  'status_check_contexts?': type('string[]').describe(
    'StatusCheckContexts contains the list of required status check contexts',
  ),
  'user_can_merge?': type('boolean').describe(
    'UserCanMerge indicates if the current user can merge to this branch',
  ),
  'user_can_push?': type('boolean').describe(
    'UserCanPush indicates if the current user can push to this branch',
  ),
})
  .describe('Branch represents a repository branch')
  .configure({ ref: 'Branch' })

export type Branch = typeof BranchSchema.infer

export const MergeQueueGroupingStrategySchema = type("'ALLGREEN' | 'HEADGREEN'").configure({
  ref: 'MergeQueueGroupingStrategy',
})

export type MergeQueueGroupingStrategy = typeof MergeQueueGroupingStrategySchema.infer

export const MergeQueueMergeMethodSchema = type(
  "'merge' | 'rebase' | 'rebase-merge' | 'squash'",
).configure({ ref: 'MergeQueueMergeMethod' })

export type MergeQueueMergeMethod = typeof MergeQueueMergeMethodSchema.infer

export const BranchProtectionMergeQueueSchema = type({
  'check_response_timeout_minutes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Minutes after which required checks that did not report count as failed'),
  'grouping_strategy?': MergeQueueGroupingStrategySchema.describe(
    'ALLGREEN requires every entry to pass, HEADGREEN only the last entry of a group',
  ),
  'max_entries_to_build?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Maximum number of queue entries built and tested at the same time, 0 pauses new builds',
    ),
  'max_entries_to_merge?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Maximum number of pull requests merged together'),
  'merge_method?': MergeQueueMergeMethodSchema.describe('merge, rebase, rebase-merge or squash'),
  'min_entries_to_merge?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Minimum number of pull requests merged together'),
  'min_entries_to_merge_wait_minutes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Minutes to wait for the minimum group size before merging anyway'),
})
  .describe('BranchProtectionMergeQueue holds the merge queue settings of a branch protection')
  .configure({ ref: 'BranchProtectionMergeQueue' })

export type BranchProtectionMergeQueue = typeof BranchProtectionMergeQueueSchema.infer

export const BranchProtectionSchema = type({
  'approvals_whitelist_teams?': 'string[]',
  'approvals_whitelist_username?': 'string[]',
  'block_admin_merge_override?': 'boolean',
  'block_on_codeowner_reviews?': 'boolean',
  'block_on_official_review_requests?': 'boolean',
  'block_on_outdated_branch?': 'boolean',
  'block_on_rejected_reviews?': 'boolean',
  'branch_name?': 'string',
  'bypass_allowlist_teams?': 'string[]',
  'bypass_allowlist_usernames?': 'string[]',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'deletion_allowlist_teams?': 'string[]',
  'deletion_allowlist_usernames?': 'string[]',
  'dismiss_stale_approvals?': 'boolean',
  'enable_approvals_whitelist?': 'boolean',
  'enable_bypass_allowlist?': 'boolean',
  'enable_deletion?': 'boolean',
  'enable_deletion_allowlist?': 'boolean',
  'enable_force_push?': 'boolean',
  'enable_force_push_allowlist?': 'boolean',
  'enable_merge_whitelist?': 'boolean',
  'enable_push?': 'boolean',
  'enable_push_whitelist?': 'boolean',
  'enable_status_check?': 'boolean',
  'force_push_allowlist_deploy_keys?': 'boolean',
  'force_push_allowlist_teams?': 'string[]',
  'force_push_allowlist_usernames?': 'string[]',
  'ignore_stale_approvals?': 'boolean',
  'merge_queue?': BranchProtectionMergeQueueSchema,
  'merge_whitelist_teams?': 'string[]',
  'merge_whitelist_usernames?': 'string[]',
  'priority?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Priority is the priority of this branch protection rule'),
  'protected_file_patterns?': 'string',
  'push_whitelist_deploy_keys?': 'boolean',
  'push_whitelist_teams?': 'string[]',
  'push_whitelist_usernames?': 'string[]',
  'require_merge_queue?': 'boolean',
  'require_signed_commits?': 'boolean',
  'required_approvals?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'rule_name?': type('string').describe('RuleName is the name of the branch protection rule'),
  'status_check_contexts?': 'string[]',
  'unprotected_file_patterns?': 'string',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('BranchProtection represents a branch protection for a repository')
  .configure({ ref: 'BranchProtection' })

export type BranchProtection = typeof BranchProtectionSchema.infer

export const BranchProtectionMergeQueueOptionSchema = type({
  'check_response_timeout_minutes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Minutes after which required checks that did not report count as failed'),
  'grouping_strategy?': MergeQueueGroupingStrategySchema.describe(
    'ALLGREEN requires every entry to pass, HEADGREEN only the last entry of a group',
  ),
  'max_entries_to_build?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Maximum number of queue entries built and tested at the same time, 0 pauses new builds',
    ),
  'max_entries_to_merge?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Maximum number of pull requests merged together'),
  'merge_method?': MergeQueueMergeMethodSchema.describe('merge, rebase, rebase-merge or squash'),
  'min_entries_to_merge?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Minimum number of pull requests merged together'),
  'min_entries_to_merge_wait_minutes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Minutes to wait for the minimum group size before merging anyway'),
})
  .describe(
    'BranchProtectionMergeQueueOption sets merge queue settings of a branch protection, unset fields are kept',
  )
  .configure({ ref: 'BranchProtectionMergeQueueOption' })

export type BranchProtectionMergeQueueOption = typeof BranchProtectionMergeQueueOptionSchema.infer

export const ChangeFileOperationSchema = type({
  'content?': type('string').describe('new or updated file content, it must be base64 encoded'),
  'from_path?': type('string').describe('old path of the file to move'),
  operation: type("'create' | 'update' | 'upload' | 'rename' | 'delete'").describe(
    'indicates what to do with the file: "create" for creating a new file, "update" for updating an existing file,\n"upload" for creating or updating a file, "rename" for renaming a file, and "delete" for deleting an existing file.',
  ),
  path: type('string').describe('path to the existing or new file'),
  'sha?': type('string').describe(
    'the blob ID (SHA) for the file that already exists, required for changing existing files',
  ),
})
  .describe('ChangeFileOperation for creating, updating or deleting a file')
  .configure({ ref: 'ChangeFileOperation' })

export type ChangeFileOperation = typeof ChangeFileOperationSchema.infer

export const ChangeFilesOptionsSchema = type({
  'author?': IdentitySchema,
  'branch?': type('string').describe(
    'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
  ),
  'committer?': IdentitySchema,
  'dates?': CommitDateOptionsSchema,
  files: type(ChangeFileOperationSchema).array().describe('list of file operations'),
  'force_push?': type('boolean').describe(
    'force_push (optional) will do a force-push if the new branch already exists',
  ),
  'message?': type('string').describe(
    'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
  ),
  'new_branch?': type('string').describe(
    'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
  ),
  'signoff?': type('boolean').describe(
    'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
  ),
})
  .describe(
    'ChangeFilesOptions options for creating, updating or deleting multiple files\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
  )
  .configure({ ref: 'ChangeFilesOptions' })

export type ChangeFilesOptions = typeof ChangeFilesOptionsSchema.infer

export const ChangedFileSchema = type({
  'additions?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of lines added to the file'),
  'changes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total number of changes to the file'),
  'contents_url?': type('string.url').describe('The API URL to get the file contents'),
  'deletions?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of lines deleted from the file'),
  'filename?': type('string').describe('The name of the changed file'),
  'html_url?': type('string.url').describe('The HTML URL to view the file changes'),
  'previous_filename?': type('string').describe('The previous filename if the file was renamed'),
  'raw_url?': type('string.url').describe('The raw URL to download the file'),
  'status?': type('string').describe(
    'The status of the file change (added, modified, deleted, etc.)',
  ),
})
  .describe('ChangedFile store information about files affected by the pull request')
  .configure({ ref: 'ChangedFile' })

export type ChangedFile = typeof ChangedFileSchema.infer

export const CodeSearchTextMatchTermSchema = type({
  'indices?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('Start and end UTF-8 byte offsets in the fragment, end-exclusive'),
  'text?': 'string',
}).configure({ ref: 'CodeSearchTextMatchTerm' })

export type CodeSearchTextMatchTerm = typeof CodeSearchTextMatchTermSchema.infer

export const CodeSearchTextMatchSchema = type({
  'fragment?': 'string',
  'matches?': type(CodeSearchTextMatchTermSchema).array(),
  'object_type?': 'string',
  'object_url?': 'string.url',
  'property?': 'string',
}).configure({ ref: 'CodeSearchTextMatch' })

export type CodeSearchTextMatch = typeof CodeSearchTextMatchSchema.infer

export const CodeSearchResultItemSchema = type({
  'html_url?': type('string.url').describe('File URL at the searched commit'),
  'language?': type('string').describe('Programming language (Gitea extension)'),
  'name?': 'string',
  'path?': 'string',
  'repository?': RepositorySchema,
  'text_matches?': type(CodeSearchTextMatchSchema).array(),
  'url?': type('string.url').describe('Contents API URL at the searched commit'),
}).configure({ ref: 'CodeSearchResultItem' })

export type CodeSearchResultItem = typeof CodeSearchResultItemSchema.infer

export const CodeSearchResultsSchema = type({
  'incomplete_results?': type('boolean').describe('Search stopped early'),
  'items?': type(CodeSearchResultItemSchema).array(),
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'CodeSearchResults' })

export type CodeSearchResults = typeof CodeSearchResultsSchema.infer

export const CommitStatusStateSchema = type(
  "'pending' | 'running' | 'success' | 'error' | 'failure' | 'warning' | 'skipped'",
).configure({ ref: 'CommitStatusState' })

export type CommitStatusState = typeof CommitStatusStateSchema.infer

export const CommitStatusSchema = type({
  'context?': type('string').describe('Context is the unique context identifier for the status'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'creator?': UserSchema,
  'description?': type('string').describe('Description provides a brief description of the status'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID is the unique identifier for the commit status'),
  'status?': CommitStatusStateSchema.describe(
    'State represents the status state (pending, running, success, error, failure, warning, skipped)',
  ),
  'target_url?': type('string.url').describe('TargetURL is the URL to link to for more details'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': type('string.url').describe('URL is the API URL for this status'),
})
  .describe('CommitStatus holds a single status of a single Commit')
  .configure({ ref: 'CommitStatus' })

export type CommitStatus = typeof CommitStatusSchema.infer

export const CombinedStatusSchema = type({
  'commit_url?': type('string.url').describe('CommitURL is the API URL for the commit'),
  'repository?': RepositorySchema,
  'sha?': type('string').describe('SHA is the commit SHA this status applies to'),
  'state?': CommitStatusStateSchema.describe('State is the overall combined status state'),
  'statuses?': type(CommitStatusSchema)
    .array()
    .describe('Statuses contains all individual commit statuses'),
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('TotalCount is the total number of statuses'),
  'url?': type('string.url').describe('URL is the API URL for this combined status'),
})
  .describe('CombinedStatus holds the combined state of several statuses for a single commit')
  .configure({ ref: 'CombinedStatus' })

export type CombinedStatus = typeof CombinedStatusSchema.infer

export const CommitMetaSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Created is the time when the commit was created'),
  'sha?': type('string').describe('SHA is the commit SHA hash'),
  'url?': type('string.url').describe('URL is the API URL for the commit'),
}).configure({ ref: 'CommitMeta' })

export type CommitMeta = typeof CommitMetaSchema.infer

export const RepoCommitSchema = type({
  'author?': CommitUserSchema,
  'committer?': CommitUserSchema,
  'message?': type('string').describe('Message is the commit message'),
  'tree?': CommitMetaSchema,
  'url?': type('string.url').describe('URL is the API URL for the commit'),
  'verification?': PayloadCommitVerificationSchema,
}).configure({ ref: 'RepoCommit' })

export type RepoCommit = typeof RepoCommitSchema.infer

export const CommitAffectedFilesSchema = type({
  'filename?': type('string').describe('Filename is the path of the affected file'),
  'status?': type('string').describe(
    'Status indicates how the file was affected (added, modified, deleted)',
  ),
})
  .describe('CommitAffectedFiles store information about files affected by the commit')
  .configure({ ref: 'CommitAffectedFiles' })

export type CommitAffectedFiles = typeof CommitAffectedFilesSchema.infer

export const CommitStatsSchema = type({
  'additions?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Additions is the number of lines added'),
  'deletions?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Deletions is the number of lines deleted'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total is the total number of lines changed'),
})
  .describe('CommitStats is statistics for a RepoCommit')
  .configure({ ref: 'CommitStats' })

export type CommitStats = typeof CommitStatsSchema.infer

export const CommitSchema = type({
  'author?': UserSchema,
  'commit?': RepoCommitSchema,
  'committer?': UserSchema,
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Created is the time when the commit was created'),
  'files?': type(CommitAffectedFilesSchema)
    .array()
    .describe('Files contains information about files affected by the commit'),
  'html_url?': type('string.url').describe('HTMLURL is the web URL for viewing the commit'),
  'parents?': type(CommitMetaSchema)
    .array()
    .describe('Parents contains the parent commit information'),
  'sha?': type('string').describe('SHA is the commit SHA hash'),
  'stats?': CommitStatsSchema,
  'url?': type('string.url').describe('URL is the API URL for the commit'),
}).configure({ ref: 'Commit' })

export type Commit = typeof CommitSchema.infer

export const CompareSchema = type({
  'commits?': type(CommitSchema).array(),
  'total_commits?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'Compare' })

export type Compare = typeof CompareSchema.infer

export const FileLinksResponseSchema = type({
  'git?': type('string').describe('GitURL is the Git API URL for this file'),
  'html?': type('string').describe('HTMLURL is the web URL for this file'),
  'self?': type('string').describe('Self is the API URL for this file'),
})
  .describe("FileLinksResponse contains the links for a repo's file")
  .configure({ ref: 'FileLinksResponse' })

export type FileLinksResponse = typeof FileLinksResponseSchema.infer

export const ContentsResponseSchema = type({
  '_links?': FileLinksResponseSchema,
  'content?': type('string').describe(
    '`content` is populated when `type` is `file`, otherwise null',
  ),
  'download_url?': type('string.url').describe(
    'DownloadURL is the direct download URL for this file',
  ),
  'encoding?': type('string').describe(
    '`encoding` is populated when `type` is `file`, otherwise null',
  ),
  'git_url?': type('string.url').describe('GitURL is the Git API URL for this blob or tree'),
  'html_url?': type('string.url').describe('HTMLURL is the web URL for this file or directory'),
  'last_author_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_commit_message?': type('string').describe(
    'LastCommitMessage is the message of the last commit that affected this file',
  ),
  'last_commit_sha?': type('string').describe(
    'LastCommitSHA is the SHA of the last commit that affected this file',
  ),
  'last_committer_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lfs_oid?': type('string').describe(
    'LfsOid is the Git LFS object ID if this file is stored in LFS',
  ),
  'lfs_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('LfsSize is the file size if this file is stored in LFS'),
  'mode?': type('string').describe(
    '`mode` is the Git file mode as an octal string, e.g. `100644` (regular), `100755` (executable), `120000` (symlink), `160000` (submodule)',
  ),
  'name?': type('string').describe('Name is the file or directory name'),
  'path?': type('string').describe('Path is the full path to the file or directory'),
  'sha?': type('string').describe('SHA is the Git blob or tree SHA'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Size is the file size in bytes'),
  'submodule_git_url?': type('string.url').describe(
    '`submodule_git_url` is populated when `type` is `submodule`, otherwise null',
  ),
  'target?': type('string').describe(
    '`target` is populated when `type` is `symlink`, otherwise null',
  ),
  'type?': type('string').describe('`type` will be `file`, `dir`, `symlink`, or `submodule`'),
  'url?': type('string.url').describe('URL is the API URL for this file or directory'),
})
  .describe(
    "ContentsResponse contains information about a repo's entry's (dir, file, symlink, submodule) metadata and content",
  )
  .configure({ ref: 'ContentsResponse' })

export type ContentsResponse = typeof ContentsResponseSchema.infer

export const ContentsExtResponseSchema = type({
  'dir_contents?': type(ContentsResponseSchema)
    .array()
    .describe('DirContents contains directory listing when the path represents a directory'),
  'file_contents?': ContentsResponseSchema,
}).configure({ ref: 'ContentsExtResponse' })

export type ContentsExtResponse = typeof ContentsExtResponseSchema.infer

export const CreateAccessTokenOptionSchema = type({ name: 'string', 'scopes?': 'string[]' })
  .describe('CreateAccessTokenOption options when create access token')
  .configure({ ref: 'CreateAccessTokenOption' })

export type CreateAccessTokenOption = typeof CreateAccessTokenOptionSchema.infer

export const CreateActionWorkflowDispatchSchema = type({
  'inputs?': type({ '[string]': 'string' }),
  ref: 'string',
})
  .describe(
    'CreateActionWorkflowDispatch represents the payload for triggering a workflow dispatch event',
  )
  .configure({ ref: 'CreateActionWorkflowDispatch' })

export type CreateActionWorkflowDispatch = typeof CreateActionWorkflowDispatchSchema.infer

export const CreateBranchProtectionOptionSchema = type({
  'approvals_whitelist_teams?': 'string[]',
  'approvals_whitelist_username?': 'string[]',
  'block_admin_merge_override?': 'boolean',
  'block_on_codeowner_reviews?': 'boolean',
  'block_on_official_review_requests?': 'boolean',
  'block_on_outdated_branch?': 'boolean',
  'block_on_rejected_reviews?': 'boolean',
  'branch_name?': 'string',
  'bypass_allowlist_teams?': 'string[]',
  'bypass_allowlist_usernames?': 'string[]',
  'deletion_allowlist_teams?': 'string[]',
  'deletion_allowlist_usernames?': 'string[]',
  'dismiss_stale_approvals?': 'boolean',
  'enable_approvals_whitelist?': 'boolean',
  'enable_bypass_allowlist?': 'boolean',
  'enable_deletion?': 'boolean',
  'enable_deletion_allowlist?': 'boolean',
  'enable_force_push?': 'boolean',
  'enable_force_push_allowlist?': type('boolean').describe(
    'EnableForcePushAllowlist only takes effect when enable_force_push is true',
  ),
  'enable_merge_whitelist?': 'boolean',
  'enable_push?': 'boolean',
  'enable_push_whitelist?': 'boolean',
  'enable_status_check?': 'boolean',
  'force_push_allowlist_deploy_keys?': 'boolean',
  'force_push_allowlist_teams?': 'string[]',
  'force_push_allowlist_usernames?': 'string[]',
  'ignore_stale_approvals?': 'boolean',
  'merge_queue?': BranchProtectionMergeQueueOptionSchema,
  'merge_whitelist_teams?': 'string[]',
  'merge_whitelist_usernames?': 'string[]',
  'priority?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'protected_file_patterns?': 'string',
  'push_whitelist_deploy_keys?': 'boolean',
  'push_whitelist_teams?': 'string[]',
  'push_whitelist_usernames?': 'string[]',
  'require_merge_queue?': 'boolean',
  'require_signed_commits?': 'boolean',
  'required_approvals?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'rule_name?': 'string',
  'status_check_contexts?': 'string[]',
  'unprotected_file_patterns?': 'string',
})
  .describe('CreateBranchProtectionOption options for creating a branch protection')
  .configure({ ref: 'CreateBranchProtectionOption' })

export type CreateBranchProtectionOption = typeof CreateBranchProtectionOptionSchema.infer

export const CreateBranchRepoOptionSchema = type({
  new_branch_name: type('string').describe('Name of the branch to create'),
  'old_branch_name?': type('string').describe('Name of the old branch to create from'),
  'old_ref_name?': type('string').describe('Name of the old branch/tag/commit to create from'),
})
  .describe('CreateBranchRepoOption options when creating a branch in a repository')
  .configure({ ref: 'CreateBranchRepoOption' })

export type CreateBranchRepoOption = typeof CreateBranchRepoOptionSchema.infer

export const CreateDeployKeyTokenOptionSchema = type({
  'read_only?': type('boolean').describe(
    'Describe if the token has only read access or read/write',
  ),
  title: type('string').describe('Title of the token to add'),
}).configure({ ref: 'CreateDeployKeyTokenOption' })

export type CreateDeployKeyTokenOption = typeof CreateDeployKeyTokenOptionSchema.infer

export const CreateEmailOptionSchema = type({
  'emails?': type('string[]').describe('email addresses to add'),
})
  .describe('CreateEmailOption options when creating email addresses')
  .configure({ ref: 'CreateEmailOption' })

export type CreateEmailOption = typeof CreateEmailOptionSchema.infer

export const CreateFileOptionsSchema = type({
  'author?': IdentitySchema,
  'branch?': type('string').describe(
    'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
  ),
  'committer?': IdentitySchema,
  content: type('string').describe('content must be base64 encoded'),
  'dates?': CommitDateOptionsSchema,
  'force_push?': type('boolean').describe(
    'force_push (optional) will do a force-push if the new branch already exists',
  ),
  'message?': type('string').describe(
    'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
  ),
  'new_branch?': type('string').describe(
    'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
  ),
  'signoff?': type('boolean').describe(
    'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
  ),
})
  .describe(
    'CreateFileOptions options for creating a file\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
  )
  .configure({ ref: 'CreateFileOptions' })

export type CreateFileOptions = typeof CreateFileOptionsSchema.infer

export const CreateForkOptionSchema = type({
  'name?': type('string').describe('name of the forked repository'),
  'organization?': type('string').describe('organization name, if forking into an organization'),
})
  .describe('CreateForkOption options for creating a fork')
  .configure({ ref: 'CreateForkOption' })

export type CreateForkOption = typeof CreateForkOptionSchema.infer

export const CreateGPGKeyOptionSchema = type({
  armored_public_key: type('string').describe('An armored GPG key to add'),
  'armored_signature?': type('string').describe('An optional armored signature for the GPG key'),
})
  .describe('CreateGPGKeyOption options create user GPG key')
  .configure({ ref: 'CreateGPGKeyOption' })

export type CreateGPGKeyOption = typeof CreateGPGKeyOptionSchema.infer

export const CreateHookOptionConfigSchema = type({ '[string]': 'string' })
  .describe(
    'CreateHookOptionConfig has all config options in it\nrequired are "content_type" and "url" Required',
  )
  .configure({ ref: 'CreateHookOptionConfig' })

export type CreateHookOptionConfig = typeof CreateHookOptionConfigSchema.infer

export const CreateHookOptionSchema = type({
  'active?': type('boolean').describe('Whether the webhook should be active upon creation'),
  'authorization_header?': type('string').describe(
    'Authorization header to include in webhook requests',
  ),
  'branch_filter?': type('string').describe(
    'Branch filter pattern to determine which branches trigger the webhook',
  ),
  config: CreateHookOptionConfigSchema,
  'events?': type('string[]').describe('List of events that will trigger this webhook'),
  'name?': type('string').describe('Optional human-readable name for the webhook'),
  type: type(
    "'dingtalk' | 'discord' | 'gitea' | 'gogs' | 'msteams' | 'slack' | 'telegram' | 'feishu' | 'wechatwork' | 'packagist'",
  ).describe('The type of the webhook to create'),
})
  .describe('CreateHookOption options when create a hook')
  .configure({ ref: 'CreateHookOption' })

export type CreateHookOption = typeof CreateHookOptionSchema.infer

export const CreateIssueCommentOptionSchema = type({
  body: type('string').describe('Body is the comment text content'),
})
  .describe('CreateIssueCommentOption options for creating a comment on an issue')
  .configure({ ref: 'CreateIssueCommentOption' })

export type CreateIssueCommentOption = typeof CreateIssueCommentOptionSchema.infer

export const CreateIssueOptionSchema = type({
  'assignee?': type('string').describe('deprecated'),
  'assignees?': 'string[]',
  'body?': 'string',
  'closed?': 'boolean',
  'due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'labels?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('list of label ids'),
  'milestone?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('milestone id'),
  'projects?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('list of project ids'),
  'ref?': 'string',
  title: 'string',
})
  .describe('CreateIssueOption options to create one issue')
  .configure({ ref: 'CreateIssueOption' })

export type CreateIssueOption = typeof CreateIssueOptionSchema.infer

export const CreateKeyOptionSchema = type({
  key: type('string').describe('An armored SSH key to add'),
  'read_only?': type('boolean').describe('Describe if the key has only read access or read/write'),
  title: type('string').describe('Title of the key to add'),
}).configure({ ref: 'CreateKeyOption' })

export type CreateKeyOption = typeof CreateKeyOptionSchema.infer

export const CreateLabelOptionSchema = type({
  color: 'string',
  'description?': type('string').describe(
    "Description provides additional context about the label's purpose",
  ),
  'exclusive?': 'boolean',
  'is_archived?': 'boolean',
  name: type('string').describe('Name is the display name for the new label'),
})
  .describe('CreateLabelOption options for creating a label')
  .configure({ ref: 'CreateLabelOption' })

export type CreateLabelOption = typeof CreateLabelOptionSchema.infer

export const StateTypeSchema = type("'open' | 'closed'").configure({ ref: 'StateType' })

export type StateType = typeof StateTypeSchema.infer

export const CreateMilestoneOptionSchema = type({
  'description?': type('string').describe('Description provides details about the milestone'),
  'due_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Deadline is the due date for the milestone'),
  'state?': StateTypeSchema.describe('State indicates the initial state of the milestone'),
  'title?': type('string').describe('Title is the title of the new milestone'),
})
  .describe('CreateMilestoneOption options for creating a milestone')
  .configure({ ref: 'CreateMilestoneOption' })

export type CreateMilestoneOption = typeof CreateMilestoneOptionSchema.infer

export const CreateOAuth2ApplicationOptionsSchema = type({
  'confidential_client?': type('boolean').describe('Whether the client is confidential'),
  'name?': type('string').describe('The name of the OAuth2 application'),
  'redirect_uris?': type('string[]').describe('The list of allowed redirect URIs'),
  'skip_secondary_authorization?': type('boolean').describe(
    'Whether to skip secondary authorization',
  ),
})
  .describe('CreateOAuth2ApplicationOptions holds options to create an oauth2 application')
  .configure({ ref: 'CreateOAuth2ApplicationOptions' })

export type CreateOAuth2ApplicationOptions = typeof CreateOAuth2ApplicationOptionsSchema.infer

export const CreateOrUpdateSecretOptionSchema = type({
  data: type('string').describe('Data of the secret to update'),
  'description?': type('string').describe('Description of the secret to update'),
})
  .describe('CreateOrUpdateSecretOption options when creating or updating secret')
  .configure({ ref: 'CreateOrUpdateSecretOption' })

export type CreateOrUpdateSecretOption = typeof CreateOrUpdateSecretOptionSchema.infer

export const CreateOrgOptionSchema = type({
  'description?': type('string').describe('The description of the organization'),
  'email?': type('string').describe('The email address of the organization'),
  'full_name?': type('string').describe('The full display name of the organization'),
  'location?': type('string').describe('The location of the organization'),
  'repo_admin_change_team_access?': type('boolean').describe(
    'Whether repository administrators can change team access',
  ),
  username: type('string').describe('username of the organization'),
  'visibility?': VisibilityStringSchema.describe(
    'possible values are `public` (default), `limited` or `private`',
  ),
  'website?': type('string').describe('The website URL of the organization'),
})
  .describe('CreateOrgOption options for creating an organization')
  .configure({ ref: 'CreateOrgOption' })

export type CreateOrgOption = typeof CreateOrgOptionSchema.infer

export const CreateProjectColumnOptionSchema = type({
  'color?': type('string').describe('Column color in 6-digit hex format, e.g. #FF0000'),
  title: 'string',
})
  .describe('CreateProjectColumnOption represents options for creating a project column')
  .configure({ ref: 'CreateProjectColumnOption' })

export type CreateProjectColumnOption = typeof CreateProjectColumnOptionSchema.infer

export const CreateProjectOptionSchema = type({
  'card_type?': type('string').describe('Card type: "text_only" or "images_and_text"'),
  'description?': 'string',
  'template_type?': type('string').describe(
    'Template type: "none", "basic_kanban" or "bug_triage"',
  ),
  title: 'string',
})
  .describe('CreateProjectOption represents options for creating a project')
  .configure({ ref: 'CreateProjectOption' })

export type CreateProjectOption = typeof CreateProjectOptionSchema.infer

export const ProjectWorkflowActionsSchema = type({
  'add_label_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'column_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'issue_state?': type('string').describe('"close" or "reopen"'),
  'remove_label_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
})
  .describe('ProjectWorkflowActions describes what a project workflow does to a matching item')
  .configure({ ref: 'ProjectWorkflowActions' })

export type ProjectWorkflowActions = typeof ProjectWorkflowActionsSchema.infer

export const ProjectWorkflowFiltersSchema = type({
  'issue_type?': type('string').describe('"issue" or "pull_request", empty matches both'),
  'label_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('the item must have all of these labels'),
  'source_column_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('only for item_column_changed'),
  'target_column_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('only for item_column_changed'),
})
  .describe('ProjectWorkflowFilters restricts which items a project workflow runs for')
  .configure({ ref: 'ProjectWorkflowFilters' })

export type ProjectWorkflowFilters = typeof ProjectWorkflowFiltersSchema.infer

export const CreateProjectWorkflowOptionSchema = type({
  'actions?': ProjectWorkflowActionsSchema,
  'enabled?': type('boolean').describe('defaults to true'),
  event: 'string',
  'filters?': ProjectWorkflowFiltersSchema,
})
  .describe('CreateProjectWorkflowOption options for creating a project workflow')
  .configure({ ref: 'CreateProjectWorkflowOption' })

export type CreateProjectWorkflowOption = typeof CreateProjectWorkflowOptionSchema.infer

export const CreatePullRequestOptionSchema = type({
  'allow_maintainer_edit?': type('boolean').describe(
    'Whether maintainers can edit the pull request',
  ),
  'assignee?': type('string').describe('The primary assignee username'),
  'assignees?': type('string[]').describe('The list of assignee usernames'),
  'base?': type('string').describe('The base branch for the pull request'),
  'body?': type('string').describe('The description body of the pull request'),
  'due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'head?': type('string').describe(
    "The head branch for the pull request, it could be a branch name on the base repository or\na form like `<username>:<branch>` which refers to the user's fork repository's branch.",
  ),
  'labels?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('The list of label IDs to assign to the pull request'),
  'milestone?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The milestone ID to assign to the pull request'),
  'reviewers?': type('string[]').describe('The list of reviewer usernames'),
  'team_reviewers?': type('string[]').describe('The list of team reviewer names'),
  'title?': type('string').describe('The title of the pull request'),
})
  .describe('CreatePullRequestOption options when creating a pull request')
  .configure({ ref: 'CreatePullRequestOption' })

export type CreatePullRequestOption = typeof CreatePullRequestOptionSchema.infer

export const CreatePullReviewCommentSchema = type({
  'body?': 'string',
  'new_position?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('if comment to new file line or 0'),
  'old_position?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('if comment to old file line or 0'),
  path: type('string').describe('the tree path'),
})
  .describe('CreatePullReviewComment represent a review comment for creation api')
  .configure({ ref: 'CreatePullReviewComment' })

export type CreatePullReviewComment = typeof CreatePullReviewCommentSchema.infer

export const CreatePullReviewCommentReplyOptionsSchema = type({ 'body?': 'string' })
  .describe(
    'CreatePullReviewCommentReplyOptions are options to reply to a pull request review comment',
  )
  .configure({ ref: 'CreatePullReviewCommentReplyOptions' })

export type CreatePullReviewCommentReplyOptions =
  typeof CreatePullReviewCommentReplyOptionsSchema.infer

export const ReviewStateTypeSchema = type(
  "'APPROVED' | 'PENDING' | 'COMMENT' | 'REQUEST_CHANGES' | 'REQUEST_REVIEW'",
).configure({ ref: 'ReviewStateType' })

export type ReviewStateType = typeof ReviewStateTypeSchema.infer

export const CreatePullReviewOptionsSchema = type({
  'body?': 'string',
  'comments?': type(CreatePullReviewCommentSchema).array(),
  'commit_id?': 'string',
  'event?': ReviewStateTypeSchema,
})
  .describe('CreatePullReviewOptions are options to create a pull request review')
  .configure({ ref: 'CreatePullReviewOptions' })

export type CreatePullReviewOptions = typeof CreatePullReviewOptionsSchema.infer

export const CreatePushMirrorOptionSchema = type({
  'interval?': type('string').describe('The sync interval for automatic updates'),
  'remote_address?': type('string').describe('The remote repository URL to push to'),
  'remote_password?': type('string').describe(
    'The password for authentication with the remote repository',
  ),
  'remote_username?': type('string').describe(
    'The username for authentication with the remote repository',
  ),
  'sync_on_commit?': type('boolean').describe('Whether to sync on every commit'),
}).configure({ ref: 'CreatePushMirrorOption' })

export type CreatePushMirrorOption = typeof CreatePushMirrorOptionSchema.infer

export const MakeLatestSchema = type("'true' | 'false' | 'legacy'").configure({ ref: 'MakeLatest' })

export type MakeLatest = typeof MakeLatestSchema.infer

export const CreateReleaseOptionSchema = type({
  'body?': type('string').describe('The release notes or description'),
  'draft?': type('boolean').describe('Whether to create the release as a draft'),
  'make_latest?': MakeLatestSchema.describe(
    '"true" sets the release as the latest, "false" keeps the current latest, "legacy" returns to the newest stable release by date. If omitted, a newly published release becomes the latest only if it is the newest by date',
  ),
  'name?': type('string').describe('The display title of the release'),
  'prerelease?': type('boolean').describe('Whether to mark the release as a prerelease'),
  'tag_message?': type('string').describe('The message for the git tag'),
  tag_name: 'string',
  'target_commitish?': type('string').describe('The target commitish for the release'),
})
  .describe('CreateReleaseOption options when creating a release')
  .configure({ ref: 'CreateReleaseOption' })

export type CreateReleaseOption = typeof CreateReleaseOptionSchema.infer

export const CreateRepoOptionSchema = type({
  'auto_init?': type('boolean').describe('Whether the repository should be auto-initialized?'),
  'default_branch?': type('string').describe(
    'DefaultBranch of the repository (used when initializes and in template)',
  ),
  'description?': type('string').describe('Description of the repository to create'),
  'gitignores?': type('string').describe('Gitignores to use'),
  'issue_labels?': type('string').describe('Label-Set to use'),
  'license?': type('string').describe('License to use'),
  name: type('string').describe('Name of the repository to create'),
  'object_format_name?': ObjectFormatNameSchema.describe(
    'ObjectFormatName of the underlying git repository, empty string for default (sha1)',
  ),
  'private?': type('boolean').describe('Whether the repository is private'),
  'readme?': type('string').describe('Readme of the repository to create'),
  'template?': type('boolean').describe('Whether the repository is template'),
  'trust_model?': type(
    "'default' | 'collaborator' | 'committer' | 'collaboratorcommitter'",
  ).describe('TrustModel of the repository'),
})
  .describe('CreateRepoOption options when creating repository')
  .configure({ ref: 'CreateRepoOption' })

export type CreateRepoOption = typeof CreateRepoOptionSchema.infer

export const CreateStatusOptionSchema = type({
  'context?': type('string').describe('Context is the unique context identifier for the status'),
  'description?': type('string').describe('Description provides a brief description of the status'),
  'state?': CommitStatusStateSchema.describe(
    'State represents the status state to set (pending, running, success, error, failure, warning, skipped)',
  ),
  'target_url?': type('string.url').describe('TargetURL is the URL to link to for more details'),
})
  .describe(
    'CreateStatusOption holds the information needed to create a new CommitStatus for a Commit',
  )
  .configure({ ref: 'CreateStatusOption' })

export type CreateStatusOption = typeof CreateStatusOptionSchema.infer

export const CreateTagOptionSchema = type({
  'message?': type('string').describe('The message to associate with the tag'),
  tag_name: type('string').describe('The name of the tag to create'),
  'target?': type('string').describe('The target commit SHA or branch name for the tag'),
})
  .describe('CreateTagOption options when creating a tag')
  .configure({ ref: 'CreateTagOption' })

export type CreateTagOption = typeof CreateTagOptionSchema.infer

export const CreateTagProtectionOptionSchema = type({
  'name_pattern?': type('string').describe('The pattern to match tag names for protection'),
  'whitelist_teams?': type('string[]').describe(
    'List of team names allowed to create/delete protected tags',
  ),
  'whitelist_usernames?': type('string[]').describe(
    'List of usernames allowed to create/delete protected tags',
  ),
})
  .describe('CreateTagProtectionOption options for creating a tag protection')
  .configure({ ref: 'CreateTagProtectionOption' })

export type CreateTagProtectionOption = typeof CreateTagProtectionOptionSchema.infer

export const CreateTeamOptionSchema = type({
  'can_create_org_repo?': type('boolean').describe(
    'Whether the team can create repositories in the organization',
  ),
  'description?': type('string').describe('The description of the team'),
  'includes_all_repositories?': type('boolean').describe(
    'Whether the team has access to all repositories in the organization',
  ),
  name: 'string',
  'permission?': RepoWritePermissionSchema.describe(
    'All units have this permission (read/write/admin)',
  ),
  'units?': type('string[]').describe(
    'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
  ),
  'units_map?': type({ '[string]': 'string' }),
  'visibility?': TeamVisibilitySchema.describe(
    'Team visibility within the organization. Defaults to the instance\'s default team visibility, "private" unless configured.',
  ),
})
  .describe('CreateTeamOption options for creating a team')
  .configure({ ref: 'CreateTeamOption' })

export type CreateTeamOption = typeof CreateTeamOptionSchema.infer

export const CreateUserOptionSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'For explicitly setting the user creation timestamp. Useful when users are\nmigrated from other systems. When omitted, the user\'s creation timestamp\nwill be set to "now".',
  ),
  email: 'string',
  'full_name?': type('string').describe('The full display name of the user'),
  'login_name?': type('string').describe(
    'identifier of the user, provided by the external authenticator (if configured)',
  ),
  'must_change_password?': type('boolean').describe(
    'Whether the user must change password on first login',
  ),
  'password?': type('string').describe('The plain text password for the user'),
  'restricted?': type('boolean').describe('Whether the user has restricted access privileges'),
  'send_notify?': type('boolean').describe(
    'Whether to send welcome notification email to the user',
  ),
  'source_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The authentication source ID to associate with the user'),
  username: type('string').describe('username of the user'),
  'visibility?': VisibilityStringSchema.describe(
    'User visibility level: public, limited, or private',
  ),
})
  .describe('CreateUserOption create user options')
  .configure({ ref: 'CreateUserOption' })

export type CreateUserOption = typeof CreateUserOptionSchema.infer

export const CreateVariableOptionSchema = type({
  'description?': type('string').describe('Description of the variable to create'),
  value: type('string').describe('Value of the variable to create'),
})
  .describe('CreateVariableOption the option when creating variable')
  .configure({ ref: 'CreateVariableOption' })

export type CreateVariableOption = typeof CreateVariableOptionSchema.infer

export const CreateWikiPageOptionsSchema = type({
  'content_base64?': type('string').describe('content must be base64 encoded'),
  'message?': type('string').describe('optional commit message summarizing the change'),
  'title?': type('string').describe('page title. leave empty to keep unchanged'),
})
  .describe('CreateWikiPageOptions form for creating wiki')
  .configure({ ref: 'CreateWikiPageOptions' })

export type CreateWikiPageOptions = typeof CreateWikiPageOptionsSchema.infer

export const CronSchema = type({
  'exec_times?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total number of times this cron task has been executed'),
  'name?': type('string').describe('The name of the cron task'),
  'next?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The next scheduled execution time'),
  'prev?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The previous execution time'),
  'schedule?': type('string').describe('The cron schedule expression (e.g., "0 0 * * *")'),
})
  .describe('Cron represents a Cron task')
  .configure({ ref: 'Cron' })

export type Cron = typeof CronSchema.infer

export const UserMetaSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier of the user'),
  'login?': type('string').describe('The username of the user'),
}).configure({ ref: 'UserMeta' })

export type UserMeta = typeof UserMetaSchema.infer

export const CurrentAccessTokenSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the token was created'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier of the access token'),
  'last_used_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the token was last used'),
  'name?': type('string').describe('The name of the access token'),
  'scopes?': type('string[]').describe('The scopes granted to this access token'),
  'user?': UserMetaSchema,
}).configure({ ref: 'CurrentAccessToken' })

export type CurrentAccessToken = typeof CurrentAccessTokenSchema.infer

export const DeleteEmailOptionSchema = type({
  'emails?': type('string[]').describe('email addresses to delete'),
})
  .describe('DeleteEmailOption options when deleting email addresses')
  .configure({ ref: 'DeleteEmailOption' })

export type DeleteEmailOption = typeof DeleteEmailOptionSchema.infer

export const DeleteFileOptionsSchema = type({
  'author?': IdentitySchema,
  'branch?': type('string').describe(
    'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
  ),
  'committer?': IdentitySchema,
  'dates?': CommitDateOptionsSchema,
  'force_push?': type('boolean').describe(
    'force_push (optional) will do a force-push if the new branch already exists',
  ),
  'message?': type('string').describe(
    'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
  ),
  'new_branch?': type('string').describe(
    'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
  ),
  sha: type('string').describe('the blob ID (SHA) for the file to delete'),
  'signoff?': type('boolean').describe(
    'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
  ),
})
  .describe(
    'DeleteFileOptions options for deleting a file\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
  )
  .configure({ ref: 'DeleteFileOptions' })

export type DeleteFileOptions = typeof DeleteFileOptionsSchema.infer

export const DeployKeySchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Created is the time when the deploy-key was added'),
  'fingerprint?': type('string').describe("Fingerprint is the key's fingerprint"),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID is the unique identifier for the deploy-key'),
  'key?': type('string').describe('Key contains the actual SSH key content'),
  'key_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('KeyID is the associated public key ID'),
  'key_type?': type("'ssh' | 'token'").describe(
    'Type tells whether the key authenticates over SSH or with a token over HTTPS',
  ),
  'read_only?': type('boolean').describe('ReadOnly indicates if the key has read-only access'),
  'repository?': RepositorySchema,
  'title?': type('string').describe('Title is the human-readable name for the key'),
  'token?': type('string').describe(
    'Token is the plaintext token of an HTTPS key, only returned when it is created',
  ),
  'url?': type('string.url').describe('URL is the API URL for this deploy-key'),
}).configure({ ref: 'DeployKey' })

export type DeployKey = typeof DeployKeySchema.infer

export const DismissPullReviewOptionsSchema = type({ 'message?': 'string', 'priors?': 'boolean' })
  .describe('DismissPullReviewOptions are options to dismiss a pull request review')
  .configure({ ref: 'DismissPullReviewOptions' })

export type DismissPullReviewOptions = typeof DismissPullReviewOptionsSchema.infer

export const EditActionRunnerOptionSchema = type({ disabled: 'boolean' }).configure({
  ref: 'EditActionRunnerOption',
})

export type EditActionRunnerOption = typeof EditActionRunnerOptionSchema.infer

export const EditAttachmentOptionsSchema = type({
  'name?': type('string').describe('Name is the new filename for the attachment'),
})
  .describe('EditAttachmentOptions options for editing attachments')
  .configure({ ref: 'EditAttachmentOptions' })

export type EditAttachmentOptions = typeof EditAttachmentOptionsSchema.infer

export const EditBranchProtectionOptionSchema = type({
  'approvals_whitelist_teams?': 'string[]',
  'approvals_whitelist_username?': 'string[]',
  'block_admin_merge_override?': 'boolean',
  'block_on_codeowner_reviews?': 'boolean',
  'block_on_official_review_requests?': 'boolean',
  'block_on_outdated_branch?': 'boolean',
  'block_on_rejected_reviews?': 'boolean',
  'bypass_allowlist_teams?': 'string[]',
  'bypass_allowlist_usernames?': 'string[]',
  'deletion_allowlist_teams?': 'string[]',
  'deletion_allowlist_usernames?': 'string[]',
  'dismiss_stale_approvals?': 'boolean',
  'enable_approvals_whitelist?': 'boolean',
  'enable_bypass_allowlist?': 'boolean',
  'enable_deletion?': 'boolean',
  'enable_deletion_allowlist?': 'boolean',
  'enable_force_push?': 'boolean',
  'enable_force_push_allowlist?': 'boolean',
  'enable_merge_whitelist?': 'boolean',
  'enable_push?': 'boolean',
  'enable_push_whitelist?': 'boolean',
  'enable_status_check?': 'boolean',
  'force_push_allowlist_deploy_keys?': 'boolean',
  'force_push_allowlist_teams?': 'string[]',
  'force_push_allowlist_usernames?': 'string[]',
  'ignore_stale_approvals?': 'boolean',
  'merge_queue?': BranchProtectionMergeQueueOptionSchema,
  'merge_whitelist_teams?': 'string[]',
  'merge_whitelist_usernames?': 'string[]',
  'priority?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'protected_file_patterns?': 'string',
  'push_whitelist_deploy_keys?': 'boolean',
  'push_whitelist_teams?': 'string[]',
  'push_whitelist_usernames?': 'string[]',
  'require_merge_queue?': 'boolean',
  'require_signed_commits?': 'boolean',
  'required_approvals?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'status_check_contexts?': 'string[]',
  'unprotected_file_patterns?': 'string',
})
  .describe('EditBranchProtectionOption options for editing a branch protection')
  .configure({ ref: 'EditBranchProtectionOption' })

export type EditBranchProtectionOption = typeof EditBranchProtectionOptionSchema.infer

export const EditDeadlineOptionSchema = type({
  'due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Deadline is the updated due date for the issue or pull request, use null or empty string to remove the deadline',
  ),
})
  .describe('EditDeadlineOption options for editing a deadline')
  .configure({ ref: 'EditDeadlineOption' })

export type EditDeadlineOption = typeof EditDeadlineOptionSchema.infer

export const EditGitHookOptionSchema = type({
  'content?': type('string').describe('Content is the new script content for the hook'),
})
  .describe('EditGitHookOption options when modifying one Git hook')
  .configure({ ref: 'EditGitHookOption' })

export type EditGitHookOption = typeof EditGitHookOptionSchema.infer

export const EditHookOptionSchema = type({
  'active?': type('boolean').describe('Whether the webhook is active and will be triggered'),
  'authorization_header?': type('string').describe(
    'Authorization header to include in webhook requests, omitted keeps the current value unless the url changes',
  ),
  'branch_filter?': type('string').describe(
    'Branch filter pattern to determine which branches trigger the webhook, omitted keeps the current value',
  ),
  'config?': type({ '[string]': 'string' }).describe('Configuration settings for the webhook'),
  'events?': type('string[]').describe(
    'List of events that trigger this webhook, omitted or empty keeps the current events',
  ),
  'name?': type('string').describe('Optional human-readable name'),
})
  .describe('EditHookOption options when modify one hook')
  .configure({ ref: 'EditHookOption' })

export type EditHookOption = typeof EditHookOptionSchema.infer

export const EditIssueCommentOptionSchema = type({
  body: type('string').describe('Body is the updated comment text content'),
})
  .describe('EditIssueCommentOption options for editing a comment')
  .configure({ ref: 'EditIssueCommentOption' })

export type EditIssueCommentOption = typeof EditIssueCommentOptionSchema.infer

export const EditIssueOptionSchema = type({
  'assignee?': type('string').describe('deprecated'),
  'assignees?': 'string[]',
  'body?': 'string',
  'content_version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The current version of the issue content to detect conflicts during editing'),
  'due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Deadline is the updated due date for the issue, use null or empty string to remove the deadline',
  ),
  'milestone?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'projects?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('list of project ids to set (replaces existing projects)'),
  'ref?': 'string',
  'state?': 'string',
  'title?': 'string',
  'unset_due_date?': 'boolean',
})
  .describe('EditIssueOption options for editing an issue')
  .configure({ ref: 'EditIssueOption' })

export type EditIssueOption = typeof EditIssueOptionSchema.infer

export const EditLabelOptionSchema = type({
  'color?': 'string',
  'description?': type('string').describe(
    "Description provides additional context about the label's purpose",
  ),
  'exclusive?': 'boolean',
  'is_archived?': 'boolean',
  'name?': type('string').describe('Name is the new display name for the label'),
})
  .describe('EditLabelOption options for editing a label')
  .configure({ ref: 'EditLabelOption' })

export type EditLabelOption = typeof EditLabelOptionSchema.infer

export const EditMilestoneOptionSchema = type({
  'description?': type('string').describe(
    'Description provides updated details about the milestone',
  ),
  'due_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Deadline is the due date for the milestone, use null or empty string to remove the deadline',
  ),
  'state?': StateTypeSchema.describe('State indicates the updated state of the milestone'),
  'title?': type('string').describe('Title is the updated title of the milestone'),
})
  .describe('EditMilestoneOption options for editing a milestone')
  .configure({ ref: 'EditMilestoneOption' })

export type EditMilestoneOption = typeof EditMilestoneOptionSchema.infer

export const EditOrgOptionSchema = type({
  'description?': type('string').describe('The description of the organization'),
  'email?': type('string').describe(
    'The email address of the organization; use empty string to clear',
  ),
  'full_name?': type('string').describe('The full display name of the organization'),
  'location?': type('string').describe('The location of the organization'),
  'repo_admin_change_team_access?': type('boolean').describe(
    'Whether repository administrators can change team access',
  ),
  'visibility?': VisibilityStringSchema.describe(
    'possible values are `public`, `limited` or `private`',
  ),
  'website?': type('string').describe('The website URL of the organization'),
})
  .describe('EditOrgOption options for editing an organization')
  .configure({ ref: 'EditOrgOption' })

export type EditOrgOption = typeof EditOrgOptionSchema.infer

export const EditProjectColumnOptionSchema = type({
  'color?': type('string').describe('Column color in 6-digit hex format, e.g. #FF0000'),
  'sorting?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Position of the column within the project, between -128 and 127'),
  'title?': 'string',
})
  .describe('EditProjectColumnOption represents options for editing a project column')
  .configure({ ref: 'EditProjectColumnOption' })

export type EditProjectColumnOption = typeof EditProjectColumnOptionSchema.infer

export const EditProjectOptionSchema = type({
  'card_type?': type('string').describe('Card type: "text_only" or "images_and_text"'),
  'description?': 'string',
  'state?': StateTypeSchema,
  'title?': 'string',
})
  .describe('EditProjectOption represents options for editing a project')
  .configure({ ref: 'EditProjectOption' })

export type EditProjectOption = typeof EditProjectOptionSchema.infer

export const EditProjectWorkflowOptionSchema = type({
  'actions?': ProjectWorkflowActionsSchema,
  'enabled?': 'boolean',
  'filters?': ProjectWorkflowFiltersSchema,
})
  .describe(
    'EditProjectWorkflowOption options for editing a project workflow, omitted fields are left unchanged',
  )
  .configure({ ref: 'EditProjectWorkflowOption' })

export type EditProjectWorkflowOption = typeof EditProjectWorkflowOptionSchema.infer

export const EditPullRequestOptionSchema = type({
  'allow_maintainer_edit?': type('boolean').describe('Whether to allow maintainer edits'),
  'assignee?': type('string').describe('The new primary assignee username'),
  'assignees?': type('string[]').describe('The new list of assignee usernames'),
  'base?': type('string').describe('The new base branch for the pull request'),
  'body?': type('string').describe('The new description body for the pull request'),
  'content_version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The current version of the pull request content to detect conflicts during editing'),
  'due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Deadline is the updated due date for the pull request, use null or empty string to remove the deadline',
  ),
  'labels?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('The new list of label IDs for the pull request'),
  'milestone?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The new milestone ID for the pull request'),
  'state?': type('string').describe('The new state for the pull request'),
  'title?': type('string').describe('The new title for the pull request'),
  'unset_due_date?': type('boolean').describe('Whether to remove the current deadline'),
})
  .describe('EditPullRequestOption options when modify pull request')
  .configure({ ref: 'EditPullRequestOption' })

export type EditPullRequestOption = typeof EditPullRequestOptionSchema.infer

export const EditReactionOptionSchema = type({
  'content?': type('string').describe('The reaction content (e.g., emoji or reaction type)'),
})
  .describe('EditReactionOption contain the reaction type')
  .configure({ ref: 'EditReactionOption' })

export type EditReactionOption = typeof EditReactionOptionSchema.infer

export const EditReleaseOptionSchema = type({
  'body?': type('string').describe('The new release notes or description'),
  'draft?': type('boolean').describe('Whether to change the draft status'),
  'make_latest?': MakeLatestSchema.describe(
    '"true" sets the release as the latest, "false" keeps the current latest, "legacy" returns to the newest stable release by date. If omitted, a newly published release becomes the latest only if it is the newest by date',
  ),
  'name?': type('string').describe('The new display title of the release'),
  'prerelease?': type('boolean').describe('Whether to change the prerelease status'),
  'tag_name?': type('string').describe('The new name of the git tag'),
  'target_commitish?': type('string').describe('The new target commitish for the release'),
})
  .describe('EditReleaseOption options when editing a release')
  .configure({ ref: 'EditReleaseOption' })

export type EditReleaseOption = typeof EditReleaseOptionSchema.infer

export const EditRepoOptionSchema = type({
  'allow_fast_forward_only_merge?': type('boolean').describe(
    'either `true` to allow fast-forward-only merging pull requests, or `false` to prevent fast-forward-only merging.',
  ),
  'allow_manual_merge?': type('boolean').describe(
    'either `true` to allow mark pr as merged manually, or `false` to prevent it.',
  ),
  'allow_merge_commits?': type('boolean').describe(
    'either `true` to allow merging pull requests with a merge commit, or `false` to prevent merging pull requests with merge commits.',
  ),
  'allow_merge_update?': type('boolean').describe(
    'either `true` to allow updating pull request branch by merge, or `false` to prevent it.',
  ),
  'allow_rebase?': type('boolean').describe(
    'either `true` to allow rebase-merging pull requests, or `false` to prevent rebase-merging.',
  ),
  'allow_rebase_explicit?': type('boolean').describe(
    'either `true` to allow rebase with explicit merge commits (--no-ff), or `false` to prevent rebase with explicit merge commits.',
  ),
  'allow_rebase_update?': type('boolean').describe(
    'either `true` to allow updating pull request branch by rebase, or `false` to prevent it.',
  ),
  'allow_squash_merge?': type('boolean').describe(
    'either `true` to allow squash-merging pull requests, or `false` to prevent squash-merging.',
  ),
  'archived?': type('boolean').describe('set to `true` to archive this repository.'),
  'autodetect_manual_merge?': type('boolean').describe(
    'either `true` to enable AutodetectManualMerge, or `false` to prevent it. Note: In some special cases, misjudgments can occur.',
  ),
  'default_allow_maintainer_edit?': type('boolean').describe(
    'set to `true` to allow edits from maintainers by default',
  ),
  'default_branch?': type('string').describe('sets the default branch for this repository.'),
  'default_delete_branch_after_merge?': type('boolean').describe(
    'set to `true` to delete pr branch after merge by default',
  ),
  'default_merge_style?': type('string').describe(
    'set to a merge style to be used by this repository: "merge", "rebase", "rebase-merge", "squash", or "fast-forward-only".',
  ),
  'default_update_style?': type('string').describe(
    'set to an update style to be used by this repository: "merge" or "rebase".',
  ),
  'description?': type('string').describe('a short description of the repository.'),
  'enable_prune?': type('boolean').describe(
    'enable prune - remove obsolete remote-tracking references when mirroring',
  ),
  'external_tracker?': ExternalTrackerSchema,
  'external_wiki?': ExternalWikiSchema,
  'has_actions?': type('boolean').describe(
    'either `true` to enable actions unit, or `false` to disable them.',
  ),
  'has_code?': type('boolean').describe(
    'either `true` to enable code for this repository or `false` to disable it.',
  ),
  'has_issues?': type('boolean').describe(
    'either `true` to enable issues for this repository or `false` to disable them.',
  ),
  'has_packages?': type('boolean').describe(
    'either `true` to enable packages unit, or `false` to disable them.',
  ),
  'has_projects?': type('boolean').describe(
    'either `true` to enable project unit, or `false` to disable them.',
  ),
  'has_pull_requests?': type('boolean').describe(
    'either `true` to allow pull requests, or `false` to prevent pull request.',
  ),
  'has_releases?': type('boolean').describe(
    'either `true` to enable releases unit, or `false` to disable them.',
  ),
  'has_wiki?': type('boolean').describe(
    'either `true` to enable the wiki for this repository or `false` to disable it.',
  ),
  'ignore_whitespace_conflicts?': type('boolean').describe(
    'either `true` to ignore whitespace for conflicts, or `false` to not ignore whitespace.',
  ),
  'internal_tracker?': InternalTrackerSchema,
  'mirror_interval?': type('string').describe(
    'set to a string like `8h30m0s` to set the mirror interval time',
  ),
  'mirror_password?': type('string').describe(
    'authentication password for the remote repository (mirrors)',
  ),
  'mirror_token?': type('string').describe(
    'authentication token for the remote repository (mirrors)',
  ),
  'mirror_username?': type('string').describe(
    'authentication username for the remote repository (mirrors)',
  ),
  'name?': type('string').describe('name of the repository'),
  'private?': type('boolean').describe(
    'either `true` to make the repository private or `false` to make it public.\nNote: you will get a 422 error if the organization restricts changing repository visibility to organization\nowners and a non-owner tries to change the value of private.',
  ),
  'projects_mode?': type('string').describe(
    '`repo` to only allow repo-level projects, `owner` to only allow owner projects, `all` to allow both.',
  ),
  'pull_requests_creation_restriction?': type('string').describe(
    'who is allowed to create pull requests: "reader" (default, any user with read access), "member" (must be a collaborator with read access) or "writer" (must be a collaborator with write access).',
  ),
  'squash_merge_commit_message?': type('string').describe(
    'set the default squash merge commit message body: "PR_BODY", "COMMIT_MESSAGES", or "BLANK".',
  ),
  'template?': type('boolean').describe(
    'either `true` to make this repository a template or `false` to make it a normal repository',
  ),
  'website?': type('string').describe('a URL with more information about the repository.'),
})
  .describe("EditRepoOption options when editing a repository's properties")
  .configure({ ref: 'EditRepoOption' })

export type EditRepoOption = typeof EditRepoOptionSchema.infer

export const EditTagProtectionOptionSchema = type({
  'name_pattern?': type('string').describe('The pattern to match tag names for protection'),
  'whitelist_teams?': type('string[]').describe(
    'List of team names allowed to create/delete protected tags',
  ),
  'whitelist_usernames?': type('string[]').describe(
    'List of usernames allowed to create/delete protected tags',
  ),
})
  .describe('EditTagProtectionOption options for editing a tag protection')
  .configure({ ref: 'EditTagProtectionOption' })

export type EditTagProtectionOption = typeof EditTagProtectionOptionSchema.infer

export const EditTeamOptionSchema = type({
  'can_create_org_repo?': type('boolean').describe(
    'Whether the team can create repositories in the organization',
  ),
  'description?': type('string').describe('The description of the team'),
  'includes_all_repositories?': type('boolean').describe(
    'Whether the team has access to all repositories in the organization',
  ),
  name: 'string',
  'permission?': RepoWritePermissionSchema.describe(
    'All units have this permission (read/write/admin)',
  ),
  'units?': type('string[]').describe(
    'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
  ),
  'units_map?': type({ '[string]': 'string' }),
  'visibility?': TeamVisibilitySchema.describe(
    'Team visibility within the organization. When omitted, visibility is\nleft unchanged.',
  ),
})
  .describe('EditTeamOption options for editing a team')
  .configure({ ref: 'EditTeamOption' })

export type EditTeamOption = typeof EditTeamOptionSchema.infer

export const EditUserOptionSchema = type({
  'active?': type('boolean').describe('Whether the user account is active'),
  'admin?': type('boolean').describe('Whether the user has administrator privileges'),
  'allow_create_organization?': type('boolean').describe(
    'Whether the user can create organizations',
  ),
  'allow_git_hook?': type('boolean').describe('Whether the user can use Git hooks'),
  'allow_import_local?': type('boolean').describe('Whether the user can import local repositories'),
  'description?': type('string').describe("The user's personal description or bio"),
  'email?': type('string.email').describe('The email address of the user'),
  'full_name?': type('string').describe('The full display name of the user'),
  'location?': type('string').describe("The user's location or address"),
  'login_name?': type('string').describe(
    'identifier of the user, provided by the external authenticator (if configured)',
  ),
  'max_repo_creation?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Maximum number of repositories the user can create'),
  'must_change_password?': type('boolean').describe(
    'Whether the user must change password on next login',
  ),
  'password?': type('string').describe('The plain text password for the user'),
  'prohibit_login?': type('boolean').describe('Whether the user is prohibited from logging in'),
  'restricted?': type('boolean').describe('Whether the user has restricted access privileges'),
  source_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The authentication source ID to associate with the user'),
  'type?': UserTypeStringSchema.describe('The user type'),
  'visibility?': VisibilityStringSchema.describe(
    'User visibility level: public, limited, or private',
  ),
  'website?': type('string').describe("The user's personal website URL"),
})
  .describe('EditUserOption edit user options')
  .configure({ ref: 'EditUserOption' })

export type EditUserOption = typeof EditUserOptionSchema.infer

export const EmailSchema = type({
  'email?': type('string.email').describe('The email address'),
  'primary?': type('boolean').describe('Whether this is the primary email address'),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier of the user who owns this email'),
  'username?': type('string').describe('username of the user'),
  'verified?': type('boolean').describe('Whether the email address has been verified'),
})
  .describe('Email an email address belonging to a user')
  .configure({ ref: 'Email' })

export type Email = typeof EmailSchema.infer

export const FileCommitResponseSchema = type({
  'author?': CommitUserSchema,
  'committer?': CommitUserSchema,
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Created is the time when the commit was created'),
  'html_url?': type('string.url').describe('HTMLURL is the web URL for viewing this commit'),
  'message?': type('string').describe('Message is the commit message'),
  'parents?': type(CommitMetaSchema).array().describe('Parents contains parent commit metadata'),
  'sha?': type('string').describe('SHA is the commit SHA hash'),
  'tree?': CommitMetaSchema,
  'url?': type('string.url').describe('URL is the API URL for the commit'),
}).configure({ ref: 'FileCommitResponse' })

export type FileCommitResponse = typeof FileCommitResponseSchema.infer

export const FileDeleteResponseSchema = type({
  'commit?': FileCommitResponseSchema,
  'content?': type('unknown').describe('Content is always null for delete operations'),
  'verification?': PayloadCommitVerificationSchema,
})
  .describe("FileDeleteResponse contains information about a repo's file that was deleted")
  .configure({ ref: 'FileDeleteResponse' })

export type FileDeleteResponse = typeof FileDeleteResponseSchema.infer

export const FileResponseSchema = type({
  'commit?': FileCommitResponseSchema,
  'content?': ContentsResponseSchema,
  'verification?': PayloadCommitVerificationSchema,
})
  .describe("FileResponse contains information about a repo's file")
  .configure({ ref: 'FileResponse' })

export type FileResponse = typeof FileResponseSchema.infer

export const FilesResponseSchema = type({
  'commit?': FileCommitResponseSchema,
  'files?': type(ContentsResponseSchema)
    .array()
    .describe('Files contains the list of file contents and metadata'),
  'verification?': PayloadCommitVerificationSchema,
})
  .describe('FilesResponse contains information about multiple files from a repo')
  .configure({ ref: 'FilesResponse' })

export type FilesResponse = typeof FilesResponseSchema.infer

export const GPGKeyEmailSchema = type({
  'email?': type('string').describe('The email address associated with the GPG key'),
  'verified?': type('boolean').describe('Whether the email address has been verified'),
})
  .describe('GPGKeyEmail an email attached to a GPGKey')
  .configure({ ref: 'GPGKeyEmail' })

export type GPGKeyEmail = typeof GPGKeyEmailSchema.infer

export const GPGKeySchema = scope({
  GPGKeyEmailSchema: GPGKeyEmailSchema,
  GPGKeySchema: [
    {
      'can_certify?': ['boolean', '@', 'Whether the key can be used for certification'],
      'can_encrypt_comms?': [
        'boolean',
        '@',
        'Whether the key can be used for encrypting communications',
      ],
      'can_encrypt_storage?': [
        'boolean',
        '@',
        'Whether the key can be used for encrypting storage',
      ],
      'can_sign?': ['boolean', '@', 'Whether the key can be used for signing'],
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time when the GPG key was created'),
      'emails?': [
        'GPGKeyEmailSchema[]',
        '@',
        'List of email addresses associated with this GPG key',
      ],
      'expires_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time when the GPG key expires'),
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The unique identifier of the GPG key'),
      'key_id?': ['string', '@', 'The key ID of the GPG key'],
      'primary_key_id?': ['string', '@', 'The primary key ID of the GPG key'],
      'public_key?': ['string', '@', 'The public key content in armored format'],
      'subkeys?': ['GPGKeySchema[]', '@', 'List of subkeys of this GPG key'],
      'verified?': ['boolean', '@', 'Whether the GPG key has been verified'],
    },
    '@',
    'GPGKey a user GPG key to sign commit and tag in repository',
  ],
})
  .export()
  .GPGKeySchema.configure({ ref: 'GPGKey' })

export type GPGKey = typeof GPGKeySchema.infer

export const GeneralAPISettingsSchema = type({
  'default_git_trees_per_page?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('DefaultGitTreesPerPage is the default number of Git tree items per page'),
  'default_max_blob_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('DefaultMaxBlobSize is the default maximum blob size for API responses'),
  'default_max_response_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('DefaultMaxResponseSize is the default maximum response size'),
  'default_paging_num?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('DefaultPagingNum is the default number of items per page'),
  'max_response_items?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('MaxResponseItems is the maximum number of items returned in API responses'),
})
  .describe('GeneralAPISettings contains global api settings exposed by it')
  .configure({ ref: 'GeneralAPISettings' })

export type GeneralAPISettings = typeof GeneralAPISettingsSchema.infer

export const GeneralAttachmentSettingsSchema = type({
  'allowed_types?': type('string').describe(
    'AllowedTypes contains the allowed file types for attachments',
  ),
  'enabled?': type('boolean').describe('Enabled indicates if file attachments are enabled'),
  'max_files?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('MaxFiles is the maximum number of files per attachment'),
  'max_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('MaxSize is the maximum size for individual attachments'),
})
  .describe('GeneralAttachmentSettings contains global Attachment settings exposed by API')
  .configure({ ref: 'GeneralAttachmentSettings' })

export type GeneralAttachmentSettings = typeof GeneralAttachmentSettingsSchema.infer

export const GeneralRepoSettingsSchema = type({
  'http_git_disabled?': type('boolean').describe(
    'HTTPGitDisabled indicates if HTTP Git operations are disabled',
  ),
  'lfs_disabled?': type('boolean').describe('LFSDisabled indicates if Git LFS support is disabled'),
  'migrations_disabled?': type('boolean').describe(
    'MigrationsDisabled indicates if repository migrations are disabled',
  ),
  'mirrors_disabled?': type('boolean').describe(
    'MirrorsDisabled indicates if repository mirroring is disabled',
  ),
  'stars_disabled?': type('boolean').describe(
    'StarsDisabled indicates if repository starring is disabled',
  ),
  'time_tracking_disabled?': type('boolean').describe(
    'TimeTrackingDisabled indicates if time tracking is disabled',
  ),
})
  .describe('GeneralRepoSettings contains global repository settings exposed by API')
  .configure({ ref: 'GeneralRepoSettings' })

export type GeneralRepoSettings = typeof GeneralRepoSettingsSchema.infer

export const GeneralUISettingsSchema = type({
  'allowed_reactions?': type('string[]').describe(
    'AllowedReactions contains the list of allowed emoji reactions',
  ),
  'custom_emojis?': type('string[]').describe('CustomEmojis contains the list of custom emojis'),
  'default_theme?': type('string').describe('DefaultTheme is the default UI theme'),
})
  .describe('GeneralUISettings contains global ui settings exposed by API')
  .configure({ ref: 'GeneralUISettings' })

export type GeneralUISettings = typeof GeneralUISettingsSchema.infer

export const GenerateRepoOptionSchema = type({
  'avatar?': type('boolean').describe('include avatar of the template repo'),
  'default_branch?': type('string').describe('Default branch of the new repository'),
  'description?': type('string').describe('Description of the repository to create'),
  'git_content?': type('boolean').describe(
    'include git content of default branch in template repo',
  ),
  'git_hooks?': type('boolean').describe('include git hooks in template repo'),
  'labels?': type('boolean').describe('include labels in template repo'),
  name: 'string',
  owner: type('string').describe(
    "the organization's name or individual user's name who will own the new repository",
  ),
  'private?': type('boolean').describe('Whether the repository is private'),
  'protected_branch?': type('boolean').describe('include protected branches in template repo'),
  'topics?': type('boolean').describe('include topics in template repo'),
  'webhooks?': type('boolean').describe('include webhooks in template repo'),
})
  .describe('GenerateRepoOption options when creating a repository using a template')
  .configure({ ref: 'GenerateRepoOption' })

export type GenerateRepoOption = typeof GenerateRepoOptionSchema.infer

export const GetFilesOptionsSchema = type({
  'files?': type('string[]').describe('Files is the list of file paths to retrieve'),
})
  .describe('GetFilesOptions options for retrieving metadate and content of multiple files')
  .configure({ ref: 'GetFilesOptions' })

export type GetFilesOptions = typeof GetFilesOptionsSchema.infer

export const GitBlobResponseSchema = type({
  'content?': type('string').describe('The content of the git blob (may be base64 encoded)'),
  'encoding?': type('string').describe('The encoding used for the content (e.g., "base64")'),
  'lfs_oid?': type('string').describe('The LFS object ID if this blob is stored in LFS'),
  'lfs_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The size of the LFS object if this blob is stored in LFS'),
  'sha?': type('string').describe('The SHA hash of the git blob'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The size of the git blob in bytes'),
  'url?': type('string.url').describe('The URL to access this git blob'),
})
  .describe('GitBlobResponse represents a git blob')
  .configure({ ref: 'GitBlobResponse' })

export type GitBlobResponse = typeof GitBlobResponseSchema.infer

export const GitEntrySchema = type({
  'mode?': type('string').describe('Mode is the file mode (permissions)'),
  'path?': type('string').describe('Path is the file or directory path'),
  'sha?': type('string').describe('SHA is the Git object SHA'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Size is the file size in bytes'),
  'type?': type('string').describe('Type indicates if this is a file, directory, or symlink'),
  'url?': type('string.url').describe('URL is the API URL for this tree entry'),
})
  .describe('GitEntry represents a git tree')
  .configure({ ref: 'GitEntry' })

export type GitEntry = typeof GitEntrySchema.infer

export const GitHookSchema = type({
  'content?': type('string').describe('Content contains the script content of the hook'),
  'is_active?': type('boolean').describe('IsActive indicates if the hook is active'),
  'name?': type('string').describe('Name is the name of the Git hook'),
})
  .describe('GitHook represents a Git repository hook')
  .configure({ ref: 'GitHook' })

export type GitHook = typeof GitHookSchema.infer

export const GitObjectSchema = type({
  'sha?': type('string').describe('The SHA hash of the Git object'),
  'type?': type('string').describe('The type of the Git object (e.g., commit, tag, tree, blob)'),
  'url?': type('string.url').describe('The URL to access this Git object'),
}).configure({ ref: 'GitObject' })

export type GitObject = typeof GitObjectSchema.infer

export const GitTreeResponseSchema = type({
  'page?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Page is the current page number for pagination'),
  'sha?': type('string').describe('SHA is the tree object SHA'),
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('TotalCount is the total number of entries in the tree'),
  'tree?': type(GitEntrySchema)
    .array()
    .describe('Entries contains the tree entries (files and directories)'),
  'truncated?': type('boolean').describe(
    'Truncated indicates if the response was truncated due to size',
  ),
  'url?': type('string.url').describe('URL is the API URL for this tree'),
})
  .describe('GitTreeResponse returns a git tree')
  .configure({ ref: 'GitTreeResponse' })

export type GitTreeResponse = typeof GitTreeResponseSchema.infer

export const GitignoreTemplateInfoSchema = type({
  'name?': type('string').describe('Name is the name of the gitignore template'),
  'source?': type('string').describe('Source contains the content of the gitignore template'),
})
  .describe('GitignoreTemplateInfo name and text of a gitignore template')
  .configure({ ref: 'GitignoreTemplateInfo' })

export type GitignoreTemplateInfo = typeof GitignoreTemplateInfoSchema.infer

export const HookSchema = type({
  'active?': type('boolean').describe('Whether the webhook is active and will be triggered'),
  'authorization_header?': type('string').describe(
    'Authorization header to include in webhook requests',
  ),
  'branch_filter?': type('string').describe(
    'Branch filter pattern to determine which branches trigger the webhook',
  ),
  'config?': type({ '[string]': 'string' }).describe('Configuration settings for the webhook'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the webhook was created'),
  'events?': type('string[]').describe('List of events that trigger this webhook'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier of the webhook'),
  'name?': type('string').describe('Optional human-readable name for the webhook'),
  'type?': type('string').describe('The type of the webhook (e.g., gitea, slack, discord)'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the webhook was last updated'),
})
  .describe('Hook a hook is a web hook when one repository changed')
  .configure({ ref: 'Hook' })

export type Hook = typeof HookSchema.infer

export const HookDeliveryRequestSchema = type({
  'body?': type('string').describe('The body sent with the delivery'),
  'headers?': type({ '[string]': 'string' }).describe('The headers sent with the delivery'),
  'http_method?': type('string').describe('The HTTP method used for the delivery'),
  'url?': type('string.url').describe('The URL the delivery was sent to'),
})
  .describe('HookDeliveryRequest represents the request information of a webhook delivery')
  .configure({ ref: 'HookDeliveryRequest' })

export type HookDeliveryRequest = typeof HookDeliveryRequestSchema.infer

export const HookDeliveryResponseSchema = type({
  'body?': type('string').describe('The body received in the response'),
  'headers?': type({ '[string]': 'string' }).describe('The headers received in the response'),
  'status?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The HTTP status code of the response'),
})
  .describe('HookDeliveryResponse represents the response information of a webhook delivery')
  .configure({ ref: 'HookDeliveryResponse' })

export type HookDeliveryResponse = typeof HookDeliveryResponseSchema.infer

export const HookDeliverySchema = type({
  'delivered_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the delivery was sent'),
  'event_type?': type('string').describe('The event type that triggered this delivery'),
  'is_delivered?': type('boolean').describe('Whether the delivery has been sent'),
  'is_succeeded?': type('boolean').describe('Whether the delivery was successful (2xx response)'),
  'request?': HookDeliveryRequestSchema,
  'response?': HookDeliveryResponseSchema,
  'uuid?': type('string').describe('The unique identifier of the delivery'),
})
  .describe('HookDelivery represents a single delivery attempt for a webhook')
  .configure({ ref: 'HookDelivery' })

export type HookDelivery = typeof HookDeliverySchema.infer

export const LabelSchema = type({
  'color?': 'string',
  'description?': type('string').describe(
    "Description provides additional context about the label's purpose",
  ),
  'exclusive?': 'boolean',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID is the unique identifier for the label'),
  'is_archived?': 'boolean',
  'name?': type('string').describe('Name is the display name of the label'),
  'url?': type('string.url').describe('URL is the API endpoint for accessing this label'),
})
  .describe('Label a label to an issue or a pr')
  .configure({ ref: 'Label' })

export type Label = typeof LabelSchema.infer

export const MilestoneSchema = type({
  'closed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'closed_issues?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ClosedIssues is the number of closed issues in this milestone'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': type('string').describe('Description provides details about the milestone'),
  'due_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID is the unique identifier for the milestone'),
  'open_issues?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('OpenIssues is the number of open issues in this milestone'),
  'state?': StateTypeSchema.describe('State indicates if the milestone is open or closed'),
  'title?': type('string').describe('Title is the title of the milestone'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('Milestone is a collection of issues on one repository')
  .configure({ ref: 'Milestone' })

export type Milestone = typeof MilestoneSchema.infer

export const ProjectSchema = type({
  'card_type?': type('string').describe('Card type: "text_only" or "images_and_text"'),
  'closed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'creator?': UserSchema,
  'creator_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Deprecated: use Creator instead'),
  'description?': 'string',
  'html_url?': 'string.url',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'is_closed?': type('boolean').describe('Deprecated: use State instead'),
  'num_closed_issues?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'num_issues?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'num_open_issues?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'owner_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'repo_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'state?': StateTypeSchema,
  'template_type?': type('string').describe(
    'Template type: "none", "basic_kanban" or "bug_triage"',
  ),
  'title?': 'string',
  'type?': type('string').describe('Project type: "individual", "repository" or "organization"'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('null only for legacy rows that carry no update timestamp'),
})
  .describe('Projects track issues and pull requests, standalone note cards are not supported.')
  .configure({ ref: 'Project' })

export type Project = typeof ProjectSchema.infer

export const PullRequestMetaSchema = type({
  'draft?': 'boolean',
  'html_url?': 'string.url',
  'merged?': 'boolean',
  'merged_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('PullRequestMeta PR info if an issue is a PR')
  .configure({ ref: 'PullRequestMeta' })

export type PullRequestMeta = typeof PullRequestMetaSchema.infer

export const RepositoryMetaSchema = type({
  'full_name?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'owner?': 'string',
})
  .describe('RepositoryMeta basic repository information')
  .configure({ ref: 'RepositoryMeta' })

export type RepositoryMeta = typeof RepositoryMetaSchema.infer

export const IssueSchema = type({
  'assets?': type(AttachmentSchema).array(),
  'assignee?': UserSchema,
  'assignees?': type(UserSchema).array(),
  'body?': 'string',
  'closed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'comments?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content_version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The version of the issue content for optimistic locking'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'html_url?': 'string.url',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'is_locked?': 'boolean',
  'labels?': type(LabelSchema).array(),
  'milestone?': MilestoneSchema,
  'number?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'pin_order?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'projects?': type(ProjectSchema).array(),
  'pull_request?': PullRequestMetaSchema,
  'ref?': 'string',
  'repository?': RepositoryMetaSchema,
  'state?': StateTypeSchema,
  'time_estimate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'title?': 'string',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': 'string.url',
  'user?': UserSchema,
})
  .describe('Issue represents an issue in a repository')
  .configure({ ref: 'Issue' })

export type Issue = typeof IssueSchema.infer

export const IssueAssigneesOptionSchema = type({ 'assignees?': 'string[]' })
  .describe('IssueAssigneesOption options for adding/removing issue assignees')
  .configure({ ref: 'IssueAssigneesOption' })

export type IssueAssigneesOption = typeof IssueAssigneesOptionSchema.infer

export const IssueConfigContactLinkSchema = type({
  'about?': 'string',
  'name?': 'string',
  'url?': 'string.url',
}).configure({ ref: 'IssueConfigContactLink' })

export type IssueConfigContactLink = typeof IssueConfigContactLinkSchema.infer

export const IssueConfigSchema = type({
  'blank_issues_enabled?': 'boolean',
  'contact_links?': type(IssueConfigContactLinkSchema).array(),
}).configure({ ref: 'IssueConfig' })

export type IssueConfig = typeof IssueConfigSchema.infer

export const IssueConfigValidationSchema = type({
  'message?': 'string',
  'valid?': 'boolean',
}).configure({ ref: 'IssueConfigValidation' })

export type IssueConfigValidation = typeof IssueConfigValidationSchema.infer

export const IssueDeadlineSchema = type({
  'due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('IssueDeadline represents an issue deadline')
  .configure({ ref: 'IssueDeadline' })

export type IssueDeadline = typeof IssueDeadlineSchema.infer

export const IssueFormFieldSchema = type({
  'attributes?': type({ '[string]': 'unknown' }),
  'id?': 'string',
  'type?': "'markdown' | 'textarea' | 'input' | 'dropdown' | 'checkboxes'",
  'validations?': type({ '[string]': 'unknown' }),
  'visible?': type("'form' | 'content'").array(),
})
  .describe('IssueFormField represents a form field')
  .configure({ ref: 'IssueFormField' })

export type IssueFormField = typeof IssueFormFieldSchema.infer

export const IssueLabelsOptionSchema = type({
  'labels?': type('unknown[]').describe(
    'Labels can be a list of integers representing label IDs\nor a list of strings representing label names.\nIf a repository label and an organization label share a name,\nthe repository label is used.',
  ),
})
  .describe('IssueLabelsOption a collection of labels')
  .configure({ ref: 'IssueLabelsOption' })

export type IssueLabelsOption = typeof IssueLabelsOptionSchema.infer

export const IssueMetaSchema = type({
  'index?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'owner?': type('string').describe("owner of the issue's repo"),
  'repo?': 'string',
})
  .describe('IssueMeta basic issue information')
  .configure({ ref: 'IssueMeta' })

export type IssueMeta = typeof IssueMetaSchema.infer

export const IssueTemplateStringSliceSchema = type('string[]').configure({
  ref: 'IssueTemplateStringSlice',
})

export type IssueTemplateStringSlice = typeof IssueTemplateStringSliceSchema.infer

export const IssueTemplateSchema = type({
  'about?': 'string',
  'assignees?': IssueTemplateStringSliceSchema,
  'body?': type(IssueFormFieldSchema).array(),
  'content?': 'string',
  'file_name?': 'string',
  'labels?': IssueTemplateStringSliceSchema,
  'name?': 'string',
  'ref?': 'string',
  'title?': 'string',
})
  .describe('IssueTemplate represents an issue template for a repository')
  .configure({ ref: 'IssueTemplate' })

export type IssueTemplate = typeof IssueTemplateSchema.infer

export const LabelTemplateSchema = type({
  'color?': 'string',
  'description?': type('string').describe(
    "Description provides additional context about the label template's purpose",
  ),
  'exclusive?': 'boolean',
  'name?': type('string').describe('Name is the display name of the label template'),
})
  .describe('LabelTemplate info of a Label template')
  .configure({ ref: 'LabelTemplate' })

export type LabelTemplate = typeof LabelTemplateSchema.infer

export const LicenseTemplateInfoSchema = type({
  'body?': type('string').describe('Body contains the full text of the license'),
  'implementation?': type('string').describe(
    'Implementation contains license implementation details',
  ),
  'key?': type('string').describe('Key is the unique identifier for the license template'),
  'name?': type('string').describe('Name is the display name of the license'),
  'url?': type('string.url').describe('URL is the reference URL for the license'),
})
  .describe('LicensesInfo contains information about a License')
  .configure({ ref: 'LicenseTemplateInfo' })

export type LicenseTemplateInfo = typeof LicenseTemplateInfoSchema.infer

export const LicensesTemplateListEntrySchema = type({
  'key?': type('string').describe('Key is the unique identifier for the license template'),
  'name?': type('string').describe('Name is the display name of the license'),
  'url?': type('string.url').describe('URL is the reference URL for the license'),
})
  .describe('LicensesListEntry is used for the API')
  .configure({ ref: 'LicensesTemplateListEntry' })

export type LicensesTemplateListEntry = typeof LicensesTemplateListEntrySchema.infer

export const LockIssueOptionSchema = type({ 'lock_reason?': 'string' })
  .describe('LockIssueOption options to lock an issue')
  .configure({ ref: 'LockIssueOption' })

export type LockIssueOption = typeof LockIssueOptionSchema.infer

export const MarkdownOptionSchema = type({
  'Context?': type('string').describe(
    'URL path for rendering issue, media and file links\nExpected format: /subpath/{user}/{repo}/src/{branch, commit, tag}/{identifier/path}/{file/dir}',
  ),
  'Mode?': type('string').describe('Mode to render (markdown, comment, wiki, file)'),
  'Text?': type('string').describe('Text markdown to render'),
  'Wiki?': type('boolean').describe('Is it a wiki page? (use mode=wiki instead)'),
})
  .describe('MarkdownOption markdown options')
  .configure({ ref: 'MarkdownOption' })

export type MarkdownOption = typeof MarkdownOptionSchema.infer

export const MarkupOptionSchema = type({
  'Context?': type('string').describe(
    'URL path for rendering issue, media and file links\nExpected format: /subpath/{user}/{repo}/src/{branch, commit, tag}/{identifier/path}/{file/dir}',
  ),
  'FilePath?': type('string').describe('File path for detecting extension in file mode'),
  'Mode?': type('string').describe('Mode to render (markdown, comment, wiki, file)'),
  'Text?': type('string').describe('Text markup to render'),
  'Wiki?': type('boolean').describe('Is it a wiki page? (use mode=wiki instead)'),
})
  .describe('MarkupOption markup options')
  .configure({ ref: 'MarkupOption' })

export type MarkupOption = typeof MarkupOptionSchema.infer

export const MergePullRequestOptionSchema = type({
  'delete_branch_after_merge?': 'boolean',
  do: "'merge' | 'rebase' | 'rebase-merge' | 'squash' | 'fast-forward-only' | 'manually-merged'",
  'force_merge?': 'boolean',
  'head_commit_id?': 'string',
  'merge_commit_id?': 'string',
  'merge_message_field?': 'string',
  'merge_title_field?': 'string',
  'merge_when_checks_succeed?': type('boolean').describe(
    'Merge once branch protection requirements like required status checks and approvals are met. Other checks are not awaited.',
  ),
})
  .describe('MergePullRequestForm form for merging Pull Request')
  .configure({ ref: 'MergePullRequestOption' })

export type MergePullRequestOption = typeof MergePullRequestOptionSchema.infer

export const MergeQueueEntrySchema = type({
  'base_branch?': type('string').describe('Branch the pull request merges into'),
  'enqueued_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'enqueuer?': UserSchema,
  'head_sha?': type('string').describe('Head commit of the pull request when it was added'),
  'jump?': type('boolean').describe('Whether the pull request jumped to the front of the queue'),
  'merge_group_head_ref?': type('string').describe(
    'Ref of the queue commit, empty until it is built',
  ),
  'merge_group_head_sha?': type('string').describe(
    'Queue commit testing the pull request, empty until it is built',
  ),
  'position?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Position in the queue, starting at 1'),
  'pull_request_index?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Index of the pull request'),
  'state?': type("'queued' | 'awaiting_checks' | 'mergeable' | 'unmergeable'").describe(
    'queued, awaiting_checks, mergeable or unmergeable',
  ),
})
  .describe('MergeQueueEntry is a pull request waiting in a merge queue')
  .configure({ ref: 'MergeQueueEntry' })

export type MergeQueueEntry = typeof MergeQueueEntrySchema.infer

export const MergeUpstreamRequestSchema = type({
  'branch?': 'string',
  'ff_only?': 'boolean',
}).configure({ ref: 'MergeUpstreamRequest' })

export type MergeUpstreamRequest = typeof MergeUpstreamRequestSchema.infer

export const MergeUpstreamResponseSchema = type({ 'merge_type?': 'string' }).configure({
  ref: 'MergeUpstreamResponse',
})

export type MergeUpstreamResponse = typeof MergeUpstreamResponseSchema.infer

export const MigrateRepoOptionsSchema = type({
  'auth_password?': 'string',
  'auth_token?': 'string',
  'auth_username?': 'string',
  'aws_access_key_id?': 'string',
  'aws_secret_access_key?': 'string',
  clone_addr: 'string',
  'description?': 'string',
  'issues?': 'boolean',
  'labels?': 'boolean',
  'lfs?': 'boolean',
  'lfs_endpoint?': 'string',
  'milestones?': 'boolean',
  'mirror?': 'boolean',
  'mirror_interval?': 'string',
  'private?': 'boolean',
  'pull_requests?': 'boolean',
  'releases?': 'boolean',
  repo_name: 'string',
  'repo_owner?': type('string').describe(
    "the organization's name or individual user's name who will own the migrated repository",
  ),
  'service?':
    "'git' | 'github' | 'gitea' | 'gitlab' | 'gogs' | 'onedev' | 'gitbucket' | 'codebase' | 'codecommit' | 'bitbucketserver' | 'forgejo' | 'bitbucket'",
  'uid?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('deprecated (only for backwards compatibility, use repo_owner instead)'),
  'wiki?': 'boolean',
})
  .describe(
    "MigrateRepoOptions options for migrating repository's\nthis is used to interact with api v1",
  )
  .configure({ ref: 'MigrateRepoOptions' })

export type MigrateRepoOptions = typeof MigrateRepoOptionsSchema.infer

export const MoveProjectColumnsOptionSchema = type({
  column_ids: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('Every column ID of the project, in the desired left-to-right order'),
})
  .describe("MoveProjectColumnsOption represents options for reordering a project's columns")
  .configure({ ref: 'MoveProjectColumnsOption' })

export type MoveProjectColumnsOption = typeof MoveProjectColumnsOptionSchema.infer

export const MoveProjectIssueOptionSchema = type({
  column_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Target column to move the issue into'),
  'sorting?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Position within the column, ascending. Omit to append. Negative values sort above\nthe rest, equal values are ordered newest first.',
    ),
})
  .describe('MoveProjectIssueOption represents options for moving an issue between columns')
  .configure({ ref: 'MoveProjectIssueOption' })

export type MoveProjectIssueOption = typeof MoveProjectIssueOptionSchema.infer

export const NewIssuePinsAllowedSchema = type({ 'issues?': 'boolean', 'pull_requests?': 'boolean' })
  .describe(
    'NewIssuePinsAllowed represents an API response that says if new Issue Pins are allowed',
  )
  .configure({ ref: 'NewIssuePinsAllowed' })

export type NewIssuePinsAllowed = typeof NewIssuePinsAllowedSchema.infer

export const NoteSchema = type({
  'commit?': CommitSchema,
  'message?': type('string').describe('The content message of the git note'),
})
  .describe('Note contains information related to a git note')
  .configure({ ref: 'Note' })

export type Note = typeof NoteSchema.infer

export const NotificationCountSchema = type({
  'new?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('New is the number of unread notifications'),
})
  .describe('NotificationCount number of unread notifications')
  .configure({ ref: 'NotificationCount' })

export type NotificationCount = typeof NotificationCountSchema.infer

export const NotificationSubjectSchema = type({
  'html_url?': type('string.url').describe('HTMLURL is the web URL for the notification subject'),
  'latest_comment_html_url?': type('string.url').describe(
    'LatestCommentHTMLURL is the web URL for the latest comment',
  ),
  'latest_comment_url?': type('string.url').describe(
    'LatestCommentURL is the API URL for the latest comment',
  ),
  'state?': type("'open' | 'closed' | 'merged'").describe(
    'State indicates the current state of the notification subject',
  ),
  'title?': type('string').describe('Title is the title of the notification subject'),
  'type?': type("'Issue' | 'Pull' | 'Commit' | 'Repository'").describe(
    'Type indicates the type of the notification subject',
  ),
  'url?': type('string.url').describe('URL is the API URL for the notification subject'),
})
  .describe('NotificationSubject contains the notification subject (Issue/Pull/Commit)')
  .configure({ ref: 'NotificationSubject' })

export type NotificationSubject = typeof NotificationSubjectSchema.infer

export const NotificationThreadSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID is the unique identifier for the notification thread'),
  'pinned?': type('boolean').describe('Pinned indicates if the notification is pinned'),
  'repository?': RepositorySchema,
  'subject?': NotificationSubjectSchema,
  'unread?': type('boolean').describe('Unread indicates if the notification has been read'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UpdatedAt is the time when the notification was last updated'),
  'url?': type('string.url').describe('URL is the API URL for this notification thread'),
})
  .describe('NotificationThread expose Notification on API')
  .configure({ ref: 'NotificationThread' })

export type NotificationThread = typeof NotificationThreadSchema.infer

export const OAuth2ApplicationSchema = type({
  'client_id?': type('string').describe('The client ID of the OAuth2 application'),
  'client_secret?': type('string').describe('The client secret of the OAuth2 application'),
  'confidential_client?': type('boolean').describe('Whether the client is confidential'),
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the application was created'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier of the OAuth2 application'),
  'name?': type('string').describe('The name of the OAuth2 application'),
  'redirect_uris?': type('string[]').describe('The list of allowed redirect URIs'),
  'skip_secondary_authorization?': type('boolean').describe(
    'Whether to skip secondary authorization',
  ),
}).configure({ ref: 'OAuth2Application' })

export type OAuth2Application = typeof OAuth2ApplicationSchema.infer

export const OrganizationPermissionsSchema = type({
  'can_create_repository?': type('boolean').describe(
    'Whether the user can create repositories in the organization',
  ),
  'can_read?': type('boolean').describe('Whether the user can read the organization'),
  'can_write?': type('boolean').describe('Whether the user can write to the organization'),
  'is_admin?': type('boolean').describe('Whether the user is an admin of the organization'),
  'is_owner?': type('boolean').describe('Whether the user is an owner of the organization'),
})
  .describe('OrganizationPermissions list different users permissions on an organization')
  .configure({ ref: 'OrganizationPermissions' })

export type OrganizationPermissions = typeof OrganizationPermissionsSchema.infer

export const PRBranchInfoSchema = type({
  'label?': type('string').describe('The display name of the branch'),
  'ref?': type('string').describe('The git reference of the branch'),
  'repo?': RepositorySchema,
  'repo_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier of the repository'),
  'sha?': type('string').describe('The commit SHA of the branch head'),
})
  .describe('PRBranchInfo information about a branch')
  .configure({ ref: 'PRBranchInfo' })

export type PRBranchInfo = typeof PRBranchInfoSchema.infer

export const PackageSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the package was created'),
  'creator?': UserSchema,
  'html_url?': type('string.url').describe('The HTML URL to view the package'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier of the package'),
  'name?': type('string').describe('The name of the package'),
  'owner?': UserSchema,
  'repository?': RepositorySchema,
  'type?': type('string').describe('The type of the package (e.g., npm, maven, docker)'),
  'version?': type('string').describe('The version of the package'),
})
  .describe('Package represents a package')
  .configure({ ref: 'Package' })

export type Package = typeof PackageSchema.infer

export const PackageFileSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier of the package file'),
  'md5?': type('string').describe('The MD5 hash of the package file'),
  'name?': type('string').describe('The name of the package file'),
  'properties?': type({ '[string]': 'string' }).describe(
    'The type specific properties locating the package file, e.g. the distribution and component of a Debian package',
  ),
  'sha1?': type('string').describe('The SHA1 hash of the package file'),
  'sha256?': type('string').describe('The SHA256 hash of the package file'),
  'sha512?': type('string').describe('The SHA512 hash of the package file'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The size of the package file in bytes'),
})
  .describe('PackageFile represents a package file')
  .configure({ ref: 'PackageFile' })

export type PackageFile = typeof PackageFileSchema.infer

export const ProjectColumnSchema = type({
  'color?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'creator?': UserSchema,
  'default?': 'boolean',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sorting?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'title?': 'string',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('null only for legacy rows that carry no update timestamp'),
})
  .describe('ProjectColumn represents a project column (board)')
  .configure({ ref: 'ProjectColumn' })

export type ProjectColumn = typeof ProjectColumnSchema.infer

export const ProjectWorkflowSchema = type({
  'actions?': ProjectWorkflowActionsSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'enabled?': 'boolean',
  'event?': type('string').describe(
    'one of item_added_to_project, item_removed_from_project, item_reopened, item_closed, item_column_changed,\ncode_changes_requested, code_review_approved, pull_request_merged',
  ),
  'filters?': ProjectWorkflowFiltersSchema,
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})
  .describe('ProjectWorkflow represents a project workflow')
  .configure({ ref: 'ProjectWorkflow' })

export type ProjectWorkflow = typeof ProjectWorkflowSchema.infer

export const PublicKeySchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Created is the time when the key was added'),
  'fingerprint?': type('string').describe("Fingerprint is the key's fingerprint"),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID is the unique identifier for the public key'),
  'key?': type('string').describe('Key contains the actual SSH public key content'),
  'key_type?': type('string').describe('KeyType indicates the type of the SSH key'),
  'last_used_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Updated is the time when the key was last used'),
  'read_only?': type('boolean').describe('ReadOnly indicates if the key has read-only access'),
  'title?': type('string').describe('Title is the human-readable name for the key'),
  'url?': type('string.url').describe('URL is the API URL for this key'),
  'user?': UserSchema,
})
  .describe('PublicKey publickey is a user key to push code to repository')
  .configure({ ref: 'PublicKey' })

export type PublicKey = typeof PublicKeySchema.infer

export const PullRequestAutoMergeSchema = type({
  'commit_message?': type('string').describe('The message of the resulting merge commit'),
  'commit_title?': type('string').describe('The title of the resulting merge commit'),
  'enabled_by?': UserSchema,
  'merge_method?': type('string').describe(
    'The merge method that will be used, eg: "merge", "rebase", "rebase-merge", "squash", "fast-forward-only"',
  ),
})
  .describe(
    'PullRequestAutoMerge represents a pull request scheduled to auto merge when all checks succeed',
  )
  .configure({ ref: 'PullRequestAutoMerge' })

export type PullRequestAutoMerge = typeof PullRequestAutoMergeSchema.infer

export const PullRequestSchema = type({
  'additions?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of lines added in the pull request'),
  'allow_maintainer_edit?': type('boolean').describe(
    'Whether maintainers can edit the pull request',
  ),
  'assignee?': UserSchema,
  'assignees?': type(UserSchema).array().describe('The list of users assigned to the pull request'),
  'auto_merge?': PullRequestAutoMergeSchema,
  'base?': PRBranchInfoSchema,
  'body?': type('string').describe('The description body of the pull request'),
  'changed_files?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of files changed in the pull request'),
  'closed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'comments?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of comments on the pull request'),
  'content_version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The version of the pull request content for optimistic locking'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'deletions?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of lines deleted in the pull request'),
  'diff_url?': type('string.url').describe('The URL to download the diff patch'),
  'draft?': type('boolean').describe('Whether the pull request is a draft'),
  'due_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'head?': PRBranchInfoSchema,
  'html_url?': type('string.url').describe('The HTML URL to view the pull request'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier of the pull request'),
  'is_locked?': type('boolean').describe('Whether the pull request conversation is locked'),
  'labels?': type(LabelSchema).array().describe('The labels attached to the pull request'),
  'merge_base?': type('string').describe('The merge base commit SHA'),
  'merge_commit_sha?': type('string').describe('The SHA of the merge commit'),
  'mergeable?': type('boolean').describe('Whether the pull request can be merged'),
  'merged?': type('boolean').describe('Whether the pull request has been merged'),
  'merged_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'merged_by?': UserSchema,
  'milestone?': MilestoneSchema,
  'number?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The pull request number'),
  'patch_url?': type('string.url').describe('The URL to download the patch file'),
  'pin_order?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The pin order for the pull request'),
  'requested_reviewers?': type(UserSchema)
    .array()
    .describe('The users requested to review the pull request'),
  'requested_reviewers_teams?': type(TeamSchema)
    .array()
    .describe('The teams requested to review the pull request'),
  'review_comments?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'number of review comments made on the diff of a PR review (not including comments on commits or issues in a PR)',
    ),
  'state?': StateTypeSchema.describe('The current state of the pull request'),
  'title?': type('string').describe('The title of the pull request'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'url?': type('string.url').describe('The API URL of the pull request'),
  'user?': UserSchema,
})
  .describe('PullRequest represents a pull request')
  .configure({ ref: 'PullRequest' })

export type PullRequest = typeof PullRequestSchema.infer

export const PullReviewSchema = type({
  'body?': 'string',
  'comments_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'commit_id?': 'string',
  'dismissed?': 'boolean',
  'html_url?': type('string.url').describe('HTMLURL is the web URL for viewing the review'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'official?': 'boolean',
  'pull_request_url?': type('string.url').describe(
    'HTMLPullURL is the web URL for the pull request',
  ),
  'stale?': 'boolean',
  'state?': ReviewStateTypeSchema,
  'submitted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'team?': TeamSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user?': UserSchema,
})
  .describe('PullReview represents a pull request review')
  .configure({ ref: 'PullReview' })

export type PullReview = typeof PullReviewSchema.infer

export const PullReviewCommentSchema = type({
  'body?': 'string',
  'commit_id?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'diff_hunk?': 'string',
  'html_url?': 'string.url',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'original_commit_id?': 'string',
  'original_position?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  'path?': 'string',
  'position?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  'pull_request_review_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'pull_request_url?': 'string.url',
  'resolver?': UserSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user?': UserSchema,
})
  .describe('PullReviewComment represents a comment on a pull request review')
  .configure({ ref: 'PullReviewComment' })

export type PullReviewComment = typeof PullReviewCommentSchema.infer

export const PullReviewRequestOptionsSchema = type({
  'reviewers?': 'string[]',
  'team_reviewers?': 'string[]',
})
  .describe('PullReviewRequestOptions are options to add or remove pull request review requests')
  .configure({ ref: 'PullReviewRequestOptions' })

export type PullReviewRequestOptions = typeof PullReviewRequestOptionsSchema.infer

export const PushMirrorSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'interval?': type('string').describe('The sync interval for automatic updates'),
  'last_error?': type('string').describe('The last error message encountered during sync'),
  'last_update?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'remote_address?': type('string').describe('The remote repository URL being mirrored to'),
  'remote_name?': type('string').describe('The name of the remote in the git configuration'),
  'repo_name?': type('string').describe('The name of the source repository'),
  'sync_on_commit?': type('boolean').describe('Whether to sync on every commit'),
})
  .describe('PushMirror represents information of a push mirror')
  .configure({ ref: 'PushMirror' })

export type PushMirror = typeof PushMirrorSchema.infer

export const ReactionSchema = type({
  'content?': type('string').describe('The reaction content (e.g., emoji or reaction type)'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the reaction was created'),
  'user?': UserSchema,
})
  .describe('Reaction contain one reaction')
  .configure({ ref: 'Reaction' })

export type Reaction = typeof ReactionSchema.infer

export const ReferenceSchema = type({
  'object?': GitObjectSchema,
  'ref?': type('string').describe('The name of the Git reference (e.g., refs/heads/main)'),
  'url?': type('string.url').describe('The URL to access this Git reference'),
}).configure({ ref: 'Reference' })

export type Reference = typeof ReferenceSchema.infer

export const ReleaseSchema = type({
  'assets?': type(AttachmentSchema).array().describe('The files attached to the release'),
  'author?': UserSchema,
  'body?': type('string').describe('The release notes or description'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'draft?': type('boolean').describe('Whether the release is a draft'),
  'html_url?': type('string.url').describe('The HTML URL to view the release'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier of the release'),
  'name?': type('string').describe('The display title of the release'),
  'prerelease?': type('boolean').describe('Whether the release is a prerelease'),
  'published_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'tag_name?': type('string').describe('The name of the git tag associated with the release'),
  'tarball_url?': type('string.url').describe('The URL to download the tarball archive'),
  'target_commitish?': type('string').describe('The target commitish for the release'),
  'upload_url?': type('string.url').describe('The URL template for uploading release assets'),
  'url?': type('string.url').describe('The API URL of the release'),
  'zipball_url?': type('string.url').describe('The URL to download the zip archive'),
})
  .describe('Release represents a repository release')
  .configure({ ref: 'Release' })

export type Release = typeof ReleaseSchema.infer

export const RenameBranchRepoOptionSchema = type({
  name: type('string').describe('New branch name'),
})
  .describe('RenameBranchRepoOption options when renaming a branch in a repository')
  .configure({ ref: 'RenameBranchRepoOption' })

export type RenameBranchRepoOption = typeof RenameBranchRepoOptionSchema.infer

export const RenameOrgOptionSchema = type({
  new_name: type('string').describe(
    'New username for this org. This name cannot be in use yet by any other user.',
  ),
})
  .describe('RenameOrgOption options when renaming an organization')
  .configure({ ref: 'RenameOrgOption' })

export type RenameOrgOption = typeof RenameOrgOptionSchema.infer

export const RenameUserOptionSchema = type({
  new_username: type('string').describe(
    'New username for this user. This name cannot be in use yet by any other user.',
  ),
})
  .describe('RenameUserOption options when renaming a user')
  .configure({ ref: 'RenameUserOption' })

export type RenameUserOption = typeof RenameUserOptionSchema.infer

export const RepoCollaboratorPermissionSchema = type({
  'permission?': AccessLevelNameSchema.describe('Permission level of the collaborator'),
  'role_name?': type('string').describe('RoleName is the name of the permission role'),
  'user?': UserSchema,
})
  .describe('RepoCollaboratorPermission to get repository permission for a collaborator')
  .configure({ ref: 'RepoCollaboratorPermission' })

export type RepoCollaboratorPermission = typeof RepoCollaboratorPermissionSchema.infer

export const RepoTopicOptionsSchema = type({
  'topics?': type('string[]').describe('list of topic names'),
})
  .describe('RepoTopicOptions a collection of repo topic names')
  .configure({ ref: 'RepoTopicOptions' })

export type RepoTopicOptions = typeof RepoTopicOptionsSchema.infer

export const RunDetailsSchema = type({
  'html_url?': 'string.url',
  'run_url?': 'string.url',
  'workflow_run_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})
  .describe('RunDetails returns workflow_dispatch runid and url')
  .configure({ ref: 'RunDetails' })

export type RunDetails = typeof RunDetailsSchema.infer

export const SearchResultsSchema = type({
  'data?': type(RepositorySchema).array().describe('Data contains the repository search results'),
  'ok?': type('boolean').describe('OK indicates if the search was successful'),
})
  .describe('SearchResults results of a successful search')
  .configure({ ref: 'SearchResults' })

export type SearchResults = typeof SearchResultsSchema.infer

export const SecretSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': type('string').describe("the secret's description"),
  'name?': type('string').describe("the secret's name"),
})
  .describe('Secret represents a secret')
  .configure({ ref: 'Secret' })

export type Secret = typeof SecretSchema.infer

export const ServerVersionSchema = type({
  'version?': type('string').describe('Version is the server version string'),
})
  .describe('ServerVersion wraps the version of the server')
  .configure({ ref: 'ServerVersion' })

export type ServerVersion = typeof ServerVersionSchema.infer

export const StopWatchSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Created is the time when the stopwatch was started'),
  'duration?': type('string').describe('Duration is a human-readable duration string'),
  'issue_index?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('IssueIndex is the index number of the associated issue'),
  'issue_title?': type('string').describe('IssueTitle is the title of the associated issue'),
  'repo_name?': type('string').describe('RepoName is the name of the repository'),
  'repo_owner_name?': type('string').describe('RepoOwnerName is the name of the repository owner'),
  'seconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Seconds is the total elapsed time in seconds'),
})
  .describe('StopWatch represent a running stopwatch')
  .configure({ ref: 'StopWatch' })

export type StopWatch = typeof StopWatchSchema.infer

export const SubmitPullReviewOptionsSchema = type({
  'body?': 'string',
  'event?': ReviewStateTypeSchema,
})
  .describe('SubmitPullReviewOptions are options to submit a pending pull request review')
  .configure({ ref: 'SubmitPullReviewOptions' })

export type SubmitPullReviewOptions = typeof SubmitPullReviewOptionsSchema.infer

export const TagSchema = type({
  'commit?': CommitMetaSchema,
  'id?': type('string').describe('The ID (SHA) of the tag'),
  'message?': type('string').describe('The message associated with the tag'),
  'name?': type('string').describe('The name of the tag'),
  'tarball_url?': type('string.url').describe('The URL to download the tarball archive'),
  'zipball_url?': type('string.url').describe('The URL to download the zipball archive'),
})
  .describe('Tag represents a repository tag')
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const TagProtectionSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the tag protection was created'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier of the tag protection'),
  'name_pattern?': type('string').describe('The pattern to match tag names for protection'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the tag protection was last updated'),
  'whitelist_teams?': type('string[]').describe(
    'List of team names allowed to create/delete protected tags',
  ),
  'whitelist_usernames?': type('string[]').describe(
    'List of usernames allowed to create/delete protected tags',
  ),
})
  .describe('TagProtection represents a tag protection')
  .configure({ ref: 'TagProtection' })

export type TagProtection = typeof TagProtectionSchema.infer

export const TimeStampSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .describe('TimeStamp defines a timestamp')
  .configure({ ref: 'TimeStamp' })

export type TimeStamp = typeof TimeStampSchema.infer

export const TrackedTimeSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID is the unique identifier for the tracked time entry'),
  'issue?': IssueSchema,
  'issue_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('deprecated (only for backwards compatibility)'),
  'time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Time in seconds'),
  'user_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('deprecated (only for backwards compatibility)'),
  'user_name?': type('string').describe('username of the user'),
})
  .describe('TrackedTime worked time for an issue / pr')
  .configure({ ref: 'TrackedTime' })

export type TrackedTime = typeof TrackedTimeSchema.infer

export const TimelineCommentSchema = type({
  'assignee?': UserSchema,
  'assignee_team?': TeamSchema,
  'body?': type('string').describe('Body contains the timeline event content'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dependent_issue?': IssueSchema,
  'html_url?': type('string.url').describe('HTMLURL is the web URL for viewing the comment'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('ID is the unique identifier for the timeline comment'),
  'issue_url?': type('string.url').describe('IssueURL is the API URL for the issue'),
  'label?': LabelSchema,
  'milestone?': MilestoneSchema,
  'new_ref?': 'string',
  'new_title?': 'string',
  'old_milestone?': MilestoneSchema,
  'old_project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'old_ref?': 'string',
  'old_title?': 'string',
  'project_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'pull_request_url?': type('string.url').describe(
    'PRURL is the API URL for the pull request (if applicable)',
  ),
  'ref_action?': 'string',
  'ref_comment?': CommentSchema,
  'ref_commit_sha?': type('string').describe('commit SHA where issue/PR was referenced'),
  'ref_issue?': IssueSchema,
  'removed_assignee?': type('boolean').describe('whether the assignees were removed or added'),
  'resolve_doer?': UserSchema,
  'review_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'tracked_time?': TrackedTimeSchema,
  'type?': type('string').describe('Type indicates the type of timeline event'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user?': UserSchema,
})
  .describe(
    'TimelineComment represents a timeline comment (comment of any type) on a commit or issue',
  )
  .configure({ ref: 'TimelineComment' })

export type TimelineComment = typeof TimelineCommentSchema.infer

export const TopicResponseSchema = type({
  'created?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the topic was created'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier of the topic'),
  'repo_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of repositories using this topic'),
  'topic_name?': type('string').describe('The name of the topic'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the topic was last updated'),
})
  .describe('TopicResponse for returning topics')
  .configure({ ref: 'TopicResponse' })

export type TopicResponse = typeof TopicResponseSchema.infer

export const TopicListResponseSchema = type({ 'topics?': type(TopicResponseSchema).array() })
  .describe('TopicListResponse returns a list of TopicResponse')
  .configure({ ref: 'TopicListResponse' })

export type TopicListResponse = typeof TopicListResponseSchema.infer

export const TopicNameSchema = type({ 'topics?': type('string[]').describe('List of topic names') })
  .describe('TopicName a list of repo topic names')
  .configure({ ref: 'TopicName' })

export type TopicName = typeof TopicNameSchema.infer

export const TransferRepoOptionSchema = type({
  new_owner: 'string',
  'team_ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'ID of the team or teams to add to the repository. Teams can only be added to organization-owned repositories.',
    ),
})
  .describe("TransferRepoOption options when transfer a repository's ownership")
  .configure({ ref: 'TransferRepoOption' })

export type TransferRepoOption = typeof TransferRepoOptionSchema.infer

export const UpdateBranchProtectionPrioriesSchema = type({
  'ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
})
  .describe('UpdateBranchProtectionPriories a list to update the branch protection rule priorities')
  .configure({ ref: 'UpdateBranchProtectionPriories' })

export type UpdateBranchProtectionPriories = typeof UpdateBranchProtectionPrioriesSchema.infer

export const UpdateBranchRepoOptionSchema = type({
  'force?': type('boolean').describe('Force update even if the change is not a fast-forward'),
  new_commit_id: type('string').describe('New commit SHA (or any ref) the branch should point to'),
  'old_commit_id?': type('string').describe(
    'Expected old commit SHA of the branch; if provided it must match the current tip',
  ),
})
  .describe('UpdateBranchRepoOption options when updating a branch reference in a repository')
  .configure({ ref: 'UpdateBranchRepoOption' })

export type UpdateBranchRepoOption = typeof UpdateBranchRepoOptionSchema.infer

export const UpdateFileOptionsSchema = type({
  'author?': IdentitySchema,
  'branch?': type('string').describe(
    'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
  ),
  'committer?': IdentitySchema,
  content: type('string').describe('content must be base64 encoded'),
  'dates?': CommitDateOptionsSchema,
  'force_push?': type('boolean').describe(
    'force_push (optional) will do a force-push if the new branch already exists',
  ),
  'from_path?': type('string').describe(
    'from_path (optional) is the path of the original file which will be moved/renamed to the path in the URL',
  ),
  'message?': type('string').describe(
    'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
  ),
  'new_branch?': type('string').describe(
    'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
  ),
  'sha?': type('string').describe(
    'the blob ID (SHA) for the file that already exists to update, or leave it empty to create a new file',
  ),
  'signoff?': type('boolean').describe(
    'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
  ),
})
  .describe(
    'UpdateFileOptions options for updating or creating a file\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
  )
  .configure({ ref: 'UpdateFileOptions' })

export type UpdateFileOptions = typeof UpdateFileOptionsSchema.infer

export const UpdatePullReviewOptionsSchema = type({ body: 'string' })
  .describe(
    'UpdatePullReviewOptions are options to update the body of a submitted pull request review',
  )
  .configure({ ref: 'UpdatePullReviewOptions' })

export type UpdatePullReviewOptions = typeof UpdatePullReviewOptionsSchema.infer

export const UpdateRepoAvatarOptionSchema = type({
  'image?': type('string').describe('image must be base64 encoded'),
})
  .describe('UpdateRepoAvatarUserOption options when updating the repo avatar')
  .configure({ ref: 'UpdateRepoAvatarOption' })

export type UpdateRepoAvatarOption = typeof UpdateRepoAvatarOptionSchema.infer

export const UpdateUserAvatarOptionSchema = type({
  'image?': type('string').describe('image must be base64 encoded'),
})
  .describe('UpdateUserAvatarUserOption options when updating the user avatar')
  .configure({ ref: 'UpdateUserAvatarOption' })

export type UpdateUserAvatarOption = typeof UpdateUserAvatarOptionSchema.infer

export const UpdateVariableOptionSchema = type({
  'description?': type('string').describe('Description of the variable to update'),
  'name?': type('string').describe(
    "New name for the variable. If the field is empty, the variable name won't be updated.",
  ),
  value: type('string').describe('Value of the variable to update'),
})
  .describe('UpdateVariableOption the option when updating variable')
  .configure({ ref: 'UpdateVariableOption' })

export type UpdateVariableOption = typeof UpdateVariableOptionSchema.infer

export const UserBadgeOptionSchema = type({ 'badge_slugs?': 'string[]' })
  .describe('UserBadgeOption options for link between users and badges')
  .configure({ ref: 'UserBadgeOption' })

export type UserBadgeOption = typeof UserBadgeOptionSchema.infer

export const UserHeatmapDataSchema = type({
  'contributions?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'timestamp?': TimeStampSchema,
})
  .describe('UserHeatmapData represents the data needed to create a heatmap')
  .configure({ ref: 'UserHeatmapData' })

export type UserHeatmapData = typeof UserHeatmapDataSchema.infer

export const UserSettingsSchema = type({
  'description?': 'string',
  'diff_view_style?': 'string',
  'full_name?': 'string',
  'hide_activity?': 'boolean',
  'hide_email?': type('boolean').describe('Privacy'),
  'language?': 'string',
  'location?': 'string',
  'theme?': 'string',
  'website?': 'string',
})
  .describe('UserSettings represents user settings')
  .configure({ ref: 'UserSettings' })

export type UserSettings = typeof UserSettingsSchema.infer

export const UserSettingsOptionsSchema = type({
  'description?': 'string',
  'diff_view_style?': 'string',
  'full_name?': 'string',
  'hide_activity?': 'boolean',
  'hide_email?': type('boolean').describe('Privacy'),
  'language?': 'string',
  'location?': 'string',
  'theme?': 'string',
  'website?': 'string',
})
  .describe('UserSettingsOptions represents options to change user settings')
  .configure({ ref: 'UserSettingsOptions' })

export type UserSettingsOptions = typeof UserSettingsOptionsSchema.infer

export const WatchInfoSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the watch status was created'),
  'ignored?': type('boolean').describe('Whether notifications for the repository are ignored'),
  'reason?': type('unknown').describe('The reason for the current watch status'),
  'repository_url?': type('string.url').describe('The URL of the repository being watched'),
  'subscribed?': type('boolean').describe(
    'Whether the repository is being watched for notifications',
  ),
  'url?': type('string.url').describe('The URL for managing the watch status'),
})
  .describe('WatchInfo represents an API watch status of one repository')
  .configure({ ref: 'WatchInfo' })

export type WatchInfo = typeof WatchInfoSchema.infer

export const WikiCommitSchema = type({
  'author?': CommitUserSchema,
  'commiter?': CommitUserSchema,
  'message?': type('string').describe('The commit message'),
  'sha?': type('string').describe('The commit SHA hash'),
})
  .describe('WikiCommit page commit/revision')
  .configure({ ref: 'WikiCommit' })

export type WikiCommit = typeof WikiCommitSchema.infer

export const WikiCommitListSchema = type({
  'commits?': type(WikiCommitSchema).array().describe('The list of wiki commits'),
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total count of commits'),
})
  .describe('WikiCommitList commit/revision list')
  .configure({ ref: 'WikiCommitList' })

export type WikiCommitList = typeof WikiCommitListSchema.infer

export const WikiPageSchema = type({
  'commit_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of commits that modified this page'),
  'content_base64?': type('string').describe('Page content, base64 encoded'),
  'footer?': type('string').describe('The footer content for the wiki page'),
  'html_url?': type('string.url').describe('The HTML URL to view the wiki page'),
  'last_commit?': WikiCommitSchema,
  'sidebar?': type('string').describe('The sidebar content for the wiki page'),
  'sub_url?': type('string.url').describe('The sub URL path for the wiki page'),
  'title?': type('string').describe('The title of the wiki page'),
})
  .describe('WikiPage a wiki page')
  .configure({ ref: 'WikiPage' })

export type WikiPage = typeof WikiPageSchema.infer

export const WikiPageMetaDataSchema = type({
  'html_url?': type('string.url').describe('The HTML URL to view the wiki page'),
  'last_commit?': WikiCommitSchema,
  'sub_url?': type('string.url').describe('The sub URL path for the wiki page'),
  'title?': type('string').describe('The title of the wiki page'),
})
  .describe('WikiPageMetaData wiki page meta information')
  .configure({ ref: 'WikiPageMetaData' })

export type WikiPageMetaData = typeof WikiPageMetaDataSchema.infer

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
  content: { 'application/json': { schema: resolver(AccessTokenSchema) } },
  description: 'AccessToken represents an API access token.',
}
export const AccessTokenListResponse = {
  content: { 'application/json': { schema: resolver(type(AccessTokenSchema).array()) } },
  description: 'AccessTokenList represents a list of API access token.',
}
export const ActionVariableResponse = {
  content: { 'application/json': { schema: resolver(ActionVariableSchema) } },
  description: 'ActionVariable',
}
export const ActionWorkflowResponse = {
  content: { 'application/json': { schema: resolver(ActionWorkflowSchema) } },
  description: 'ActionWorkflow',
}
export const ActionWorkflowListResponse = {
  content: { 'application/json': { schema: resolver(ActionWorkflowResponseSchema) } },
  description: 'ActionWorkflowList',
}
export const ActivityFeedsListResponse = {
  content: { 'application/json': { schema: resolver(type(ActivitySchema).array()) } },
  description: 'ActivityFeedsList',
}
export const AnnotatedTagResponse = {
  content: { 'application/json': { schema: resolver(AnnotatedTagSchema) } },
  description: 'AnnotatedTag',
}
export const ArtifactResponse = {
  content: { 'application/json': { schema: resolver(ActionArtifactSchema) } },
  description: 'Artifact',
}
export const ArtifactsListResponse = {
  content: { 'application/json': { schema: resolver(ActionArtifactsResponseSchema) } },
  description: 'ArtifactsList',
}
export const AttachmentResponse = {
  content: { 'application/json': { schema: resolver(AttachmentSchema) } },
  description: 'Attachment',
}
export const AttachmentListResponse = {
  content: { 'application/json': { schema: resolver(type(AttachmentSchema).array()) } },
  description: 'AttachmentList',
}
export const BadgeListResponse = {
  content: { 'application/json': { schema: resolver(type(BadgeSchema).array()) } },
  description: 'BadgeList',
}
export const BranchResponse = {
  content: { 'application/json': { schema: resolver(BranchSchema) } },
  description: 'Branch',
}
export const BranchListResponse = {
  content: { 'application/json': { schema: resolver(type(BranchSchema).array()) } },
  description: 'BranchList',
}
export const BranchProtectionResponse = {
  content: { 'application/json': { schema: resolver(BranchProtectionSchema) } },
  description: 'BranchProtection',
}
export const BranchProtectionListResponse = {
  content: { 'application/json': { schema: resolver(type(BranchProtectionSchema).array()) } },
  description: 'BranchProtectionList',
}
export const ChangedFileListResponse = {
  content: { 'application/json': { schema: resolver(type(ChangedFileSchema).array()) } },
  description: 'ChangedFileList',
  headers: {
    'X-HasMore': {
      description: 'True if there is another page',
      schema: resolver(type('boolean')),
    },
    'X-Page': {
      description: 'The current page',
      schema: resolver(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ),
    },
    'X-PageCount': {
      description: 'Total number of pages',
      schema: resolver(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ),
    },
    'X-PerPage': {
      description: 'Files per page',
      schema: resolver(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ),
    },
    'X-Total-Count': {
      description: 'Total file count',
      schema: resolver(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ),
    },
  },
}
export const CodeSearchResultsResponse = {
  content: { 'application/json': { schema: resolver(CodeSearchResultsSchema) } },
  description: 'CodeSearchResults',
}
export const CombinedStatusResponse = {
  content: { 'application/json': { schema: resolver(CombinedStatusSchema) } },
  description: 'CombinedStatus',
}
export const CommentResponse = {
  content: { 'application/json': { schema: resolver(CommentSchema) } },
  description: 'Comment',
}
export const CommentListResponse = {
  content: { 'application/json': { schema: resolver(type(CommentSchema).array()) } },
  description: 'CommentList',
}
export const CommitResponse = {
  content: { 'application/json': { schema: resolver(CommitSchema) } },
  description: 'Commit',
}
export const CommitListResponse = {
  content: { 'application/json': { schema: resolver(type(CommitSchema).array()) } },
  description: 'CommitList',
  headers: {
    'X-HasMore': {
      description: 'True if there is another page',
      schema: resolver(type('boolean')),
    },
    'X-Page': {
      description: 'The current page',
      schema: resolver(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ),
    },
    'X-PageCount': {
      description: 'Total number of pages',
      schema: resolver(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ),
    },
    'X-PerPage': {
      description: 'Commits per page',
      schema: resolver(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ),
    },
    'X-Total-Count': {
      description: 'Total commit count',
      schema: resolver(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ),
    },
  },
}
export const CommitStatusResponse = {
  content: { 'application/json': { schema: resolver(CommitStatusSchema) } },
  description: 'CommitStatus',
}
export const CommitStatusListResponse = {
  content: { 'application/json': { schema: resolver(type(CommitStatusSchema).array()) } },
  description: 'CommitStatusList',
}
export const CompareResponse = {
  content: { 'application/json': { schema: resolver(CompareSchema) } },
  description: '',
}
export const ContentsExtResponseResponse = {
  content: { 'application/json': { schema: resolver(ContentsExtResponseSchema) } },
  description: '',
}
export const ContentsListResponseResponse = {
  content: { 'application/json': { schema: resolver(type(ContentsResponseSchema).array()) } },
  description: 'ContentsListResponse',
}
export const ContentsResponseResponse = {
  content: { 'application/json': { schema: resolver(ContentsResponseSchema) } },
  description: 'ContentsResponse',
}
export const CronListResponse = {
  content: { 'application/json': { schema: resolver(type(CronSchema).array()) } },
  description: 'CronList',
}
export const CurrentAccessTokenResponse = {
  content: { 'application/json': { schema: resolver(CurrentAccessTokenSchema) } },
  description: 'CurrentAccessToken represents the currently authenticated access token.',
}
export const DeployKeyResponse = {
  content: { 'application/json': { schema: resolver(DeployKeySchema) } },
  description: 'DeployKey',
}
export const DeployKeyListResponse = {
  content: { 'application/json': { schema: resolver(type(DeployKeySchema).array()) } },
  description: 'DeployKeyList',
}
export const EmailListResponse = {
  content: { 'application/json': { schema: resolver(type(EmailSchema).array()) } },
  description: 'EmailList',
}
export const FileDeleteResponseResponse = {
  content: { 'application/json': { schema: resolver(FileDeleteResponseSchema) } },
  description: 'FileDeleteResponse',
}
export const FileResponseResponse = {
  content: { 'application/json': { schema: resolver(FileResponseSchema) } },
  description: 'FileResponse',
}
export const FilesResponseResponse = {
  content: { 'application/json': { schema: resolver(FilesResponseSchema) } },
  description: 'FilesResponse',
}
export const GPGKeyResponse = {
  content: { 'application/json': { schema: resolver(GPGKeySchema) } },
  description: 'GPGKey',
}
export const GPGKeyListResponse = {
  content: { 'application/json': { schema: resolver(type(GPGKeySchema).array()) } },
  description: 'GPGKeyList',
}
export const GeneralAPISettingsResponse = {
  content: { 'application/json': { schema: resolver(GeneralAPISettingsSchema) } },
  description: 'GeneralAPISettings',
}
export const GeneralAttachmentSettingsResponse = {
  content: { 'application/json': { schema: resolver(GeneralAttachmentSettingsSchema) } },
  description: 'GeneralAttachmentSettings',
}
export const GeneralRepoSettingsResponse = {
  content: { 'application/json': { schema: resolver(GeneralRepoSettingsSchema) } },
  description: 'GeneralRepoSettings',
}
export const GeneralUISettingsResponse = {
  content: { 'application/json': { schema: resolver(GeneralUISettingsSchema) } },
  description: 'GeneralUISettings',
}
export const GitBlobResponseResponse = {
  content: { 'application/json': { schema: resolver(GitBlobResponseSchema) } },
  description: 'GitBlobResponse',
}
export const GitHookResponse = {
  content: { 'application/json': { schema: resolver(GitHookSchema) } },
  description: 'GitHook',
}
export const GitHookListResponse = {
  content: { 'application/json': { schema: resolver(type(GitHookSchema).array()) } },
  description: 'GitHookList',
}
export const GitTreeResponseResponse = {
  content: { 'application/json': { schema: resolver(GitTreeResponseSchema) } },
  description: 'GitTreeResponse',
}
export const GitignoreTemplateInfoResponse = {
  content: { 'application/json': { schema: resolver(GitignoreTemplateInfoSchema) } },
  description: 'GitignoreTemplateInfo',
}
export const GitignoreTemplateListResponse = {
  content: { 'application/json': { schema: resolver(type('string[]')) } },
  description: 'GitignoreTemplateList',
}
export const HookResponse = {
  content: { 'application/json': { schema: resolver(HookSchema) } },
  description: 'Hook',
}
export const HookDeliveryResponse = {
  content: { 'application/json': { schema: resolver(HookDeliverySchema) } },
  description: 'HookDelivery',
}
export const HookDeliveryListResponse = {
  content: { 'application/json': { schema: resolver(type(HookDeliverySchema).array()) } },
  description: 'HookDeliveryList',
}
export const HookListResponse = {
  content: { 'application/json': { schema: resolver(type(HookSchema).array()) } },
  description: 'HookList',
}
export const IssueResponse = {
  content: { 'application/json': { schema: resolver(IssueSchema) } },
  description: 'Issue',
}
export const IssueDeadlineResponse = {
  content: { 'application/json': { schema: resolver(IssueDeadlineSchema) } },
  description: 'IssueDeadline',
}
export const IssueListResponse = {
  content: { 'application/json': { schema: resolver(type(IssueSchema).array()) } },
  description: 'IssueList',
}
export const IssueTemplatesResponse = {
  content: { 'application/json': { schema: resolver(type(IssueTemplateSchema).array()) } },
  description: 'IssueTemplates',
}
export const LabelResponse = {
  content: { 'application/json': { schema: resolver(LabelSchema) } },
  description: 'Label',
}
export const LabelListResponse = {
  content: { 'application/json': { schema: resolver(type(LabelSchema).array()) } },
  description: 'LabelList',
}
export const LabelTemplateInfoResponse = {
  content: { 'application/json': { schema: resolver(type(LabelTemplateSchema).array()) } },
  description: 'LabelTemplateInfo',
}
export const LabelTemplateListResponse = {
  content: { 'application/json': { schema: resolver(type('string[]')) } },
  description: 'LabelTemplateList',
}
export const LanguageStatisticsResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          '[string]': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }),
      ),
    },
  },
  description: 'LanguageStatistics',
}
export const LicenseTemplateInfoResponse = {
  content: { 'application/json': { schema: resolver(LicenseTemplateInfoSchema) } },
  description: 'LicenseTemplateInfo',
}
export const LicenseTemplateListResponse = {
  content: {
    'application/json': { schema: resolver(type(LicensesTemplateListEntrySchema).array()) },
  },
  description: 'LicenseTemplateList',
}
export const LicensesListResponse = {
  content: { 'application/json': { schema: resolver(type('string[]')) } },
  description: 'LicensesList',
}
export const MarkdownRenderResponse = {
  content: { 'application/json': { schema: resolver(type('string')) } },
  description: 'MarkdownRender is a rendered markdown document',
}
export const MarkupRenderResponse = {
  content: { 'application/json': { schema: resolver(type('string')) } },
  description: 'MarkupRender is a rendered markup document',
}
export const MergeQueueEntryResponse = {
  content: { 'application/json': { schema: resolver(MergeQueueEntrySchema) } },
  description: 'MergeQueueEntry',
}
export const MergeQueueEntryListResponse = {
  content: { 'application/json': { schema: resolver(type(MergeQueueEntrySchema).array()) } },
  description: 'MergeQueueEntryList',
}
export const MergeUpstreamResponseResponse = {
  content: { 'application/json': { schema: resolver(MergeUpstreamResponseSchema) } },
  description: '',
}
export const MilestoneResponse = {
  content: { 'application/json': { schema: resolver(MilestoneSchema) } },
  description: 'Milestone',
}
export const MilestoneListResponse = {
  content: { 'application/json': { schema: resolver(type(MilestoneSchema).array()) } },
  description: 'MilestoneList',
}
export const NoteResponse = {
  content: { 'application/json': { schema: resolver(NoteSchema) } },
  description: 'Note',
}
export const NotificationCountResponse = {
  content: { 'application/json': { schema: resolver(NotificationCountSchema) } },
  description: 'Number of unread notifications',
}
export const NotificationThreadResponse = {
  content: { 'application/json': { schema: resolver(NotificationThreadSchema) } },
  description: 'NotificationThread',
}
export const NotificationThreadListResponse = {
  content: { 'application/json': { schema: resolver(type(NotificationThreadSchema).array()) } },
  description: 'NotificationThreadList',
}
export const OAuth2ApplicationResponse = {
  content: { 'application/json': { schema: resolver(OAuth2ApplicationSchema) } },
  description: 'OAuth2Application',
}
export const OAuth2ApplicationListResponse = {
  content: { 'application/json': { schema: resolver(type(OAuth2ApplicationSchema).array()) } },
  description: 'OAuth2ApplicationList represents a list of OAuth2 applications.',
}
export const OrganizationResponse = {
  content: { 'application/json': { schema: resolver(OrganizationSchema) } },
  description: 'Organization',
}
export const OrganizationListResponse = {
  content: { 'application/json': { schema: resolver(type(OrganizationSchema).array()) } },
  description: 'OrganizationList',
}
export const OrganizationPermissionsResponse = {
  content: { 'application/json': { schema: resolver(OrganizationPermissionsSchema) } },
  description: 'OrganizationPermissions',
}
export const PackageResponse = {
  content: { 'application/json': { schema: resolver(PackageSchema) } },
  description: 'Package',
}
export const PackageFileListResponse = {
  content: { 'application/json': { schema: resolver(type(PackageFileSchema).array()) } },
  description: 'PackageFileList',
}
export const PackageListResponse = {
  content: { 'application/json': { schema: resolver(type(PackageSchema).array()) } },
  description: 'PackageList',
}
export const ProjectResponse = {
  content: { 'application/json': { schema: resolver(ProjectSchema) } },
  description: 'Project',
}
export const ProjectColumnResponse = {
  content: { 'application/json': { schema: resolver(ProjectColumnSchema) } },
  description: 'ProjectColumn',
}
export const ProjectColumnListResponse = {
  content: { 'application/json': { schema: resolver(type(ProjectColumnSchema).array()) } },
  description: 'ProjectColumnList',
}
export const ProjectListResponse = {
  content: { 'application/json': { schema: resolver(type(ProjectSchema).array()) } },
  description: 'ProjectList',
}
export const ProjectWorkflowResponse = {
  content: { 'application/json': { schema: resolver(ProjectWorkflowSchema) } },
  description: 'ProjectWorkflow',
}
export const ProjectWorkflowListResponse = {
  content: { 'application/json': { schema: resolver(type(ProjectWorkflowSchema).array()) } },
  description: 'ProjectWorkflowList',
}
export const PublicKeyResponse = {
  content: { 'application/json': { schema: resolver(PublicKeySchema) } },
  description: 'PublicKey',
}
export const PublicKeyListResponse = {
  content: { 'application/json': { schema: resolver(type(PublicKeySchema).array()) } },
  description: 'PublicKeyList',
}
export const PullRequestResponse = {
  content: { 'application/json': { schema: resolver(PullRequestSchema) } },
  description: 'PullRequest',
}
export const PullRequestListResponse = {
  content: { 'application/json': { schema: resolver(type(PullRequestSchema).array()) } },
  description: 'PullRequestList',
}
export const PullReviewResponse = {
  content: { 'application/json': { schema: resolver(PullReviewSchema) } },
  description: 'PullReview',
}
export const PullReviewCommentResponse = {
  content: { 'application/json': { schema: resolver(PullReviewCommentSchema) } },
  description: 'PullComment',
}
export const PullReviewCommentListResponse = {
  content: { 'application/json': { schema: resolver(type(PullReviewCommentSchema).array()) } },
  description: 'PullCommentList',
}
export const PullReviewListResponse = {
  content: { 'application/json': { schema: resolver(type(PullReviewSchema).array()) } },
  description: 'PullReviewList',
}
export const PushMirrorResponse = {
  content: { 'application/json': { schema: resolver(PushMirrorSchema) } },
  description: 'PushMirror',
}
export const PushMirrorListResponse = {
  content: { 'application/json': { schema: resolver(type(PushMirrorSchema).array()) } },
  description: 'PushMirrorList',
}
export const ReactionResponse = {
  content: { 'application/json': { schema: resolver(ReactionSchema) } },
  description: 'Reaction',
}
export const ReactionListResponse = {
  content: { 'application/json': { schema: resolver(type(ReactionSchema).array()) } },
  description: 'ReactionList',
}
export const ReferenceListResponse = {
  content: { 'application/json': { schema: resolver(type(ReferenceSchema).array()) } },
  description: 'ReferenceList',
}
export const RegistrationTokenResponse = {
  description: 'RegistrationToken is response related to registration token',
  headers: { token: { schema: resolver(type('string')) } },
}
export const ReleaseResponse = {
  content: { 'application/json': { schema: resolver(ReleaseSchema) } },
  description: 'Release',
}
export const ReleaseListResponse = {
  content: { 'application/json': { schema: resolver(type(ReleaseSchema).array()) } },
  description: 'ReleaseList',
}
export const RepoCollaboratorPermissionResponse = {
  content: { 'application/json': { schema: resolver(RepoCollaboratorPermissionSchema) } },
  description: 'RepoCollaboratorPermission',
}
export const RepoIssueConfigResponse = {
  content: { 'application/json': { schema: resolver(IssueConfigSchema) } },
  description: 'RepoIssueConfig',
}
export const RepoIssueConfigValidationResponse = {
  content: { 'application/json': { schema: resolver(IssueConfigValidationSchema) } },
  description: 'RepoIssueConfigValidation',
}
export const RepoNewIssuePinsAllowedResponse = {
  content: { 'application/json': { schema: resolver(NewIssuePinsAllowedSchema) } },
  description: 'RepoNewIssuePinsAllowed',
}
export const RepositoryResponse = {
  content: { 'application/json': { schema: resolver(RepositorySchema) } },
  description: 'Repository',
}
export const RepositoryListResponse = {
  content: { 'application/json': { schema: resolver(type(RepositorySchema).array()) } },
  description: 'RepositoryList',
}
export const RunDetailsResponse = {
  content: { 'application/json': { schema: resolver(RunDetailsSchema) } },
  description: 'RunDetails',
}
export const RunnerResponse = {
  content: { 'application/json': { schema: resolver(ActionRunnerSchema) } },
  description: 'Runner',
}
export const RunnerListResponse = {
  content: { 'application/json': { schema: resolver(ActionRunnersResponseSchema) } },
  description: 'RunnerList',
}
export const SearchResultsResponse = {
  content: { 'application/json': { schema: resolver(SearchResultsSchema) } },
  description: 'SearchResults',
}
export const SecretListResponse = {
  content: { 'application/json': { schema: resolver(type(SecretSchema).array()) } },
  description: 'SecretList',
}
export const ServerVersionResponse = {
  content: { 'application/json': { schema: resolver(ServerVersionSchema) } },
  description: 'ServerVersion',
}
export const StopWatchListResponse = {
  content: { 'application/json': { schema: resolver(type(StopWatchSchema).array()) } },
  description: 'StopWatchList',
}
export const TagResponse = {
  content: { 'application/json': { schema: resolver(TagSchema) } },
  description: 'Tag',
}
export const TagListResponse = {
  content: { 'application/json': { schema: resolver(type(TagSchema).array()) } },
  description: 'TagList',
}
export const TagProtectionResponse = {
  content: { 'application/json': { schema: resolver(TagProtectionSchema) } },
  description: 'TagProtection',
}
export const TagProtectionListResponse = {
  content: { 'application/json': { schema: resolver(type(TagProtectionSchema).array()) } },
  description: 'TagProtectionList',
}
export const TasksListResponse = {
  content: { 'application/json': { schema: resolver(ActionTaskResponseSchema) } },
  description: 'TasksList',
}
export const TeamResponse = {
  content: { 'application/json': { schema: resolver(TeamSchema) } },
  description: 'Team',
}
export const TeamListResponse = {
  content: { 'application/json': { schema: resolver(type(TeamSchema).array()) } },
  description: 'TeamList',
}
export const TimelineListResponse = {
  content: { 'application/json': { schema: resolver(type(TimelineCommentSchema).array()) } },
  description: 'TimelineList',
}
export const TopicListResponseResponse = {
  content: { 'application/json': { schema: resolver(TopicListResponseSchema) } },
  description: 'TopicListResponse',
}
export const TopicNamesResponse = {
  content: { 'application/json': { schema: resolver(TopicNameSchema) } },
  description: 'TopicNames',
}
export const TrackedTimeResponse = {
  content: { 'application/json': { schema: resolver(TrackedTimeSchema) } },
  description: 'TrackedTime',
}
export const TrackedTimeListResponse = {
  content: { 'application/json': { schema: resolver(type(TrackedTimeSchema).array()) } },
  description: 'TrackedTimeList',
}
export const UserResponse = {
  content: { 'application/json': { schema: resolver(UserSchema) } },
  description: 'User',
}
export const UserHeatmapDataResponse = {
  content: { 'application/json': { schema: resolver(type(UserHeatmapDataSchema).array()) } },
  description: 'UserHeatmapData',
}
export const UserListResponse = {
  content: { 'application/json': { schema: resolver(type(UserSchema).array()) } },
  description: 'UserList',
}
export const UserSettingsResponse = {
  content: { 'application/json': { schema: resolver(UserSettingsSchema) } },
  description: 'UserSettings',
}
export const VariableListResponse = {
  content: { 'application/json': { schema: resolver(type(ActionVariableSchema).array()) } },
  description: 'VariableList',
}
export const WatchInfoResponse = {
  content: { 'application/json': { schema: resolver(WatchInfoSchema) } },
  description: 'WatchInfo',
}
export const WikiCommitListResponse = {
  content: { 'application/json': { schema: resolver(WikiCommitListSchema) } },
  description: 'WikiCommitList',
}
export const WikiPageResponse = {
  content: { 'application/json': { schema: resolver(WikiPageSchema) } },
  description: 'WikiPage',
}
export const WikiPageListResponse = {
  content: { 'application/json': { schema: resolver(type(WikiPageMetaDataSchema).array()) } },
  description: 'WikiPageList',
}
export const WorkflowJobResponse = {
  content: { 'application/json': { schema: resolver(ActionWorkflowJobSchema) } },
  description: 'WorkflowJob',
}
export const WorkflowJobsListResponse = {
  content: { 'application/json': { schema: resolver(ActionWorkflowJobsResponseSchema) } },
  description: 'WorkflowJobsList',
}
export const WorkflowRunResponse = {
  content: { 'application/json': { schema: resolver(ActionWorkflowRunSchema) } },
  description: 'WorkflowRun',
}
export const WorkflowRunsListResponse = {
  content: { 'application/json': { schema: resolver(ActionWorkflowRunsResponseSchema) } },
  description: 'WorkflowRunsList',
}
export const EmptyResponse = { description: 'APIEmpty is an empty response' }
export const ErrorResponse = {
  content: { 'application/json': { schema: resolver(APIErrorSchema) } },
  description: 'APIError is error format response',
}
export const StringResponse = {
  content: { 'application/json': { schema: resolver(type('string')) } },
  description: 'APIString is a string response',
}
